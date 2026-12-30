// Музыка и эффекты синтезируются здесь же, чужих записей нет. Считается кусками по 60 с и складывается.
// NM: без синтезированной музыки, её место занимает score.py (мелодии VoiceGen)
const NM=new URLSearchParams(location.search).get("nm")==="1";
async function soundtrack(){const SR=48000,LEN=60,TAIL=8,N=Math.ceil(TOTAL*SR),ML=new Float32Array(N),MR=new Float32Array(N);
const one=async S0=>{const S1=S0+LEN,x=new OfflineAudioContext(2,(LEN+TAIL)*SR,SR),out=x.createGain();out.connect(x.destination);events(x,out,SR,S0,S1);const b=await x.startRendering(),o=S0*SR;for(const[M,c]of[[ML,0],[MR,1]]){const d=b.getChannelData(c);for(let i=0;i<d.length&&o+i<N;i++)M[o+i]+=d[i]}};
const st=[];for(let s=0;s<TOTAL;s+=LEN)st.push(s);await Promise.all([0,1,2,3].map(async()=>{while(st.length)await one(st.shift())}));
const o=new DataView(new ArrayBuffer(44+N*4)),s=(p,t)=>[...t].forEach((c,i)=>o.setUint8(p+i,c.charCodeAt(0)));s(0,'RIFF');o.setUint32(4,36+N*4,true);s(8,'WAVEfmt ');o.setUint32(16,16,true);o.setUint16(20,1,true);o.setUint16(22,2,true);o.setUint32(24,SR,true);o.setUint32(28,SR*4,true);o.setUint16(32,4,true);o.setUint16(34,16,true);s(36,'data');o.setUint32(40,N*4,true);for(let i=0;i<N;i++){o.setInt16(44+i*4,max(-1,min(1,ML[i]*.75))*32767,true);o.setInt16(46+i*4,max(-1,min(1,MR[i]*.75))*32767,true)}return o.buffer}
function events(x,out,SR,S0,S1){
const nb=x.createBuffer(1,SR*2,SR),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=rnd(i)*2-1;
const ir=x.createBuffer(2,SR*1.6,SR);for(const c of[0,1]){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(rnd(i+c*9e5)*2-1)*Math.pow(1-i/d.length,3)}
const rv=x.createConvolver();rv.buffer=ir;const rg=x.createGain();rg.gain.value=.35;rv.connect(rg);rg.connect(out);
const hz=m=>440*Math.pow(2,(m-69)/12),off=t=>t<S0||t>=S1;
// звуки VoiceGen: здесь только список «что и когда», накладывает mix.py
const fx=(n,t,g,len=0,k='')=>{if(S0===0&&g>.012)(window.FXL??=[]).push([n,+t.toFixed(3),+g.toFixed(3),+len.toFixed(3),k])},rum=(t,len,g=.13)=>fx('rummage',t,g,len,'loop');
function env(t,a,d,v,wet=0,pan=0){const n=x.createGain(),p=x.createStereoPanner();p.pan.value=pan;n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(v,t+a);n.gain.exponentialRampToValueAtTime(.0001,t+a+d);n.connect(p);p.connect(out);if(wet){const w=x.createGain();w.gain.value=wet;p.connect(w);w.connect(rv)}return n}
function osc(t,f0,f1,a,d,v,type='sine',wet=0,pan=0){t=max(0,t);if(off(t))return;t-=S0;const o=x.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(max(1,f1),t+a+d);o.connect(env(t,a,d,v,wet,pan));o.start(t);o.stop(t+a+d+.05)}
function noise(t,f0,f1,q,a,d,v,type='bandpass',wet=0,pan=0){t=max(0,t);if(off(t))return;const r=rnd(t*7);t-=S0;const s=x.createBufferSource(),f=x.createBiquadFilter();s.buffer=nb;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+a+d);s.connect(f);f.connect(env(t,a,d,v,wet,pan));s.start(t,r);s.stop(t+a+d+.05)}
// ровный шум (дождь, река, толпа): края a и b плавные, стыки кусков перекрываются
function bed(a,b,f,q,v,type='bandpass',fa=.6,fb=.6){const s0=max(a,S0),s1=min(b,S1+.08);if(s1-s0<.2)return;const X=.08,s=x.createBufferSource(),l=x.createBiquadFilter(),n=x.createGain(),u=s0-S0,w=s1-S0;s.buffer=nb;s.loop=true;l.type=type;l.frequency.value=f;l.Q.value=q;n.gain.setValueAtTime(0,u);n.gain.linearRampToValueAtTime(v,u+min(s0===a?fa:X,(w-u)/2));n.gain.setValueAtTime(v,w-min(s1===b?fb:X,(w-u)/2));n.gain.linearRampToValueAtTime(0,w);s.connect(l);l.connect(n);n.connect(out);s.start(u,rnd(s0));s.stop(w)}
const pluck=(t,m,v=.1,pan=0)=>{osc(t,hz(m),hz(m),.004,.45,v,'triangle',.4,pan);osc(t,hz(m+12),hz(m+12),.003,.16,v*.35,'sine',0,pan)};
const bass=(t,m,v=.16,d=.35)=>osc(t,hz(m),hz(m),.008,d,v,'triangle');
const pad=(t,ms,d,v=.03)=>NM||ms.forEach((m,i)=>{for(const e of[-.06,.06])osc(t,hz(m+e),hz(m+e),d*.35,d*.75,v,'triangle',.6,(i%3-1)*.4)});
const bell=(t,m,v=.12)=>{[1,2.76,5.4].forEach((k,i)=>osc(t,hz(m)*k,hz(m)*k,.003,2.2/(i+1),v/(i*2+1),'sine',.8))};
const kick=(t,v=.35)=>osc(t,130,42,.003,.2,v),hat=(t,v=.03)=>noise(t,8000,9000,1,.002,.04,v,'highpass'),tick=(t,v=.08)=>fx('clock',t,.03+v*.7,0,'hit');
const click=t=>{noise(t,2600,1500,3,.001,.05,.9);osc(t,900,300,.001,.06,.35);osc(t+.01,70,34,.005,.9,.5);osc(t+.02,1500,120,.02,.9,.08,'sine',1)};
const whoosh=(t,d=.4,v=.3)=>fx('whoosh',t,.04+v*.18),rwhoosh=(t,d=.6,v=.3)=>noise(t,3000,240,1.2,d*.85,d*.1,v,'bandpass',.2);
const bounce=(t,v=.3)=>fx('bounce',t,.14),boing=t=>fx('boing',t,.13),bonk=(t,v=.5)=>fx('bonk',t,v*.4);
const horn=(t,d,v=.07)=>fx('horn',t,.05+v*1.4,d+.5),brake=(t,d,v=.13)=>fx('brake',t,.13,d+.6);
const engine=(t,d,v=.14)=>{osc(t,62,88,d*.6,d*.5,v,'sawtooth');noise(t,180,320,1,d*.6,d*.5,v)};
function groove(a,b,v=1,bpm=112,tr=0){if(NM)return;const B=60/bpm/2,P=[[60,64,67,72],[55,62,67,71],[57,64,69,72],[53,60,65,69]];for(let i=0,t=a;t<b-.05;i++,t=a+i*B){const c=P[Math.floor(i/8)%4].map(m=>m+tr),k=i%8;pluck(t,c[[0,2,3,2,1,3,2,1][k]]+12,.055*v,k%2?.3:-.3);if(k===0||k===3||k===6)bass(t,c[0]-24,.17*v);if(k%2)hat(t,.022*v);if(k%4===2)noise(t,1800,1500,2,.002,.07,.09*v)}}
const crash=t=>fx('clang',t,.2);
const knock=(t,v=.5)=>fx('knock',t,.05+v*.2,0,'hit');
const steps=(a,b,dt=.42,v=.12)=>fx('steps',a,.05+.25*v,b-a,'loop');
const LUL=[[67,1.5],[72,.5],[71,1],[67,1],[69,1.5],[65,.5],[64,2],[65,1.5],[69,.5],[67,1],[64,1],[62,1.5],[64,.5],[60,2]],LC=[[48,55,64],[53,57,65],[53,60,69],[48,55,64]];
const lul=(a,b,v=1,q=.44,full=0)=>{if(NM)return;let t=a,i=0,bt=0;while(t<b-.2){const[m,d]=LUL[i%LUL.length];bell(t,m+12,.075*v);if(full)osc(t,hz(m),hz(m),.06,d*q*1.1,.06*v,'triangle',.7);t+=d*q;i++}for(let k=0,z=a;z<b-.4;k++,z+=4*q){pad(z,LC[k%4].map(x=>x+12),4*q,.024*v*(full?1.6:1));if(full)bass(z,LC[k%4][0],.1*v,1.2)}};
const wal=(a,b,v=1,q=.36)=>{if(NM)return;const M=[76,79,84,83,79,76,77,81,86,84,81,77,76,79,84,88,84,79,81,77,74,72,0,0],C=[48,53,48,55];for(let t=a,i=0;t<b-.3;t+=q,i++){const m=M[i%24],c=C[Math.floor(i/6)%4];if(m)osc(t,hz(m-5),hz(m-5),.03,q*1.5,.05*v,'triangle',.6);if(i%3===0)bass(t,c-5,.12*v,.3);else for(const k of[4+7,7+7,12+7])osc(t,hz(c-5+k),hz(c-5+k),.01,.14,.022*v,'triangle',.4)}};
const oom=(a,b,v=1,q=.27)=>{if(NM)return;const M=[43,0,38,0,43,0,38,0,45,0,40,0,43,0,38,0],H=[67,71,74,71,67,64,66,67];for(let t=a,i=0;t<b-.1;t+=q,i++){const m=M[i%16];if(m){osc(t,hz(m),hz(m)*.985,.02,.17,.17*v,'sawtooth',.15);osc(t,hz(m),hz(m),.02,.2,.2*v,'triangle')}else{hat(t,.05*v);for(const k of[59,62])osc(t,hz(k),hz(k),.005,.08,.03*v,'triangle')}if(i%2===0)pluck(t,H[(i/2)%8]+12,.07*v);if(i%4===0)kick(t,.22*v)}};
const tubaS=t=>[46,45,44,41].forEach((m,i)=>osc(t+i*.34,hz(m),hz(m-(i>2?1.5:.2)),.03,i>2?.75:.26,.2,'sawtooth',.25));
// ===== «В этом городе запрещено смеяться» =====
const B=SB,E=SE,w=WD,F=(k,i=1,d=0)=>B(k,i)-.12+d,gr=groove;
const pop=(t,m=76)=>{fx('pop',t,.12);osc(t+.03,hz(m),hz(m),.003,.25,.07,'triangle',.4)},ding=(t,b=72)=>{fx('sparkle',t,.08);[0,4,7,12,16].forEach((m,i)=>bell(t+i*.055,b+m,.09));pad(t,[b-12,b-8,b-5,b],1.1,.045)},sadn=t=>{[64,63,60].forEach((m,i)=>osc(t+i*.28,hz(m),hz(m-.3),.02,.32,.07,'triangle',.4))},rise=(t,d=.5)=>osc(t,300,1000,d*.9,.1,.07,'triangle',.3),deep=(t,v=.35)=>{osc(t,82,48,.01,1.6,v);noise(t,240,90,1,.01,.6,v*.6,'lowpass')};
// серьёзный город: сухой марш в миноре
const march=(a,b,v=1,q=.36,tr=0)=>{if(NM)return;const R=[45,41,43,40],M=[69,0,72,71,69,0,64,0,65,0,69,67,65,0,60,0,67,0,71,69,67,0,62,0,68,0,71,69,68,0,64,0];for(let t=a,i=0;t<b-.1;t+=q,i++){const r=R[Math.floor(i/8)%4]+tr,k=i%8,m=M[i%32];if(k%4===0)bass(t,r-12,.17*v,.4);if(k%2)for(const n of[12,15+(r%12===5||r%12===7?1:0),19])osc(t,hz(r+n),hz(r+n),.004,.12,.02*v,'triangle',.2);if(m)pluck(t,m+tr,.04*v,k%2?.2:-.2);if(k===4)noise(t,1700,1400,2,.002,.05,.05*v)}};
// инспектор: крадущийся бас
const sneak=(a,b,v=1,q=.3,tr=0)=>{if(NM)return;const M=[38,0,41,0,43,44,43,0,41,0,38,0,36,37,38,0];for(let t=a,i=0;t<b-.1;t+=q,i++){const m=M[i%16];if(m){osc(t,hz(m+tr),hz(m+tr)*.99,.01,.2,.15*v,'triangle');osc(t,hz(m+12+tr),hz(m+12+tr),.005,.14,.035*v,'sawtooth',.2)}if(i%4===2)noise(t,2600,2200,3,.002,.04,.04*v);if(i%16===14)pluck(t,74+tr,.05*v,.3)}};
// тема Веры: восемь нот, те же в воспоминании, на суде и в финале
const VT=[[72,1],[76,1],[79,1.5],[77,.5],[76,1],[72,1],[74,2],[71,1],[74,1],[77,1.5],[76,.5],[74,1],[71,1],[72,2]],VC=[[48,55,64],[50,57,65],[43,55,62],[48,55,64]];
const vera=(a,b,v=1,q=.5,full=0)=>{if(NM)return;let t=a,i=0;while(t<b-.2){const[m,d]=VT[i%14];bell(t,m,.065*v);if(full)osc(t,hz(m),hz(m),.04,d*q*1.1,.055*v,'triangle',.7);t+=d*q;i++}for(let k=0,z=a;z<b-.3;k++,z+=4*q){pad(z,VC[k%4].map(x=>x+12),4*q,.026*v*(full?1.6:1));if(full){bass(z,VC[k%4][0],.12*v,.9);bass(z+2*q,VC[k%4][0]+7,.08*v,.5)}}};
// архив: редкие колокольчики на длинных аккордах
const dream=(a,b,v=1)=>{if(NM)return;const C=[[45,52,57,60],[41,53,57,60],[48,55,60,64],[43,55,59,62]],M=[84,88,83,81,86,79,88,84];for(let t=a,i=0;t<b-.5;t+=2.6,i++){pad(t,C[i%4],min(2.9,b-t),.036*v);bell(t+.5,M[i%8],.028*v);bell(t+1.7,M[(i+3)%8]-12,.022*v)}};
const sir=(t,v=.12,l=0)=>fx('siren',t,v,l),ha=(n,t,v=.22,l=0)=>fx(n,t,v,l),coo=(t,v=.15)=>fx('coo',t,v),wing=(t,v=.16)=>fx('wings',t,v),jo=(t,v=.18)=>fx('jar_open',t,v),jz=(t,v=.2)=>fx('jar_close',t,v),gig=(t,v=.14,l=0)=>fx('jar_giggle',t,v,l);
for(const l of Object.values(LN))if(l.sfx)fx('pff',l.start+.02,.38);
// смена плана: лёгкий шорох, не в тихих местах
for(const[t]of S)if(!(t>B('g06_03',3)-1&&t<A('g07_01')||t>B('g07_12',3)&&t<A('g08_01')||t>B('g08_16')&&t<A('g09_01')||t>B('g09_10')&&t<A('g10_01')||t>B('g10_08')&&t<B('g10_23')||t>B('g11_06',5)&&t<B('g12_01')))noise(t-.05,500,1800,1,.05,.08,.03);
// 1 голубь
wing(.15,.2);bed(0,F('g01_01',3),420,.6,.012);march(.55,F('g01_01',3),.8);bonk(F('g01_01',1)+1.75,.2);coo(F('g01_01',2)-.65,.16);
deep(F('g01_00'),.3);march(A('g01_00')-.1,F('g01_05'),.55);fx('mic',A('g01_04')-.6,.1);boing(E('g01_05')+.05);fx('egg',E('g01_05')+.55,.24);bonk(E('g01_05')+1.5,.4);sadn(E('g01_05')+1.95);
pad(F('g01_06'),[45,52,57],2.6,.04);for(let t=F('g01_06')+.2;t<F('g01_06',5)-.3;t+=.5)tick(t,.1);fx('pencil',F('g01_06',3)+.5,.1,.8,'loop');rise(F('g01_06',5)-.55,.4);coo(E('g01_06',5)-.1,.2);rise(E('g01_06')+.35,1.2);
deep(Z('g01_07')+.15,.4);sir(Z('g01_07')+.35,.2);gr(F('g01_08')-.1,E('g01_08')+.3,.8,112);ding(WD('g01_08','засмеялся'),67);
// 2 инспектор
sneak(F('g02_01'),F('g02_07'),.9);steps(F('g02_01')+.1,F('g02_01')+1.9,.45,.25);boing(E('g02_01',4)-.4);pop(Z('g02_03')+.2,60);
whoosh(F('g02_07')+2.3);jz(E('g02_07',1)-.25,.26);gig(E('g02_07',2)-.4,.22);sneak(F('g02_08'),A('g02_14')-.1,.8);knock(F('g02_08')+.2,.4);bell(A('g02_10')-.05,55,.1);pad(F('g02_12',2),[45,51,57],2.6,.04);bonk(Z('g02_14')+.15,.35);sadn(Z('g02_14')+.6);whoosh(Z('g02_14')+2.6);
// 3 город пять лет
march(F('g03_01')-.15,F('g03_01',2)-.1,1);fx('radio',A('g03_02')-.7,.16);bed(A('g03_02'),Z('g03_02'),2400,1.2,.006);oom(A('g03_02')+.1,Z('g03_02'),.32);boing(Z('g03_03')+.1);for(let t=A('g03_04');t<Z('g03_05')+.9;t+=.4)tick(t,.12);
gr(F('g03_06')-.1,F('g03_06',8),.75,108,-2);horn(F('g03_06')+.4,.25,.03);fx('pencil',F('g03_06',2),.09,1.4,'loop');for(let i=0;i<4;i++)knock(F('g03_06',3)+1.6+i*.17,.3);fx('rumble',F('g03_06',5)+1.2,.07,2.2,'loop');bonk(F('g03_06',6)+1.1,.25);bonk(F('g03_06',7)+.9,.25);fx('camel',F('g03_06',8)+2.7,.17);ding(w('g03_06','выдали')+.7,69);sadn(E('g03_07',1)+.2);
fx('kettle',F('g03_07',2)-.1,.001);bell(F('g03_07',2)-.4,88,.07);bell(F('g03_07',2)-.15,84,.06);march(F('g03_07',2),F('g03_11',2)-.1,.6,.38,2);pop(E('g03_10')+.05,62);gr(F('g03_11',2),F('g03_11',3)-.1,.7,104);whoosh(w('g03_11','поскользнулась')-.1);bonk(w('g03_11','поскользнулась')+.75,.4);march(F('g03_11',3),F('g03_12')-.1,.5,.4);boing(Z('g03_12')+.1);
oom(F('g03_13')-.1,F('g03_13',5)-.05,.55);coo(E('g03_13',1)+.02,.16);whoosh(F('g03_13',2)+.8);wing(F('g03_13',2)+1.1,.16);whoosh(F('g03_13',3)+.7);wing(F('g03_13',3)+1.0,.16);fx('cloth',F('g03_13',4)+.4,.1);bonk(E('g03_13')+.1,.3);coo(E('g03_13')+.55,.2);
// 4 проверка
gr(F('g04_01')-.1,F('g04_01',4),.75,108);for(let i=0;i<4;i++)pop(F('g04_01',3)+.4+i*.28,67+i*2);fx('door',F('g04_01',4)+.9,.13);sneak(F('g04_01',5),Z('g04_02')+.1,.85);steps(F('g04_01',5),F('g04_01',5)+2,.45,.2);wing(Z('g04_02')+.35,.2);bonk(Z('g04_02')+1.55,.25);coo(Z('g04_02')+1.95,.18);
for(let t=F('g04_03');t<F('g04_03',9);t+=.6)tick(t,.09);pad(F('g04_03'),[45,52,57],4,.03);for(const n of[3,4,5])pluck(F('g04_03',n)+.5,60+n*2,.09);for(const n of[6,7])osc(F('g04_03',n)+.5,220,330,.1,.35,.06,'triangle',.3);for(const n of[8,9])osc(F('g04_03',n)+.3,330,220,.1,.35,.06,'triangle',.3);
for(let i=0;i<3;i++)kick(F('g04_03',10)+.3+i*.55,.12);kick(F('g04_03',11),.3);kick(F('g04_03',12),.34);boing(F('g04_03',13)+.1);bonk(F('g04_03',14)+.3,.15);ding(F('g04_03',15)+.35,64);rise(E('g04_03')+.1,.7);
ha('laugh_man',A('g04_04')+.01,.0001);deep(Z('g04_04')+.12,.45);sir(Z('g04_04')+.2,.13);sneak(F('g04_05'),Z('g04_06')+.3,.9);jz(E('g04_05')+.35,.24);knock(F('g04_06')+.1,.5);
crash(E('g04_07',1)+.05);whoosh(F('g04_07',2));wing(F('g04_07',3)-.1,.22);gig(E('g04_07')+.05,.18);fx('run',Z('g04_08')+.1,.16);oom(F('g04_08'),F('g05_01')-.15,.95,.23);
// 5 погоня
gr(F('g05_01')-.1,F('g05_01',4)-.7,1.05,138,2);wing(F('g05_01')+.4,.16);fx('run',F('g05_01',2)+.1,.17);fx('melons',F('g05_01',3)+.1,.26);bonk(E('g05_01',3)+.6,.25);fx('pencil',w('g05_01','записывает'),.12,1.0,'loop');oom(F('g05_01',4),E('g05_01',4)+.1,.5);ding(E('g05_01',4)+.15,67);
gr(F('g05_01',5)-.05,F('g05_01',7)+.6,1.05,138,2);wing(F('g05_01',5)+.3,.14);fx('run',F('g05_01',7)-.6,.13);fx('fence',E('g05_01',7)-.45,.36);crash(E('g05_01',7)-.35);for(let i=0;i<4;i++)knock(E('g05_01',7)+.45+i*.2,.2);sadn(F('g05_01',9)+.7);pad(F('g05_01',10),[45,52,57],2.4,.035);boing(Z('g05_02')+.15);
gr(F('g05_03')-.05,Z('g05_03')-.05,1.05,138,2);wing(F('g05_03')+.4,.14);fx('splash',Z('g05_03')+.05,.42);kick(Z('g05_03')+.06,.6);bed(Z('g05_03')+.8,Z('g05_04')+.6,1500,.8,.012);for(let i=0;i<6;i++)osc(Z('g05_03')+1.7+i*.33,900+rnd(i)*700,1500+rnd(i)*500,.005,.07,.05,'sine',.4);horn(Z('g05_04')+.25,.3,.03);
dream(F('g05_05')-.1,F('g05_05',7),.9);wing(F('g05_05')+.6,.13);deep(F('g05_05',2),.2);for(const n of[4,5,6])knock(F('g05_05',n)+.1,.35);fx('creak',F('g05_05',7)+.5,.2);wing(E('g05_05',7)-.3,.14);bass(F('g05_05',8),45,.2,.6);bass(F('g05_05',9),44,.2,.6);bell(F('g05_05',9)+.9,75,.06);rise(F('g05_05',10)-.1,.5);fx('creak',E('g05_05',10)+.3,.16);bonk(E('g05_05',10)+1.35,.4);
// 6 архив
pad(F('g06_01'),[45,51,57],3.6,.04);steps(F('g06_01')+.3,F('g06_01')+1.7,.5,.12);click(F('g06_01',2)+1.35);deep(F('g06_01',3)+.1,.25);for(let i=0;i<12;i++)bell(Z('g06_01')+.15+i*.19,[60,64,67,72,76,79,83,84,88,91,95,96][i],.05);pad(Z('g06_01')+.1,[48,55,60,64,67],3,.06);gig(Z('g06_01')+1.2,.07);
dream(F('g06_02'),F('g06_02',12),1);fx('jars_shake',F('g06_02',2)+.6,.025);ha('laugh_old',E('g06_02',4)-.1,.24);ha('laugh_old',w('g06_02','холодильник')+1.8,.0001);ha('laugh_man',E('g06_02',7)-.2,.22);pop(E('g06_02',10)+.05,60);
const MA=F('g06_02',12);pad(MA,[53,57,60,64],3,.05);bell(E('g06_02',13)-.4,79,.07);bell(E('g06_02',13),84,.06);
vera(F('g06_03')+.2,F('g06_03',4)-1.5,.0001);jo(Z('g06_02')+.3,.16);ha('laugh_mom',Z('g06_02')+.75,.2);lul(F('g06_03'),F('g06_03',4)-.9,.85,.5);ha('laugh_mom',E('g06_03',2)+.1,.16,1.5);
pad(F('g06_03',4),[45,51,57],2.8,.045);fx('slippers',E('g06_03',4)-.1,.16);whoosh(F('g06_03',5)+.3);fx('door',F('g06_03',6)-.2,.1);deep(F('g06_03',6)+.1,.25);fx('slippers',F('g06_03',9)-.1,.15);pad(F('g06_03',7),[45,52,57],3.2,.035);boing(E('g06_03',9)+.1);fx('slippers',F('g06_03',10)+.2,.11);pad(F('g06_03',10),[41,53,57,60],3.6,.04);
bell(F('g06_03',11)+1.3,84,.06);pad(F('g06_03',11),[48,55,60,64],3,.04);jo(E('g06_03',13)-.3,.18);ha('laugh_girl',Z('g06_03')+.35,.2);vera(Z('g06_03')+.7,F('g06_04',4),.9,.55);pad(F('g06_04',4),[53,57,60],3,.045);jz(E('g06_04',4)-.6,.12);pad(F('g06_05'),[48,55,60,64],3,.045);bell(Z('g06_05')+.4,79,.06);
fx('slippers',F('g06_06')+.3,.1);dream(F('g06_06',2)-.1,F('g06_06',5),.8);deep(F('g06_06',6),.3);pad(F('g06_06',6),[45,52,57,60],2.6,.05);vera(F('g06_06',7),A('g07_01')-.4,.8,.5);
// 7 Вера
coo(F('g07_01')+1.3,.13);gr(F('g07_01')-.1,F('g07_01',5),.55,96);wing(F('g07_01',2),.15);steps(F('g07_01',3),F('g07_01',4)+.8,.42,.13);bell(F('g07_01',6)-.5,76,.05);vera(F('g07_01',6),F('g07_01',9)-.2,.7,.5);boing(E('g07_01',9)-.05);
sneak(F('g07_02'),Z('g07_05')+.1,.35,.4,12);pop(A('g07_03')-.08,57);for(let i=0;i<3;i++)osc(F('g07_06')+.7+i*.3,500-i*90,440-i*90,.01,.2,.05,'triangle',.3);bonk(E('g07_06')+.05,.3);fx('creak',E('g07_06')+.1,.1);pad(F('g07_08'),[53,57,60,64],4,.045);vera(E('g07_08',1)+.1,F('g07_11')-.1,.6,.5);pad(F('g07_11'),[45,52,57],2.8,.04);
pad(F('g07_12'),[45,52,57,60],3.2,.035);fx('kettle',F('g07_12',2)+.3,.045,1.2);pad(F('g07_12',3),[41,53,57,60],4.6,.04);bell(F('g07_12',4)-.1,72,.05);oom(F('g07_12',5),E('g07_12',6)+.4,.38);horn(F('g07_12',7)+.5,.3,.04);oom(F('g07_12',7),w('g07_12','потом')-.1,.5,.24);sadn(w('g07_12','потом')+1.5);pad(F('g07_12',9),[53,57,60,64],3,.045);bell(E('g07_12',9)-.2,79,.06);
gr(F('g07_13')+.6,F('g07_13',3)-.3,.5,104);ha('laugh_crowd',F('g07_13',2)+.3,.09,2.2);pad(F('g07_13',3),[45,52,57],2.6,.04);fx('creak',F('g07_13',4)+.5,.09);pad(F('g07_13',4),[41,48,57,60],4.4,.045);pad(F('g07_15'),[45,52,57,60],3.2,.045);vera(F('g07_15',2),Z('g07_15')+2.6,.75,.58);
deep(F('g07_16'),.3);march(F('g07_16')+.2,E('g07_16',1)+1.1,.55,.42);pad(F('g07_16',2),[45,52,57],3.4,.035);pad(F('g07_16',3),[41,53,57],3.6,.035);vera(F('g07_16',4),F('g07_17')-.8,1,.56,1);pad(F('g07_17'),[53,57,60,64],3,.04);pop(A('g07_18')-.08,57);boing(Z('g07_19')+.05);gr(F('g07_20')+.5,Z('g07_20')+.3,.4,92);
// 8 попытки
gr(F('g08_01')-.2,F('g08_01',7)-.5,1,120,2);for(const n of[4,5,6])pop(F('g08_01',n)+.2,60+n*3);coo(F('g08_01',5)+.5,.15);ha('laugh_man',w('g08_01','неизвестно')-.3,.15);bell(F('g08_01',7)-.1,79,.12);
pad(F('g08_02'),[48,55,60],2.6,.03);for(let t=Z('g08_02')+.1;t<A('g08_04')-.2;t+=.5)tick(t,.13);pop(A('g08_04')-.1,60);sadn(Z('g08_05')+.35);
bell(F('g08_06')-.1,81,.12);gr(F('g08_06'),F('g08_06',2)-.05,1,126,2);fx('bike',F('g08_06',2)+.1,.3);bonk(E('g08_06',2)+.05,.5);boing(F('g08_06',3)+.6);fx('bike',F('g08_06',4)+.7,.3);bonk(E('g08_06',4)+.2,.45);crash(E('g08_06',5)-.9);fx('bike',E('g08_06',5)+.05,.24);sadn(Z('g08_07')+.3);
bell(F('g08_08')-.1,83,.12);oom(F('g08_08',2)-.1,Z('g08_08')+1.2,.8);fx('camel',Z('g08_08')+1.0,.26);for(let t=Z('g08_08')+1.9;t<A('g08_09')-.1;t+=.4)tick(t,.12);fx('cloth',F('g08_10')+.6,.12);gr(F('g08_10',2)-.05,F('g08_10',3)-.05,.9,124,5);fx('camel',E('g08_10',2)-.3,.14);sadn(F('g08_10',3)+.4);bell(F('g08_10',4)-.1,84,.12);steps(F('g08_10',5),F('g08_10',5)+1,.4,.2);ha('laugh_man',w('g08_10','начинает')+.5,.26);ha('laugh_man',A('g08_12')-.2,.13);boing(Z('g08_13')+.1);ha('laugh_man',F('g08_14')+.1,.15,2.2);
{const a=F('g08_14',2);gr(a,E('g08_14',2),1.1,144,2);for(let i=0;i<9;i++){const t=a+.3+i*.42;[bonk,x=>pop(x,70+i),x=>fx('clang',x,.1),x=>whoosh(x)][i%4](t,.3)}bed(0,0,1,1,0)}sadn(F('g08_14',3));bonk(E('g08_14',3)+.5,.2);pad(F('g08_14',4),[45,52,57],2.4,.04);fx('camel',E('g08_14')+.5,.1);
pad(F('g08_15'),[53,57,60,64],3.4,.045);bell(E('g08_15',2)+.4,79,.05);pad(F('g08_16'),[50,57,60],2.4,.04);
// воспоминание: тема Веры целиком
vera(F('g08_17'),F('g08_17',3)-.1,.9,.5,1);ding(w('g08_17','космонавт')-.05,72);ha('laugh_girl',E('g08_17',2)-.2,.12,1.6);vera(F('g08_17',3),F('g08_17',5)-.1,.9,.5,1);wal(F('g08_17',5)-.05,Z('g08_17')+.3,.9);for(const n of[5,6,7])pop(F('g08_17',n),72+n);ha('laugh_girl',F('g08_17',6)+.3,.1,1.8);
pad(F('g08_19'),[45,52,57],2.8,.045);march(F('g08_19',2),E('g08_19',2),.4,.44);pad(F('g08_19',3),[41,53,57],3,.045);pad(F('g08_20'),[45,52,57],2.6,.035);pad(F('g08_21'),[41,48,57,60],3.4,.045);rise(Z('g08_21')+.7,1.3);for(let i=0;i<9;i++)bell(Z('g08_21')+1.7+i*.12,72+[0,4,7,12,16,19,24,28,31][i],.06);pad(Z('g08_21')+2.1,[48,55,60,64,67],2.6,.07);
ding(F('g08_22')+.1,72);pad(F('g08_22',2),[53,57,60,64],4,.05);vera(F('g08_22',3)-.1,F('g08_22',6)-.2,.9,.5,1);for(let i=0;i<5;i++)tick(F('g08_22',6)+.15+i*.2,.15);fx('jars_shake',F('g08_22',7)+.1,.05,1.6);deep(F('g08_22',8),.3);fx('clang',E('g08_22',8)-.1,.14);
// 9 дверь и вечер
gr(F('g09_01')-.05,Z('g09_01')+.1,1.1,132,2);for(const d of[0,.18])knock(Z('g09_01')+.3+d,.0001);fx('door',A('g09_02')-.25,.16);deep(Z('g09_02')+.15,.45);sneak(Z('g09_02')+.5,F('g09_04')-.1,.95);fx('camel',E('g09_03')+.02,.12);gr(F('g09_04'),Z('g09_05')+.4,.9,124,2);coo(Z('g09_05')+.4,.0001);bonk(Z('g09_05')+.15,.2);
march(F('g09_06')-.1,Z('g09_06')+.3,.9,.4);for(const n of[1,2,3])deep(F('g09_06',n),.2);bell(F('g09_06')+.4,48,.12);gr(F('g09_07'),F('g09_08')-.1,1,126,2);boing(Z('g09_08')+.02);gr(F('g09_09'),Z('g09_09')+1.4,.7,112);
for(let t=F('g09_10')-.2;t<F('g09_10',4)-.3;t+=1)tick(t,.06);dream(F('g09_10'),F('g09_12')-.3,.9);fx('knock',E('g09_10',4)-.1,.07,0,'hit');pad(F('g09_12')-.1,[53,57,60,64],3,.045);jo(E('g09_13',1)-.15,.2);ha('laugh_mom',Z('g09_13')+.3,.3);lul(Z('g09_13')+2.2,F('g09_15')-.3,.9,.52);
pad(F('g09_15'),[48,55,60,64],3,.045);bell(Z('g09_15')+.2,79,.05);pad(F('g09_16'),[53,57,60],3,.035);ha('laugh_mom',w('g09_17','хрю')-.1,.0001);ha('laugh_mom',E('g09_17',1)+.05,.16,1.3);lul(F('g09_17',2)-.1,Z('g09_17')+1.7,1,.54,1);
// 10 суд
for(let i=0;i<3;i++)bell(A('g10_01')-.95+i*.9,48,.15);bed(A('g10_01'),A('g10_02'),420,.6,.014);march(F('g10_01',2)-.1,F('g10_02')-.1,.85,.4);fx('mic',A('g10_02')-.6,.14);march(F('g10_02'),Z('g10_02'),.4,.46);pad(F('g10_03'),[45,52,57],2.8,.04);deep(F('g10_04')+.2,.35);pad(F('g10_05'),[41,53,57],2.6,.045);bell(Z('g10_05')+.15,84,.07);
fx('crowd',F('g10_06'),.05,3.2,'loop');for(const n of[2,3])fx('cloth',F('g10_06',n)+.6,.09);sneak(F('g10_06',2),Z('g10_06'),.4,.4);boing(E('g10_06')+.02);pad(F('g10_07'),[45,51,57],2.6,.035);pad(F('g10_08'),[53,57,60,64],4.4,.05);
deep(Z('g10_08')+.3,.25);pad(Z('g10_08')+.5,[45,52,57,60],3.4,.045);steps(F('g10_09')+.2,F('g10_09')+1.9,.48,.17);dream(F('g10_09'),F('g10_09',3)-.2,.7);fx('cloth',F('g10_09',2)+.3,.13);ding(F('g10_09',3)+.3,65);pad(F('g10_10'),[53,57,60,64],3.2,.045);
bass(F('g10_11'),33,.2,2);for(const n of[2,3,4,5])kick(F('g10_11',n)+.15,.22);for(let t=F('g10_11')+.2;t<F('g10_12')-.2;t+=1)kick(t,.09);pad(F('g10_11',2),[45,52,56],3.6,.03);pad(F('g10_11',4),[45,51,57],3.4,.03);pad(F('g10_12'),[45,52,57],3.6,.045);pad(F('g10_13'),[41,48,57],2.4,.04);vera(F('g10_14')-.05,Z('g10_14')+1.2,.65,.6);fx('cloth',E('g10_14',4)-.2,.07);
pad(F('g10_15')-.1,[45,52,57,60],3,.05);vera(F('g10_15',2)-.05,F('g10_15',5)-.3,.95,.56,1);kick(F('g10_15',5)+.1,.3);fx('clang',E('g10_15',5)-.05,.08);rise(F('g10_15',6)-.2,1.1);fx('clang',E('g10_15',6)+.05,.17);bell(E('g10_15',6)+.4,72,.1);bell(E('g10_15',6)+.8,79,.08);
bed(F('g10_16'),Z('g10_18'),2400,1.4,.005);for(const k of['g10_16','g10_18'])osc(Z(k)+.05,1800,1800,.004,.14,.07);osc(A('g10_16')-.3,1800,1800,.004,.14,.07);dream(F('g10_16'),F('g10_18')-.1,.9);vera(F('g10_18'),Z('g10_18'),.8,.56);
pad(F('g10_19'),[53,57,60],2.4,.035);{const a=F('g10_19',2),b=E('g10_19',5)+.6;wal(a,b,1.15,.3);for(let t=a;t<b-.3;t+=.9)osc(t,95+10*sin(t*3),100+10*sin(t*3+1),.3,.6,.05,'sawtooth',.2)}whoosh(E('g10_19',5)-.4);bonk(E('g10_19',5)+.15,.35);wing(F('g10_19',6)+.3,.22);fx('clang',E('g10_19',6)-.05,.1);coo(E('g10_19',7)+.3,.22);boing(E('g10_19',7)+1.15);osc(Z('g10_20')+.1,1800,1800,.004,.14,.06);rise(Z('g10_20')+.35,1.4);
fx('pff_girl',E('g10_21',1)+.0,.24);bass(F('g10_21',2),33,.22,2.2);fx('gasp',E('g10_21',4)-.35,.28);for(let t=F('g10_21',5);t<F("g10_21",10);t+=.85)kick(t,.17);pad(F('g10_21',5),[45,51,57],3.6,.03);pad(F('g10_21',7),[44,50,56],3.4,.03);jo(E('g10_21',9)-.15,.2);pad(F('g10_21',10),[53,57,60,64],3.2,.05);fx('cloth',E('g10_21',10)-.4,.08);ding(Z('g10_22')+.1,69);
const LV=F('g10_23')+1.4;ha('laugh_girl',LV,.26);vera(F('g10_23',2)-.1,F('g11_01')-.3,1.35,.44,1);fx('sparkle',F('g10_23',2),.12);ha('laugh_girl',Z('g10_23')+.2,.36);
// 11 город смеётся
const HH=F('g11_01')-.1;gr(HH,F('g11_01',3)-.3,1,124,5);ha('laugh_mom',E('g11_01',2)+.02,.3);w('g11_01','люксембург');gr(F('g11_01',3),F('g11_01',9),1.15,132,5);bonk(E('g11_01',4)+.25,.5);ha('laugh_man',E('g11_01',4)+.5,.2);ha('laugh_old',F('g11_01',6)+.7,.2);ha('laugh_man',F('g11_01',7)+.6,.16);
ha('laugh_crowd',F('g11_01',8)-.2,.13);oom(F('g11_01',8)-.05,F('g11_01',10)-.1,.9);deep(F('g11_01',10),.35);fx('jars_shake',F('g11_01',10)+.5,.22);rise(Z('g11_01')+.2,1.6);fx('jars_shake',Z('g11_01')+.05,.26,2.4);
const BR=F('g11_02')+.15;fx('jars_burst',BR+1.6,.36);kick(BR+1.6,.8);for(let i=0;i<16;i++)bell(BR+1.7+i*.09,[72,76,79,84][i%4]+(i>7?12:0),.05);pad(BR+1.6,[48,55,60,64,67],3,.08);vera(F('g11_02',2),F('g11_02',5)-.1,1.3,.42,1);gr(F('g11_02',2),F('g11_02',5)-.2,.7,143,0);ha('laugh_crowd',F('g11_02',3),.07);for(let i=0;i<8;i++)pop(F('g11_02',4)+.4+i*.33,72+i*2);
pad(F('g11_02',5),[45,52,57],3.6,.035);bell(F('g11_02',7)+.5,88,.06);bell(F('g11_02',7)+1.6,84,.06);dream(F('g11_02',8),F('g11_02',10),.9);pad(F('g11_02',10),[53,57,60,64],3,.05);bell(Z('g11_02')+.8,91,.07);pop(Z('g11_02')+1.6,84);
boing(Z('g11_03')+.15);sneak(F('g11_04'),Z('g11_04'),.6,.32,5);pop(Z('g11_05')+.1,79);rise(Z('g11_05')+.5,.8);gr(F('g11_06'),F('g11_06',3)-.1,.8,118,2);fx('cloth',w('g11_06','снимает'),.12);ha('laugh_man',F('g11_06',3)+.6,.36);oom(F('g11_06',3),F('g11_06',4)-.6,.9,.24);ha('laugh_crowd',E('g11_06',3)-.6,.1,2.6);wing(E('g11_06',3)-.5,.18);coo(E('g11_06',5)+.1,.18);
vera(F('g11_06',6)-.1,Z('g11_08')+2.9,1.05,.58,1);bell(Z('g11_08')+3.0,84,.08);
// 12 финал
gr(F('g12_01')-.2,F('g12_01',4)+.0,.85,108);jz(F('g12_01',3)+2.6,.0001);ha('laugh_old',E('g12_01',3)-.1,.0001);boing(F('g12_01',4)+1.5);oom(F('g12_01',5)-.05,E('g12_01',6)+.2,.7);fx('camel',E('g12_01',6)+.1,.18);gr(F('g12_01',7),F('g12_01',9),.9,116,2);pop(F('g12_01',8)+.7,76);
vera(F('g12_01',9),Z('g12_01')+2.2,1.1,.55,1);
gr(F('g12_02'),A('g12_04')-.3,.6,104);fx('clang',Z('g12_02')+.2,.07);boing(Z('g12_03')+.15);ha('laugh_mom',Z('g12_04')+.15,.22);ha('laugh_man',Z('g12_04')+.4,.14,1.6);bell(Z('g12_05')+.15,76,.06);for(const d of[0,.3,.6])knock(Z('g12_05')+1.0+d,.9);fx('door',Z('g12_05')+1.95,.18);deep(Z('g12_05')+2.3,.35);
sneak(A('g12_06')-.1,Z('g12_06')+.5,.9);sadn(Z('g12_06')+1.2);jo(Z('g12_06')+.9,.16);boing(Z('g12_07')+.2);jz(Z('g12_08')+.12,.24);
{const a=Z('g12_08')+.35;gr(a,TOTAL-.95,1.15,132,5);coo(a+.7,.2);[65,69,72,77].forEach((m,i)=>bell(TOTAL-.9+i*.03,m,.12))}
// тихие подклады, чтобы музыка не пропадала
march(F('g03_01',2)-.05,A('g03_02')-.9,.4);pad(378.2,[53,57,60,64],3.4,.045);bell(379.2,79,.05);pad(483.8,[48,55,60],4,.035);pad(290.8,[45,52,57],3.2,.03);pad(618.8,[50,57,60],2.8,.03);pad(667.3,[45,52,57],3.6,.03);pad(963.8,[45,52,56],3.4,.03);
}
