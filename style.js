// Стиль: персонажи плоские, с толстым фиолетовым контуром; фон объёмный. Кисти с пальцами, жесты.
let CID=0;const cel=(on,f)=>{const o=CEL;CEL=on;try{return f()}finally{CEL=o}},wrapC=(f,on)=>function(...a){return cel(on,()=>f.apply(this,a))};
const POSE={fist:[1,1,1,0],open:[0,.04,.08,1],point:[0,1,1,.1],peace:[0,0,1,.1],rest:[.34,.42,.5,.55],grab:[.72,.76,.8,.35],thumb:[1,1,1,1.25],flat:[.05,.05,.05,.35]};
// кисть: ладонь и пальцы отдельными деталями, у каждой свой контур. fl — зеркально
function hand3(M,pose='rest',t=0,fl=1,sc=1){const P=typeof pose==='string'?POSE[pose]:pose,I=M4.id(),o={...SK,lw:.043*sc},p=q=>M4.pt(M,[q[0],q[1]*fl,q[2]]);put(G3.ball,c_(M,T_(.02,0,0),M4.S(.27,.265,.2)),SKIN,o);
const sp=1-P[1];for(let i=2;i>=0;i--){const c=P[i],y=.175-i*.17,an=(1-i)*.2*sp,a1=c*1.45,a2=a1+c*1.55,L1=.25,L2=.21,b=[.17,y,.03],m=[b[0]+cos(a1)*L1*cos(an),y+sin(an)*L1,b[2]+sin(a1)*L1],e=[m[0]+cos(a2)*L2*cos(an),m[1]+sin(an)*L2,m[2]+sin(a2)*L2];put(tube([b,V.mix(b,m,.8),V.mix(m,e,.25),e].map(p),.108*mS(M),12,.1*mS(M)),I,SKIN,o)}
const h=P[3],b=[-.06,.13,.12],m=V.mix([.06,.17,.26],[.05,.33,.14],min(1,h)),e=V.mix([.24,.08,.31],[.2,.52,.14],h);put(tube([b,m,e].map(p),.112*mS(M),12,.1*mS(M)),I,SKIN,o)}
const mS=M=>Math.hypot(M[4],M[5],M[6]);
// кто сейчас говорит: плавная огибающая, а не дрожание по звуку
let SPK=null;const spkE=(t,re)=>{SPK||(SPK=Object.values(LN).filter(l=>l&&l.id&&l.text));let v=0;for(const l of SPK)if(re.test(l.id))v=max(v,min(io((t-l.start+.12)/.24),io((l.end+.18-t)/.3)));return v};
const reN=/^(n\d|a[1346]|b[136]|c[13]|d[1357]|e1|s\d_\d\d$)/,reK=/^k\d|_\d\dk$|^d4$|^e2$/,reM=/^m\d|^a2$|^b4$|^d2$|^e3$|^s2_(02|06|08|11)$|^s3_06$|^s4_0[24]$|^s5_07$|^s6_04$|^s7_02$|^s8_0[23]$|^s9_05$/;
const beat=t=>sin(t*7.3)*.5+sin(t*11.9+1)*.3;
arm3=function(B,s,h,elb,r,c,o={}){const m=V.add(V.mul(V.add(s,h),.5),elb),d=V.nrm(V.sub(h,m)),e=V.sub(h,V.mul(d,.2)),w=p=>M4.pt(B,p),sl=PT_();put(tube([w(s),w(m),w(e)],r*1.08,24,r),M4.id(),c,{ro:.8,sp:.15});const a=V.sub(h,V.mul(d,.44)),b=V.sub(h,V.mul(d,.24));put(tube([w(a),w(b)],r*1.2,4),M4.id(),o.cuff||c,{});
const yaw=Math.atan2(-d[2],d[0]),pi=Math.asin(cl(d[1],-1,1)),ps=o.point?'point':o.pose||'rest';hand3(c_(B,T_(...V.add(h,V.mul(d,.1))),M4.Y(yaw),M4.Z(pi),M4.X(o.rx||0),M4.S((o.s||1)*1.22)),ps,0,o.fl||1)};
const PT_=()=>0;
// игра: живые руки, дыхание, перенос веса, быстрые взгляды
const sacc=(t,k)=>{const n=floor(t*.8+k*3.3),f=(t*.8+k*3.3)%1;return lerp(rnd(n+k*17)-.5,rnd(n+1+k*17)-.5,io(f*9-7.5))};
mom3=(f=>function(o){const q={...o},e=o.back?0:spkE(o.t,reM)*(o.talk!==undefined?1:0),w=beat(o.t);q.by=(o.by||0)+sin(o.t*.8)*.035;q.lk=(o.lk||0)+sacc(o.t,1)*.35;q.tilt=(o.tilt||0)+sin(o.t*1.1)*.02+e*w*.05;q.brow=(o.brow||0)+e*max(0,w)*.7;q.pitch=(o.pitch||0)+e*w*.05;
if(e>0&&!o.hL)q.hL=V.mix([-1.02,2.72,.72],[-1.55,3.75+w*.22,1.25],e),q.pL=e>.4?'open':'rest';if(o.cup||o.sock)q.pR=o.pR||'grab';return cel(1,()=>f(q))})(mom3);
kid3=(f=>function(o){const q={...o},e=o.back?0:spkE(o.t,reK)*(o.talk!==undefined?1:0),w=beat(o.t+3);q.by=(o.by||0)+sin(o.t*.9+2)*.04;q.lk=(o.lk||0)+sacc(o.t,2)*.35;q.tilt=(o.tilt||0)+e*w*.06;q.brow=(o.brow||0)+e*max(0,w);if(e>0){if(!o.hL)q.hL=V.mix([-1.12,1.62,.45],[-1.5,2.85+w*.25,1.05],e),q.poL=e>.4?'open':'rest';if(!o.hR)q.hR=V.mix([1.12,1.62,.45],[1.5,2.75-w*.25,1.05],e),q.poR=e>.4?'open':'rest'}return cel(1,()=>f(q))})(kid3);
who=(f=>function(o){const T=o.t||0,k=o.k||0,q={...o,tilt:(o.tilt||0)+sin(T*1.2+k*2)*.03,lk:(o.lk||0)+sacc(T,k+3)*.35};if(o.talk>0&&!o.handL&&!o.noarms){const e=min(1,spkE(T,/./)),w=beat(T+k);q.handL=[lerp(-130,-175,e),lerp(-190,-300-w*25,e)];q.fL=1}return cel(1,()=>f(q))})(who);
cat=wrapC(cat,1);hare=wrapC(hare,1);
for(const k of['drawer3','door3','od3','car','train','kitchen'])try{eval(`${k}=wrapC(${k},0)`)}catch(e){console.log(k,e.message)}
fist=function(x,y,r=0,s=1){if(!L3)return D2.fist(x,y,r,s);flushP();const z=lay([-40+x,-40+y,x+45,y+40],28*s);at(x,y,r,s*1.25,()=>hand3(A4(z+.05,1),'fist'))};
point=function(x,y,r=0,s=1){if(!L3)return D2.point(x,y,r,s);flushP();const z=lay([-40+x,-40+y,x+90,y+40],28*s);at(x,y,r,s*1.25,()=>hand3(A4(z+.05,1),'point'))};
// выразительные лица: распахнутые глаза, зажмуренные «> <», огромный рот
lazy=(f=>function(x,y,w,h,o){const n=o._e=(o._e||0)+1;if(o.sq){const s=n%2?1:-1;ln(`M${x-s*w*.8} ${y-6}L${x+s*w*.75} ${y+h*.42}L${x-s*w*.8} ${y+h*.9}`,15);return}
const c=o.lid??1;if(c<.95||o.bl>.55)return f(x,y,w,h,o);const H=h*1.42*(1-o.bl*.8),L=(o.lk||0)*w*.3,V_=(o.lv||0)*8,T=y-12;sh(`M${x-w} ${T+8}Q${x} ${T-10} ${x+w} ${T+8}Q${x+w*1.02} ${T+H} ${x} ${T+H} ${x-w*1.02} ${T+H} ${x-w} ${T+8}Z`,lin(x,T,x,T+H,'#2a0f63','#7a48cc'),0);el(x+w*.22+L,T+H*.36+V_,11,13,'#fff');el(x-w*.3+L,T+H*.68+V_,5,6,'#fff');ln(`M${x-w-9} ${T+9}Q${x} ${T-12} ${x+w+9} ${T+9}`,15)})(lazy);
mouth=(f=>function(x,y,o,k){const e=o.talk||0,a=o.yell;if(!a)return f(x,y,o,k);const v=cl(max(e,a>1?a-1:0));if(v<.1)return f(x,y,o,k);const w=30+v*26*a,h=min(56,14+v*58*a),T=y-20-16*v;sh(`M${x-w} ${T}Q${x} ${T-12} ${x+w} ${T}Q${x+w*1.05} ${T+h*1.5} ${x} ${T+h*1.55} ${x-w*1.05} ${T+h*1.5} ${x-w} ${T}Z`,K,6);if(v>.25){sh(`M${x-w*.78} ${T+4}Q${x} ${T-5} ${x+w*.78} ${T+4}L${x+w*.7} ${T+h*.3}Q${x} ${T+h*.22} ${x-w*.7} ${T+h*.3}Z`,'#ffffff',0);el(x,T+h*1.2,w*.6,h*.26,'#e2577c')}})(mouth);
kid3=(f=>function(o){return f({...o,lid:o.lid==null?1:o.lid>=.7?1:o.lid})})(kid3);
const xf=(M,f)=>{const o=ROOT;ROOT=o?M4.mul(o,M):M;try{f()}finally{ROOT=o}};
wide=(f=>function(x,y,o){return f(x,y,o.big>1?{...o,bl:0}:o)})(wide);
