import glob, os, sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage

def background(W,H,horizon=0.68,cx=0.5):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    nx=(xx-W*cx)/W; ny=yy/H; vx=(xx-W*0.5)/W
    navy950=np.array([5,14,36]); navy900=np.array([9,24,58]); navy700=np.array([22,48,110])
    # wall: soft spotlight from top-centre
    d=np.sqrt((nx*1.1)**2+((ny-0.30)*1.5)**2)
    wall=np.clip(1-d*1.6,0,1)[...,None]
    img=navy950+(navy700-navy950)*wall**1.6*0.85
    # floor below horizon: lighter pool under the vehicle, fading to edges
    hy=H*horizon
    f=np.clip((yy-hy)/(H-hy),0,1)
    fd=np.sqrt((nx*1.3)**2+((ny-horizon-0.08)*2.6)**2)
    pool=np.clip(1-fd*1.5,0,1)[...,None]
    floor=navy950+(navy900-navy950)*0.9+(navy700-navy950)*pool**1.4*0.55
    m=(yy>=hy)[...,None]
    # soft horizon blend
    t=np.clip((yy-hy+H*0.012)/(H*0.024),0,1)[...,None]
    img=img*(1-t)+floor*t
    # thin horizon highlight
    hl=np.exp(-((yy-hy)/(H*0.003))**2)*np.clip(1-np.abs(nx)*1.8,0,1)
    img=img+np.array([60,80,130])*hl[...,None]*0.25
    # red accent: low glow back-left
    rd=np.sqrt(((nx+0.30)*1.0)**2+((ny-horizon+0.16)*1.3)**2)
    red=np.clip(1-rd*2.2,0,1)**2.5
    img=img+np.array([217,26,42])*red[...,None]*0.22
    # vignette
    v=np.clip(1-np.sqrt(vx**2+(ny-0.5)**2)*0.9,0.35,1)[...,None]
    img=img*v
    # fine grain to avoid banding
    img=img+np.random.default_rng(0).normal(0,1.6,img.shape)
    return Image.fromarray(np.clip(img,0,255).astype(np.uint8))

def clean_alpha(cut):
    a=np.array(cut.split()[-1]).astype(np.float32)
    m=a>90; lab,n=ndimage.label(m)
    if n>1:
        sizes=ndimage.sum(m,lab,range(1,n+1)); big=sizes.max()
        keep=np.isin(lab,[i+1 for i,s in enumerate(sizes) if s>big*0.10])
        keep=ndimage.binary_dilation(keep,iterations=4)
        a[~keep]=0
    a[a<25]=0
    cut.putalpha(Image.fromarray(a.astype(np.uint8)))
    return cut

def compose(cut,W=1600,H=1200,horizon=0.68,fill=0.84,align='center',maxh=0.72):
    cut=clean_alpha(cut); bb=cut.getbbox(); cut=cut.crop(bb)
    s=min(W*fill/cut.width, H*maxh/cut.height)
    cut=cut.resize((max(1,int(cut.width*s)),max(1,int(cut.height*s))),Image.LANCZOS)
    base=int(H*(horizon+0.17))
    x0=(W-cut.width)//2 if align=='center' else (W-cut.width-int(W*0.04) if align=='right' else int(W*0.04))
    bg=background(W,H,horizon,cx=(x0+cut.width/2)/W)
    y0=base-cut.height
    # reflection
    refl=cut.transpose(Image.FLIP_TOP_BOTTOM)
    ra=np.array(refl.split()[-1]).astype(np.float32)
    g=np.linspace(0.22,0,ra.shape[0])[:,None]; g[int(ra.shape[0]*0.35):]=0
    refl.putalpha(Image.fromarray((ra*g).astype(np.uint8)))
    refl=refl.filter(ImageFilter.GaussianBlur(2))
    bg.paste(refl,(x0,base),refl)
    # contact shadow from the bottom silhouette
    a=np.array(cut.split()[-1])
    sh=Image.new('L',(W,H),0)
    d=ImageDraw.Draw(sh)
    d.ellipse((x0+cut.width*0.03,base-cut.height*0.05,x0+cut.width*0.97,base+cut.height*0.06),fill=150)
    sh=sh.filter(ImageFilter.GaussianBlur(max(8,cut.height*0.035)))
    bg.paste(Image.new('RGB',(W,H),(0,0,0)),(0,0),sh)
    tight=Image.new('L',(W,H),0); ImageDraw.Draw(tight).rectangle((x0+cut.width*0.06,base-6,x0+cut.width*0.94,base+4),fill=170)
    tight=tight.filter(ImageFilter.GaussianBlur(9))
    bg.paste(Image.new('RGB',(W,H),(0,0,0)),(0,0),tight)
    # vehicle (unaltered pixels), slight edge defringe
    bg.paste(cut,(x0,y0),cut)
    return bg

if __name__=='__main__':
    out=sys.argv[1]; names=sys.argv[2:]
    for n in names:
        compose(Image.open('/tmp/cuts/%s.png'%n)).save('%s/%s.jpg'%(out,n),quality=90)
