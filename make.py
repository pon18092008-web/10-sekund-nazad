"""python3 make.py sheet [t1,t2] | audio | video | mux"""
import json,os,re,shutil,subprocess,sys,tempfile,threading
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlparse,parse_qs
D=os.path.dirname(os.path.abspath(__file__));os.chdir(D);CH=os.environ.get('CHROME','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
os.makedirs('out',exist_ok=True);L_=json.load(open('lines.json'));FPS=25;F=int(L_['total']*FPS);enc={};ev={};bad=[];RG=os.environ.get('RANGES','')
if os.environ.get('LIM'):F=int(os.environ['LIM'])
if RG:F=sum(int(b)-int(a) for a,b in(x.split('-') for x in RG.split('_')))
class H(SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a):pass
    def do_POST(s):
        d=s.rfile.read(int(s.headers.get('Content-Length',0)));u=urlparse(s.path);n=parse_qs(u.query).get('n',[''])[0]
        if u.path=='/log':print('JS',d.decode()[:500]);bad.append(1);[e.set() for e in ev.values()]
        elif u.path=='/log2':print(d.decode())
        elif u.path=='/save':open('out/'+n,'wb').write(d);n in ev and ev[n].set()
        elif u.path=='/frame':enc[n].stdin.write(d)
        elif u.path=='/end':enc[n].stdin.close();enc[n].wait();ev[n].set()
        s.send_response(200);s.send_header('Content-Length','0');s.end_headers()
srv=ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
def page(n,q,t=500):
    ev[n]=threading.Event();d=tempfile.mkdtemp();p=subprocess.Popen([CH,'--headless=new',*(['--no-sandbox'] if os.environ.get('CI') else []),f'--user-data-dir={d}','--no-first-run','--enable-unsafe-swiftshader',*os.environ.get('CHROME_ARGS','').split(),'--ignore-gpu-blocklist','--disable-extensions','--disable-background-timer-throttling',f'http://127.0.0.1:{srv.server_port}/render.html?n={n}&{q}'],stdout=-3,stderr=-3)
    if not ev[n].wait(t):bad.append(n);print('не дождался',n)
    if bad:import time;time.sleep(1)
    p.terminate();p.wait();shutil.rmtree(d,ignore_errors=True)
m=sys.argv[1]
def video(only=None,N=4):
    o=int(RG.split('-')[0]) if RG and '_' not in RG else 0;c=[o+F*i//N for i in range(N+1)]   # один диапазон RANGES: рисуем именно его кадры
    def one(i):
        n=f'p{i}';enc[n]=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','2',f'out/{n}.mp4'],stdin=-1);page(n,f'm=video&a={c[i]}&b={c[i+1]}&r={RG}&fps={FPS}',int(os.environ.get('WAIT',120+(c[i+1]-c[i])*.7)));enc[n].poll() is None and(enc[n].kill(),enc[n].wait())
    with ThreadPoolExecutor(N) as e:list(e.map(one,range(N) if only is None else [only]))
    open('out/list.txt','w').write(''.join(f"file 'p{i}.mp4'\n" for i in range(N)))
if m=='sheet':
    q='&ts='+sys.argv[2] if len(sys.argv)>2 else ''
    if q:page(sys.argv[3] if len(sys.argv)>3 else 'sheet.jpg','m=sheet'+q,200)
    else:
        with ThreadPoolExecutor(4) as e:list(e.map(lambda i:page(f'sheet{i}.jpg',f'm=sheet&i={i}',200),range(int(os.environ.get("A",1)),int(os.environ.get("B",12)))))
if m in('bench','prof'):page('bench','m='+m+'&ts='+sys.argv[2],300)
if m=='holes':page('h'+sys.argv[3],'m=holes&ts='+sys.argv[2],540)
if m=='list':page('shots.json','m=list',120)
if m=='audio':page('music.wav','m=audio&nm=1',900)
if m=='video':
    with ThreadPoolExecutor(2) as e:list(e.map(lambda f:f(),[video,lambda:page('sound.wav','m=audio',300)]))
if m=='part':video(int(sys.argv[2]),int(sys.argv[3]))
if m=='share':
    k,K,N=map(int,sys.argv[2:5])
    for i in range(k,N,K):
        if os.path.exists(f'out/ok{i}'):continue
        for t in (1,2):
            bad.clear();video(i,N)
            if not bad:open(f'out/ok{i}','w').close();break
        else:print('кусок не получился',i);sys.exit(1)
if m=='mux':
    rs=[(int(a)/FPS,int(b)/FPS) for a,b in(x.split('-') for x in RG.split('_'))] if RG else [(0,F/FPS)]
    fc=''.join(f'[1]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=in:d=0.08,afade=out:st={b-a-.25}:d=0.25[a{i}];' for i,(a,b) in enumerate(rs))+''.join(f'[a{i}]' for i in range(len(rs)))+f'concat={len(rs)}:v=0:a=1[a]'
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','out/list.txt','-i','out/mix.flac','-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','out/film.mp4'],check=True)
if bad:import time;time.sleep(1)
sys.exit(1 if bad else 0)
