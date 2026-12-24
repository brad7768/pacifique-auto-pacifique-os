import numpy as np, sys
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter, zoom
from PIL import Image
W,H=1600,1000
def fbm(h,w,octaves=5,base=4,seed=0):
    r=np.random.default_rng(seed); out=np.zeros((h,w),np.float32); amp=1; tot=0
    for o in range(octaves):
        s=base*2**o; g=r.random((max(2,h*s//w+2), s+2))
        out+=zoom(g,(h/(g.shape[0]-1), w/(g.shape[1]-1)),order=3)[:h,:w]*amp; tot+=amp; amp*=0.5
    return out/tot
def run(n, rmean, pnorm, palette, seed, out, k=6):
    r=np.random.default_rng(seed)
    pts=r.random((n,2))*[W+2*rmean,H+2*rmean]-rmean
    rad=rmean*(0.6+0.8*r.random(n)); ang=r.random(n)*np.pi; elong=0.7+0.5*r.random(n)
    hmul=0.7+0.6*r.random(n); pn=pnorm[0]+(pnorm[1]-pnorm[0])*r.random(n)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    wn=(fbm(H,W,4,int(W/rmean/1.5)+2,seed+1)-0.5)*rmean*0.5
    q=np.dstack([xx+wn,yy-wn]).reshape(-1,2)
    d,idx=cKDTree(pts).query(q,k=k,workers=4)
    best=np.zeros(len(q),np.float32); bi=np.full(len(q),-1)
    for j in range(k):
        i=idx[:,j]; dx=q[:,0]-pts[i,0]; dy=q[:,1]-pts[i,1]
        c,s=np.cos(ang[i]),np.sin(ang[i]); u=(dx*c+dy*s)/(rad[i]); v=(-dx*s+dy*c)/(rad[i]*elong[i])
        p=pn[i]; dist=(np.abs(u)**p+np.abs(v)**p)**(1/p)
        h=np.sqrt(np.clip(1-dist**2,0,1))*hmul[i]+ (1-dist)*0.0
        m=h>best; best[m]=h[m]; bi[m]=i[m]
    hgt=best.reshape(H,W); bi=bi.reshape(H,W)
    hgt=hgt+fbm(H,W,4,int(W/rmean*3),seed+2)*0.12*(hgt>0)
    hs=gaussian_filter(hgt,1.0)
    gy,gx=np.gradient(hs*rmean*0.9)
    nrm=np.dstack([-gx,-gy,np.ones_like(hs)]); nrm/=np.linalg.norm(nrm,axis=2,keepdims=True)
    L=np.array([-0.5,-0.65,0.75]); L/=np.linalg.norm(L)
    lam=np.clip((nrm*L).sum(2),0,1)
    spec=np.clip((nrm*np.array([0,0,1])).sum(2),0,1)**30*0.25
    pal=np.array(palette,float)
    col=pal[r.integers(0,len(pal),n)][np.clip(bi,0,None)]*(0.85+0.3*r.random(n))[np.clip(bi,0,None)][...,None]
    ao=np.clip(hs*2.2,0,1)**0.7
    grain=(np.random.default_rng(seed+9).random((H,W))-0.5)[...,None]*28
    img=col*(0.25+0.95*lam[...,None])*ao[...,None]+grain*ao[...,None]+spec[...,None]*255
    img[best.reshape(H,W)<=0]=np.array([18,20,26])
    img=img*np.array([0.97,0.99,1.04])
    Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(out,quality=86)
w=sys.argv[1]
if w=='concasse': run(5200,17,(1.05,1.5),[(128,130,136),(112,114,120),(150,148,144),(98,100,108),(138,132,124)],11,sys.argv[2])
if w=='gros': run(900,58,(1.4,2.2),[(124,122,120),(142,138,132),(106,108,114),(152,148,140),(120,114,106)],21,sys.argv[2])
