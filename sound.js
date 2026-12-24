// Музыка и эффекты синтезируются здесь же, чужих записей нет. Считается кусками по 60 с и складывается.
async function soundtrack(){const SR=48000,LEN=60,TAIL=8,N=Math.ceil(TOTAL*SR),ML=new Float32Array(N),MR=new Float32Array(N);
const one=async S0=>{const S1=S0+LEN,x=new OfflineAudioContext(2,(LEN+TAIL)*SR,SR),out=x.createGain();out.connect(x.destination);events(x,out,SR,S0,S1);const b=await x.startRendering(),o=S0*SR;for(const[M,c]of[[ML,0],[MR,1]]){const d=b.getChannelData(c);for(let i=0;i<d.length&&o+i<N;i++)M[o+i]+=d[i]}};
const st=[];for(let s=0;s<TOTAL;s+=LEN)st.push(s);await Promise.all([0,1,2,3].map(async()=>{while(st.length)await one(st.shift())}));
const o=new DataView(new ArrayBuffer(44+N*4)),s=(p,t)=>[...t].forEach((c,i)=>o.setUint8(p+i,c.charCodeAt(0)));s(0,'RIFF');o.setUint32(4,36+N*4,true);s(8,'WAVEfmt ');o.setUint32(16,16,true);o.setUint16(20,1,true);o.setUint16(22,2,true);o.setUint32(24,SR,true);o.setUint32(28,SR*4,true);o.setUint16(32,4,true);o.setUint16(34,16,true);s(36,'data');o.setUint32(40,N*4,true);for(let i=0;i<N;i++){o.setInt16(44+i*4,max(-1,min(1,ML[i]*.75))*32767,true);o.setInt16(46+i*4,max(-1,min(1,MR[i]*.75))*32767,true)}return o.buffer}
function events(x,out,SR,S0,S1){
const nb=x.createBuffer(1,SR*2,SR),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=rnd(i)*2-1;
const ir=x.createBuffer(2,SR*1.6,SR);for(const c of[0,1]){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(rnd(i+c*9e5)*2-1)*Math.pow(1-i/d.length,3)}
const rv=x.createConvolver();rv.buffer=ir;const rg=x.createGain();rg.gain.value=.35;rv.connect(rg);rg.connect(out);
const hz=m=>440*Math.pow(2,(m-69)/12),off=t=>t<S0||t>=S1;
function env(t,a,d,v,wet=0,pan=0){const n=x.createGain(),p=x.createStereoPanner();p.pan.value=pan;n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(v,t+a);n.gain.exponentialRampToValueAtTime(.0001,t+a+d);n.connect(p);p.connect(out);if(wet){const w=x.createGain();w.gain.value=wet;p.connect(w);w.connect(rv)}return n}
function osc(t,f0,f1,a,d,v,type='sine',wet=0,pan=0){t=max(0,t);if(off(t))return;t-=S0;const o=x.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(max(1,f1),t+a+d);o.connect(env(t,a,d,v,wet,pan));o.start(t);o.stop(t+a+d+.05)}
function noise(t,f0,f1,q,a,d,v,type='bandpass',wet=0,pan=0){t=max(0,t);if(off(t))return;const r=rnd(t*7);t-=S0;const s=x.createBufferSource(),f=x.createBiquadFilter();s.buffer=nb;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+a+d);s.connect(f);f.connect(env(t,a,d,v,wet,pan));s.start(t,r);s.stop(t+a+d+.05)}
// ровный шум (дождь, река, толпа): края a и b плавные, стыки кусков перекрываются
function bed(a,b,f,q,v,type='bandpass',fa=.6,fb=.6){const s0=max(a,S0),s1=min(b,S1+.08);if(s1-s0<.2)return;const X=.08,s=x.createBufferSource(),l=x.createBiquadFilter(),n=x.createGain(),u=s0-S0,w=s1-S0;s.buffer=nb;s.loop=true;l.type=type;l.frequency.value=f;l.Q.value=q;n.gain.setValueAtTime(0,u);n.gain.linearRampToValueAtTime(v,u+min(s0===a?fa:X,(w-u)/2));n.gain.setValueAtTime(v,w-min(s1===b?fb:X,(w-u)/2));n.gain.linearRampToValueAtTime(0,w);s.connect(l);l.connect(n);n.connect(out);s.start(u,rnd(s0));s.stop(w)}
const pluck=(t,m,v=.1,pan=0)=>{osc(t,hz(m),hz(m),.004,.45,v,'triangle',.4,pan);osc(t,hz(m+12),hz(m+12),.003,.16,v*.35,'sine',0,pan)};
const bass=(t,m,v=.16,d=.35)=>osc(t,hz(m),hz(m),.008,d,v,'triangle');
const pad=(t,ms,d,v=.03)=>ms.forEach((m,i)=>{for(const e of[-.06,.06])osc(t,hz(m+e),hz(m+e),d*.35,d*.75,v,'triangle',.6,(i%3-1)*.4)});
const bell=(t,m,v=.12)=>{[1,2.76,5.4].forEach((k,i)=>osc(t,hz(m)*k,hz(m)*k,.003,2.2/(i+1),v/(i*2+1),'sine',.8))};
const kick=(t,v=.35)=>osc(t,130,42,.003,.2,v),hat=(t,v=.03)=>noise(t,8000,9000,1,.002,.04,v,'highpass'),tick=(t,v=.08)=>{noise(t,3200,2600,9,.001,.03,v*3);osc(t,1900,1500,.001,.025,v)};
const click=t=>{noise(t,2600,1500,3,.001,.05,.9);osc(t,900,300,.001,.06,.35);osc(t+.01,70,34,.005,.9,.5);osc(t+.02,1500,120,.02,.9,.08,'sine',1)};
const whoosh=(t,d=.4,v=.3,pan=0)=>noise(t,300,2600,1.2,d*.6,d*.5,v,'bandpass',.2,pan),rwhoosh=(t,d=.6,v=.3)=>noise(t,3000,240,1.2,d*.85,d*.1,v,'bandpass',.2);
const bounce=(t,v=.3)=>osc(t,210,95,.003,.12,v),boing=t=>{osc(t,170,430,.01,.3,.16,'triangle',.3)},bonk=(t,v=.5)=>{osc(t,420,130,.002,.16,v,'triangle',.3);noise(t,900,400,2,.001,.06,v)};
const horn=(t,d,v=.07)=>{for(const f of[392,494])osc(t,f,f*.99,.02,d,v,'square')},brake=(t,d,v=.13)=>{noise(t,2700,1900,16,.05,d,v*4);osc(t,1750,1150,.05,d,v*.18,'sawtooth')};
const engine=(t,d,v=.14)=>{osc(t,62,88,d*.6,d*.5,v,'sawtooth');noise(t,180,320,1,d*.6,d*.5,v)};
function groove(a,b,v=1,bpm=112,tr=0){const B=60/bpm/2,P=[[60,64,67,72],[55,62,67,71],[57,64,69,72],[53,60,65,69]];for(let i=0,t=a;t<b-.05;i++,t=a+i*B){const c=P[Math.floor(i/8)%4].map(m=>m+tr),k=i%8;pluck(t,c[[0,2,3,2,1,3,2,1][k]]+12,.055*v,k%2?.3:-.3);if(k===0||k===3||k===6)bass(t,c[0]-24,.17*v);if(k%2)hat(t,.022*v);if(k%4===2)noise(t,1800,1500,2,.002,.07,.09*v)}}
// --- HOOK: тревога до щелчка
const ck=A('a8')-.1+1.35;for(let i=0,t=.3;t<ck-.1;i++,t=.3+i*.27){const v=.5+.5*t/ck;bass(t,[38,38,38,41,38,38,36,37][i%8],.15*v,.2);if(i%2===0)tick(t,.07);if(t>A('a3'))kick(t,.24*(i%2?0:1)+.001)}
pad(.2,[50,57,62],6,.018);pad(A('a5'),[50,56,62,65],6,.024);for(const d of[0,.38,.72])bounce(A('a3')+d,.3-.06*d);
for(let i=0;i<4;i++)noise(A('a4')+i*.2,700,500,2,.002,.06,.2);engine(A('a5'),2.9,.16);horn(A('a5')+1.2,.35);horn(A('a5')+1.75,.9,.08);brake(A('a5')+1.9,1,.12);whoosh(A('a6')-.15,.5,.4);noise(A('a7'),1200,700,2,.002,.09,.4);click(ck);
// --- ТИШИНА, затем титр
tick(A('a9')+2.2,.05);tick(A('a9')+3.1,.05);const tc=Z('a9')+2.35;rwhoosh(tc-.6,.7,.35);kick(tc+.15,.7);bell(tc+.15,74,.12);pad(tc,[50,57,62,66],1.7,.03);rwhoosh(A('b1')-.95,.6,.3);
// --- КУХНЯ: лёгкая тема; пауза на «Отличный знак»
groove(A('b1')-.35,A('b10')+.9);bell(A('b3')+.1,88,.05);bell(A('b3')+.25,91,.05);for(let i=0;i<4;i++)noise(A('b4')+.4+i*.2,500,350,2,.002,.06,.16);whoosh(A('b5')-.1,.4,.25,.4);bell(A('b5')+.35,84,.05);
for(let i=0;i<3;i++)osc(A('b5')+2.6+i*.22,300-i*30,240-i*30,.02,.18,.09,'sine',.3);for(let i=0;i<3;i++)osc(A('b8')+.4+i*.5,330+i*70,520+i*90,.01,.14,.08,'triangle',.3);for(let i=0;i<4;i++)osc(A('b10')+.15+i*.09,2400+i*260,2380+i*260,.002,.2,.05,'sine',.4);
osc(A('b11')-.15,180,120,.01,.5,.1,'triangle',.3);for(let i=0;i<5;i++)noise(A('b12')+1.1+i*.17,4200,3200,8,.02,.09,.5);groove(A('b12')-.1,A('b16')-.1,.8);bonk(A('b16')+.95,.12);
whoosh(A('b17')+.05,.35,.45,-.4);const j=A('b19')-.12;for(let i=0;i<4;i++){const h=j+i*1.25+.42*1.25;if(h<A('b21')-.2){whoosh(h-.42,.4,.3,-.4);i===2?noise(h,600,300,1.5,.002,.15,.7):bonk(h,.3);if(i===1)boing(h)}}groove(A('b17')+.4,A('b21')-.1,.75);
const h=A('b21')-.1+.95;osc(A('b21')-.05,900,420,.05,.85,.05,'sine',.3);bonk(h,.7);boing(h+.04);for(let i=0;i<5;i++)osc(h+.2+i*.13,1900+(i%2)*500,2000+(i%2)*500,.01,.12,.035,'sine',.5);
// --- ДВОР
groove(A('c1')-.35,A('c2')-.12);for(let i=0;i<3;i++)bounce(A('c1')-.1+i*.75,.2);['c2','c3','c4','c5'].forEach((k,i)=>{kick(A(k)-.08,.6);noise(A(k)-.08,1500,700,1,.002,.12,.35);bass(A(k)-.08,38+i,.2,.4)});horn(A('c4')+.05,.35);brake(A('c5')-.05,.35);const c6=A('c6')-.08+.36;click(c6);
// перемотка: обратные щипки и свист ленты
const r0=A('c7')-.3,r1=A('c11')-.15;for(let i=0,t=r0;t<r1-.2;i++,t=r0+i*.13){const f=hz([86,81,79,74,72,69,74,79][i%8]);osc(t,f,f,.11,.02,.05,'triangle',.5,sin(i)*.5);if(i%4===0)bass(t,[45,43,41,40][Math.floor(i/8)%4],.12,.3)}noise(r0,900,2600,3,(r1-r0)*.6,(r1-r0)*.4,.13,'bandpass',.3);for(let i=0;i<9;i++)noise(A('c9')+i*.16,900,1500,1.5,.09,.02,.2);osc(A('c10')+.15,300,900,1.2,.1,.05,'sine',.4);osc(A('c10')+1.43,240,520,.004,.12,.35,'sine',.3);bell(A('c11')-.1,86,.07);
// рывок
for(let i=0,t=A('c12')-.1;t<A('c14')-.1;i++,t+=.2){kick(t,.3);bass(t,[40,40,43,41][i%4],.14,.15);noise(t+.1,600,400,2,.002,.05,.18)}const gb=A('c13')-.15+.5;whoosh(gb-.3,.3,.45);noise(gb,1400,500,1.5,.002,.18,.6);
bounce(A('c14')+.4);bounce(A('c14')+.8,.2);const sq=A('c14')-.12+(A('c15')-A('c14')+.75);engine(sq-1.5,2.2,.2);osc(sq,520,60,.004,.28,.5,'triangle',.3);noise(sq,1800,300,1,.002,.3,.8);
// сел на асфальт
const st=A('d4')+1.15;osc(st,420,140,.02,.42,.1,'triangle',.3);bonk(st+.42,.3);
// тёплая тема, на «На каком море?» уходит в минор
const w0=A('d5')-.2,WM=[[53,60,64,69],[55,62,67,71],[52,59,64,67],[57,60,64,69]];for(let i=0;w0+i*1.25<A('d7')-.3;i++){const c=WM[i%4],t=w0+i*1.25;pad(t,c,1.5,.026);for(let k=0;k<4;k++)pluck(t+k*.3125,c[k]+12,.045,k%2?.25:-.25)}

