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
// ===== демо: сцена 1 =====
for(const[q]of S)noise(q-.05,500,1800,1,.05,.08,.025);
const Sx=S.map(q=>q[0]);
noise(0,300,1500,1.2,2.6,.15,.16);whoosh(Sx[1]+.1,.4,.35);whoosh(Sx[2],.4,.6);fx('bounce',Sx[2]+.5,.2,.35);pop(Sx[3]+.3,76);
engine(Sx[4]-.1,1.3,.16);fx('splash',Sx[4]+.55,.24,1.7);pop(Sx[4]+.3,70);pop(Sx[4]+.42,74);pop(Sx[5]+.25,79);
whoosh(Sx[6]+.18,.3,.3);fx('fence',Sx[6]+.35,.05,.6);whoosh(Sx[6]+.45,.3,.3);bonk(Sx[6]+.95,.3);ding(Sx[7]+.25,76);
steps(Sx[8],Sx[8]+1.2,.3,.25);fx('page',Sx[8]+.62,.2,.9);bonk(Sx[8]+.66,.35);
fx('pencil',Sx[9]+.5,.12,.6);for(let i=0;i<5;i++)pop(Sx[10]+.16+i*.1,67+i*3);whoosh(Sx[11]+.12,.25,.4);for(let i=0;i<5;i++)pop(Sx[12]+.1+i*.17,69+i*2);
deep(Sx[13]+.05,.35);for(let i=0;i<4;i++)fx('cloth',Sx[13]+.8+i*.05,.16,.5);fx('page',Sx[14]+.15,.14,.9);
bell(SB('k01_06',2),60,.08);fx('pencil',WD('k01_06','он',2)-.05,.13,.75);bell(WD('k01_06','первый'),55,.14);deep(WD('k01_06','первый'),.3);rise(Z('k01_07')+.1,.8);

