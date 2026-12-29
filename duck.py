# Приглушает фон там, где он мешает речи. Голос не меняется. python3 duck.py ЗВУК.flac
import subprocess,sys,numpy as np
dst=sys.argv[1];H=480;NEED=12;MAX=16
ff=lambda *a,**k:subprocess.run(['ffmpeg','-v','error','-y',*a],check=True,**k)
raw=ff('-i','voice.wav','-i','out/sound.wav','-filter_complex','[0]aresample=48000,aformat=channel_layouts=stereo[k];[1]aresample=48000,volume=13dB,alimiter=limit=0.6:level=0[m];[m][k]sidechaincompress=threshold=0.04:ratio=4:attack=15:release=300[d]','-map','[d]','-f','f32le','-ac','2','-ar','48000','-',stdout=subprocess.PIPE).stdout
bg=np.frombuffer(raw,np.float32).reshape(-1,2).copy()
band=lambda *i,inp=None:np.frombuffer(ff(*i,'-af','highpass=f=200,lowpass=f=4000','-ac','1','-ar','48000','-f','f32le','-',input=inp,stdout=subprocess.PIPE).stdout,np.float32)
v=band('-i','voice.wav');inp=('-f','f32le','-ar','48000','-ac','2','-i','-')
def lev(a,n):
    p=np.zeros(n);m=min(n,len(a)//H);p[:m]=(a[:m*H].reshape(m,H)**2).mean(1)
    return 10*np.log10(np.convolve(p,np.ones(20)/20,'same')+1e-9)
n=len(bg)//H;V=lev(v,n);S=lev(band(*inp,inp=bg.tobytes()),n);on=V>-38
def rep(S,t):
    d=(V-S)[on];print(t,'медиана',round(np.median(d),1),'5%',round(np.percentile(d,5),1),'меньше 6 дБ:',round((d<6).mean()*100,1),'% речи')
rep(S,'было')
c=np.where(on,np.clip(NEED-(V-S),0,MAX),0)
c=np.array([c[max(0,i-20):i+21].max() for i in range(n)])          # держим 0,2 с вокруг слова
c=np.convolve(np.pad(c,10,'edge'),np.ones(21)/21,'valid')
g=10**(-np.interp(np.arange(len(bg)),np.arange(n)*H+H/2,c)/20);bg*=g[:,None].astype(np.float32)
rep(lev(band(*inp,inp=bg.tobytes()),n),'стало')
ff('-i','voice.wav',*inp,'-filter_complex','[0]aresample=48000,aformat=channel_layouts=stereo[v];[v][1]amix=2:normalize=0,loudnorm=I=-15:TP=-1.5[a]','-map','[a]','-ar','48000',dst,input=bg.tobytes())
