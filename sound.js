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
// звуки VoiceGen: здесь только список «что и когда», накладывает mix.py
const fx=(n,t,g,len=0,k='')=>{if(S0===0&&g>.012)(window.FXL??=[]).push([n,+t.toFixed(3),+g.toFixed(3),+len.toFixed(3),k])},rum=(t,len,g=.13)=>fx('rummage',t,g,len,'loop');
function env(t,a,d,v,wet=0,pan=0){const n=x.createGain(),p=x.createStereoPanner();p.pan.value=pan;n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(v,t+a);n.gain.exponentialRampToValueAtTime(.0001,t+a+d);n.connect(p);p.connect(out);if(wet){const w=x.createGain();w.gain.value=wet;p.connect(w);w.connect(rv)}return n}
function osc(t,f0,f1,a,d,v,type='sine',wet=0,pan=0){t=max(0,t);if(off(t))return;t-=S0;const o=x.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(max(1,f1),t+a+d);o.connect(env(t,a,d,v,wet,pan));o.start(t);o.stop(t+a+d+.05)}
function noise(t,f0,f1,q,a,d,v,type='bandpass',wet=0,pan=0){t=max(0,t);if(off(t))return;const r=rnd(t*7);t-=S0;const s=x.createBufferSource(),f=x.createBiquadFilter();s.buffer=nb;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+a+d);s.connect(f);f.connect(env(t,a,d,v,wet,pan));s.start(t,r);s.stop(t+a+d+.05)}
// ровный шум (дождь, река, толпа): края a и b плавные, стыки кусков перекрываются
function bed(a,b,f,q,v,type='bandpass',fa=.6,fb=.6){const s0=max(a,S0),s1=min(b,S1+.08);if(s1-s0<.2)return;const X=.08,s=x.createBufferSource(),l=x.createBiquadFilter(),n=x.createGain(),u=s0-S0,w=s1-S0;s.buffer=nb;s.loop=true;l.type=type;l.frequency.value=f;l.Q.value=q;n.gain.setValueAtTime(0,u);n.gain.linearRampToValueAtTime(v,u+min(s0===a?fa:X,(w-u)/2));n.gain.setValueAtTime(v,w-min(s1===b?fb:X,(w-u)/2));n.gain.linearRampToValueAtTime(0,w);s.connect(l);l.connect(n);n.connect(out);s.start(u,rnd(s0));s.stop(w)}
const pluck=(t,m,v=.1,pan=0)=>{osc(t,hz(m),hz(m),.004,.45,v,'triangle',.4,pan);osc(t,hz(m+12),hz(m+12),.003,.16,v*.35,'sine',0,pan)};
const bass=(t,m,v=.16,d=.35)=>osc(t,hz(m),hz(m),.008,d,v,'triangle');
const pad=(t,ms,d,v=.03)=>ms.forEach((m,i)=>{for(const e of[-.06,.06])osc(t,hz(m+e),hz(m+e),d*.35,d*.75,v,'triangle',.6,(i%3-1)*.4)});
const bell=(t,m,v=.12)=>{[1,2.76,5.4].forEach((k,i)=>osc(t,hz(m)*k,hz(m)*k,.003,2.2/(i+1),v/(i*2+1),'sine',.8))};
const kick=(t,v=.35)=>osc(t,130,42,.003,.2,v),hat=(t,v=.03)=>noise(t,8000,9000,1,.002,.04,v,'highpass'),tick=(t,v=.08)=>fx('clock',t,.03+v*.7,0,'hit');
const click=t=>{noise(t,2600,1500,3,.001,.05,.9);osc(t,900,300,.001,.06,.35);osc(t+.01,70,34,.005,.9,.5);osc(t+.02,1500,120,.02,.9,.08,'sine',1)};
const whoosh=(t,d=.4,v=.3)=>fx('whoosh',t,.04+v*.18),rwhoosh=(t,d=.6,v=.3)=>noise(t,3000,240,1.2,d*.85,d*.1,v,'bandpass',.2);
const bounce=(t,v=.3)=>fx('bounce',t,.14),boing=t=>fx('boing',t,.13),bonk=(t,v=.5)=>fx('bonk',t,v*.4);
const horn=(t,d,v=.07)=>fx('horn',t,.05+v*1.4,d+.5),brake=(t,d,v=.13)=>fx('brake',t,.13,d+.6);
const engine=(t,d,v=.14)=>{osc(t,62,88,d*.6,d*.5,v,'sawtooth');noise(t,180,320,1,d*.6,d*.5,v)};
function groove(a,b,v=1,bpm=112,tr=0){const B=60/bpm/2,P=[[60,64,67,72],[55,62,67,71],[57,64,69,72],[53,60,65,69]];for(let i=0,t=a;t<b-.05;i++,t=a+i*B){const c=P[Math.floor(i/8)%4].map(m=>m+tr),k=i%8;pluck(t,c[[0,2,3,2,1,3,2,1][k]]+12,.055*v,k%2?.3:-.3);if(k===0||k===3||k===6)bass(t,c[0]-24,.17*v);if(k%2)hat(t,.022*v);if(k%4===2)noise(t,1800,1500,2,.002,.07,.09*v)}}
const crash=t=>fx('clang',t,.2);
const knock=(t,v=.5)=>fx('knock',t,.05+v*.2,0,'hit');
const steps=(a,b,dt=.42,v=.12)=>fx('steps',a,.05+.25*v,b-a,'loop');
const N0=.05;
// шорох и вилка
rum(N0,1.15,.17);
groove(1.15,A('k2')-.1,.8,108);
for(const[t]of S)if(!(t>SB('d1')-1&&t<SB('s6_03',6)-.5||t>SB('s7_02')-1&&t<SB('e1')-1)){noise(t-.05,500,1800,1,.05,.08,.035)}
osc(A('m1')+.0,1400,900,.01,.05,.0001);
const slide=(t,v=.35)=>fx('drawer',t-.03,.17);
slide(A('n2')+.12);bell(Z('n2')-.7,60,.05);
for(let t=Z('n2')-.7;t<Z('n2')+.08;t+=.05)osc(t,205,190,.01,.05,.02,'sawtooth');
osc(A('n3')+.2,300,190,.5,.5,.04,'triangle',.4);
osc(Z('n3')-.8,340,170,.02,.5,.12,'triangle',.3);
steps(A('n4')-.05,A('n4')+1.05,.37,.35);groove(A('n4')-.15,Z('n4')+.1,.7,108);bonk(A('n4')+1.05,.3);slide(A('n4')+1.55);rum(A('n4')+2.05,.8);
const so=Z('n4')+.3;[72,76,79,84,88].forEach((m,i)=>bell(so+i*.06,m,.1));pad(so,[60,64,67,72],1.2,.05);
osc(Z('m3')+.3,520,130,.02,.7,.06,'triangle',.4);
for(const d of[0,.25,.5])knock(LN.KN+d,.8);fx('door',LN.KN+.95,.15);
{const m=A('g1')-.05;[48,55,60].forEach(n=>osc(m,hz(n),hz(n),.02,.35,.05,'sawtooth',.3));[50,57,62].forEach(n=>osc(m+.4,hz(n),hz(n),.02,.5,.04,'sawtooth',.3))}
osc(Z('g1')+.45,900,1300,.02,.08,.07,'sine',.2);
noise(Z('g1')+1.0,1500,2600,3,.4,.2,.1);bonk(Z('m4')-1.55,.0001);
for(let t=Z('m4')+.2;t<A('m5')-.3;t+=.4)tick(t,.12);
slide(LN.OP+.4);
fx('rumble',LN.OP+.5,.17,LN.TR-LN.OP-.4,'loop');osc(LN.OP+.6,38,88,2.1,.2,.4);
horn(LN.OP+1.95,.75,.1);kick(LN.TR,.9);crash(LN.TR+.05);fx('boom',LN.TR-.02,.34);horn(LN.TR+.15,.9,.09);
for(let i=0;i<16;i++){const t=LN.TR+.2+i*.15;kick(t,.22*(1-i/20));noise(t+.05,900,500,2,.002,.05,.2*(1-i/20))}
// звуки шуток вступления и новых способов открыть ящик
whoosh(12.42);bonk(12.62,.45);fx('clang',14.05,.12);bonk(21.2,.45);
const buzz=(a,b)=>{for(let q=a;q<b;q+=.16)osc(q,185+25*sin(q*9),200+25*sin(q*9+1),.05,.13,.028,'sawtooth',.1,sin(q*3.1)*.6)};
buzz(Z('n2')-.7,Z('n2')+.9);buzz(SB('s3_05',6),SB('s3_05',6)+1.5);buzz(SB('b3',2)+.4,SB('b3',2)+1.9);
bonk(SB('s2_03',6)+.35,.4);
const E1=SB('s2_01')-.5;groove(LN.TR+1.0,E1-.6,1,120,2);[62,66,69,74].forEach((m,i)=>bell(E1-.5+i*.03,m,.09));
// ===== части 2–9 =====
const B=SB,E=SE,w=WD,pop=(t,m=76)=>{fx('pop',t,.12);osc(t+.03,hz(m),hz(m),.003,.25,.07,'triangle',.4)},ding=(t,b=72)=>{fx('sparkle',t,.08);[0,4,7,12,16].forEach((m,i)=>bell(t+i*.055,b+m,.09));pad(t,[b-12,b-8,b-5,b],1.1,.045)},sadn=(t)=>{[64,63,60].forEach((m,i)=>osc(t+i*.28,hz(m),hz(m-.3),.02,.32,.07,'triangle',.4))},rise=(t,d=.5)=>osc(t,300,1000,d*.9,.1,.07,'triangle',.3),deep=(t,v=.5)=>{osc(t,82,48,.01,1.6,v);noise(t,240,90,1,.01,.6,v*.6,'lowpass')},meow=(t,v=.09)=>fx('meow',t,.05+v),train_=(a,b,v=.2)=>fx('train',a,v*.6,b-a,'loop'),crowd=(a,b,v=.12)=>fx('crowd',a,.03+v*.5,b-a,'loop'),scratch=(a,b)=>fx('pencil',a,.12,b-a,'loop'),wind=()=>{};
// колыбельная «про зайца и луну» — своя мелодия
const LUL=[[67,1.5],[72,.5],[71,1],[67,1],[69,1.5],[65,.5],[64,2],[65,1.5],[69,.5],[67,1],[64,1],[62,1.5],[64,.5],[60,2]],LC=[[48,55,64],[53,57,65],[53,60,69],[48,55,64]];
const lul=(a,b,v=1,q=.44,full=0)=>{let t=a,i=0,bt=0;while(t<b-.2){const[m,d]=LUL[i%LUL.length];bell(t,m+12,.075*v);if(full)osc(t,hz(m),hz(m),.06,d*q*1.1,.06*v,'triangle',.7);t+=d*q;i++}for(let k=0,z=a;z<b-.4;k++,z+=4*q){pad(z,LC[k%4].map(x=>x+12),4*q,.024*v*(full?1.6:1));if(full)bass(z,LC[k%4][0],.1*v,1.2)}};
const F=(k,i,d=0)=>B(k,i)-.12+d,op=t=>slide(t+.08,.35),gr=(a,b,v=.75,bp=112,tr=0)=>groove(a,b,v,bp,tr);
// 2 очередь
noise(F('s2_01',1)+.5,900,500,1.5,.1,.2,.15);noise(F('s2_01',2),200,120,1,.05,1.2,.5,'lowpass');steps(F('s2_01',2)+.2,F('s2_01',2)+1.1,.22,.3);bonk(E('s2_02')+.8,.25);
gr(F('s2_03',1),F('s2_03',10),.8,114,2);crowd(F('s2_03',2),F('s2_03',4)-.1,.16);noise(F('s2_03',4)+.2,5000,3000,1,.1,1.1,.07,'highpass');sadn(F('s2_03',5)+1.3);op(F('s2_03',6));ding(F('s2_03',7));pop(E('s2_03',7)+.5,84);op(F('s2_03',9)-.1);rise(F('s2_03',10),.25);meow(F('s2_03',10)+.75);
steps(w('s2_03','он'),w('s2_03','он')+2.8,.17,.1);meow(w('s2_03','ушёл')+.8,.05);gr(F('s2_03',12),F('s2_03',13)+1,.8,114,2);op(F('s2_03',13));ding(w('s2_03','мяч',2)-.1,74);bounce(w('s2_03','мяч',2)+.7,.3);
sadn(E('s2_04')+.2);rum(F('s2_05',1)+.2,F('s2_06',1)-F('s2_05',1)-.4);for(let t=F('s2_05',2);t<F('s2_05',3);t+=.5)tick(t,.14);osc(F('s2_05',3),200,110,.4,.5,.12,'triangle',.2);
deep(F('s2_06',2)+1.5,.25);sadn(E('s2_06',2)+.3);knock(F('s2_07',1),.6);knock(F('s2_07',1)+.18,.5);pad(F('s2_07',2),[57,60,64],2.2,.05);
rise(w('s2_09','холодильник'),.6);ding(w('s2_09','холодильник')+.65,67);pad(F('s2_09',2),[60,64,67,72],2.6,.05);gr(F('s2_09',4),F('s2_09',5)-.1,1,132,5);sadn(E('s2_09',6)-.2);pop(F('s2_09',6)+1.0,60);
noise(E('s2_09',6)+1.45,1500,900,3,.05,.2,.15);tick(E('s2_09',6)+1.95,.2);pad(F('s2_10k',1),[57,64,69],1.8,.035);rum(F('s2_11',1)-.1,1.2);op(F('s2_12',1)+.35);bonk(F('s2_12',1)+1.1,.35);[69,72,76].forEach((m,i)=>bell(E('s2_12')+.7+i*.35,m,.06));
// 3 проверка
gr(F('s3_01',1),F('s3_01',3)+.6,.7,100,-3);noise(F('s3_01',3)+.95,600,1800,2,.12,.05,.3);bonk(F('s3_01',3)+1.2,.5);boing(F('s3_01',3)+1.25);
[['s3_01',4],['s3_03',6],['s3_05',3]].forEach(([k,i])=>{whoosh(F(k,i),.3,.4);pop(F(k,i)+.4)});whoosh(F('s3_01',5)+.7,.2,.2);fx('medal',F('s3_01',5)+1.0,.13);
gr(F('s3_02k',1),F('s3_03',1)+1,.7,100,-3);op(F('s3_03',1));bell(F('s3_03',2),60,.05);deep(F('s3_03',3),.3);for(let t=F('s3_03',4)+.2;t<F('s3_03',5);t+=.5)tick(t,.12);boing(F('s3_03',5)+.5);sadn(F('s3_03',5)+1);
gr(F('s3_03',6)+.5,F('s3_03',8)-.2,.7,100,-3);noise(F('s3_03',7)+.6,800,400,1.5,.2,.2,.2);lul(F('s3_03',8)+.1,F('s3_04k',1)-.3,.8);whoosh(F('s3_05',1)-.1,.25,.5);ding(F('s3_05',1)+.05,69);boing(F('s3_05',2));for(let t=E('s3_05',2)+.6;t<F('s3_05',3)-.2;t+=.4)tick(t,.12);
op(F('s3_05',5));for(let t=F('s3_05',6);t<F('s3_06',1)-.1;t+=.05)osc(t,205,190,.01,.05,.02,'sawtooth');for(const d of[.75,1.05,1.35])noise(F('s3_07',1)+d,1800,900,2,.01,.07,.16);rise(F('s3_07',2),.4);ding(F('s3_07',2)+.4,65);
for(let i=0;i<4;i++)pop(F('s3_07',3)+i*.1+.05,64+i*2);pad(F('s3_07',3),[57,60,64],2,.04);pad(F('s3_07',4),[60,64,67,72,76],3.4,.06);[72,76,79,84,88].forEach((m,i)=>bell(F('s3_07',4)+.2+i*.17,m,.08));
// 4 цена
gr(F('s4_01',1),F('s4_01',3)-.05,.75,108);boing(F('s4_01',2)+.3);bell(F('s4_01',3)+.1,79,.08);gr(F('s4_01',4),F('s4_01',6)-.05,.6,100);for(let i=0;i<9;i++)osc(F('s4_01',4)+.3+i*.33,3200+rnd(i)*900,3000,.001,.08,.04,'sine',.2);bell(F('s4_01',6)+.1,75,.07);
pad(F('s4_01',7),[45,57,60],3.4,.05);wind(F('s4_01',7),F('s4_03',2),.05);deep(E('s4_02')+.7,.35);pad(E('s4_02')+.8,[45,52,60],3,.05);
for(const n of[2,3,5]){scratch(F('s4_03',n)+.1,F('s4_03',n)+1.0)}for(const n of[1,2]){const t=w('s4_03','потеряла',n);scratch(t,t+.6);deep(t+.1,.18)}lul(w('s4_03','которые')-.1,F('s4_03',6)-.2,.9);
pad(F('s4_03',6),[53,57,60],2.6,.05);for(let i=0;i<4;i++)osc(w('s4_03','она')+i*.16,900+i*60,1900,.2,.6,.03,'sine',.7);pad(w('s4_03','она'),[52,55,59],2,.05);
pad(F('s4_03',7),[48,55,64],2.4,.035);lul(F('s4_03',8),F('s4_03',10)-.1,1);pad(F('s4_03',10),[48,55,64],2.6,.03);bell(E('s4_03',11)+.1,79,.05);bell(E('s4_03',11)+.75,84,.04);pad(E('s4_04')+.1,[45,52,60],1.8,.05);
for(const d of[0,.333,.667])knock(F('s4_05',1)+d,.7);steps(F('s4_05',3)+.6,F('s4_05',3)+3,.42,.16);pad(F('s4_05',3)+.4,[45,52,57,60],3.6,.05);bell(E('s4_05',3)+1.6,76,.05);bell(E('s4_05',3)+2.3,72,.045);
// 5 закрыта
tick(F('s5_01',1)+.1,.3);gr(F('s5_01',1),F('s5_01',3)-.1,.6,100,-2);crowd(F('s5_01',3),B('s5_02')-.05,.3);crowd(B('s5_02')-.05,B('s5_03k')-.1,.08);deep(E('s5_03k')+.05,.35);pad(F('s5_04',1),[45,52,60],4.5,.045);
steps(F('s5_04',3)+.05,F('s5_04',3)+2,.39,.26);op(F('s5_04',3)+2.45);wind(F('s5_04',4),F('s5_04',6),.1);rum(F('s5_04',5)+.2,1.5);
for(const[n,m]of[[6,2300],[7,2500]]){osc(F('s5_04',n)+.1,m,m*.97,.001,.5,.12,'sine',.5);osc(F('s5_04',n)+.1,m*2.7,m*2.6,.001,.25,.05,'sine',.5)}osc(F('s5_04',7)+.2,2700,2600,.001,.4,.09,'sine',.5);sadn(F('s5_04',8)+1.3);
pad(F('s5_04',9),[53,57,60,64],4,.04);[76,72,69].forEach((m,i)=>bell(F('s5_04',11)+i*.4,m,.07));pad(F('s5_06',1),[50,57,60],3.6,.045);bell(w('s5_06','почти'),84,.06);bell(w('s5_06','почти')+.4,83,.05);pad(F('s5_07',1),[45,52,60],3.4,.05);kick(E('s5_07',2)+1.15,.5);rise(E('s5_07',2)+1.15,.5);
// 6 поиски
gr(F('s6_01',1),F('s6_01',2),1,124,2);rum(F('s6_01',2),1.1);bonk(w('s6_01','найти'),.3);gr(F('s6_01',3),F('s6_01',7)+1.9,.85,124,2);for(let i=0;i<7;i++)pop(F('s6_01',4)+i*.11,67+i*2);
for(let i=0;i<7;i++){const t=F('s6_01',5)+.3+i*.42;bonk(t,.22);noise(t,700,300,1,.01,.12,.2)}crash(F('s6_01',7)-.1);bonk(F('s6_01',7)+2.15,.5);boing(F('s6_01',7)+2.2);
fx('phone',F('s6_01',8)-.1,.09,1.3);gr(F('s6_01',8)+.5,w('s6_01','мама'),.5,96);lul(w('s6_01','мама')-.05,F('s6_01',10),.8);wind(F('s6_01',10),F('s6_01',13),.22);pad(F('s6_01',10),[45,52,57],3.5,.04);osc(F('s6_01',12)+.3,240,230,.02,.12,.1,'triangle',.2);osc(F('s6_01',12)+.9,250,235,.02,.12,.1,'triangle',.2);
for(const d of[0,.3,.6])knock(F('s6_01',13)+d,.8);fx('door',F('s6_01',14)-.05,.14);{const m=F('s6_01',14)+.3;[48,55,60].forEach(n=>osc(m,hz(n),hz(n),.02,.35,.05,'sawtooth',.3));[53,60,65].forEach(n=>osc(m+.4,hz(n),hz(n),.02,.6,.04,'sawtooth',.3))}
rise(E('s6_02')+.4,.4);const TB=E('s6_02')+1.15;horn(TB+.1,.7,.08);train_(TB+.2,F('s6_03',2),.24);boing(TB+.55);boing(TB+.65);gr(TB+.6,E('s6_03',5)+.55,.95,126,2);gr(F('s6_03',6)+.9,F('s6_03',10)-.05,.95,126,2);horn(F('s6_03',1)+.3,.5,.06);train_(F('s6_03',2),E('s6_03',5)+.7,.16);sadn(F('s6_03',5)+.4);meow(w('s6_03','но')+1.7,.06);brake(F('s6_03',6),.8,.08);
for(let i=0;i<6;i++)knock(F('s6_03',7)+.3+i*.314,.35);scratch(F('s6_03',8)+.4,F('s6_03',8)+1.1);pop(F('s6_03',8)+.8);fx('dig',F('s6_03',9)+.2,.15,F('s6_03',10)-F('s6_03',9)-.4,'loop');
sadn(F('s6_03',10)+.5);wind(F('s6_03',11),F('s7_01',1),.09);pad(F('s6_03',11),[53,57,60,64],3,.05);pad(F('s6_03',12),[50,57,60,65],4,.05);pad(E('s6_04',1),[45,52,60,64],2.4,.05);deep(E('s6_04',2)+.3,.3);
// 7 третий ящик
wind(F('s7_01',1),F('s7_02',1),.07);wind(F('s7_03',1),F('s7_03',2),.07);fx('door',F('s7_01',1),.12);steps(F('s7_01',1)+.3,F('s7_01',1)+2.3,.45,.2);pad(F('s7_01',3),[45,52,57],5,.035);tick(F('s7_01',5)+.3,.12);
for(const[n,m]of[[7,60],[8,62],[9,64]]){kick(F('s7_01',n),.3);bell(F('s7_01',n)+.05,m,.09)}op(F('s7_01',10)+.3);deep(F('s7_01',11),.3);op(F('s7_01',12));op(F('s7_01',13)+.05);deep(F('s7_01',14),.4);bell(F('s7_01',15)+.5,79,.05);bell(F('s7_01',15)+1.1,84,.05);pad(F('s7_02',1),[60,64,67],2,.045);
pad(F('s7_03',2),[57,60,64],3,.04);[['а',72],['смотрела',74]].forEach(([k,m])=>{const t=w('s7_03',k,k==='а'?2:1);bell(t+.1,m,.07)});pad(F('s7_03',3),[53,57,60,65],4,.045);pad(F('s7_03',5),[52,55,60,64],3.6,.05);
lul(F('s7_03',8)-.2,F('s7_03',14)-.2,1.05,.46);pad(F('s7_03',12),[45,52,57,64],3.6,.05);pad(F('s7_03',13),[53,60,65,69],3.2,.05);
osc(LN.RV+.1,60,90,1.8,.6,.2);rise(LN.RV+.9,1.3);for(let i=0;i<12;i++)bell(LN.RV+1.1+i*.12,[72,76,79,84][i%4]+(i>7?12:0),.05);pad(LN.RV+.8,[48,55,60,64,67],2.6,.07);ding(F('s7_04',1),72);pad(F('s7_04',1)+.8,[53,57,60,65],3,.05);fx('cloth',F('s7_04',2)+.9,.07);bell(F('s7_04',2)+1.3,84,.07);
// 8 нашёл
wind(F('s8_01',1),F('s8_04',5),.06);lul(F('s8_01',1),F('s8_01',3)+1.2,.75,.5);fx('cloth',F('s8_01',4)+.3,.08);pad(F('s8_01',3)+1.4,[53,57,60,64],4,.05);lul(F('s8_01',5),F('s8_02',1)-.6,.9,.5);pad(E('s8_02')+.2,[45,52,57,60],3,.05);bell(E('s8_02')+.9,81,.05);pad(F('s8_03',1),[53,60,65],3,.05);
const LS=F('s8_04',2)+1.1;pad(F('s8_04',1),[48,55,60,64],3,.05);lul(LS,F('s8_04',5)-.1,1.25,.5,1);pad(F('s8_04',5),[53,57,60],2.6,.04);noise(F('s8_04',6)+.9,400,250,3,.05,.35,.35);noise(F('s8_04',6)+1.4,450,250,3,.05,.25,.3);[60,64,67,72,76].forEach((m,i)=>bell(E('s8_04',7)+.9+i*.18,m,.08));pad(E('s8_04',7)+.9,[48,55,60,64,67],1.8,.06);
// 9 конец
gr(F('s9_01',1)+.1,F('s9_02',1)-.1,.85,114,2);tick(F('s9_01',2)+.2,.25);bonk(F('s9_01',3)+.9,.3);bell(F('s9_01',5)+.5,84,.08);noise(w('s9_01','печь')-.2,5000,4000,1,.1,1,.08,'highpass');boing(w('s9_01','что')+1.0);fx('door',F('s9_01',6)+.35,.12);
ding(F('s9_03',1),76);for(let t=F('s9_06',1)+.2;t<F('s9_06',2)-.1;t+=.5)tick(t,.12);sadn(F('s9_06',2)+.3);bonk(E('s9_06',3)+.1,.3);
const KT=F('s9_06',4);for(const d of[.5,.8,1.1,2.1,2.4,2.7,3.9,4.1])if(KT+d<F('s9_07',1)-1.4)knock(KT+d,.75);for(const d of[1.2,1.5])knock(F('s9_06',5)+d,.6);pad(F('s9_06',5),[45,51,57],2.6,.04);op(E('s9_06',5)+2.2);rise(E('s9_06',5)+2.6,.3);boing(E('s9_06',5)+2.75);
horn(E('s9_07',2)+.25,.3,.05);noise(E('s9_07',2)+.95,1500,2600,3,.3,.2,.12);gr(E('s9_07',2)+1.7,TOTAL-1.15,1,120,2);[62,66,69,74].forEach((m,i)=>bell(TOTAL-1.05+i*.03,m,.1));