// ===== сцены 2–15 =====
for(const[q]of S)if(q>28)noise(q-.05,500,1800,1,.05,.08,.02);
const aft=(k,d=0)=>Z(k)+d,sz=(t,v=.26)=>{fx('sneeze',t,v)},rn=(a,b,v=.1)=>fx('kidsrun',a,v,b-a,'loop'),hl=(a,b,v=.035)=>fx('hall',a,v,b-a,'loop'),lbl=(t,m=72)=>{pop(t,m)},wrt=(t,d=.7)=>fx('pencil',t,.11,d),clk=t=>{for(let i=0;i<4;i++)tick(t+i*.5,.1);deep(t,.22)},rus=(t,v=.16)=>fx('coats',t,v),tum=(t,v=.3)=>{fx('mats',t,v);deep(t,.25)},cart=(a,b,v=.14)=>fx('trolley',a,v,b-a,'loop');
// 2
hl(F('k02_01'),F('k02_02'));steps(F('k02_01'),F('k02_01',2),.3,.2);clk(F('k02_01')+.4);engine(F('k02_01',2),1.2,.1);
for(const[k,i]of[['k02_02',1],['k02_04',1],['k02_04',7],['k02_05',1]])wrt(F(k,i)+.25);
whoosh(F('k02_02',3)+1.25,.3,.5);bonk(F('k02_02',3)+1.5,.45);lbl(F('k02_04',2)+.5,72);lbl(F('k02_04',2)+1,76);whoosh(F('k02_04',3)+.45,.4,.35);lbl(F('k02_04',4)+.25,68);
sz(F('k02_04',9)+1.5,.32);engine(F('k02_04',9)+1.5,.9,.14);horn(F('k02_04',9)+1.6,.4);
lbl(F('k02_05',3)+.2,79);whoosh(F('k02_05',3)+.5,.6,.5);ding(F('k02_05',3)+1.65);for(let i=0;i<13;i++)pop(F('k02_05',5)+i*.08,64+i);bell(F('k02_05',6)+.4,55,.12);
// 3
lbl(F('k03_01',2)+.2);ding(F('k03_01',3)+.1,74);lbl(F('k03_02',2)+.55,60);lbl(F('k03_02',4)+.2,74);deep(F('k03_02',5)+.9,.2);pop(aft('k03_02',.2),84);fx('splash',aft('k03_02',.3),.08,.8);lbl(F('k03_03',2)+.2,76);tick(F('k03_03',4)+.2,.14);tick(F('k03_03',4)+.8,.14);whoosh(F('k03_03',6)+.2,.3,.3);deep(aft('k03_03',.55),.3);boing(aft('k03_03',1.4));
for(let i=0;i<4;i++)knock(F('k03_04')+i*.24,.8);deep(F('k03_07')+.1,.2);rise(F('k03_07',2)+.4,.9);deep(F('k03_07',3),.35);rn(aft('k03_08',.1),A('k03_09')-.1,.2);rn(A('k03_09')-.1,A('k03_09')+.8,.06);
// 4
hl(F('k04_01'),A('k04_07'));lbl(F('k04_01')+.25);steps(F('k04_01',3),F('k04_01',3)+1.4,.3,.2);fx('creak',aft('k04_02',.45),.15,.7);whoosh(aft('k04_02',.6),.4,.4);rus(aft('k04_02',1.2),.14);pop(aft('k04_02',1.6),79);whoosh(aft('k04_02',1.9),.3,.4);fx('door',aft('k04_02',2.2),.14,.7);
lbl(F('k04_03')+.15,74);noise(aft('k04_04',.4),1200,700,2,.3,.8,.1);ding(aft('k04_04',1.55));lbl(F('k04_05')+.15,76);whoosh(F('k04_05',3)+1,.5,.3);rise(A('k04_06')+.1,1);rn(F('k04_07')+.4,aft('k04_07'),.16);fx('whoosh',aft('k04_07',-.35),.14);tum(aft('k04_07',.12),.42);
fx('door',A('k04_13')-.3,.12,.9);whoosh(F('k04_14',3)+.5,.3,.3);bonk(F('k04_14',3)+.75,.2);deep(F('k04_16'),.3);
// 5
for(const[k,i]of[['k05_01',1],['k05_01',4],['k05_02',3],['k05_02',8]])fx('page',F(k,i)+.05,.14,.8);wrt(F('k05_01',2)+.1);rise(F('k05_01',6)+.6,1);whoosh(F('k05_01',7)+.3,.3,.5);bonk(F('k05_01',7)+.4,.35);fx('bounce',F('k05_01',8)+.05,.14,.4);fx('whoosh',aft('k05_01',.5),.16);crash(aft('k05_01',.9));bell(aft('k05_01',.95),88,.1);
deep(F('k05_02')+.5,.2);steps(F('k05_02',5),F('k05_02',6),.3,.2);fx('bike',F('k05_02',6),.14,1.1);sz(F('k05_02',6)+.2,.3);boing(F('k05_02',6)+.45);crash(F('k05_02',10)+.65);bonk(F('k05_02',10)+.7,.4);wrt(F('k05_02',12)+.05);for(let i=0;i<3;i++)fx('page',F('k05_02',13)+i*.35,.1,.45);for(let i=0;i<5;i++)pop(F('k05_02',14)+.05+i*.14,67+i*2);for(const i of[15,16,17])pop(SB('k05_02',i),64+(i-15)*5);wrt(F('k05_02',19)+.1,1.4);deep(F('k05_02',22)+.1,.2);fx('cloth',F('k05_02',24)+.1,.14,.5);bell(F('k05_02',28)+.3,62,.12);for(const q of[.45,.75])noise(aft('k05_02',q),900,2400,1.5,.12,.1,.12);deep(F('k05_04')+.4,.35);whoosh(F('k05_06'),.4,.7);
// 6
rn(F('k06_01'),F('k06_05',2),.13);whoosh(F('k06_01',3)+.2,.3,.3);sz(A('k06_02')-.05,.16);whoosh(A('k06_03')+.05,.4,.5);bonk(A('k06_03')+.6,.25);steps(F('k06_05',2),A('k06_06')-.5,.24,.3);fx('splash',A('k06_06')-.45,.22,1);for(let i=0;i<6;i++)boing(A('k06_06')-.2+i*.28);crash(F('k06_07')+.75);cart(F('k06_07'),A('k06_08')-.1);rn(F('k06_07',2),F('k06_07',3),.1);cart(A('k06_09')-.1,A('k06_10')-.1,.2);rise(A('k06_09'),1);cart(aft('k06_10',.02),aft('k06_10',.4),.26);fx('trolleyhit',aft('k06_10',.33),.42);deep(aft('k06_10',.35),.4);ding(aft('k06_10',1.05),76);
steps(F('k06_12'),F('k06_12')+1.3,.24,.35);fx('page',F('k06_16')+.6,.12,.7);wrt(F('k06_16',2)+.3);deep(F('k06_16',2)+.4,.25);deep(F('k06_18',2),.3);bell(A('k06_19'),58,.1);
// 7
for(let i=0;i<4;i++)tick(F('k07_01')+.1+i*.5,.12);noise(F('k07_01',3),5200,5600,6,.5,1.2,.03);for(const[d,m]of[[.35,72],[.95,76],[1.65,79]])pop(F('k07_04')+d,m);noise(F('k07_06')+.7,3000,4200,4,.15,.1,.06);noise(F('k07_06')+1.0,3000,4200,4,.15,.1,.06);
whoosh(F('k07_07',4)+.35,.3,.4);crash(F('k07_07',4)+.8);fx('cry',F('k07_07',5)+.2,.06,1.2);bell(F('k07_09'),67,.07);sadn(F('k07_09',2)+.2);steps(F('k07_09',3),F('k07_09',3)+.8,.26,.25);ding(F('k07_09',3)+.9,76);for(let i=0;i<4;i++)fx('bread',aft('k07_12',.15+i*.3),.13,.28);whoosh(aft('k07_14',.45),.2,.3);pop(aft('k07_14',.6),79);pop(aft('k07_14',1.0),72);sadn(aft('k07_14',1.25));
noise(F('k07_18'),5200,5600,6,.5,1.2,.03);for(let i=0;i<3;i++)tick(F('k07_18',2)+.05+i*.5,.2);pop(aft('k07_20',.5),80);
// 8
deep(F('k08_01',2),.3);whoosh(F('k08_02',3)+.3,.4,.4);fx('bounce',F('k08_02',3)+.35,.14,.4);fx('kidslaugh',F('k08_02',3)+.9,.12,1.2);rn(F('k08_04',2),A('k08_05')-.1,.1);fx('cloth',aft('k08_08',.7),.16,.4);deep(aft('k08_08',.95),.35);steps(F('k08_10'),F('k08_10',2),.42,.22);steps(F('k08_10',5),F('k08_10',5)+1.35,.4,.25);bonk(F('k08_10',5)+1.4,.5);fx('kidsgasp',F('k08_10',7)+.05,.2);steps(F('k08_10',9),aft('k08_10',.1),.42,.22);fx('door',aft('k08_10',-.1),.14,1);
{const a=aft('k08_10',.15),b=F('k09_01');fx('rain',a,.13,b-a,'loop')}fx('umbrella',aft('k08_10',.25),.2);fx('whoosh',aft('k08_10',1.0),.14);fx('umbrella',aft('k08_10',1.05),.2);rus(aft('k08_10',3.1),.1);fx('umbrella',aft('k08_10',3.4),.2);deep(F('k08_11',3),.25);bell(F('k08_11',3)+.3,64,.12);
// 9
fx('fridge',F('k09_01'),.045,A('k09_02')-F('k09_01'),'loop');clk(F('k09_01')+.3);rum(aft('k09_01',.2),.9,.06);for(let i=0;i<4;i++)fx('bread',F('k09_02')+.1+i*.35,.09,.3);deep(aft('k09_07',0),.35);fx('fridge',aft('k09_07'),.09,2,'loop');bell(aft('k09_07',1.65),58,.14);rus(F('k09_08',2)+.4,.12);for(let i=0;i<3;i++)fx('bread',F('k09_08',5)+.1+i*.33,.12,.3);for(let i=0;i<13;i++)pop(F('k09_08',6)+i*.07,64+i);ding(F('k09_08',7)+1.1,72);fx('flour',aft('k09_10',.12),.34);boing(aft('k09_10',.5));rus(F('k09_13')+.4,.1);lbl(F('k09_15')+.25,64);wrt(F('k09_15',2)+.2);deep(F('k09_15',3)+.3,.25);
// 10
clk(F('k10_01')+.35);fx('door',F('k10_01',4),.1,.7);steps(F('k10_01',4),F('k10_01',5),.36,.2);fx('splash',F('k10_01',5)+.42,.3,1.6);pop(aft('k10_01',.8),84);whoosh(F('k10_02',3)+.3,.5,.5);bonk(F('k10_02',4)+.16,.6);bounce(F('k10_02',4)+.8);steps(F('k10_02',6),F('k10_02',6)+1.1,.34,.2);fx('creak',F('k10_02',7)+.2,.16,.7);crash(aft('k10_02',.3));tum(aft('k10_02',.35),.3);rise(aft('k10_02',1.05),.4);fx('splat',aft('k10_02',2.0),.24);fx('creak',F('k10_03',2)+.2,.12,.8);
pop(WD('k10_06','компот'),72);fx('flour',WD('k10_06','мел'),.16);bonk(WD('k10_06','один'),.3);wing(WD('k10_06','голубь')-.1);coo(aft('k10_06',.9),.2);
noise(F('k10_07')+.1,2900,3000,8,.05,.5,.12);bounce(F('k10_07',2)+.3);bounce(F('k10_07',2)+.9);rn(F('k10_07',4),F('k10_07',6),.13);fx('fence',F('k10_07',7)+.33,.12,.4);whoosh(F('k10_07',7)+.4,.5,.6);fx('goal',F('k10_07',8)+.2,.3);ding(F('k10_07',9)+.1,79);noise(F('k10_07',11)+.2,300,420,1,1.5,2,.06);
// 11
clk(F('k11_01')+.3);coo(F('k11_01',2)+1.2,.12);bonk(F('k11_04')+.5,.35);coo(F('k11_04',3)+.3,.12);ding(F('k11_04',4)+2.1,74);for(let i=0;i<3;i++)pop(F('k11_07',3)+.05+i*.35,69+i*3);deep(F('k11_07',4)+.4,.3);steps(aft('k11_10',.15),aft('k11_10',1.9),.4,.2);for(const i of[1,4,5,6,7])fx('page',F('k11_11',i),.12,.5);deep(F('k11_11',3)+.1,.3);bell(F('k11_11',8)+.1,62,.13);deep(F('k11_11',10),.25);bell(A('k11_13'),69,.12);for(let i=0;i<4;i++)knock(F('k11_14')+.25+i*.52,.5);coo(F('k11_14')+2.2,.14);bell(F('k11_14',3)+.5,65,.11);deep(F('k11_14',5),.3);
// 12
steps(F('k12_01'),F('k12_01',3),.22,.4);steps(F('k12_01',3),F('k12_01',5),.4,.18);rus(F('k12_01',5)+1,.12);rus(aft('k12_01',.2),.3);deep(aft('k12_01',.6),.25);fx('page',aft('k12_03',.3),.13,.8);bell(F('k12_04',4),58,.12);rus(F('k12_07',4)+.4,.16);fx('bread',aft('k12_07',1.2),.2);for(let i=0;i<3;i++)fx('bread',F('k12_09')+.2+i*.4,.08,.3);steps(F('k12_12',2),F('k12_12',2)+1.6,.28,.2);fx('bread',F('k12_12',4)+.3,.08);deep(aft('k12_13',.3),.3);
// 13
rus(F('k13_01',3)+.8,.12);fx('splat',F('k13_01',4)+.3,.08);fx('bread',F('k13_01',6)+.45,.24);rus(F('k13_01',7)+.4,.2);for(let i=0;i<5;i++)fx('bread',aft('k13_04',.2+i*.38),.11,.3);rus(aft('k13_04',1.4),.22);for(const i of[1,2,3,4])rus(F('k13_06',i)+.05,.24);rus(F('k13_08')+.1,.24);for(const i of[3,4,5])fx('creak',F('k13_08',i)+.1,.2,.9);fx('rack',aft('k13_08',.1),.48);deep(aft('k13_08',.4),.45);rus(aft('k13_08',.8),.2);pop(aft('k13_08',2.5),76);fx('kidslaugh',aft('k13_08',2.3),.24,2.2);fx('kidslaugh',F('k13_09',1)+.2,.1,3);fx('page',F('k13_09',3)+.2,.14,.8);wrt(F('k13_09',7)+.9,1.2);
horn(aft('k13_12',.35),.5);engine(aft('k13_12',1.0),1.8,.14);rn(aft('k13_12',2.3),aft('k13_12',3.8),.13);sz(aft('k13_12',4.2),.3);engine(F('k13_13'),2.4,.1);engine(F('k13_13',3),3,.07);
// 14
wrt(F('k14_01')+.2);engine(F('k14_01',2),1.2,.1);fx('bell',F('k14_01',4)+.1,.12);hl(F('k14_01',4),F('k14_01',10),.06);whoosh(F('k14_01',5)+.3,.5,.3);crash(F('k14_01',5)+1.2);for(let i=0;i<7;i++)knock(F('k14_01',8)+.1+i*.22,.12);steps(F('k14_01',9),F('k14_01',12),.38,.2);rus(F('k14_01',12)+.15,.3);rus(F('k14_03',2)+.5,.16);fx('bread',F('k14_03',5)+.5,.24);bell(aft('k14_04',1.3),72,.1);ding(aft('k14_04',1.5),72);fx('page',F('k14_05',6),.12,.7);wrt(F('k14_05',8)+.05,1);wrt(F('k14_05',8)+1.3,.9);bell(F('k14_05',9)+.5,67,.1);
// 15
steps(F('k15_01'),F('k15_01',2),.4,.14);whoosh(F('k15_01',2)+1,.6,.5);rus(aft('k15_01',.2),.2);bonk(aft('k15_01',.5),.2);pop(aft('k15_01',.56),74);rus(aft('k15_01',1.1),.2);pop(F('k15_02',2)+.5,70);sz(aft('k15_06',.3),.3);rus(aft('k15_06',.5),.16);noise(aft('k15_06',1.4),3000,4200,4,.15,.1,.06);ding(aft('k15_08',.5),76);steps(aft('k15_08',.1),aft('k15_08',1),.36,.2);steps(A('k15_11')-.45,A('k15_11')+.1,.3,.3);whoosh(aft('k15_11',.35),.3,.6);for(let i=0;i<5;i++)pop(aft('k15_11',.4+i*.05),67+i*3);boing(aft('k15_11',.9));ding(aft('k15_11',3.6),72);
}