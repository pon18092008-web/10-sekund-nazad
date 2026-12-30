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
// ===== «Потерял новогоднее настроение» =====
const mr=(t,v=.13)=>fx('mrr',t,v),ms=(t,v=.13)=>fx('mrr_sad',t,v),up=(t,v=.12)=>fx('grow',t,v),dn=(t,v=.13)=>fx('fade',t,v),li=(t,v=.08)=>fx('lights',t,v),pg=(t,v=.12)=>fx('page',t,v),sc=(t,v=.12)=>fx('scribble',t,v),chp=(a,b,v=.06)=>fx('chop',a,v,b-a,'loop'),sn=(a,b,v=.1)=>fx('snowstep',a,v,b-a,'loop'),num=(k,i,m)=>{pop(F(k,i),m);sc(F(k,i)+.35,.08)};
// смена плана: лёгкий шорох, не в тихих местах
for(const[t]of S)if(!(t>B('n07_10',4)&&t<A('n08_01')||t>B('n08_06')&&t<A('n09_18')||t>B('n11_10')&&t<A('n11_14')||t>B('n12_01')))noise(t-.05,500,1800,1,.05,.08,.03);
// 1
for(const n of[1,7,13])fx('alarm',F('n01_01',n)+.1,.09,.7);for(const n of[2,8])fx('bus',F('n01_01',n)+.05,.09,1.0);for(const n of[3,9])fx('pencil',F('n01_01',n)+.1,.06,.7,'loop');for(const n of[4,10])bounce(F('n01_01',n)+.2);for(const n of[5,11])pop(F('n01_01',n)+.15,72);
fx('bus',F('n01_01',14),.12,1.1);bonk(F('n01_01',15)+.05,.55);li(F('n01_01',15)+.4);boing(Z('n01_02')+.05);
bell(F('n01_04')+.1,72,.08);sc(E('n01_04',2)+.05);bonk(E('n01_04',4)-.2,.35);for(let t=F('n01_04',5)+.3;t<F('n01_04',7)-.2;t+=.55)tick(t,.09);fx('bus',F('n01_04',8)+.1,.13);sadn(E('n01_04',8)+.1);rise(Z('n01_04')+.7,1);
mr(F('n01_05')+.1,.09);bell(F('n01_05',3)+.1,64,.1);ms(E('n01_05')+.15,.16);up(A('n01_07')-.1,.14);for(let i=0;i<10;i++)bell(Z('n01_07')+.05+i*.12,[60,64,67,72,76,79,83,84,88,91][i],.05);
// 2 детство
for(let i=0;i<4;i++)sc(F('n02_01',2)+.4+i*.55,.13);sc(F('n02_01',4)+.5,.13);sc(F('n02_01',4)+1.0,.13);tick(Z('n02_04')+.1,.15);boing(Z('n02_05')+.1);up(F('n02_06',2)+.6,.09);
sn(F('n02_07'),F('n02_07',4)-.1,.13);for(let i=0;i<5;i++)li(F('n02_07',4)+.4+i*.4,.07);li(F('n02_07',5)+.1,.09);li(F('n02_07',6)+.1,.09);up(F('n02_07',7)+.7,.13);fx('door',F('n02_08')+.1,.12);for(const n of[2,3])fx('sparkle',F('n02_08',n)+.1,.06);knock(F('n02_08',5)-.1,.2);boing(Z('n02_10')+.1);
click(F('n02_11')+.9);li(F('n02_11',2)+.3,.1);for(const n of[4,5,6])bell(F('n02_11',n)+.1,[0,0,0,0,72,76,79][n],.1);fx('radio',F('n02_11',7)+.1,.05,1.5);chp(F('n02_11',8)+.1,F('n02_11',9)-.1);boing(E('n02_11')-.1);bell(F('n02_12',2),84,.05);bell(E('n02_12'),88,.06);
num('n02_13',1,72);fx('cloth',F('n02_13',2)+.4,.09,1.1);pop(F('n02_13',4)+1.6,76);num('n02_13',5,74);fx('rummage',F('n02_13',6)+.3,.09,1.2);fx('splat',F('n02_13',7)+1.3,.22);num('n02_13',9,76);fx('pencil',F('n02_13',10)+.3,.09,2.4,'loop');mr(F('n02_13',13)+.6,.09);
num('n02_14',1,78);fx('cloth',F('n02_14',2)+.9,.1);boing(E('n02_14')-.2);bonk(Z('n02_15')+.1,.2);num('n02_16',1,79);pg(F('n02_16',2)+.4);fx('pencil',F('n02_16',3)+1.1,.08,1.4,'loop');sadn(E('n02_16',4)-.3);num('n02_16',5,81);fx('door',F('n02_16',6)+.1,.14);fx('laugh',F('n02_16',7)+.2,.09,1.7);bounce(F('n02_16',8)+1);boing(F('n02_16',9)+.2);
num('n02_17',1,84);bonk(F('n02_17',3)+.5,.3);mr(Z('n02_17')+.4,.1);up(F('n02_18')+.1,.15);dn(Z('n02_18')+.5,.16);bed(F('n02_19'),Z('n02_19'),420,.6,.012);sn(F('n02_19',4),F('n02_19',4)+2.4,.05);ms(F('n02_19',5)-.1,.09);
// 3 расследование
for(const n of[1,2,3])pop(F('n03_01',n)+.5,60+n*3);whoosh(F('n03_01',2));deep(Z('n03_01')+.1,.25);fx('sparkle',F('n03_02',2)+.6,.07);for(const n of[4,5])boing(F('n03_02',n)+.1);fx('clang',F('n03_02',6)+2.6,.07);deep(Z('n03_02')+.1,.25);
li(F('n03_03')+.4);fx('cloth',F('n03_03',2)+.4,.09);for(let i=0;i<14;i++)pop(F('n03_03',3)+.4+i*.14,60+i);bonk(F('n03_03',5)+.9,.25);deep(Z('n03_03')+.1,.25);for(let t=F('n03_04');t<F('n03_04',2);t+=.5)tick(t,.12);rwhoosh(F('n03_04',2)+.9,.6,.12);sc(F('n03_04',3)+.9);dn(F('n03_04',4)+1.1,.1);
mr(F('n03_06')+.6,.12);deep(F('n03_06',2)+.4,.3);rise(F('n03_06',3)+.4,1);for(const[i,m]of[60,64,67].entries())pop(F('n03_06',4)+1+i*.22,m);
// 4 ёлка
pop(F('n04_01')+.2,72);fx('phone',F('n04_01',2)+.1,.05,.8);ding(F('n04_01',3)+1.4,67);steps(F('n04_02'),F('n04_02')+1.2,.4,.15);fx('squeeze',F('n04_02',2)+.1,.2,1.7);whoosh(F('n04_02',3)+.6);bonk(F('n04_02',4)+.9,.4);fx('tape',F('n04_02',7)+.4,.15,2);boing(E('n04_02',8)-.2);li(F('n04_03',2)+.1,.12);mr(F('n04_03',3)+.6,.1);
bell(F('n04_04')+.1,60,.1);sadn(F('n04_04',2)+.3);boing(F('n04_04',3)+.2);fx('treefall',E('n04_04')-.1,.3);fx('bounce',Z('n04_05')-.1,.1);steps(F('n04_06',3),F('n04_06',3)+.8,.4,.14);fx('sparkle',F('n04_06',4)+1.5,.11);for(let t=F('n04_06',5)+.6;t<F('n04_07')-.3;t+=1)tick(t,.09);bell(Z('n04_07')+.2,79,.07);
steps(F('n04_08'),F('n04_08')+1.4,.4,.13);mr(F('n04_08',2)+1.2,.16);up(A('n04_09')-.35,.16);ding(Z('n04_10')+.05,72);
// 5 купить
fx('alarm',F('n05_01')-.1,.07,.6);dn(F('n05_02')+.5,.16);sadn(E('n05_02',1)+.1);rise(E('n05_02')-.3,.6);for(const n of[1,2,3])pop(F('n05_03',n)+.7,68+n*3);boing(F('n05_03',5)+.3);fx('cloth',F('n05_03',3)+.8,.08);boing(Z('n05_05')+.1);fx('clang',E('n05_06')-.1,.09);up(F('n05_07')+.1,.07);dn(F('n05_07',2)+.3,.1);
fx('balloon',F('n05_07',6)+.05,.25);fx('cry',F('n05_07',5)+.9,.12,F('n05_07',6)-F('n05_07',5)-1,'loop');fx('cry',Z('n05_07')+.1,.12,1.4,'loop');coo(E('n05_08',2)+.1,.0001);bell(F('n05_08')+.8,76,.05);boing(F('n05_08',5)+.3);bell(E('n05_08'),79,.07);mr(Z('n05_08')+.2,.15);up(A('n05_09')-.25,.16);boing(Z('n05_09')+.1);
// 6 кино
dn(F('n06_01',2)+.1,.12);fx('cloth',F('n06_01',3)+.4,.09);boing(F('n06_01',4)+.4);pop(F('n06_01',6)+.2,76);for(let i=0;i<5;i++)bell(F('n06_01',9)+.2+i*.4,84+[0,4,7,4,0][i],.05);bed(F('n06_01',9),Z('n06_01'),900,.8,.012);boing(Z('n06_01')+.1);
bed(F('n06_02'),F('n06_02',3),2600,.6,.022);sadn(F('n06_02',2)+.4);bed(F('n06_02',3),F('n06_02',4),700,.9,.02);ding(F('n06_02',4)+.8,72);dn(F('n06_03')+.2,.14);boing(E('n06_03',2)+.05);sn(F('n06_03',4),F('n06_03',5),.12);sn(F('n06_03',6),F('n06_03',7),.1);fx('snowfall',Z('n06_04')+.25,.25);bonk(Z('n06_04')+.6,.2);
coo(E('n06_05',1)+.05,.17);for(let i=0;i<7;i++)osc(F('n06_05',2)+1.2+i*.08,420,400,.004,.05,.04,'triangle');fx('cloth',F('n06_05',4)+.4,.13);bounce(E('n06_05')-.2);coo(Z('n06_05')+.25,.19);mr(F('n06_06',3)+.9,.17);up(Z('n06_06')+.1,.17);fx('sparkle',A('n06_07'),.1);coo(Z('n06_07')+.4,.16);ms(F('n06_08')+.6,.1);deep(F('n06_08',2)+.2,.2);whoosh(F('n06_08',3)+.8);
// 7 ноль
for(const n of[2,4,6,8])sc(F('n07_02',n)+.05,.16);bonk(F('n07_02',9)+.6,.25);fx('dial',F('n07_02',10)+.2,.1,2.1);ding(F('n07_02',11)+.3,72);sadn(Z('n07_04')+.02);boing(Z('n07_06')+.15);for(let i=0;i<8;i++)osc(F('n07_07')+i*.7,1200+rnd(i)*500,1400,.004,.06,.03,'sine',.2);chp(F('n07_09')+.2,Z('n07_09')+.8,.035);chp(F('n07_10',2),F('n07_10',3)-.1,.06);
fx('jars_shake',F('n07_10',4)+.2,.06,.9);noise(F('n07_10',5)+.5,900,500,1,.2,.4,.09);for(const[i,m]of[72,81,81,79,81,77,72,72].entries())bell(F('n07_10',6)+.3+i*.17,m,.04);ms(Z('n07_10')+.6,.16);dn(A('n07_11')-.4,.17);deep(Z('n07_11')+.1,.35);
// 8 ночь
for(let t=F('n08_01')-.2;t<F('n08_01',4);t+=1)tick(t,.12);fx('laugh_crowd',F('n08_01',7)+.2,.05,1.5);fx('clang',F('n08_01',8)+1.1,.22);bed(F('n08_02'),A('n08_06'),180,.6,.01);fx('splat',F('n08_02',2)+1.2,.18);fx('creak',F('n08_02')+.4,.06);fx('cloth',F('n08_02',3)+.5,.06);fx('creak',F('n08_05')+.2,.09);pg(F('n08_05',2)+.9,.2);bonk(F('n08_05',2)+1.4,.2);
pg(Z('n08_05')+.4,.1);for(const n of[1,4,7,10,15,18])pg(F('n08_06',n)-.15,.075);sc(E('n08_06',2)+.1,.07);li(F('n08_06',6)+.1,.07);fx('door',F('n08_06',7)-.1,.05);fx('ladder',F('n08_06',16)+.7,.2);boing(E('n08_06',17)-.1);for(let i=0;i<3;i++)bell(F('n08_07',3)+.8+i*.3,[76,79,84][i],.05);bell(Z('n08_09')+.2,72,.05);
// 9
for(const l of['n09_01'])bed(A(l)-.3,A('n09_12'),180,.6,.008);boing(E('n09_03')+.05);tick(Z('n09_05')+.3,.1);tick(Z('n09_05')+.8,.1);bell(Z('n09_08')+.4,76,.06);osc(Z('n09_08')+1.95,900,1500,.004,.08,.06,'sine',.5);fx('tape',F('n09_10')+.2,.05,2.6);bell(Z('n09_11')+.3,67,.05);mr(Z('n09_11')+1.25,.11);rise(Z('n09_12')-.3,1.6);deep(Z('n09_12')+1.5,.3);
for(const[n,m]of[[1,67],[4,72],[6,76]]){bell(F('n09_13',n)+.05,m,.13);kick(F('n09_13',n)+.05,.2)}dn(F('n09_13',9)-.1,.15);deep(F('n09_13',9)+.4,.35);deep(F('n09_14')+.1,.25);for(let i=0;i<3;i++)whoosh(F('n09_14')+.3+i*.45,.4,.15);bell(F('n09_14',3)+.4,79,.06);bell(Z('n09_14')+.3,84,.06);fx('tape',Z('n09_15')-.2,.07,.7);boing(Z('n09_17')+.1);steps(F('n09_18',3),Z('n09_18')+.3,.45,.09);
// 10 обратный отсчёт
sc(F('n10_01')+1.3,.15);tick(F('n10_01',3)+.4,.15);tick(F('n10_01',3)+1,.15);const nn=(k,i,m)=>{kick(F(k,i)+.05,.25);bell(F(k,i)+.05,m,.12);tick(F(k,i)+.05,.2)};nn('n10_02',1,60);nn('n10_02',5,62);nn('n10_02',8,64);nn('n10_03',1,65);nn('n10_04',1,67);nn('n10_05',3,69);nn('n10_08',1,71);nn('n10_08',5,72);
pg(F('n10_02',2)+.3);fx('pencil',F('n10_02',4)+.3,.08,1.6,'loop');fx('cloth',F('n10_02',6)+.4,.08);boing(E('n10_02',7)-.2);for(let i=0;i<3;i++)fx('splat',F('n10_02',9)+.5+i*.55,.16);ding(E('n10_02',10),72);fx('meow',E('n10_02')-.1,.17);chp(F('n10_03',2)+.1,F('n10_03',3)-.1,.08);sadn(E('n10_03',3)-.5);fx('dig',F('n10_03',3)+1.2,.1,.8);fx('jars_shake',F('n10_03',4)+.6,.06,1.1);boing(E('n10_03')-.1);
fx('dial',F('n10_04',2)+.1,.1,1.3);boing(F('n10_04',3)+.9);bell(F('n10_04',4)+.2,79,.07);boing(E('n10_05',2)-.1);knock(F('n10_05',4)+1.0,.35);knock(F('n10_05',4)+1.2,.35);bell(F('n10_05',6)+.2,64,.06);whoosh(F('n10_07',2)+.7);ding(Z('n10_07')-.3,72);fx('cloth',F('n10_08',3)+.2,.1);bounce(F('n10_08',6)+.6);bounce(F('n10_08',6)+1.4);bell(F('n10_08',7)+.6,84,.06);mr(E('n10_08')-.3,.1);up(E('n10_08')+.1,.09);
// 11 праздник
bell(F('n11_01')+.1,60,.12);fx('slippers',F('n11_01',2)+.3,.1);fx('door',Z('n11_01')+.3,.15);for(let i=0;i<9;i++)bell(Z('n11_01')+.7+i*.12,[60,64,67,72,76,79,84,88,91][i],.06);li(F('n11_02',3)+.2,.1);for(const[i,m]of[72,76,79].entries())bell(F('n11_02',5+i)+.1,m,.09);fx('sparkle',F('n11_02',8)+.2,.06);boing(E('n11_02',9)-.1);fx('laugh',F('n11_03')+.2,.05,2);coo(E('n11_03',4)-.1,.17);boing(E('n11_03',6)-.1);bell(F('n11_03',8)+.5,79,.06);boing(Z('n11_08')+.05);
fx('door',F('n11_10')+.4,.07);bed(F('n11_10')+.5,A('n11_11')-.2,420,.6,.01);bell(Z('n11_10')+.4,76,.06);bell(Z('n11_10')+1.2,79,.05);fx('door',F('n11_11'),.07);boing(Z('n11_13')+.1);knock(A('n11_15')-.25,.5);bonk(Z('n11_15')+.02,.2);fx('laugh',Z('n11_15')+.12,.16,2.5);
for(let i=0;i<12;i++){const t=A('n11_16')-.35+i*1.49;fx('chime',t,.13,1.9)}rise(F('n11_16',5)+.3,2.6);mr(F('n11_16',5)+1,.14);for(const n of[1,2,3])up(F('n11_17',n)+.1,.13);wing(F('n11_17',3)+.8,.15);fx('chime',F('n11_17',4)+.0,.2,2.4);fx('cheer',Z('n11_18')-.25,.24,2.6);fx('firework',A('n11_18')+.2,.17,4.2);crash(A('n11_18')+.05);
// 12
fx('splash',F('n12_01')+.6,.03);for(const n of[2,3,4,5])pluck(F('n12_01',n)+.1,60+n*2,.06);sc(F('n12_02')+1.2,.07);bell(E('n12_02'),84,.06);bell(F('n12_03',3)+.5,79,.06);ms(F('n12_04')+1.4,.07);bell(F('n12_04',2)+.8,84,.07);bell(E('n12_04')+.15,88,.07);fx('cloth',Z('n12_04')+2.3,.07);boing(Z('n12_04')+3.2);fx('laugh',Z('n12_04')+3.6,.09,1.2);
sn(F('n12_05')-.1,F('n12_05')+.9,.06);sc(F('n12_05')+.9,.16);coo(Z('n12_05')+.15,.2);[65,69,72,77].forEach((m,i)=>bell(TOTAL-.95+i*.03,m,.12));
}
