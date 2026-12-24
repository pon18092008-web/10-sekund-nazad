#!/usr/bin/env python3
"""python3 make.py ПАПКА voice | sheet 1,2,3… | test | audio | video [номера кусков] | mux ВЫХОД.mp4"""
import array, json, math, os, shutil, subprocess, sys, tempfile, threading, wave
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
SRC=Path(__file__).resolve().parent; B=Path(sys.argv[1]).resolve(); MODE=sys.argv[2]; B.mkdir(parents=True,exist_ok=True)
CH=os.environ.get("CHROME","/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"); W,CHUNK,SR=int(os.environ.get("W",7)),900,44100; WAIT=int(os.environ.get("WAIT",600))
import re
if MODE=="voice": sys.path.insert(0,str(SRC)); import film
def lufs(a):
    m=re.findall(r"I:\s+(-?[\d.]+) LUFS",subprocess.run(["ffmpeg","-hide_banner","-nostats",*a],capture_output=True,text=True).stderr); return float(m[-1]) if m else -70
CUT="silenceremove=start_periods=1:start_threshold=-50dB"; TRIM=f"aresample={SR},{CUT},areverse,{CUT},areverse"
def clean(src,dst,g):
    """голос не трогаем: только обрезка тишины по краям и одно усиление g на все реплики героя"""
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",str(src),"-af",f"{TRIM},volume={g:.2f}dB,alimiter=limit=0.9:level=0","-ac","1","-ar",str(SR),"-c:a","pcm_s16le",str(dst)],check=True)
if MODE=="voice":
    files=json.loads((SRC/"voice_files.json").read_text()); L=film.lines(); (B/"wav").mkdir(exist_ok=True)
    def one(l):
        d=B/"wav"/f"{Path(files[l[0]]).stem}_r.wav"
        if not d.exists(): clean(film.DEMO/"voicegen"/files[l[0]],d,G[l[1]])
        return l[0],d
    with ThreadPoolExecutor(7) as e:
        lv=list(e.map(lambda l:(l[1],lufs(["-i",str(film.DEMO/"voicegen"/files[l[0]]),"-af",TRIM+",apad=pad_dur=0.5,ebur128","-f","null","-"])),L))
        G={w:-17-sorted(x for v,x in lv if v==w)[sum(v==w for v,_ in lv)//2] for w in {l[1] for l in L}}; print("усиление по героям",{w:round(g,1) for w,g in G.items()}); got=dict(e.map(one,L))
    out=array.array("h",[0]*int(SR*.6)); meta=[]; n=SR//30
    def rest(i):
        """пауза после реплики; между соседними фразами рассказчика короткая, длинные (>2 с) нужны по сюжету"""
        g=L[i][3]
        if g>2: return g
        g*=.78
        return g*(.5 if g<=.8 else .6) if L[i][1]=="N" and i+1<len(L) and L[i+1][1]=="N" else g
    for i,(k,w,t,_) in enumerate(L):
        x=array.array("h",wave.open(str(got[k])).readframes(10**9))
        if len(x)<SR*.1: raise SystemExit(f"Пустая реплика {k}: {t}")
        env=[round(min(1,math.sqrt(sum(s*s for s in x[j:j+n:4])/max(1,len(x[j:j+n:4])))/6000),2) for j in range(0,len(x),n)]
        st=len(out)/SR; out.extend(x); meta.append(dict(id=k,who=w,text=t,start=round(st,3),end=round(len(out)/SR,3),env=env)); out.extend([0]*int(SR*rest(i)))
    with wave.open(str(B/"voice.wav"),"wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
    (B/"lines.json").write_text(json.dumps(dict(total=len(out)/SR,lines=meta))); print("длина",round(len(out)/SR,1)); sys.exit()
F=int(json.loads((B/"lines.json").read_text())["total"]*30); enc,ends,bad={},{},[]
class H(SimpleHTTPRequestHandler):
    protocol_version="HTTP/1.1"
    def __init__(s,*a,**k): super().__init__(*a,directory=str(SRC),**k)
    def log_message(s,*a): pass
    def handle(s):
        try: super().handle()
        except ConnectionError: pass
    def do_GET(s):
        if s.path.startswith("/lines.json"):
            d=(B/"lines.json").read_bytes(); s.send_response(200); s.send_header("Content-Length",str(len(d))); s.end_headers(); s.wfile.write(d)
        else: super().do_GET()
    def do_POST(s):
        d=s.rfile.read(int(s.headers.get("Content-Length",0))); u=urlparse(s.path); n=parse_qs(u.query).get("n",["0"])[0]
        if u.path=="/log": print("JS:",d.decode()[:600],flush=True); bad.append(1); [e.set() for e in ends.values()]
        elif u.path=="/sheet": (B/f"sheet{n}.jpg").write_bytes(d); ends[n].set()
        elif u.path=="/list": (B/"shots.json").write_bytes(d); ends["0"].set()
        elif u.path=="/audio": (B/"sound.wav").write_bytes(d); ends[n].set()
        elif u.path=="/frame": enc[n].stdin.write(d)
        elif u.path=="/end": enc[n].stdin.close(); enc[n].wait(); ends[n].set()
        s.send_response(200); s.send_header("Content-Length","0"); s.end_headers()
def page(n,q,timeout):
    d=tempfile.mkdtemp(dir=B); p=subprocess.Popen([CH,"--headless=new",f"--user-data-dir={d}","--no-first-run","--no-default-browser-check","--disable-extensions","--disable-background-networking","--disable-background-timer-throttling",U+q],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    ok=ends[n].wait(timeout); p.terminate(); p.wait(); shutil.rmtree(d,ignore_errors=True)
    if not ok: print("не дождался",n); bad.append(1)
def run(jobs,timeout):
    for n,_ in jobs: ends[n]=threading.Event()
    with ThreadPoolExecutor(W) as e: list(e.map(lambda j: None if bad else page(*j,timeout),jobs))
    if bad: sys.exit("ошибка")
if MODE=="mux":
    (B/"list.txt").write_text("".join(f"file 'part{i:02}.mp4'\n" for i in range((F+CHUNK-1)//CHUNK)))
    mix=lambda a,b:f"[{a}:a]aresample=48000,aformat=channel_layouts=stereo,asplit[v][k];[{b}:a]aresample=48000,volume=10dB,alimiter=limit=0.8:level=0[m];[m][k]sidechaincompress=threshold=0.04:ratio=4:attack=15:release=350[d];[v][d]amix=2:normalize=0"
    V,S=str(B/"voice.wav"),str(B/"sound.wav"); g=-15-lufs(["-i",V,"-i",S,"-filter_complex",mix(0,1)+",ebur128[a]","-map","[a]","-f","null","-"]); print("усиление",round(g,1))
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","concat","-safe","0","-i",str(B/"list.txt"),"-i",V,"-i",S,"-filter_complex",mix(1,2)+f",volume={g:.2f}dB,alimiter=limit=0.84:level=0[a]",
     "-map","0:v","-map","[a]","-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart","-shortest",sys.argv[3]],check=True); sys.exit()
srv=ThreadingHTTPServer(("127.0.0.1",0),H); threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f"http://127.0.0.1:{srv.server_port}/render.html?"
if MODE in("sheet","test"):
    ts=(sys.argv[3] if len(sys.argv)>3 else ",".join(map(str,range(27)))).split(","); g=[ts[i:i+20] for i in range(0,len(ts),20)]
    for f in B.glob("sheet*.jpg"): f.unlink()
    run([(f"{i:02}",f"m={MODE}&n={i:02}&ts="+",".join(x)) for i,x in enumerate(g)],100)
elif MODE=="list": run([("0","m=list&n=0")],60)
elif MODE=="audio": run([("0","m=audio&n=0")],WAIT)
else:
    ids=[int(x) for x in sys.argv[3].split(",")] if len(sys.argv)>3 else range((F+CHUNK-1)//CHUNK); js=[]
    for i in ids: js.append((f"{i:02}",f"m=video&n={i:02}&a={i*CHUNK}&b={min(F,(i+1)*CHUNK)}"))
    old=page
    def page(n,q,t):
        enc[n]=subprocess.Popen(["ffmpeg","-loglevel","error","-y","-f","image2pipe","-c:v","mjpeg","-r","30","-i","-","-c:v","libx264","-preset","veryfast","-crf","19","-pix_fmt","yuv420p","-vf","scale=out_color_matrix=bt709:out_range=tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-threads","2",str(B/f"part{n}.mp4")],stdin=subprocess.PIPE); old(n,q,t); print("кусок",n,flush=True)
    run(js,WAIT)
print("ok")