// --- общие приёмы второй части
const W=(id,w,n)=>wd(id,w,n);
const loop=(a,b,P,step,v=1,pl=1)=>{for(let i=0,t=a;t<b-.3;i++,t=a+i*step*4){const c=P[i%P.length];pad(t,c,min(step*4.6,b-t+1),.024*v);if(pl)for(let k=0;k<4;k++)if(t+k*step<b)pluck(t+k*step,c[(k*pl)%c.length]+12,.042*v,k%2?.25:-.25)}};
const WARM=[[53,60,64,69],[55,62,67,71],[52,59,64,67],[57,60,64,69]],SAD=[[45,57,60,64],[41,57,60,65],[43,55,59,62],[40,55,59,64]],NIGHT_=[[48,55,60,64],[45,52,60,64],[41,53,57,60],[43,50,55,59]],COLD=[[38,50,57,60],[36,48,55,58],[34,46,53,57],[33,45,52,57]];
const spark=t=>{bell(t,93,.06);bell(t+.14,88,.035)};
const sway=(t,n=4)=>{for(let i=0;i<n;i++)osc(t+i*.13,1900+(i%2)*500,2000+(i%2)*500,.01,.12,.035,'sine',.5)};
const crash=t=>{for(let i=0;i<7;i++){noise(t+rnd(i+t)*.12,3600+i*500,2400+i*300,6,.001,.09,.5);osc(t+i*.03,2100+i*310,1900+i*280,.001,.16,.05,'sine',.3)}};
const splat=t=>{noise(t,700,180,1,.002,.22,.9);osc(t,160,60,.002,.18,.35)};
const thunder=(t,v=1)=>{noise(t,900,120,.6,.01,.35,.8*v,'lowpass',.5);noise(t+.15,220,50,.6,.25,2.6,1.3*v,'lowpass',.6);osc(t+.1,60,32,.1,2,.35*v)};
const crack=(t,v=1)=>{for(let i=0;i<4;i++)noise(t+i*.055+rnd(i+t)*.03,2200-i*300,700,3,.001,.06,.9*v);osc(t,190,70,.002,.14,.4*v,'triangle')};
const creak=(t,d=.5,v=1)=>osc(t,240,390,d*.6,d*.4,.05*v,'sawtooth',.3),splash=(t,v=1)=>{noise(t,500,1700,.8,.05,.9,.8*v,'bandpass',.3);osc(t,120,45,.01,.35,.3*v)};
const knock=(t,v=.5,pan=0)=>{osc(t,170,95,.002,.1,v,'triangle',.4,pan);noise(t,480,300,2,.001,.05,v,'bandpass',.3,pan)};
const steps=(a,b,dt=.42,v=.12)=>{for(let t=a;t<b;t+=dt)noise(t,520,300,2,.002,.06,v)};
const heart=(a,b,dt=.86,v=.3)=>{for(let t=a;t<b;t+=dt){osc(t,64,42,.005,.16,v);osc(t+.22,58,40,.005,.14,v*.7)}};
const page=t=>noise(t,1800,4200,1,.12,.16,.22,'bandpass',.1);
const cheer=(a,b,v)=>{bed(a,b,1100,.7,v,'bandpass',.25,.9);bed(a,b,2300,1,v*.5,'bandpass',.4,.9)};
const drums=(a,b,v=1,bpm=132)=>{const B=60/bpm/2;for(let i=0,t=a;t<b-.05;i++,t=a+i*B){const k=i%8;if(k===0||k===3||k===4)kick(t,.3*v);if(k===2||k===6)noise(t,1900,1500,1.4,.002,.1,.22*v);hat(t,.03*v);bass(t,[38,38,41,38,43,38,41,36][k]+(Math.floor(i/16)%2?3:0),.13*v,.18)}};
const C=t=>{click(t);noise(t+.06,2600,500,1.4,.16,.05,.16,'bandpass',.3)};
// все щелчки: там же, где кадр вспыхивает
C(W('e3','Щелчок'));
const CL=[W('f3','Щелчок'),W('f4','Щелчок'),W('l8','Щелчок'),W('n5','Щелчок'),W('n6','Щелчок'),W('n7','Щелчок'),W('n11','Щелчок',1),W('n11','Щелчок',2),A('e15')+.12,W('e5','Щелчок'),A('g8')+.25,A('i5')+.25,A('j3')+.25,A('k4')+.25,A('g13')+.5,W('y3','Щелчок')];CL.forEach(C);[0,1,2].forEach(i=>C(A('y7')+(Z('y7')-A('y7'))*i/3+.08));
// --- e: опыты
pad(Z('d9')+.6,[41,53,57,60],3.5,.018);loop(A('e1')-.3,A('e3'),NIGHT_,.42,.7);
[W('e3','Дзынь'),W('e5','Дзынь')].forEach(crash);whoosh(A('e2')+.3,.4,.2);groove(A('e4')-.1,A('e10')+.1,.7,104,-2);bonk(A('e7')-.15,.1);
groove(A('e11')-.3,A('e13')+2,.7,104,-2);for(let i=0;i<8;i++)tick(W('e11','Время')+i*.3,.05);
osc(A('e14')+.6,300,190,.05,.4,.08,'triangle',.3);splat(Z('e14')-.15);whoosh(A('e16')+1.1,.4,.25);splat(Z('e16')-.1);
[.35,.9,1.3].forEach(d=>tick(A('e17')+d,.13));for(let i=0;i<9;i++)tick(A('e18')+.3+i*.33,.045);splat(A('e19')+.25);
for(const w of['Мама','На тебя','Снова'])osc(W('e20',w),w==='На тебя'?330:262,w==='На тебя'?320:255,.01,.25,.07,'triangle',.3);osc(W('e21','Прямо'),1500,1480,.002,.3,.06,'sine',.4);groove(A('e22')-.1,A('f1'),.7,104,-2);
// --- f, g, h, i, j: лёгкая музыка с паузами на шутках
groove(A('f1')-.2,A('f7')-.05,.75);bonk(A('f3')+.4,.12);[A('f4'),A('f5'),A('f6')+.4].forEach(t=>whoosh(t,.25,.18));for(let i=0;i<4;i++)noise(A('f7')+.5+i*.2,1200,700,3,.01,.07,.3);osc(A('f7')+.9,520,330,.08,.4,.05,'sawtooth',.3);
pad(A('f8')-.1,[53,57,60,64],4,.03);spark(W('f8','загорается'));groove(A('f9')-.05,A('f10')-.1,.8,120,2);[0,.1,.2,.3].forEach((d,i)=>osc(W('f9','Прокачка')+d,[523,659,784,1047][i],[523,659,784,1047][i],.004,.18,.05,'square',.3));pad(A('f10'),[38,50,53,56],4,.03);bass(A('f10')+.1,38,.25,1.6);
loop(A('g1')-.2,A('g5')-.2,NIGHT_,.5,.9);[0,1,2].forEach(i=>knock(W('g1','Три')+i*.27,.5,-.4));[0,1].forEach(i=>knock(Z('g2')+.02+i*.27-.35,.5,.4));
groove(A('g5')-.1,A('g7')+.9,.8);bonk(Z('g7')-.35,.7);boing(Z('g7')-.3);sway(Z('g7'));whoosh(A('g9')+.4,.4,.35,-.3);noise(A('g10')+.55,600,300,1.5,.002,.12,.7);groove(A('g12')-.2,A('g13')+.3,.85,120);['подушку','мандарин','половник','кота'].forEach(w=>{whoosh(W('g12',w)-.25,.25,.3);noise(W('g12',w)+.08,650,300,1.5,.002,.1,.5)});osc(W('g13','Кот был'),620,360,.05,.5,.07,'sawtooth',.3);noise(W('g13','Кот был')+.1,3000,2200,2,.05,.3,.25);
loop(A('h1')-.2,A('h4')-.3,WARM,.31,1);page(W('h2','тетрадь')+.6);page(A('h3')-.1);boing(W('h3','огромный'));groove(A('h5')+.1,A('h7')+.6,.7);loop(A('h7')+.8,A('h9')-.2,NIGHT_,.42,.8);noise(A('h8')+.5,650,300,1.5,.002,.1,.4);groove(A('h9')-.1,A('h10')-.1,.7);bell(W('h9','подпишись')+.2,86,.09);for(let i=0;i<5;i++)tick(W('h9','Через')+i*.4,.06);pad(A('h10'),[38,50,53,57],3.4,.028);
[0,.18,.36,.54].forEach(d=>bell(A('i1')-.2+d,96,.035));groove(A('i2')-.1,A('i4')-.1,.55,108,-3);osc(W('i4','два'),200,120,.01,.5,.12,'triangle',.3);groove(A('i6')-.05,A('i11')+.2,.6,108,-3);osc(A('i11')+1.5,330,660,.02,.3,.05,'triangle',.3);
groove(A('j1')-.1,W('j1','Никто')-.05,.6);for(let i=0;i<9;i++)osc(W('j1','Никто')+.4+i*.31,3900,3700,.03,.07,.018,'sine',.6);noise(A('j2')+.6,5200,4200,1,.5,1.2,.05,'highpass');groove(A('j4')-.05,A('j7')-.1,.85,120,2);['падающие','Угадыв','Увор'].forEach((w,i)=>i===1?bell(W('j5',w)+.3,88,.05):whoosh(W('j5',w),.35,.3));splash(W('j5','Увор')+.9,.2);osc(W('j7','робот'),180,180,.01,.12,.04,'square',.3);osc(W('j7','робот')+.16,240,240,.01,.12,.04,'square',.3);groove(A('j7')+3.1,A('k1')-.1,.6,120,2);
// --- k: мороженое
loop(A('k1')-.15,W('k2','шарик'),WARM,.31,.9);osc(W('k2','падает'),700,220,.02,.3,.08,'sine',.3);splat(Z('k2')-.35);pad(A('k3'),[45,57,60,64],4,.03);loop(A('k5')-.1,A('k7')+1.6,WARM,.31,1);spark(W('k7','загорается')+.2);pad(A('k8'),[38,50,57,60],4.4,.03);
// --- l: мост и дядя Гена
bed(A('l1')-.2,A('m1')-.2,500,.5,.022,'lowpass',1,1);loop(A('l1')-.1,A('l3')-.1,NIGHT_,.4,.7);[0,.9].forEach(d=>creak(W('l1','Доски')+d,.6,1));for(let i=0;i<3;i++)osc(Z('l1')-.3+i*.17,420,360,.03,.1,.05,'sine',.3);
const rod=(a,b,v=.8)=>{const B=.27,P=[48,55,52,55,47,55,50,55];for(let i=0,t=a;t<b;i++,t=a+i*B){bass(t,P[i%8]-(i%2?0:12),.13*v,.18);if(i%2)pluck(t,P[i%8]+12,.05*v)}};
rod(A('l3')-.1,A('l5')-.05);rod(A('l6')-.1,W('l7','тянет'));for(let i=0;i<8;i++)osc(W('l7','тянет')+i*.13,300+i*28,320+i*28,.01,.08,.05,'sawtooth');splash(W('l7','вытаск'),.5);osc(Z('l7')-.2,240,120,.01,.5,.1,'triangle',.3);splash(A('l9')+.3,.5);osc(Z('l9')-.2,240,110,.01,.6,.12,'triangle',.3);bell(A('l10')+.1,79,.06);rod(W('l10','сильнее'),A('m1')-.3,.6);
// --- m: «Очень смешно, Тим»
loop(A('m1')-.1,A('m3')-.1,NIGHT_,.42,.8);bed(W('m3','Море'),A('m4')-.3,900,.5,.03,'bandpass',.8,.8);pad(A('m4')-.1,[45,52,59,60],4.6,.026);osc(A('m4')+.3,1200,300,.6,.5,.025,'sine',.8);loop(A('m7')-.1,Z('m7')+.2,NIGHT_,.42,.6);
[0,1,2].forEach(i=>knock(W('m8','Три')+i*.27,.42,-.4));pad(A('m9')-.4,[36,48,55,59],5,.022);[0,1,2].forEach(i=>knock(A('m10')+.45+i*.27,.18,-.4));
// --- n: финал турнира
cheer(A('n1')-.3,A('n14')-.1,.028);drums(A('n1')-.2,A('n2')+3.4,.55);osc(W('n1','скамейка'),260,130,.01,.5,.1,'triangle',.3);for(const d of[0,.16])noise(Z('n2')-.4+d,3300,3400,20,.02,.13,.8);bass(A('n3')+.7,31,.35,1);kick(A('n3')+.7,.5);drums(A('n4')-.05,A('n7')-.1,.8);whoosh(A('n5')+.1,.4,.25);noise(W('n5','Мимо'),500,300,3,.002,.12,.4);noise(W('n5','Попал')+.1,3000,1800,1,.01,.18,.4);['Пас','Перехв'].forEach(w=>bounce(W('n6',w)+.1,.35));for(let i=0;i<4;i++)kick(A('n7')+i*.24,.35+i*.08);splat(W('n7','Ты лежишь'));bonk(W('n8','шкаф'),.6);noise(W('n8','шкаф'),300,100,1,.002,.3,.9);sway(Z('n8')-.2);
drums(A('n9')-.05,A('n10')+.6,.8,140);for(let i=0;i<8;i++)bell(A('n9')+.2+i*.28,84+[0,2,4,7,9,12,14,16][i],.028);
heart(A('n10')+.8,A('n13')+1.4,.8,.32);whoosh(W('n10','бросаешь'),.5,.22);[0,1,2].forEach(i=>noise(W('n11','Мимо',i+1)+.12,420,260,3,.002,.14,.5));for(let i=0;i<6;i++)whoosh(A('n12')+.2+i*.5,.3,.16,i%2?.4:-.4);
const bz=W('n13','падает')+.35;noise(bz,3000,1600,1,.01,.25,.7);osc(bz+.1,196,194,.02,1.1,.09,'sawtooth');osc(bz+.1,247,245,.02,1.1,.07,'sawtooth');cheer(A('n14')-.15,A('n17')+.2,.085);drums(A('n14')-.1,A('n15')+.1,.85,140);loop(A('n15')-.05,A('n17')-.15,WARM,.31,1.1);splat(A('n16')+.5);
// музыка сходит на нет: он её не узнаёт
bed(A('n17')+.1,A('n20'),900,.7,.02,'bandpass',.4,1.6);pad(A('n17')+.2,[45,52,59,60],4.4,.022);osc(A('n20')+.75,110,52,.02,2.2,.22,'sine',.6);
// --- o, p, q: чужая девочка, часы и чеки
cheer(A('o1')-.1,Z('o1')+.6,.03);loop(A('o2')-.4,A('o4')-.2,SAD,.62,.8,1);steps(A('o2')+.6,Z('o2'),.46,.09);[W('o2','До подъезда'),W('o2','До квартиры')].forEach(t=>noise(t-.05,300,140,1,.002,.18,.4));splash(W('o3','Моет')+.2,.12);creak(W('o3','Открывает')+.3,.4,.6);for(let i=0;i<4;i++)noise(A('o6')+1.4+i*.24,1700,900,3,.005,.06,.2);
pad(A('o9')-.2,SAD[0],4.5,.022);for(let i=0;i<6;i++)tick(A('o9')+.2+i*.62,.045);rod(A('o11')-.1,A('o13')-.1,.5);['в шкаф','Под диван','За штору'].forEach(w=>whoosh(W('o11',w)-.1,.3,.2));osc(W('o13','носок'),520,780,.02,.2,.06,'triangle',.3);loop(A('o14')+.3,A('p4')-.3,SAD,.62,.9,2);
osc(W('p1','сапоги'),440,440,.01,.6,.03,'sine',.8);bed(A('p4')-.4,A('q1'),110,1,.05,'lowpass',2,2);pad(A('p4')-.1,COLD[0],5,.03);for(let i=0;i<10;i++)bell(W('p4','Сорок')-.6+i*.17,81+[0,3,7,10,12,15,19,22,24,27][i],.02);spark(A('p5')+.7);bed(A('p6')+.2,A('p8')-.1,900,.5,.05,'bandpass',1,.8);loop(A('p6')+.2,A('p8')-.1,WARM,.36,.8);spark(A('p8')+.6);loop(A('p8')+.8,A('p13')-.1,[[53,60,65,69],[52,60,64,67]],.5,.85);spark(A('p13')+.5);loop(A('p13')+.8,A('p15')-.2,WARM,.42,.75);pad(A('p15')-.1,COLD[1],4,.03);pad(A('p16')+.8,COLD[2],4.2,.03);
osc(A('p17')-.2,50,46,.4,1.6,.25,'sine',.4);const ch=W('p18','Это чеки');kick(ch,.7);bell(ch,62,.16);for(let i=0;i<10;i++)noise(ch+.1+i*.07,2600,2200,8,.002,.04,.3);
loop(A('q1')-.2,A('q3')-.1,COLD,.68,.95,1);for(let i=0;i<5;i++)rwhoosh(A('q1')+.6+i*.85,.7,.12);[W('q2','Табл'),W('q2','Пароль')].forEach(t=>bell(t+.2,84,.045));osc(W('q2','А сестры'),220,82,.02,1.6,.16,'sine',.7);loop(A('q3')-.1,A('q4')-.2,SAD,.62,.8);pad(A('q4')-.1,COLD[0],5,.026);for(let i=0;i<8;i++)osc(W('q4','А потом')+i*.25,1700-i*130,1600-i*130,.02,.4,.018,'sine',1);pad(A('q5'),COLD[3],3.4,.028);loop(A('q6'),Z('q7')+.4,[[45,57,60,64],[48,55,60,64],[43,55,59,62],[48,55,60,64]],.42,.8);
// --- r: план с рисом
for(let i=0;i<7;i++)noise(A('r1')+.1+i*.13,3000,2600,8,.002,.05,.25);groove(W('r1','Крутишь'),A('r5')+1.6,.55,100,-3);noise(W('r1','Лёва')+1,4000,3000,1,.05,.4,.2);for(let i=0;i<7;i++)noise(A('r5')+.2+i*.26,1500,800,4,.002,.06,.5);[0,1,2].forEach(i=>osc(A('r6')+1.7+i*.16,500+i*140,560+i*140,.01,.12,.06,'triangle',.3));groove(A('r7')-.1,A('r10')+.9,.5,100,-3);loop(A('r11')-.3,A('s1')-.3,SAD,.62,.85,1);
// --- s: ужин. Музыка тает и на «на часы» пропадает совсем
rod(A('s1')-.1,A('s3')-.2,.45);for(const d of[0,.7,1.6])osc(A('s2')+2+d,2300,2250,.001,.18,.025,'sine',.4);pad(A('s5')+.4,[48,55,60,64],3,.024);osc(A('s6')+1.1,98,49,.02,1.6,.22,'sine',.5);pad(A('s7'),COLD[0],5.4,.024);whoosh(A('s9')-.05,.7,.24,.3);osc(W('s9','останав'),300,90,.05,.9,.08,'sine',.6);noise(W('s10','ударяется')+.2,420,200,2,.002,.12,.6);for(let i=0;i<6;i++)noise(W('s10','катится')+i*.13,300,250,3,.01,.07,.2-.025*i);
pad(A('s12')-.1,COLD[1],4.6,.022);pad(A('s13')+1.9,COLD[2],4.6,.024);pad(A('s16')-.2,COLD[3],6,.026);loop(A('s18')-.1,A('s20'),SAD,.7,.8,1);heart(A('s20')-.1,A('s22')-.05,.72,.26);osc(A('s21')+.3,90,180,1.4,.3,.09,'sawtooth',.4);kick(A('s22'),.6);
for(let i=0;i<5;i++)tick(W('s23','тикают')+i*.75,.13);noise(W('s24','задвигает'),260,200,3,.25,.3,.3);steps(W('s24','уходит'),Z('s24')+1,.45,.08);heart(A('s25'),A('s26')+.4,.95,.26);osc(A('s25')+.2,300,700,3,.3,.016,'sine',1);
// --- t: тетрадь
[0,1,2].forEach(i=>knock(W('t1','Стучишь')+i*.25,.42));pad(W('t1','Тишина'),SAD[0],5,.022);loop(A('t3')-.2,A('t5')+2.8,[[53,60,64,69],[52,60,64,67],[50,57,60,65],[55,59,62,67]],.44,1,1);page(A('t3')+.3);osc(A('t5')+1.6,140,70,.02,1.4,.1,'sine',.5);[W('t6','Коза'),W('t6','Кот'),A('t7')-.1,A('t8')+.4,A('t8')+1.3,A('t8')+2.1,A('t9')-.15].forEach(page);loop(A('t6')-.1,A('t9')-.2,WARM,.44,.95,1);[0,1,2].forEach(i=>knock(W('t7','три')+i*.22,.16));[0,1].forEach(i=>knock(W('t7','ещё')+i*.22,.16,.4));
pad(A('t9')-.1,COLD[0],5,.03);['Дом','Старый','Рынок'].forEach((w,i)=>bass(W('t9',w),[45,43,41][i],.24,.9));pad(A('t10')-.1,COLD[1],3.4,.032);loop(A('t11')-.1,A('t12')-.2,SAD,.7,.9,1);
const RA=A('t12')-.3;bed(RA,A('t14')-.1,3600,.4,.03,'bandpass',.6,.4);pad(A('t12'),COLD[0],4.6,.03);osc(A('t13')-.1,880,860,.02,1.4,.03,'sine',1);
// --- u: мост. Дождь, река, пульс
thunder(A('t14')+.45);bed(A('t14'),A('v10')+.5,5200,.4,.05,'bandpass',.8,.7);bed(A('u1')-.1,A('v10')+.3,190,.5,.07,'lowpass',.6,.6);
const run2=(a,b,v=1,B=.2)=>{for(let i=0,t=a;t<b-.05;i++,t=a+i*B){bass(t,[38,38,45,38,41,38,45,44][i%8],.17*v,.16);if(i%4===0)kick(t,.34*v);if(i%4===2)noise(t,1500,1000,1.2,.002,.08,.17*v);if(i%16===0)pad(t,[50,57,62,65].map(m=>m-(Math.floor(i/16)%2?2:0)),B*17,.024*v)}};
run2(A('t15')-.15,A('u2')-.1,1);steps(A('t15'),A('u1'),.2,.13);pad(A('u2')-.1,COLD[0],6.6,.036);heart(A('u2'),A('u4'),.8,.24);thunder(A('u3')+2.4,.55);run2(A('u4')-.1,A('u6')-.1,.75,.25);[W('u4','Доски'),W('u4','под тобой'),W('u4','кричат')].forEach((t,i)=>creak(t,.6,1.5+i*.5));osc(A('u7')+.6,160,60,.02,.9,.15,'sine',.5);
crack(W('u8','трескаются')-.1,1);crack(W('u8','трескаются')+.3,1);crack(A('u9'),1.2);splash(A('u9')+1.6,.6);thunder(Z('u9')+.1,.6);run2(W('u9','Майя'),A('u11')-.1,.65);creak(W('u9','медленно'),1.2,2);noise(Z('u10')-.35,900,300,2,.002,.12,.7);osc(Z('u10')-.35,160,70,.002,.3,.4);osc(A('u11'),1400,900,.1,.7,.03,'sawtooth',.3);
heart(A('u12')-.1,A('u19')-.1,1.02,.3);pad(A('u12')-.1,COLD[2],5,.03);for(let i=0;i<8;i++)osc(W('u13','Десять')+i*.13,hz([86,81,79,74,72,69,74,79][i]),hz([86,81,79,74,72,69,74,79][i]),.11,.02,.05,'triangle',.7);osc(A('u14'),400,1600,.9,.1,.03,'sine',.8);
loop(W('u15','Часы'),A('u17')-.2,[[53,60,64,69],[52,60,64,67],[50,57,60,65],[55,59,62,67]],.5,.9,1);pad(A('u17')-.1,COLD[1],6.2,.03);for(let i=0;i<10;i++)tick(W('u17','И потратишь')-1.3+i*.42,.09);osc(A('u18')+.1,196,98,.05,1.4,.1,'sine',.8);pad(A('u19')-.1,[43,55,59,62],3.8,.036);
crack(A('u20'),1.4);creak(A('u20')+.7,1.3,2.4);run2(A('u21')-.1,A('u22')-.1,.8);loop(W('u22','Море')-.3,A('u23')-.1,WARM,.42,.95,1);[W('u22','Море'),W('u22','Больница'),W('u22','Маленький')].forEach(spark);pad(A('u23')-.1,SAD[1],4,.03);const un=W('u25','расстёг')+.3;noise(un,2600,1500,4,.001,.07,.7);osc(un,1200,500,.001,.08,.2);
osc(A('u26')+.1,1400,260,1.3,.5,.05,'sine',1);splash(W('u26','чёрная')-.1,.7);for(let i=0;i<6;i++)bell(W('u26','гасит')+i*.16,88-i*5,.03);osc(Z('u26')-.2,55,38,.1,2,.22,'sine',.5);
// --- v: прыжок. Музыки почти нет, на «Поймал» возвращается тёплая тема
heart(A('v1'),A('v6')+3.6,1,.26);pad(A('v1')-.1,[45,52,57,60],5,.02);pad(A('v4')-.1,[41,53,57,60],4.6,.026);osc(A('v6')+2.4,110,330,1.8,.2,.05,'sawtooth',.5);creak(A('v6')+.8,1,1.6);whoosh(A('v7')+.1,1,.5);thunder(A('v7')+.7,.5);
osc(A('v8')-.2,880,870,.6,4,.016,'sine',1);[['ботинка',57],['половника',60],['кота',64]].forEach(([w,m])=>pluck(W('v8',w),m+12,.07));bed(A('v9')-.2,A('v10')+.4,900,.6,.015);osc(A('v10')+.9,1320,1310,.8,1.6,.014,'sine',1);bell(W('v10','Жёлтый'),81,.06);
const cg=A('v11')+.05;kick(cg,.75);noise(cg,700,250,1.2,.002,.2,.8);bell(cg+.1,81,.12);bell(cg+.1,69,.1);bed(A('v11')+.2,A('w1')-.1,4200,.35,.035,'bandpass',1.4,.5);loop(A('v12')-.1,A('w1')-.2,[[53,60,64,69],[55,59,62,67],[52,59,64,67],[57,60,64,69]],.46,1.15,1);[A('v13')+.5].forEach(t=>noise(t,300,150,1,.002,.25,.7));
// --- w: берег
bed(A('w1')-.1,A('x1')-.2,4200,.35,.028,'bandpass',.5,1.2);crack(A('w1')+.3,1);splash(A('w1')+1.1,1);loop(A('w2')-.2,A('w3')+3.4,WARM,.36,1);osc(W('w3','отрицает'),440,330,.05,.3,.05,'triangle',.3);rod(A('w4')+.1,Z('w4')+.3,.45);loop(A('w5')-.1,A('w8')-.1,SAD,.62,.75,1);noise(W('w8','Вытирает')+.3,700,500,2,.05,.25,.25);loop(A('w9')-.1,A('x1')-.4,WARM,.42,1,1);page(A('w10')+.4);
// --- x: кухня, сорок восьмое, новые часы
loop(A('x1')-.3,A('x3')-.1,WARM,.36,1.05,1);boing(A('x4')+.9);loop(A('x5')+.9,A('x8')-.4,[[53,60,64,69],[55,62,67,71],[57,60,64,69],[55,62,67,71]],.36,1.1,1);spark(W('x6','Сорок')+.2);bell(W('x6','Сорок')+.6,81,.08);
[0,1,2].forEach(i=>knock(W('x8','Три')+i*.27,.5,-.4));pad(A('x8')-.1,NIGHT_[0],4.4,.028);[0,1].forEach(i=>knock(W('x9','два')+i*.27,.5,.4));pad(A('x9')+.2,[53,60,64,69],3.6,.03);
groove(A('x10')-.2,A('x13')-.05,.85);osc(A('x11')+.7,520,780,.02,.2,.06,'triangle',.3);whoosh(Z('x13')+.05,.45,.25,-.4);bonk(A('x14')+.35,.8);boing(A('x14')+.4);sway(A('x14')+.6,6);
// --- y: дядя Гена нашёл часы
bed(A('y1')-.3,Z('y9')+.6,500,.5,.022,'lowpass',.6,.8);rod(A('y1')-.1,W('y1','Это сапог'));for(let i=0;i<8;i++)osc(W('y1','тянет')+i*.13,300+i*28,320+i*28,.01,.08,.05,'sawtooth');splash(W('y1','Это сапог')-.15,.5);osc(W('y1','Это сапог')+.4,240,120,.01,.5,.1,'triangle',.3);spark(A('y2')+.3);pad(A('y2'),COLD[0],2,.03);splash(W('y3','Сапог'),.4);rod(A('y5')-.1,A('y7')-.1,.7);pad(A('y8')-.1,COLD[3],3,.024);osc(Z('y9')-.1,260,120,.01,.6,.13,'triangle',.3);
const te=min(Z('y9')+.75,TOTAL-3);kick(te,.7);bell(te,74,.12);bell(te+.25,81,.07);pad(te,[38,50,57,62,65],2.4,.03);for(let i=0;i<5;i++)tick(te+.6+i*.4,.05)}
