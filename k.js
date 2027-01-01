// «Весь класс тебя охранял»: класс, школа, улица, тетрадь
const tails=(hc,rb)=>Hm=>{for(const s of[-1,1]){put(G3.ball,c_(Hm,T_(s*1.1,.28,-.1),M4.S(.2)),rb,{ro:.5});put(G3.ball,c_(Hm,T_(s*1.42,-.12,-.1),M4.Z(s*.35),M4.S(.3,.56,.3)),hc,{ro:.5,sp:.4})}};
const strip=(c,n=5)=>()=>{for(let i=0;i<n;i++)rr(-240,-420+i*64,480,30,0,c,0)};
const pony=(hc,rb)=>Hm=>{put(G3.ball,c_(Hm,T_(0,.95,-.75),M4.S(.24)),rb,{ro:.5});put(G3.ball,c_(Hm,T_(.1,.5,-1.3),M4.X(.5),M4.S(.36,.8,.36)),hc,{ro:.5,sp:.4})};
const twin={c:['#7fd0a0','#37a86a','#1f6a48'],hair:'curls',hc:'#e8743a',legs:'#4a5a8c',shoe:'#fff',dk:'twin',deco:strip('#ffffff')};
Object.assign(PR,{
maya:{c:['#9fd8f0','#2f8fc9','#1c5a8a'],skirt:1,hair:'bun',hc:'#4a2c22',gl:1,lash:1,legs:'#f6f2ff',shoe:'#c9343f',k:101,dk:'maya',deco:()=>{sh('M-90 -446Q-86 -376 -18 -394L0 -440 18 -394Q86 -376 90 -446Z','#fff',7);ln('M0 -380V-120',5,'#1c5a8a')}},
kost:{c:['#f08a7a','#d5483f','#8a2a2a'],fat:1.25,hair:'short',hc:'#3a2a2f',stub:0,legs:'#4a5266',shoe:'#2f2a3c',k:102,dk:'kost',deco:()=>{for(const x of[-120,-40,40,120])rr(x-12,-470,24,380,0,'#8a2a33',0);for(const y of[-380,-290,-200])rr(-240,y,480,22,0,'#8a2a33',0)}},
pasha:{...twin,k:103},sasha:{...twin,k:104},
liza:{c:['#ffe08a','#f2b52f','#b9781c'],skirt:1,hair:'bob',hc:'#f0c65a',lash:1,legs:'#f6efff',shoe:'#e2628a',k:105,dk:'liza',deco:()=>{for(let i=0;i<9;i++)el(-130+(i*67)%270,-380+(i*83)%250,15,15,'#fff',0)},on:tails('#f0c65a','#e2628a')},
tih:{c:['#b9c6d8','#8fa3bf','#5f7494'],hair:'messy',hc:'#b9a183',legs:'#5f6b86',shoe:'#6a5a5a',k:106},
k1:{c:['#c89af0','#9a62d0','#5f3a98'],skirt:1,hair:'curls',hc:'#3a2a3f',lash:1,k:107,dk:'k1',legs:'#f6efff'},
k2:{c:['#8fc0f0','#4b80c8','#2f4f98'],hair:'spike',hc:'#5a3a2f',k:108,dk:'k2'},
k3:{c:['#ff9f7a','#ef6a3c','#a33f20'],hair:'short',hc:'#a5533a',gl:1,k:109,dk:'k3'},
k4:{c:['#8fd8cf','#35a8a0','#1f6a78'],skirt:1,hair:'bob',hc:'#7a3a2a',lash:1,k:110,dk:'k4',legs:'#fff'},
k5:{c:['#f2a0c0','#e2628a','#8f2f55'],skirt:1,hair:'bun',hc:'#2f2a3c',lash:1,k:111,dk:'k5',legs:'#fff'},
k6:{c:['#d8d07a','#a9a13c','#6a6420'],hair:'messy',hc:'#2f2a3c',k:112,dk:'k6'}});
for(const n of['maya','kost','pasha','sasha','liza','tih','k1','k2','k3','k4','k5','k6'])PR[n].nm=n;
function buildK(){const g=G3;g.umb=lathe([[1.0,-.06],[1.0,0],[.93,.22],[.74,.42],[.45,.57],[.18,.63],[.01,.64]].reverse());
g.bball=(()=>{const M=mesh(...grid(44,30,(u,v)=>{const a=u*2*PI,y=v*PI,p=[sin(y)*sin(a),cos(y),sin(y)*cos(a)];return[p,p]}));return M})()}
// мяч радиуса r; M — место и поворот
const ballB=(M,r=1)=>{const Q=c_(M,M4.S(r));put(G3.bball,Q,'#f5822a',{ro:.6,sp:.3});const ring=f=>{const P=[];for(let i=0;i<=28;i++)P.push(M4.pt(Q,f(i/28*2*PI)));put(tube(P,.035*r,40),M4.id(),'#3a2030',{ro:.7,lw:0})};
ring(a=>[cos(a)*1.0,sin(a)*1.0,0]);ring(a=>[0,cos(a)*1.0,sin(a)*1.0]);for(const s of[-1,1])ring(a=>{const x=s*(.62-.28*cos(2*a)),q=Math.sqrt(1-x*x);return[x,q*sin(a),q*cos(a)]})};
// ребёнок в произвольном положении
const manM=(M,n,s,o={})=>{flushP();const q=[BASE,ROOT];BASE=M;ROOT=null;man(n,0,0,0,s,o);flushP();[BASE,ROOT]=q};
const sunny=E=>{E.win=null;E.key=[-.55,.95,.7];E.sun=[.88,.80,.66];E.amb=[.84,.88,1.02];E.dir=[-.7,.75,-.35];E.wc=[1,.9,.75];E.li=.5;E.vol=.08;E.slab=[-24,8]};
const skyD=()=>{put(G3.plane,c_(T_(0,60,-58),M4.S(190,62,1)),'#58b8f5',{ns:1});sky('#58b8f5','#e6f6ff');put(G3.plane,c_(T_(0,14,64),M4.Y(PI),M4.S(95,30,1)),'#58b8f5',{k:13,c2:'#e6f6ff',ns:1});for(const s of[-1,1])put(G3.plane,c_(T_(s*70,14,8),M4.Y(-s*PI/2),M4.S(75,30,1)),'#58b8f5',{k:13,c2:'#e6f6ff',ns:1});
for(const[x,y,k]of[[-24,27,1.2],[9,31,1],[30,25,1.4]])for(let i=0;i<5;i++)bl(x+(i-2)*2.3*k,y+(i%2)*.8,-44,2.3*k,1.5*k,1,'#ffffff',{ns:1,lw:0,em:.12})};
const tree3=(x,z,s=1,k=0)=>{tb([[x,0,z],[x+.1*s,2*s,z],[x,4.4*s,z]],.42*s,'#8a5a3a',wood,.3*s);for(const[a,b,c,r]of[[0,6.2,0,2.2],[-1.5,5.3,.3,1.6],[1.5,5.4,.2,1.7],[.3,7.6,-.2,1.5],[-.3,5.2,1.2,1.4]])bl(x+a*s,b*s,z+c*s,r*s,r*.92*s,r*s,['#4faf4c','#5dbb56','#45a248'][(k+floor(r*10))%3],{ro:.9,sp:.05})};
const kust=(x,z,s=1)=>{for(const[a,b,r]of[[0,.9,1.2],[-1.2,.7,.95],[1.2,.75,1],[.5,1.4,.9],[-.6,1.35,.85]])bl(x+a*s,b*s,z,r*s,r*.9*s,r*.8*s,'#4a9f4c',{ro:.95,sp:.04})};
// школа: стена с настоящими проёмами. win(i,ряд) → что видно; cur(i,ряд) — шторы 0…1
const WXk=i=>(i-2.5)*4.6,WYk=q=>4.9+q*5.2,SZk=-15;
const schoolF=(t,C)=>{const z=SZk,W_=31,c=C.cl||'#f0b27a',wh='#fff6e6';b3(W_,15,.4,0,7.5,z-3,'#5a6f96',{ro:1});for(let i=0;i<6;i++)for(let q=0;q<2;q++)b3(4.2,4,.1,WXk(i),WYk(q),z-2.7,'#ffe2a6',{ro:1,em:.12,lw:0});
const ys=[[0,WYk(0)-1.5],[WYk(0)+1.5,WYk(1)-1.5],[WYk(1)+1.5,14.6]];for(const[a,b]of ys)b3(W_,b-a,1,0,(a+b)/2,z,c,{ro:.9,sp:.05},.03);for(let i=0;i<=6;i++){const x0=i?WXk(i-1)+1.55:-W_/2,x1=i<6?WXk(i)-1.55:W_/2;for(let q=0;q<2;q++)b3(x1-x0,3.1,1,(x0+x1)/2,WYk(q),z,c,{ro:.9,sp:.05},.03)}
b3(W_+.8,.7,1.8,0,14.7,z,wh,{ro:.8});b3(W_+.2,1.0,1.2,0,.5,z+.05,'#b9785a',{ro:.9});
for(let i=0;i<6;i++)for(let q=0;q<2;q++){const x=WXk(i),y=WYk(q);for(const[a,b,w,h]of[[0,1.5,3.4,.2],[0,-1.55,3.7,.26],[-1.6,0,.2,3.1],[1.6,0,.2,3.1]])b3(w,h,.3,x+a,y+b,z+.5,wh,{ro:.6});const k=C.cur?C.cur(i,q):0,cc=['#e2628a','#4fa8d8','#f2b52f'][(i+q)%3];for(const s of[-1,1]){const w=lerp(.35,1.56,k);for(let j=0;j<3;j++)b3(w/3*.96,2.95,.16,x+s*(1.56-w*(j+.5)/3),y,z+.02+.05*(j%2),cc,{ro:.95},.05)}}
b3(8.5,1.3,.3,0,13.0,z+.75,'#3a66b0',{ro:.6},.1);text3(T_(0,13.0,z+.95),C.nm||'ШКОЛА № 7',.95,'#ffffff')};
SETS.yardK={env:sunny,draw(t,C){C.t=t;skyD();ground(C.snow?'#eef3ff':'#a9b4c4',0);b3(60,.06,7,0,.03,SZk+4,C.snow?'#f6f9ff':'#7cc05c',{ro:1});for(let i=-1;i<=1;i++)b3(.16,.02,13,i*7,.02,2,'#ffffff',{lw:0,ro:1},.005);b3(14,.02,.16,0,.02,-4.4,'#ffffff',{lw:0,ro:1},.005);if(C.noF!==1)schoolF(t,C);tree3(-13,-8,1.15,1);tree3(13.5,-8.5,1.2,2);for(const x of[-9.5,9.5])kust(x,SZk+2.4,1);if(C.tr)tree3(C.tr[0],C.tr[1],1.05,0);
if(C.hoop){b3(.4,9,.4,-10,4.5,-7,'#4a5a8c');b3(4,2.8,.2,-10,8.6,-6.7,'#ffffff');b3(1.5,1.1,.05,-10,8.3,-6.57,'#e2453f')}}};
// улица с лужей: машина едет за спиной
SETS.road={env:sunny,draw(t,C){C.t=t;skyD();CTX.joy=1;skyline(-20,{h:10});CTX.joy=0;ground('#b9bfcd',0);b3(120,.12,9,0,.04,-6.2,'#5d6478',{ro:.95});for(let i=-9;i<9;i++)b3(3,.02,.3,i*6.4,.12,-6.6,'#fff',{lw:0,ro:1},.005);b3(120,.34,.5,0,.17,-1.5,'#e6e9f2',{ro:.9});bl(.4,.11,-3.3,4.6,.05,1.3,'#8fc8ee',{ro:.05,sp:1.4});tree3(-10,-12.4,1.1,1);tree3(10,-12.4,1.05,2)}};
const auto=(x,z,t,c='#e2453f')=>{const B=(w,h,d,a,y,q,k,o={})=>b3(w,h,d,x+a,y+abs(sin(t*16))*.04,z+q,k,{ro:.25,sp:.9,...o},.3);B(8.4,1.9,3.5,0,1.65,0,c);B(4.8,1.8,3.1,-.3,3.1,0,c);B(4.3,1.25,3.2,-.3,3.1,0,'#a9dcf5',{ro:.08});B(.2,1.4,3.24,-.3,3.1,0,c);for(const s of[-1,1])bl(x+4.15,1.8,z+s*1.1,.2,.32,.38,'#fff3b0',{em:1});for(const a of[-2.6,2.6])for(const s of[-1,1]){const M=c_(T_(x+a,.85,z+s*1.65),M4.Z(-t*16),M4.X(PI/2));put(G3.wheel,c_(M,M4.S(2.7)),'#2f2a3c',{ro:.7});put(G3.disc2,c_(M,M4.S(.42,1.9,.42)),'#d9deea',{ro:.3,sp:.9})}};
const umb=(M,c1,s=1)=>{const Q=c_(M,M4.S(s*1.5));put(G3.umb,Q,c1,{ro:.5,sp:.4});for(let i=0;i<8;i++){const a=i/8*2*PI,P=[[1.01,0],[.94,.23],[.75,.43],[.46,.58],[.03,.65]].map(([r,y])=>M4.pt(Q,[sin(a)*r,y,cos(a)*r]));put(tube(P,.028*s,12),M4.id(),'#ffffff',{lw:0})}put(tube([[0,.6,0],[0,-.4,0],[0,-1.2,0]].map(p=>M4.pt(Q,p)),.06*s,6),M4.id(),'#5a4650',{})};
// брызги: k от 0 до 1, стена воды и капли
const wave=(x,k,z0=-3.2)=>{const h=sin(cl(k)*PI);for(let i=0;i<70;i++){const a=rnd(i),b=rnd(i+40),q=cl(k*1.25-b*.25);if(q<=0||q>=1)continue;const X=x+(a-.5)*11,Y=.2+(5.6+5.2*rnd(i+7))*sin(q*PI),Z_=z0+q*(1.2+1.5*b),r=.13+.3*rnd(i+3);bl(X,Y,Z_,r,r*1.5,r,i%4?'#8fd0f5':'#e4f6ff',{ro:.05,sp:1.3,ns:1,lw:.02})}for(let i=0;i<13;i++){const q=(i-6)/6,H_=(7.8-abs(q)*3)*h*(.8+.3*rnd(i));if(H_>.25)bl(x+q*3.9,H_*.5,z0+.25+.2*rnd(i+9),.62,H_*.62,.34,'#7cc4f0',{ro:.05,sp:1.3,ns:1})}};
// кабинет
const stul=(M,c='#e0a25a',br=0)=>{const P=(w,h,d,x,y,z,k,r=.05,R=M4.id())=>put(box(w,h,d,r),c_(M,T_(x,y,z),R),k,wood);P(1.9,.22,1.7,0,1.75,0,c,.08);P(1.9,1.1,.18,0,3.1,-.8,c,.08);for(const x of[-.78,.78]){P(.16,1.6,.16,x,2.5,-.8,'#6d7692');for(const z of[-.7,.7]){if(br&&x>0&&z>0){P(.17,.8,.17,x,1.3,z,'#6d7692');P(.17,.7,.17,x+.35,.42,z+.2,'#6d7692',.05,M4.Z(1.1));continue}P(.17,1.75,.17,x,.87,z,'#6d7692')}}};
SETS.klass={env(E){E.win={x:-9,y:8,w:2.4,h:2.6,z:7};E.dir=[-5,4.6,6];E.li=4;E.vol=.4;E.slab=[-2.7,8];E.wc=[1,.92,.78];E.sun=[.6,.56,.52];E.amb=[.62,.64,.82]},draw(t,C){floor3('#c08a5a');wall3(-2.9,'#ffe3b0',{k:0});b3(60,4.2,.14,0,2.1,-2.85,'#5fb8a6',{ro:.6});b3(60,.16,.2,0,4.25,-2.8,'#fff6e6');b3(10.6,5.0,.2,0,7.5,-2.75,'#8a5a40',wood);b3(10.0,4.4,.14,0,7.5,-2.66,'#2f7a5e',{ro:.95,sp:.03});text3(T_(3.1,8.7,-2.56),'5 «Б»',.95,'#eef6ee',{ro:1});text3(T_(0,6.9,-2.56),'КОНТРОЛЬНАЯ',.7,'#ffe9a0',{ro:1});b3(10.6,.14,.4,0,5.2,-2.5,'#a9663c',wood);win3(10.4,7.6,-2.85,1.9,2.4,['#8fd0f8','#eaf8ff'],null);b3(2.6,3.2,.1,-9,7.8,-2.75,'#4b8fe0');text3(T_(-9,8.3,-2.68),'УМЕЙ',.5,'#fff');text3(T_(-9,7.4,-2.68),'ДРУЖИТЬ',.42,'#ffe07a')}};
// тетрадь: обложка и разворот. M — центр, 1 единица — примерно ладонь
const book=(M,o={})=>{const Q=M;put(box(2.5,3.3,.34,.07),Q,'#2f8fc9',{ro:.6,sp:.3});put(box(2.36,3.16,.3,.02),c_(Q,T_(.1,0,0)),'#fffdf4',{ro:.9});put(box(2.5,3.3,.06,.03),c_(Q,T_(0,0,.17)),'#3a9fda',{ro:.6,sp:.3});put(box(1.7,1.0,.04,.05),c_(Q,T_(0,.55,.21)),'#fffdf4',{});text3(c_(Q,T_(0,.72,.245)),'5 «Б»',.42,'#2a0f63',{lw:0});text3(c_(Q,T_(0,.33,.245)),'секретно',.27,'#d5483f',{lw:0})};
const open3=(M,f=0)=>{for(const s of[-1,1]){put(box(2.5,3.3,.1,.04),c_(M,M4.Y(-s*.22),T_(s*1.27,0,-.09)),'#2f8fc9',{ro:.6});put(box(2.36,3.14,.14,.03),c_(M,M4.Y(-s*.22),T_(s*1.2,0,0)),'#fffdf4',{ro:.9});for(let i=0;i<8;i++)put(box(1.9,.03,.01,.004),c_(M,M4.Y(-s*.22),T_(s*1.25,1.1-i*.3,.075)),'#9fb6e0',{lw:0})}};
SETS.page={env(E){E.win=null;E.vol=0;E.li=0;E.key=[-.35,.6,1];E.sun=[.62,.58,.5];E.amb=[.86,.86,.96]},draw(t,C){b3(60,40,.2,0,0,-1.2,'#7fb7d8',{ro:1,sp:0});put(box(15.6,10.6,.5,.2),T_(0,0,-.45),'#2f8fc9',{ro:.6});put(box(15,10,.5,.06),T_(.15,0,-.3),'#fffdf4',{ro:.95,sp:.02});for(let i=0;i<19;i++)b3(.03,9.9,.02,-7+i*.8,0,-.04,'#cfe0f4',{lw:0,ro:1},.003);for(let i=0;i<12;i++)b3(14.9,.03,.02,.15,-4.6+i*.8,-.04,'#cfe0f4',{lw:0,ro:1},.003);b3(.05,9.9,.02,-5.6,0,-.03,'#f08a9a',{lw:0,ro:1},.003)}};
const wr=(s,x,y,z,c='#33409a',o={})=>{let w=0;for(const q of s)w+=(GL[q]||GL[' '])[0];text3(c_(T_(x+w*z/2000,y,.02),M4.Z(o.r||0),M4.S(1,1,.25)),s,z,c,{lw:0,ro:1,...o})};
const under=(x,y,w,k,c='#e2453f')=>{if(k>.02)tb([[x,y,.05],[x+w*.35*k,y+.08,.05],[x+w*.7*k,y-.06,.05],[x+w*k,y+.05,.05]],.07,c,{lw:0,ro:1})};
