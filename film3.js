// Новые сцены: А Плутон и танец, Б мэр, В чайник, Г ночь в поезде, Д все возвращают
const petal=(n,c)=>()=>{for(let i=0;i<n;i++)el(-140+(i*67)%290,-390+(i*83)%300,11,11,c)};
Object.assign(PR,{
ast:{c:['#6a70d8','#3a3f98','#24265e'],hair:'messy',hc:'#4a4a6a',gl:1,legs:'#3a3a5a',k:41,dk:'ast',deco:()=>{for(let i=0;i<16;i++){const x=-150+(i*71)%300,y=-400+(i*97)%310;sh(`M${x} ${y-13}l4 9 9 4-9 4-4 9-4-9-9-4 9-4z`,'#ffe07a',0)}}},
egor:{c:['#d9c08a','#a98f5a','#6d5a38'],hair:'bald',bc:'#e8e6f5',mus:'#e8e6f5',legs:'#6a5a4a',k:42,dk:'egor',deco:()=>{ln('M0 -430V-120',6);for(const y of[-360,-290,-220])el(18,y,10,10,'#6d4a2c');rr(48,-330,56,50,6,'#8a7040',5)}},
yel:{c:['#ffe27a','#ffc62e','#d9942a'],skirt:1,hair:'bun',hc:'#eeeaf6',legs:'#f6efff',shoe:'#e2574c',lash:1,k:43,dk:'yel',deco:petal(14,'#ffffff')},
yel2:{c:['#ffe27a','#ffc62e','#d9942a'],skirt:1,hair:'bob',hc:'#8a4a2c',legs:'#f6efff',shoe:'#e2574c',lash:1,k:44,dk:'yel',deco:petal(14,'#ffffff')},
egor2:{c:['#ffffff','#e8ecf8','#b9c0d8'],hair:'short',hc:'#5a3a2a',legs:'#4a5a8c',k:45,dk:'egor2',deco:()=>{ln('M-70 -430L-60 -120M70 -430L60 -120',16,'#8a5236')}},
mayor:{c:['#5a5f8a','#363a62','#20223e'],fat:1.25,hat:'tall',mus:'#3a2a3f',legs:'#2f3250',k:46,dk:'mayor',deco:()=>{sh('M-60 -440L0 -330 60 -440Z','#fff',5);sh('M-14 -410H14L22 -270 0 -240 -22 -270Z','#e2453f',5);ln('M-130 -430Q0 -120 130 -430',20,'#ffc93a');el(0,-196,34,34,'#ffd24a',6)}},
guard:{c:['#4a4a58','#2b2b38','#1a1a24'],hair:'short',hc:'#2a2430',legs:'#23232e',k:47,dk:'guard',deco:()=>{sh('M-40 -440L0 -340 40 -440Z','#fff',5);ln('M0 -420V-300',14,'#2a2a34')}},
orc:{c:['#ff8a68','#d9463f','#8f2a34'],hat:'pilot',mus:'#8a5a3a',legs:'#fff',k:48,dk:'orc',deco:()=>{ln('M0 -430V-120',6);for(const y of[-370,-300,-230]){ln(`M-90 ${y}H90`,12,'#ffd24a')}}}});
const GOLD=(p,r,r2)=>put(tube(p.map(q=>M4.pt(A4(Z0+.5,1),q)),r*sc_(),24,(r2||r)*sc_()),M4.id(),'#ffc93a',{ro:.2,sp:1.3});
IT.pluto=(t=0)=>{const z=lay([-90,-120,90,90],70),M=A4(z,1);put(G3.ball,c_(M,M4.S(.86,.82,.82)),'#c9b2a6',{ro:.85,sp:.15});for(const[x,y,r]of[[-.5,-.35,.17],[.52,.12,.14],[.12,-.55,.15]])put(G3.ball,c_(M,T_(x,y,Math.sqrt(.62-x*x*.9-y*y)),M4.S(r,r,.05)),'#a68c86',{ro:.9});
put(G3.ball,c_(M,T_(0,.42,-.03),M4.S(.88,.52,.84)),'#e2453f',{ro:.95,sp:.05});put(tube([0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>{const a=i/12*2*PI;return M4.pt(M,[sin(a)*.84,.36,cos(a)*.80])}),.13*sc_(),36),M4.id(),'#fff3e6',{ro:.95});put(G3.ball,c_(M,T_(0,1.02,0),M4.S(.21)),'#fff3e6',{ro:.95});
for(const s of[-1,1]){put(G3.ball,c_(M,T_(s*.27,.05,.79),M4.S(.15,.13,.06)),'#ffffff',{ro:.3,sp:.6});put(G3.ball,c_(M,T_(s*.24,.03,.845),M4.S(.07,.08,.03)),'#3a2470',{ro:.2,sp:1});put(tube([[s*.44,.27,.76],[s*.28,.21,.82],[s*.11,.13,.86]].map(q=>M4.pt(M,q)),.05*sc_(),8),M4.id(),'#4a3038',{ro:.6})}
put(tube([[-.2,-.33,.76],[-.08,-.24,.81],[.08,-.24,.81],[.2,-.33,.76]].map(q=>M4.pt(M,q)),.035*sc_(),10),M4.id(),K,{ro:.5})};
IT.ticket=()=>{rr(-190,-104,380,208,14,'#ffe9b8',8);rr(-172,-86,344,172,8,'#e8708a',5);rr(-160,-74,320,148,6,'#fff3d6',4);txt('БИЛЕТ',0,-22,50,'#c9344f');txt('на танцы',0,40,48,'#4a3a8a')};
IT.ticket2=()=>{rr(-190,-104,380,208,14,'#ffe9b8',8);rr(-160,-74,320,148,6,'#fff3d6',4);txt('тел.',0,-22,42,'#7a6a9a');txt('5-12-60',0,42,64,'#2f3f9a')};
IT.kettle=()=>{const z=lay([-90,-120,110,60],60),M=A4(z,1);put(G3.kettle,c_(M,T_(0,-.5,0),M4.S(1.15)),'#4a90d9',{ro:.2,sp:1});put(tube([[-.5,.25,0],[0,1.2,0],[.5,.3,0]].map(p=>M4.pt(M,p)),.08*sc_(),16),M4.id(),'#33333f',{ro:.4})};
IT.milk=()=>{const z=lay([-60,-120,60,120],60),M=c_(A4(z,1),M4.Y(-.35));put(box(1.1,1.7,1.1,.05),c_(M,T_(0,-.3,0)),'#ffffff',{ro:.4,sp:.5});put(box(1.12,.5,1.12,.04),c_(M,T_(0,-.55,0)),'#4b8fe0',{ro:.4,sp:.5});for(const s of[-1,1])put(box(1.1,.7,.08,.03),c_(M,T_(0,.75,s*.26),M4.X(-s*.75)),'#dfeaf8',{ro:.4});put(box(1.1,.24,.1,.03),c_(M,T_(0,1.08,0)),'#4b8fe0',{ro:.4})};
IT.recipe=()=>{rr(-130,-170,260,340,12,'#fffdf4',8);txt('Рецепт',0,-104,52,'#d9364c');txt('блинов',0,-52,52,'#d9364c');for(let i=0;i<5;i++)ln(`M-94 ${0+i*32}H${[90,60,84,40,70][i]}`,8,'#6a7ab0')};
IT.nbook=()=>{rr(-150,-190,300,380,14,'#3f6fc0',10);rr(-150,-190,40,380,10,'#2a4a90',6);rr(-80,-130,200,130,8,'#fffdf4',5);txt('СМЕХ',20,-72,52,'#d9364c');txt('МАМЫ',20,-18,46,'#4a3a8a')};
IT.salt=()=>jarT('СОЛЬ','#4b8fc0');IT.sugar=()=>jarT('САХАР','#e2708a');
const jarT=(s,c)=>{rr(-80,-110,160,220,34,c,50);rr(-84,-150,168,52,18,'#fff3dd',56);rr(-70,-40,140,84,8,'#fffdf4',54);txt(s,0,18,s.length>4?38:46,K)};
const flag3=(x,y,s,t)=>at(x,y,0,s,()=>{ln('M0 0V-560',16,'#c98a50');for(let i=0;i<8;i++){const w=k=>sin(t*5-k*.7)*k*3;for(let j=0;j<3;j++)rr(6+i*34,-556+j*62+w(i),36,60,3,['#ffd24a','#4b8fe0','#e2574c'][j],8)}});
const tuba=(x,y,s,k=0)=>at(x,y,0,s*(1+k*.04),()=>{const C=[];for(let i=0;i<=18;i++){const a=.2+i/18*2*PI;C.push([cos(a)*.52,-.55+sin(a)*.6,.05+i*.006])}GOLD(C,.13);GOLD([[.5,-.55,.1],[.6,.0,.12],[.6,.5,.12],[.58,.95,.12]],.13,.2);const z=Z0+.62*sc_();put(cache('bellT',()=>lathe([[.20,-.1],[.24,.15],[.36,.42],[.66,.62],[.72,.66],[.66,.68],[.34,.5],[.16,.3]])),c_(A4(z,1),T_(.58,.95,0)),'#ffc93a',{ro:.2,sp:1.3});GOLD([[-.45,-.3,.1],[-.42,.1,.15],[-.36,.35,.1]],.07);for(const q of[-.16,.04,.24])GOLD([[q,-.5,.2],[q,-.3,.22],[q,-.15,.22]],.055)});
const limo=(x,y,s,t)=>{flushP();root(x,y,()=>{const y0=abs(sin(t*9))*.04;const b=(w,h,d,X,Y,Z,c,o={},r=.3)=>put(box(w,h,d,r),T_(X,Y+y0,Z),c,{ro:.3,sp:.5,...o});b(8.4*s,1.5*s,3*s,0,1.5*s,0,'#1f1e2c');b(4.6*s,1.3*s,2.7*s,-.3*s,2.7*s,0,'#1f1e2c');b(1.9*s,.85*s,2.74*s,-1.4*s,2.75*s,.03,'#a9dcf5',{},.12);b(1.9*s,.85*s,2.74*s,.8*s,2.75*s,.03,'#a9dcf5',{},.12);for(const X of[-2.7,2.7])put(G3.wheel,c_(T_(X*s,.8*s,1.4*s),M4.Z(-t*8),M4.X(PI/2),M4.S(2.5*s)),'#3a3448',{ro:.6});put(G3.ball,c_(T_(4.15*s,1.7*s,.9*s),M4.S(.2*s,.26*s,.26*s)),'#fff6c0',{em:1.4})},{z:-.4})};
// мамин халат на герое, а сама мама в ночной сорочке
const momN=(t,o)=>{flushP();const n=Qd.length;M(t,o);flushP();const A_=['#f2507f'].map(col),B_=col('#bcd8f4');for(let i=n;i<Qd.length;i++)if(Qd[i].c.every((v,j)=>abs(v-A_[0][j])<1e-4))Qd[i].c=B_};
// ночное купе и тамбур
const nightWin=(x,y,w,h,t,sp=1)=>{win3(x,y,-2.9,w,h,['#141a4a','#2f3a86','#c9b4c0'],null);for(let i=0;i<9;i++){const X=((rnd(i+3)*40-t*(5+rnd(i)*4)*sp)%14+14)%14-7,Y=-h*.75+rnd(i+20)*h*.9;if(abs(X)<w-.25)bl(x+X,y+Y,-2.8,.1+rnd(i+7)*.1,.1+rnd(i+7)*.1,.03,i%3?'#ffd98a':'#ffb06a',{em:2.4,ns:1})}for(let i=0;i<8;i++)bl(x-w+.4+rnd(i+60)*(2*w-.8),y+h*(.35+rnd(i+80)*.55),-2.82,.035,.035,.02,'#ffffff',{em:1.6,ns:1})};
SETS.coupe={yaw:.7,env(E){E.win={x:0,y:7.6,w:2.6,h:1.8,z:-2.7};const k=Math.pow(max(0,sin(NOW*1.25)),6);E.dir=[sin(NOW*1.25)*2.2,4.6,-4.6];E.wc=[lerp(.62,1,k),lerp(.74,.82,k),lerp(1,.6,k)];E.li=3.4+3*k;E.vol=.8;E.sun=[.28,.29,.42];E.amb=[.48,.48,.84]},draw(t){floor3('#5a4664');wall3(-2.9,'#7a5a6a',{k:0});for(let i=0;i<16;i++)b3(.07,24,.06,-15+i*2,9,-2.86,'#64485a',{},.02);b3(60,.3,.2,0,5.0,-2.8,'#c98a50',wood);nightWin(0,7.6,2.6,1.8,t);for(const s of[-1,1]){for(let i=0;i<3;i++)tb([[s*(2.7+i*.32),9.7,-2.5],[s*(2.75+i*.33),7.6,-2.42],[s*(2.8+i*.34),5.5,-2.5]],.2,'#c9464f',{ro:.95,sp:.06});
b3(6.4,.9,3.0,s*5.6,1.75,-1.0,'#4a7a9a',{ro:.9,sp:.1},.3);b3(6.4,1.5,2.6,s*5.6,.75,-1.1,'#7a4a34',wood,.05);b3(6.4,2.8,.6,s*5.6,3.6,-2.4,'#4a7a9a',{ro:.9,sp:.1},.25);b3(6.4,.35,2.4,s*6.2,9.9,-1.6,'#7a4a34',wood,.05)}
b3(2.4,.2,1.8,0,4.2,-1.8,'#c98a50',wood);b3(.25,4.1,.25,0,2.1,-2.2,'#8a5a3a',wood);bl(-.4,4.75,-1.6,.2,.42,.2,'#e8a050',{ro:.1,sp:1.3,al:.85});b3(.5,.3,.5,-.4,4.45,-1.6,'#c9d3e6',{ro:.2,sp:1.2});if(!LAMP)LAMP={p:[0,10.5,2],c:[.9,.62,.42],s:.5}}};
SETS.tambur={yaw:.6,env(E){SETS.coupe.env(E);E.win={x:-3.4,y:7.4,w:1.6,h:1.9,z:-2.7}},draw(t){floor3('#4a4a5e',17);wall3(-2.9,'#5f7a86',{k:0});b3(5.0,11,.24,-3.4,5.3,-2.8,'#4a626e',{ro:.5},.1);nightWin(-3.4,7.4,1.6,1.9,t);tb([[-1.3,4.2,-2.5],[-1.3,4.8,-2.3],[-1.3,5.4,-2.3],[-1.3,6,-2.5]],.1,'#c9d3e6',{ro:.2,sp:1.2});b3(3.4,2.0,.16,4.6,8.3,-2.75,'#f2ead8',{});tb([[1.4,0,-2.4],[1.4,4,-2.4],[1.4,8,-2.4],[1.4,14,-2.4]],.12,'#c94a44');b3(1.3,.3,.4,.6,10.6,-2.6,'#fff0b0',{em:1.4});if(!LAMP)LAMP={p:[.6,10.2,-.6],c:[2.2,1.7,.9],s:1}}};
// набережная из молодости Егора
SETS.quay={yaw:.5,el:.07,env(E){OUT(E,{key:[-.8,.6,.6],sun:[.92,.66,.46],amb:[.74,.62,.86],dir:[-1.4,.7,-.9],wc:[1,.7,.42],li:2,vol:.12})},draw(t){sky('#6a5ab8','#ffb07a');bl(5,6.0,-40,3.2,3.2,.4,'#fff0b0',{em:2.6,ns:1});b3(130,.3,34,0,.2,-22,'#5a78c0',{ro:.12,sp:1.2},.02);for(let i=0;i<24;i++)b3(1.4+rnd(i)*2,.06,.12,(rnd(i+3)-.5)*30+3,.4,-7-rnd(i+9)*22,'#ffd9a0',{em:.7,ns:1},.02);b3(60,.2,12,0,-.1,2.6,'#c9a08a',{k:17,ro:.95});for(let i=0;i<16;i++)b3(.22,1.9,.22,-14+i*1.9,.95,-3,'#f6ecdc');b3(32,.26,.4,0,2.0,-3,'#f6ecdc');for(const x of[-7.5,7.8]){tb([[x,0,-2.4],[x,3,-2.4],[x,6,-2.4],[x,8,-2.4]],.12,'#3a3a50');bl(x,8.4,-2.4,.5,.55,.5,'#fff0b0',{em:2})}for(let i=0;i<9;i++){const x=-11+i*2.8;bl(x,9.6-1.1*sin((i%3)*1.05),-2.6,.16,.2,.16,['#ffd24a','#ff8a6a','#8fd8ff'][i%3],{em:1.8,ns:1})}}};
const robe=(X=1560)=>at(0,42,0,1,()=>{sh(`M${X-190} 760Q${X-150} 640 ${X} 640T${X+190} 760V1010Q${X} 1050 ${X-190} 1010Z`,'#f2507f',30);for(let i=0;i<13;i++)el(X-150+(i*71)%300,690+(i*53)%290,13,13,'#fff3f6',0);ln(`M${X-150} 668Q${X} 620 ${X+150} 668`,26,'#fff3f6')});
const mob=(x,y,r)=>at(x,y,r,1,()=>{rr(-34,-66,68,132,14,'#2b2a35',14);rr(-26,-54,52,96,6,'#9fe0ff',16)});
const petals=(t,n=16)=>{for(let i=0;i<n;i++){const u=(t*.13+rnd(i))%1;at(200+rnd(i+4)*1500+sin(u*8+i)*70,lerp(100,1000,u),u*8+i,.9,()=>sh('M-14 0Q0 -16 14 0 0 16 -14 0Z',i%2?'#c9a0f0':'#e0c0ff',5))}};
const NC=(o,z=1.95)=>(u,t)=>world('coupe',lerp(z,z*1.05,io(u/3)),1390,560,()=>at(-120,-40,0,1,()=>{const q=typeof o==='function'?o(u,t):o;kid({t,x:1560,sit:1,...q});if(q.robe)robe()}),{blur:1});
const NM=(o,z=1.95,fn=M)=>(u,t)=>world('coupe',lerp(z,z*1.05,io(u/3)),500,430,()=>at(-60,-40,0,1,()=>fn(t,{x:560,sit:1,...(typeof o==='function'?o(u,t):o)})),{blur:1});
const two=(u,t,m,k,z=1.15,fn=M)=>world('coupe',z,960,560,()=>at(0,-40,0,1,()=>{fn(t,{x:480,sit:1,...m});kid({t,x:1440,sit:1,...k});if(k.robe)robe(1440)}));
const nightTrain=(t,f)=>{NIGHT=1;world('field',1.0,960,560,()=>{f();flushP();bl(9.5,12.6,-38,1.9,1.9,.4,'#ffefb5',{em:5,ns:1});for(let i=0;i<60;i++)bl((rnd(i)-.5)*56,8+rnd(i+50)*12,-39,.06+rnd(i+4)*.07,.06+rnd(i+4)*.07,.05,'#ffffff',{em:4*abs(sin(t+i))+1,ns:1})});};
const hallQ=(t,L)=>L.forEach(([n,x,s,q],i)=>p(n,{x,y:1030,s,t:t+i*.6,...q}));
function part3(s){const c=(k,i,f,d=0)=>s(SB(k,i)-.12+d,f),e=(k,i,d,f)=>s(SE(k,i)+d,f);
// А. Плутон
c('a1',1,HC('ast',(u)=>({m:'sad',sad:1,lid:.6,lk:u>.9?0:-.7,lv:-.4,nod:u>.9?8:-8})));
 s(A('a2')-.02,(u,t)=>MC({talk:spk(t,'a2'),lid:.65,lk:.5,turn:.25,brow:.8},2.05)(u,t));
c('a3',1,(u,t)=>HC('ast',{talk:spk(t,'a3'),eyes:'wide',sad:1,m:'sad'},'kitchen',1.9)(u,t));
s3d(SE('a3',1)+.35,OV.inside());e('a3',1,1.35,found('pluto',1.7,{up:120}));
c('a4',1,(u,t)=>world('kitchen',lerp(2.0,2.3,u/2),900,520,()=>it('pluto',900,540+sin(t*2)*5,1.9,sin(t*1.3)*.05),{blur:1}));
c('a4',2,(u,t)=>{world('living',1.4,900,600,()=>{},{blur:1});tint('#6a4a9c',.45);page(960,560,1.2,-.03,()=>{txt('ПЛАНЕТЫ',40,-250,84,'#d9364c');['Земля','Марс','Сатурн','Плутон'].forEach((n,i)=>txt(n,40,-140+i*110,74,i===3?'#5a4a8a':'#2f7a50'));const w=io(seg(u,.55,1.0));if(w>0)ln(`M-130 168L${lerp(-130,210,w)} ${lerp(168,150,w)}`,16,'#d9364c')})});
s(WD('a4','он',1)-.1,(u,t)=>world('night',1.05,960,560,()=>{const x=lerp(560,1760,u/2.4);it('pluto',x,760-abs(sin(u*7))*60,1.35,sin(u*7)*.14);it('suit',x-150,850-abs(sin(u*7))*60,.45,sin(u*7)*.2)}));
c('a4',3,(u,t)=>world('hall',lerp(1.15,1.25,u/3),900,560,()=>p('egor',{x:lerp(1130,900,io(u/2.4)),y:1030,s:1.0,t,hat:'cap',htc:'#8a7348',walk:u<2.2?u*5:null,turn:-.4,lid:.75,m:'flat'})));
c('a4',4,HC('egor',(u,t)=>{const r=io(seg(u,.3,.8)),hx=lerp(120,110,r),hy=lerp(-690,-250,r);return{hat:u<.4?'cap':null,htc:'#8a7348',sad:1,m:'flat',lid:.7,lk:0,nod:r*12,handR:[hx,hy],bR:-.8,fR:1,hold:u>=.4?()=>{sh(`M${hx-100} ${hy+40}Q${hx-90} ${hy-60} ${hx} ${hy-60}T${hx+100} ${hy+40}Z`,'#8a7348',30);rr(hx-120,hy+28,240,24,10,'#6d5a38',34)}:undefined}},'hall',1.6));
c('a5',1,(u,t)=>HC('egor',{talk:spk(t,'a5'),sad:1,lid:.65,m:'flat'},'kitchen',1.85)(u,t));
c('a5',2,(u,t)=>{world('quay',lerp(1.1,1.3,u/3.4),960,600,()=>{const a=t*1.5,x=960+sin(a*.5)*120;p('egor2',{x:x-150,y:1030-abs(sin(a*1.5))*14,s:.95,t,turn:.9,lk:.5,eyes:'joy',m:'grin',handR:[200,-400],bR:-.5,fR:1,tilt:sin(a)*.08});p('yel2',{x:x+150,y:1030-abs(sin(a*1.5+1))*14,s:.92,t,turn:-.9*cos(a*.5),lk:-.5,eyes:'joy',m:'grin',handL:[-200,-400],bL:.5,tilt:-sin(a)*.08});notes(1350,520,t,4)});mem(.7)});
c('a6',1,MC((u)=>({lid:.6,m:'flat',sad:u>.5,lk:.5,turn:.25,cup:0,front:0}),2.0));
s3d(SB('a6',2)-.12,OV.calm());s(WD('a6','достает'.replace('е','ё'))-.05,found('ticket',1.7,{up:80}));
c('a6',3,(u,t)=>world('kitchen',2,900,480,()=>{glow(900,480,500,.35);it('ticket',900,500,lerp(2.1,2.4,io(u/2)),-.06+sin(t)*.02)},{blur:1}));
c('a6',4,(u,t)=>{world('kitchen',1.7,960,480,()=>{p('egor',{x:960,y:1040,t,closed:1,m:'smile',lid:.5,handR:[60,-440],bR:-.9,fR:1,over:()=>it('ticket',40,-400,.62,.15)})},{blur:1});petals(t,18);CTX.keepf=1});
c('a6',5,(u,t)=>world('kitchen',2,900,480,()=>{const k=cos(io(u/.5)*PI);at(900,500,-.05,2.2,()=>{g.save();g.scale(max(.04,abs(k)),1);k>0?IT.ticket():IT.ticket2();g.restore()})},{blur:1}));
e('a6',5,.3,HC('egor',(u,t)=>({eyes:'wide',lk:u>.7?.9:0,lv:u>.7?0:.7,m:'flat',nod:u>.7?0:10,sweat:u>.8}),'kitchen',1.8));
e('a6',5,1.55,(u,t)=>world('hall',lerp(1.2,1.3,u/2),900,560,()=>{rr(1180,700,240,330,10,'#9a6040',60);it2tel(1300,660,t);const h=io(seg(u,.35,.75));p('egor',{x:800,y:1030,s:1.0,t,turn:.5,lk:.8,lid:.7,m:'smile',handR:[lerp(130,60+sin(u*9)*50,h),lerp(-190,-730,h)],bR:-1.1,fR:1})}));
// Б. Мэр
c('b1',1,(u,t)=>HC('mayor',{eyes:'wide',m:'o',lk:-.3,handR:[150,-540],bR:-1,fR:1,over:()=>tel(168,-540,1.3)},'living',1.55)(u,t));
c('b1',2,(u,t)=>world('street',lerp(1.0,1.18,io(u/4)),lerp(960,1040,io(u/4)),620,()=>{limo(lerp(-300,560,out(u/1.5)),1030,.82,u<1.5?u:0);if(u>1.0){const v=out(seg(u,1.0,1.7));p('guard',{x:lerp(700,920,v),y:1030,s:.62,t,lid:.9,m:'flat'});p('guard',{x:lerp(900,1330,v),y:1030,s:.62,t,k:49,lid:.9,m:'flat'});p('mayor',{x:lerp(800,1120,v),y:1035,s:.7,t,m:'smile',lid:.7,handR:[170,-560+sin(u*8)*30],bR:-.6,fR:1})}if(u>2.1){flag3(1350,1010,1.0,t);const v=back(seg(u,2.1,2.6));p('orc',{x:lerp(1970,1510,v),y:1035,s:.62,t,closed:1,m:'flat'});tuba(lerp(2010,1550,v),850,.8,abs(sin(t*6)))}}));
c('b2',1,(u,t)=>HC('mayor',{talk:spk(t,'b2'),lid:.7,sad:u>1,lk:-.3},'kitchen',1.55)(u,t));
s3d(SB('b3',1)-.12,OV.top());c('b3',2,empty((u,t)=>{if(u>.35)fly(t)}));
c('b4',1,(u,t)=>MC({talk:spk(t,'b4'),lid:.8,lk:.5,turn:.25},2.0)(u,t));
c('b5',1,(u,t)=>HC('mayor',{talk:spk(t,'b5'),eyes:'joy',m:'grin',sweat:1,handL:[-210,-420+sin(u*14)*14],handR:[210,-420-sin(u*14)*14],bL:.5,bR:-.5,fL:1,fR:1},'kitchen',1.5)(u,t));
c('b6',1,(u,t)=>world('kitchen',lerp(1.9,2.2,u/1.5),870,680,()=>{const k=1-seg(u,.25,1.05);drawer(k*k*(3-2*k))}));
e('b6',1,.25,(u,t)=>world('kitchen',lerp(1.5,1.65,u/2.6),960,520,()=>{const k=seg(u,.35,.6)-seg(u,1.7,2.1);p('orc',{x:930,y:1040,t,handL:[-20,-280],handR:[120,-260],fL:1,fR:1,bL:.6,bR:-.6,closed:k>.3,sad:1,m:'flat',lid:.6,tilt:-.06*k,nod:k*6});tuba(1010,800,1.35,k*(1+sin(t*30)*.3));if(k>0)note(1290,lerp(420,700,seg(u,.5,2.4)),1.6,lerp(0,.9,u/2.4),'#8f9ad8')},{blur:1}));
// В. Чайник
c('c1',1,(u,t)=>{MC({lid:.7,sad:1,m:'flat',cup:0,front:0,lk:sin(u*3)*.8,turn:sin(u*3)*.3},1.9)(u,t);eve()});
c('c1',2,(u,t)=>fridge(()=>it('kettle',960,560,2.1*lerp(.94,1,u))));
c('c1',3,(u,t)=>{world('bedroom',lerp(1.25,1.4,u/2.2),620,560,()=>{g.save();g.translate(-560,0);Z0-=.6;rr(560,130,800,900,12,'#8a5236',60);rr(600,170,720,820,6,'#3a2030',64);for(const y of[430,700])rr(600,y,720,22,3,'#b0672e',130);const o=out(seg(u,.05,.4));for(const k of[-1,1])rr(960+k*(400+110*o)-55*o-(k<0?0:0)-190*(1-o),130,110*o+380*(1-o),900,10,'#a96a40',150);STK=[];Z0+=1.1;if(o>.6){it('sock',760,330,.7);it('hare',1180,350,.8);it('milk',960,575,1.25,sin(t*2)*.03);it('shoe',780,890,.8);it('ball',1170,860,.75)}g.restore();Z0=1.4})});
c('c1',4,(u,t)=>{world('hall',lerp(1.1,1.22,u/4.5),960,560,()=>p('papa',{x:760,y:1030,s:1.02,t,lid:.7,m:'flat',lk:u>2?.5:0,turn:.1}));night()});
c('c2',1,(u,t)=>{HC('papa',{talk:spk(t,'c2'),lid:.65,lk:u>1.2?0:.5,m:'smile'},'hall',1.8)(u,t);night()});
c('c3',1,(u,t)=>{HC('papa',(u)=>({lid:.6,m:'smile',sad:u>.8}),'hall',2.0)(u,t);night()});
c('c3',2,(u,t)=>{if(u<1.1)world('hall',2.4,1480,480,()=>{Z0=-1.4;rr(1420,400,130,170,14,'#fffaf0',12);rr(1452,432,66,106,10,'#e8e2d6',20);Z0=1.4},{blur:0});else world('hall',lerp(1.0,1.06,u/4),960,560,()=>p('papa',{x:760,y:1030,s:.92,t,lid:.5,sad:1,m:'flat',nod:10}));night();tint('#5a5aa8',.35)});
// Г. Ночь в поезде
s(SE('s6_03',5)+.75,(u,t)=>nightTrain(t,()=>trainRow(lerp(1500,1900,u/3.4),880,.95,t,6)));
s(WD('d1','спят')-.15,(u,t)=>world('coupe',lerp(1.6,1.7,u/2),1400,640,()=>{p('sci',{x:1220,y:1010,s:.82,t,closed:1,m:'o',tilt:.12,sit:1,nod:8});p('nei',{x:1560,y:1010,s:.82,t,closed:1,m:'flat',tilt:-.14,sit:1,ear:2});cat(1400,790,.62,{t,closed:1,held:1});notesZ(1250,330,t)}));
c('d1',2,(u,t)=>two(u,t,{lid:.7,lk:.6,m:'flat'},{lid:.8,lk:-.6,m:'flat'},lerp(1.1,1.2,u/2)));
c('d1',3,NM((u)=>({turn:.8,lk:.9,lid:.6,m:'flat'}),1.8));
c('d2',1,(u,t)=>NM({talk:spk(t,'d2'),turn:.5,lk:.7,lid:.75,m:'smile',brow:.5},2.05)(u,t));
e('d2',1,.25,NC({eyes:'wide',lk:-.8,m:'flat'},2.1));
e('d2',1,2.15,(u,t)=>two(u,t,{lid:.75,lk:.7,turn:.4,m:'smile'},{eyes:'wide',lk:-.8,turn:-.3,m:'flat',sadb:1},lerp(1.2,1.1,u/2)));
c('d3',1,NC((u)=>({lid:.7,lk:-.7,m:u>.6?'o':'flat',sadb:1}),2.1));c('d3',2,NC((u)=>({closed:u>1.2&&u<2.1,lid:.5,m:'flat',sadb:1,nod:sin(seg(u,1.2,2.1)*PI)*14,tear:u>2.3?1:0}),2.35));
c('d4',1,(u,t)=>NC({talk:spk(t,'d4'),lid:.8,sadb:1,tear:1,lk:-.6,m:'smile'},2.2)(u,t));
c('d5',1,NM((u)=>({turn:.4,lk:.6,lid:.7,m:'smile',nod:sin(cl(u*1.4)*PI)*12}),2.0));
c('d5',2,(u,t)=>two(u,t,{lid:.7,lk:0,m:'smile',nod:sin(cl(u*1.2)*PI)*10},{lid:.6,lk:-.6,sadb:1,m:'flat'},1.18));
c('d5',3,NM((u)=>({turn:.3,lk:.6,lid:.6,m:'flat',handL:[480,lerp(700,560,io(u))],handR:[640,lerp(700,560,io(u))],front:1}),1.7));
s(WD('d5','укрывает')-.25,(u,t)=>world('coupe',lerp(1.25,1.35,u/2),1250,600,()=>at(0,-40,0,1,()=>{const k=out(seg(u,0,.7));momN(t,{x:900,lid:.6,turn:.7,lk:.8,m:'smile',handR:[1220,lerp(560,700,k)],handL:[1040,lerp(560,740,k)],front:1});kid({t,x:1440,sit:1,lid:.6,lk:-.7,sadb:1,m:'flat'});at(0,lerp(-260,0,k),0,1,()=>robe(1440))})));
c('d5',4,NC({robe:1,eyes:'wide',lk:-.8,sadb:1,m:'flat'},1.7));
c('d5',5,(u,t)=>two(u,t,{lid:.5,lk:.6,turn:.3,m:'smile',tilt:.05},{robe:1,closed:u>1.1,m:'smile',tear:1,tilt:-.06},lerp(1.15,1.3,u/4),momN));
c('d5',6,(u,t)=>world('tambur',lerp(1.05,1.15,u/3),1000,560,()=>gen2(t,{x:1080,lid:.65,lk:-.5,turn:-.3})));
c('d5',7,(u,t)=>world('tambur',1.8,1080,520,()=>gen2(t,{x:1080,lid:.6,lk:.2,lv:.7,nod:8,handR:[70,-430],bR:-.9,hold:()=>mob(66,-470,.1)}),{blur:1}));
c('d5',8,(u,t)=>world('tambur',2.0,1080,480,()=>gen2(t,{x:1080,closed:u<.6,lid:.5,sad:1,m:'flat',handR:[90,-330],bR:-.9,hold:()=>mob(90,-360,.1)}),{blur:1}));
c('d5',9,(u,t)=>world('tambur',2.1,1080,480,()=>gen2(t,{x:1080,lid:.7,sad:1,sweat:1,m:'flat',handR:[70,-430-abs(sin(u*9))*12],bR:-.9,hold:()=>mob(66,-470,.1)}),{blur:1}));
const GP=(q)=>(u,t)=>world('tambur',lerp(q.z||1.9,(q.z||1.9)*1.06,u/3),1080,460,()=>gen2(t,{x:1080,talk:spk(t,'d6'),lid:.6,sad:1,handR:[150,-560],bR:-1.1,hold:()=>mob(158,-560,-.12),...(q.o?q.o(u,t):{})}),{blur:1});
c('d6',1,GP({z:1.85,o:u=>({eyes:'wide'})}));c('d6',2,GP({z:2.05,o:u=>({lk:-.4})}));s(WD('d6','просто')-.1,GP({z:2.3,o:u=>({closed:u>.9,m:'smile'})}));
c('d7',1,(u,t)=>world('tambur',lerp(1.15,1.0,u/3),1000,560,()=>gen2(t,{x:1080,sit:0,eyes:'joy',m:'smile',talk:.3+.3*sin(t*9),handR:[150,-560],bR:-1.1,hold:()=>mob(158,-560,-.12)})));
c('d7',2,(u,t)=>nightTrain(t,()=>{trainRow(1500+u*30,860,.95,t*.15,6);STK=[];Z0+=1;glow(lerp(1500,1760,u/4)-10,930,230,.35);at(lerp(1500,1760,u/4),930,0,.95,()=>{ln('M-90 40Q20 60 110 30',34,'#ffd9a0');el(-20,-10,62,62,'#e08a4a',20);ln('M-20 -10Q10 -40 -30 -46T-60 0 0 24',10,'#8a4a2a');ln('M96 24L112 -40M116 28L140 -30',9,'#ffd9a0')});Z0-=1}));
// Д. Все возвращают
c('e1',1,(u,t)=>world('kitchen',lerp(1.15,1.25,u/2),760,560,()=>M(t,{x:700,lid:.8,m:'flat',lk:sin(u*2)*.6})));
c('e1',2,(u,t)=>world('kitchen',lerp(1.7,1.85,u/3.4),620,480,()=>{const k=u>1.6;M(t,{x:620,lid:.7,sad:k,eyes:k&&u<2.4?'wide':0,m:k?'sad':'flat',lk:u<.8?-.7:.7,handL:[430,640],handR:[810,640],bL:.6,bR:-.6,front:1});it('salt',410,540,.8);it('sugar',840,540,.8)},{blur:1}));
c('e1',3,(u,t)=>world('hall',lerp(1.05,1.2,u/3),960,560,()=>{let k=0;for(const x of[.75,1.0,1.25])if(u>x)k+=Math.exp(-(u-x)*16);doorp(0,k)}));
c('e1',4,(u,t)=>world('hall',1.1,960,560,()=>{doorp(out(seg(u,0,.3)),0);hallQ(t,[['nei',800,.78,{lid:.7,m:'smile'}],['sci',1120,.78,{lid:.7,m:'smile'}],['vit',960,.92,{lid:.7,m:'smile'}]])}));
c('e1',5,(u,t)=>world('street',lerp(1.0,1.15,u/2.5),1050,640,()=>queue(t,[['pir',560,1000,.6],['wum',720,1040,.6],['stu',880,1000,.6],['bab1',1040,1040,.6],['ded',1200,1000,.6],['coach',1360,1040,.6],['bab2',1520,1000,.6]],{eyes:'joy',m:'smile'})));
c('e1',6,HC('nei',(u,t)=>({ear:2,m:'smile',lid:.65,handR:[lerp(200,90,out(u*2)),lerp(-150,-330,out(u*2))],bR:-.8,fR:1,over:()=>it('recipe',lerp(200,90,out(u*2)),lerp(-150,-330,out(u*2)),.8,.08)}),'kitchen',1.5));
c('e1',7,HC('nei',{ear:2,eyes:'joy',m:'grin',sweat:1,handR:[90,-330],bR:-.8,fR:1,over:()=>it('recipe',90,-330,.8,.08)},'kitchen',1.75));
c('e1',8,(u,t)=>{if(u<1.1)HC('vit',{talk:.3+.3*sin(t*10),eyes:'joy',handL:[-200,-430+sin(u*9)*30],bL:.6,fL:1},'kitchen',1.6)(u,t);else{world('street',1.35,1240,560,()=>{for(const k of[-40,40])ln(`M${1130+k} 1040L${1220+k*.7} 560`,16,'#c98a50');for(let i=0;i<7;i++)ln(`M${1100+i*14} ${980-i*66}H${1170+i*12}`,12,'#c98a50');at(0,0,0,1,()=>mini(1170,800-abs(sin(u*3))*10,.5,566,1022,()=>mom({t,x:566,turn:.6,lk:.8,lid:.7,m:'smile',handR:[760,480],front:1})));ln('M1290 575Q1380 560 1500 590',26,'#7a4a34');cat(1385,562,.62,{t,lid:.4,angry:1})});mem(.8)}});
c('e1',9,(u,t)=>world('kitchen',2.0,960,560,()=>cat(960,760,1.5,{t,held:1,lid:lerp(.6,.1,sin(seg(u,.3,1.2)*PI)),closed:u>.5&&u<1.0,tilt:sin(seg(u,.3,1.2)*PI)*.12,smile:1}),{blur:1}));
c('e1',10,HC('sci',(u)=>({m:'smile',lid:.6,handR:[80,-320],handL:[-80,-320],bR:-.8,bL:.8,fR:1,fL:1,over:()=>it('nbook',0,-300,.85,-.04)}),'kitchen',1.55));
s(WD('e1','сорок')-.1,(u,t)=>{world('kitchen',1.4,900,600,()=>{},{blur:1});tint('#ffd9a0',.5);const w=floor(u/.75)%3;page(960,560,1.2,-.03,()=>{txt(['стр. 1','стр. 17','стр. 40'][w],40,-250,60,'#8a7aa8');[['Ха-ха!','громко, как чайник'],['Хи-хи!','тихо, в ладошку'],['Ха-ха-ха!','на весь подъезд']][w].forEach((l,i)=>txt(l,40,-40+i*130,i?56:120,i?'#4a5a9a':'#d9364c'))})});
c('e1',11,(u,t)=>world('hall',lerp(1.5,1.6,u/2),820,480,()=>p('egor',{x:820,y:1040,s:1.0,t,lid:.6,m:'smile',hat:'cap',htc:'#8a7348',lk:u>1?.8:0})));
c('e1',12,(u,t)=>world('hall',lerp(1.3,1.15,io(u/2)),960,540,()=>{p('egor',{x:760,y:1035,s:1.0,t,eyes:'joy',m:'smile',hat:'cap',htc:'#8a7348',turn:.3});const v=out(seg(u,.1,.9));p('yel',{x:lerp(1330,1120,v),y:1035,s:.96,t,eyes:'joy',m:'grin',turn:-.3,handL:[-170,-250],bL:.6,fL:1});petals(t,10)}));
const papK=(u,t)=>{const k=io(seg(u,.5,1.5));p('papa',{x:760,y:1030,s:1.02,t,lid:.65,m:'smile',turn:-.5,lk:-.7,handL:[-235,lerp(-540,-430,k)],bL:.6,fL:1,over:()=>{if(NOW<KBACK)it('kettle',-245,lerp(-600,-490,k),.95)}})};
c('e1',13,(u,t)=>world('kitchen',lerp(1.3,1.4,u/2),700,520,()=>papK(u,t)));
s(KBACK=SB('e1',14)-.08,(u,t)=>world('kitchen',lerp(2.3,2.6,out(u)),580,560,()=>{glow(580,560,360,.35*seg(u,0,.4));steam(660,480,t)},{blur:1}));
c('e1',15,(u,t)=>world('kitchen',lerp(1.6,1.3,u/2.6),760,560,()=>momD(t,1,{dig:1,lid:.5,sad:1,m:'flat',handR:[850+sin(u*10)*40,720]})));
c('e1',16,(u,t)=>{world('kitchen',lerp(1.0,1.08,u/3.5),960,560,()=>{queue(t,[['nei',300,1000,.8],['sci',520,985,.8],['ast',1270,985,.8],['vit',1480,1000,.8],['egor',1690,1015,.8],['yel',1860,1010,.78]],{eyes:'joy',m:'grin'});M(t,{x:760,eyes:'joy',m:'smile'});QW(t,{x:1080,eyes:'joy',m:'grin'})})});
c('e2',1,(u,t)=>KC({talk:spk(t,'e2'),lid:.8,lk:-.7,turn:-.3,brow:.8,sadb:u<.6},1.95)(u,t));
e('e2',1,.2,MC({cup:0,front:0,lid:.6,lk:.7,turn:.35,m:'smile'},2.0));
c('e3',1,(u,t)=>MC({talk:spk(t,'e3'),cup:0,front:0,eyes:u<.4?'joy':0,lid:.6,lk:.7,turn:.35,m:'smile'},2.15)(u,t),.05);
c('e3',2,(u,t)=>MC({talk:spk(t,'e3'),lid:.75,lk:.7,turn:.35,brow:.9},2.0)(u,t));
e('e3',2,.25,KC((u)=>({eyes:u<.9?'wide':'joy',m:u<.9?'flat':'grin',lk:u<.5?-.6:.0}),2.0));
e('e3',2,1.6,(u,t)=>world('kitchen',lerp(1.3,1.38,u),900,560,()=>{M(t,{x:760,eyes:'joy',m:'smile',turn:.4,handR:[930,760],bR:-.5});QW(t,{x:1080,eyes:'joy',m:'smile',turn:-.3,tilt:-.08})}));
}
let KBACK=1e9;
const steam3=0;
const notesZ=(x,y,t)=>{for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;g.globalAlpha=sin(u*PI);txt('Z',x+u*90,y-u*160,60+u*50,'#dfe6ff');g.globalAlpha=1}};
const it2tel=(x,y,t)=>at(x,y,0,1,()=>{rr(-70,-10,140,54,16,'#c93a44',50);el(0,16,24,24,'#fff3dd',56);tel(0,-26,0)});
// чайник: с «Чайник стоит в холодильнике» до «На место» его на кухне нет
const noKettle=()=>NOW>SB('c1',1)-.12&&NOW<KBACK;
