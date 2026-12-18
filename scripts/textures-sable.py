import numpy as np, sys
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter, zoom
from PIL import Image
W,H=1600,1000
rng=np.random.default_rng(7)

def fbm(h,w,octaves=5,base=4,seed=0):
    r=np.random.default_rng(seed); out=np.zeros((h,w)); amp=1; tot=0
    for o in range(octaves):
        s=base*2**o
        g=r.random((max(2,h*s//w+2), s+2))
        up=zoom(g,(h/(g.shape[0]-1), w/(g.shape[1]-1)),order=3)[:h,:w]
        out+=up*amp; tot+=amp; amp*=0.5
    return out/tot

def shade(height, light=(-0.6,-0.7,0.9), k=6.0):
    gy,gx=np.gradient(height)
    n=np.dstack([-gx*k,-gy*k,np.ones_like(height)])
    n/=np.linalg.norm(n,axis=2,keepdims=True)
    L=np.array(light); L=L/np.linalg.norm(L)
    return np.clip((n*L).sum(2),0,1)

def stones(n, palette, sharp, scale_noise, seed, out):
    r=np.random.default_rng(seed)
    pts=r.random((n,2))*[W,H]
    # jitter + anisotropy to look like a pile
    yy,xx=np.mgrid[0:H,0:W]
    warp=fbm(H,W,4,3,seed+1)*40
    q=np.dstack([xx+warp, yy+warp*0.6]).reshape(-1,2)
    tree=cKDTree(pts)
    d,i=tree.query(q,k=2,workers=4)
    d1=d[:,0].reshape(H,W); d2=d[:,1].reshape(H,W); idx=i[:,0].reshape(H,W)
    edge=(d2-d1)
    cell=np.sqrt(W*H/n)
    e=np.clip(edge/(cell*sharp),0,1)
    hgt=np.sqrt(e)  # rounded dome
    hgt=hgt*(0.75+0.25*r.random(n)[idx])
    hgt+=fbm(H,W,5,24,seed+2)*scale_noise
    hgt=gaussian_filter(hgt,0.8)
    lam=shade(hgt*cell/18)
    ao=np.clip(e*3,0,1)**0.6
    col=np.array(palette)[r.integers(0,len(palette),n)][idx].astype(float)
    tint=(0.85+0.3*r.random(n))[idx][...,None]
    speck=(fbm(H,W,3,200,seed+3)-0.5)[...,None]*60
    img=col*tint*(0.35+0.85*lam[...,None])*ao[...,None]+speck*ao[...,None]
    # cool navy grade for brand consistency
    img=img*np.array([0.96,0.99,1.05])
    Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(out,quality=86)

def sand(base_col, ripple, seed, out, shells=False):
    r=np.random.default_rng(seed)
    yy,xx=np.mgrid[0:H,0:W].astype(float)
    warp=fbm(H,W,4,3,seed)*120
    rip=np.sin((yy*0.9+xx*0.25+warp)/ripple*2*np.pi)
    rip=(rip+1)/2
    hgt=rip**1.6*0.6+fbm(H,W,5,8,seed+1)*0.4
    grain=r.random((H,W))
    hgt2=hgt+grain*0.08
    lam=shade(gaussian_filter(hgt2,0.6),k=3.0)
    lum=0.55+0.6*lam
    col=np.array(base_col,float)[None,None,:]*lum[...,None]
    col+= (grain[...,None]-0.5)*np.array([38,34,30])
    dark=(r.random((H,W))>0.985)[...,None]*-70
    col+=dark
    if shells:
        for _ in range(70):
            cx,cy=r.integers(0,W),r.integers(0,H); rr=r.integers(3,9)
            m=((xx-cx)**2/(rr*1.4)**2+(yy-cy)**2/rr**2)<1
            col[m]=col[m]*0.4+np.array([245,238,226])*0.6
    Image.fromarray(np.clip(col,0,255).astype(np.uint8)).save(out,quality=86)

which=sys.argv[1]; out=sys.argv[2]
if which=='concasse': stones(2600,[(128,130,134),(112,114,120),(146,144,140),(98,100,108),(135,128,120)],0.18,0.15,11,out)
if which=='gros': stones(260,[(122,120,118),(140,136,130),(104,106,112),(150,146,138),(118,112,104)],0.30,0.25,21,out)
if which=='sablefin': sand((206,170,122),14,31,out)
if which=='sablemer': sand((228,210,176),42,41,out,shells=True)