// ===== новые сцены =====
const wal=(a,b,v=1,q=.36)=>{const M=[76,79,84,83,79,76,77,81,86,84,81,77,76,79,84,88,84,79,81,77,74,72,0,0],C=[48,53,48,55];for(let t=a,i=0;t<b-.3;t+=q,i++){const m=M[i%24],c=C[Math.floor(i/6)%4];if(m)osc(t,hz(m-5),hz(m-5),.03,q*1.5,.05*v,'triangle',.6);if(i%3===0)bass(t,c-5,.12*v,.3);else for(const k of[4+7,7+7,12+7])osc(t,hz(c-5+k),hz(c-5+k),.01,.14,.022*v,'triangle',.4)}};
const oom=(a,b,v=1,q=.27)=>{const M=[43,0,38,0,43,0,38,0,45,0,40,0,43,0,38,0],H=[67,71,74,71,67,64,66,67];for(let t=a,i=0;t<b-.1;t+=q,i++){const m=M[i%16];if(m){osc(t,hz(m),hz(m)*.985,.02,.17,.17*v,'sawtooth',.15);osc(t,hz(m),hz(m),.02,.2,.2*v,'triangle')}else{hat(t,.05*v);for(const k of[59,62])osc(t,hz(k),hz(k),.005,.08,.03*v,'triangle')}if(i%2===0)pluck(t,H[(i/2)%8]+12,.07*v);if(i%4===0)kick(t,.22*v)}};
const tubaS=t=>[46,45,44,41].forEach((m,i)=>osc(t+i*.34,hz(m),hz(m-(i>2?1.5:.2)),.03,i>2?.75:.26,.2,'sawtooth',.25));
// А: астроном и дедушка Егор
gr(F('a1',1)-.3,E('a2')+.1,.55,100,-3);op(E('a3')+.45);ding(E('a3')+1.4,71);pad(F('a4',1),[57,60,64,69],2,.04);scratch(F('a4',2)+1.3,F('a4',2)+1.9);
for(let i=0;i<4;i++)bounce(w('a4','он')+.35+i*.45,.2);[76,74,71,69,64].forEach((m,i)=>bell(w('a4','он')+.3+i*.4,m,.06));steps(F('a4',3)+.1,F('a4',3)+2.2,.42,.12);pad(F('a4',3),[45,52,57,60],3.4,.045);fx('cloth',F('a4',4)+.3,.07);
wal(F('a5',2)-.2,F('a6',1)-.1,1);pad(F('a6',1),[45,52,57],1.8,.04);op(F('a6',2)+.45);ding(w('a6','билет')-.05,69);wal(F('a6',3),F('a6',5)-.05,.65,.42);fx('cloth',F('a6',5),.08);pop(E('a6',5)+.35);fx('phone',E('a6',5)+1.7,.07,1.1);
// Б: мэр
fx('phone',F('b1',1)-.35,.1,1.2);oom(F('b1',2)-.1,F('b2',1)-.15,1);brake(F('b1',2)+.9,.5);op(F('b3',1)+.35);for(let i=0;i<9;i++)osc(F('b3',2)+.4+i*.16,210+rnd(i)*40,190+rnd(i+3)*40,.03,.13,.03,'sawtooth',.2,Math.sin(i));sadn(F('b3',2)+1.5);
boing(E('b5')+.05);op(F('b6',1)+.75);tubaS(E('b6')+.65);
// В: чайник в холодильнике, папа в коридоре
for(const[m,k]of[[64,0],[63,.5],[68,1.05]])bell(F('c1',1)+.1+k,m,.06);tick(F('c1',2)+.1,.15);pad(F('c1',2),[45,52,56],2.4,.045);pad(F('c1',3),[44,51,56],2,.045);pad(F('c1',4),[45,52,57,60],4.4,.05);for(let t=F('c1',4)+.5;t<E('c3',2)+.8;t+=1)tick(t,.06);pad(F('c2',1),[53,57,60],3,.045);pad(F('c3',1),[52,55,60],4.2,.045);bell(F('c3',2)+.9,76,.06);bell(F('c3',2)+1.5,72,.05);
// Г: ночной поезд
{const n0=E('s6_03',5)+.6,n1=F('s6_03',6)-.05;fx('train',n0,.055,n1-n0,'loop');horn(n0+.5,.6,.015);lul(F('d1',2),F('d2')-.25,.8,.5);pad(F('d2'),[57,60,64],3,.035);pad(E('d2')+1.2,[53,57,60,64],4,.045);bell(E('d2')+1.0,76,.05);pad(F('d3',2),[50,57,60,65],4,.05);bell(E('d4')+.5,79,.07);bell(E('d4')+.95,84,.06);
lul(F('d5',1),F('d5',6)-.2,.85,.52,0);fx('cloth',w('d5','укрывает')-.1,.12);fx('cloth',w('d5','укрывает')+.6,.08);pad(F('d5',6),[45,52,57],3,.035);for(let i=0;i<5;i++)osc(F('d5',7)+.35+i*.24,[1209,1336,1477][i%3],[1209,1336,1477][i%3],.004,.09,.035);osc(F('d5',8)+.35,420,300,.004,.14,.06);for(let i=0;i<5;i++)osc(F('d5',9)+.2+i*.22,[1336,1209,1477][i%3],[1336,1209,1477][i%3],.004,.09,.035);
pad(F('d6',1),[53,57,60,65],4,.045);pad(E('d6')-2.6,[48,55,60,64],3.2,.05);[72,76,79].forEach((m,i)=>bell(E('d6')+.1+i*.25,m,.06));lul(F('d7',1),n1-.4,1,.44)}
// тихие подклады, чтобы не было провалов в полную тишину
pad(E('c3',2)+.3,[45,52,57],3,.03);pad(F('s4_03',2),[45,50,57],2.6,.025);pad(F('s6_01',12)-.6,[45,52,57],3,.03);pad(E('s7_04')-.3,[53,57,60,64],2.4,.03);pad(E('s8_03')-.4,[53,60,65],2.8,.03);pad(F('e1',2)-.2,[45,52,57],3.4,.025);pad(F('e1',4)-.4,[48,55,60],2.6,.025);
// Д: очередь, которая ничего не просит
pad(F('e1',1),[45,52,57],2.2,.04);sadn(F('e1',2)+1.7);for(const x of[.75,1,1.25])knock(F('e1',3)+x,.6);fx('door',F('e1',4)-.05,.14);crowd(F('e1',5)-.1,F('e1',6),.08);
gr(F('e1',5),F('e1',12)-.1,.6,104);pop(F('e1',6)+.35,79);boing(F('e1',7)+.6);meow(F('e1',9)+.35,.07);fx('cloth',F('e1',10)+.1,.06);for(const k of[0,.75,1.5])fx('cloth',w('e1','сорок')-.1+k,.05);wal(F('e1',12)-.05,F('e1',13)-.1,1);steps(F('e1',12)+.1,F('e1',12)+.95,.3,.1);
pad(F('e1',13),[53,57,60,64],2.4,.05);tick(F('e1',13)+1.4,.2);fx('kettle',F('e1',14)+.0,.06);ding(F('e1',14)+.1,67);rum(F('e1',15)+.2,2.0,.1);lul(F('e1',16)-.1,F('e2')-.35,1.1,.44,1);bell(E('e2')+.4,76,.06);boing(E('e3',2)+.3);gr(E('e3',2)+.7,F('s9_01',1)+.02,.7,114,2);
}