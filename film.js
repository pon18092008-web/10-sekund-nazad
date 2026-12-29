let J,LN={},TOTAL,S=[];
const A=k=>LN[k].start,Z=k=>LN[k].end;
const talk=(k,t)=>{const l=LN[k];if(t<l.start||t>l.end)return 0;const e=l.env,i=(t-l.start)*30,a=e[floor(i)]||0,b=e[floor(i)+1]||0;return cl(lerp(a,b,i%1)*1.1)};
const spk=(t,...ks)=>max(...ks.map(k=>talk(k,t)));
const M=(t,o)=>mom({t,x:380,...o}),Q=(t,o)=>kid({t,x:1230,...o});
const SIP=[640,650],LIP=[600,494];
function build(){const s=(t0,f)=>S.push([t0,f]);
trial(s);
// 16. стук в дверь
const KN=A('g1')-1.05;LN.KN=KN;s(KN-.15,(u,t)=>{const k=[.15,.4,.65].map(x=>u>x?Math.exp(-(u-x)*16):0).reduce((a,b)=>a+b),o=out(seg(u,.86,1.05));world('hall',lerp(1.05,1.12,u),960,560,()=>{if(o)generals(t,0);doorp(o,k)},{sx:k*7*sin(t*90)})});
// 17. генерал
s(A('g1')-.02,(u,t)=>world('hall',lerp(1.18,1.42,io(u/1.9)),960,lerp(560,470,io(u/1.9)),()=>{generals(t,spk(t,'g1'),{salute:u<.5})}));
// 18. мальчик: глаза на маму
s(Z('g1')+.08,(u,t)=>world('kitchen',lerp(2,2.06,u),1240,580,()=>Q(t,{eyes:'wide',lk:u<.35?.6:lerp(.6,-1,io((u-.35)*7)),m:'flat',brow:.4}),{blur:1}));
// 19. мама пьёт. долго
s(Z('g1')+.85,(u,t)=>world('kitchen',lerp(1.7,2.0,io(u/2.6)),lerp(600,580,u),430,()=>{const d=io(seg(u,.95,1.2));M(t,{x:560,cup:1,front:1,handR:[lerp(604,680,d),lerp(500,730,d)],closed:u<.8,lid:.68,lk:.6,talk:spk(t,'m4'),turn:.12*d,brow:d*.9});if(d>.5)steam(700,660,t)},{blur:1}));
// 20. генерал потеет
s(Z('m4')+.18,(u,t)=>world('hall',lerp(1.95,2.15,u/1.7),960,400,()=>generals(t,spk(t,'g2'),{sweat:1,lk:u<.6?-1:u<1?1:0,eyes:'wide',lidS:1}),{blur:1}));
// 21. Угу
s(A('m5')-.25,(u,t)=>world('kitchen',2.1,580,400,()=>M(t,{x:560,lid:.6,lk:.5,talk:spk(t,'m5')*.6,nod:sin(cl(u*2)*PI)*12,cup:1,front:1,handR:[690,760]}),{blur:1}));
// 22. открывает: гул и свет
const OP=Z('m5')+.2;LN.OP=OP;s(OP,(u,t)=>{const o=back(seg(u,.45,.75)),l=seg(u,.6,1.7),q=l*9;world('kitchen',lerp(1.12,1.3,io(u/1.9)),840,620,()=>{drawer(o,null,l);M(t,{x:520,turn:.4,lk:.7,lid:.66,front:1,bR:-.8,handR:[lerp(840,856,o),lerp(676,775,o)],rR:1.2,rim:l*.8});Q(t,{x:1290,turn:-.9,eyes:l>.35?'wide':0,lk:-.8,lv:.4,lid:.8,m:l>.35?'o':'flat',rim:l*.9,bob:l*sin(t*50)*2});glow(870,690,700*l+1,.65*l);rays(870,700,900,t,.16*l,10)},{sx:sin(t*61)*q,sy:cos(t*53)*q})});
// 23. внутри ящика летят фары
s(OP+1.85,(u,t)=>{world('drawer',1.15+u*.25,960,520,()=>{g.fillStyle=`rgba(20,6,40,${.75-u*.3})`;g.fillRect(260,230,1400,650);const z=Math.pow(seg(u,0,.95),2.4),r=lerp(14,260,z);const d=lerp(60,420,z);if(z>.05){at(960,540,0,lerp(.12,1.7,z),()=>{rr(-300,-230,600,480,110,lin(0,-230,0,250,'#ff7a5f','#e23b3b','#8f1b45'),9);rr(-220,-170,440,180,50,lin(0,-170,200,10,'#e6faff','#5fa9d8'),9);rr(-300,90,600,40,0,'#ffe08a')})}for(const k of[-1,1]){el(960+k*d*.95,540+d*.55,r*.3,r*.3,'#fffbe0');glow(960+k*d*.95,540+d*.55,r*2.6,.9)}},{sx:sin(t*70)*12*u,sy:cos(t*63)*12*u});g.fillStyle=`rgba(255,250,220,${seg(u,.82,1)})`;g.fillRect(0,0,W,H)});
// 24. поезд!
const TR=OP+2.85;LN.TR=TR;const wideS=(u,t)=>{const p=out(u/2.2)*1.16,q=8*Math.exp(-u*.9);world('kitchen',lerp(1.18,1.02,out(u/1.6)),lerp(1000,960,u),560,()=>{M(t,{x:330,turn:.7,lk:.8,lid:.62,handL:[462,770],cup:1,handR:[650,700],front:1,rim:.6});drawer(1,()=>{},1);g.save();g.beginPath();g.rect(-200,-300,2500,1022);g.clip();train(p,t);g.restore();FR(1);for(let i=0;i<14;i++){const v=lerp(380,900,rnd(i)),an=-PI/2+(rnd(i+40)-.5)*2.2,x=870+cos(an)*v*u,y=690+sin(an)*v*u*1.3+620*u*u;if(y<1150)i%3?sock(x,y,.45,u*6*(rnd(i)-.5)):at(x,y,u*7,.3,()=>fork(0,0,0))}Q(t,{x:1500,turn:-.5,eyes:'wide',lk:-.5,lv:-.6,m:'o',brow:1.2,sweat:1,handL:[1412,664],rL:-1.4,handR:[1708,664],rR:-1.7,front:1,bL:-.8,bR:.8,rim:.6});glow(870,690,560,.4*Math.exp(-u))},{sx:sin(t*59)*q,sy:cos(t*51)*q});if(u<.25){g.fillStyle=`rgba(255,250,220,${1-u*4})`;g.fillRect(0,0,W,H)}};
s(TR,wideS);
// 25. лицо и фара; 26. мама пьёт чай; 27. генерал отдаёт честь
s(TR+2.3,(u,t)=>world('kitchen',lerp(1.8,1.95,u),1510,570,()=>{Q(t,{x:1500,eyes:'wide',big:1.12,lk:-.2,lv:-.5,m:'o',brow:1.5,sweat:1,rim:.8,handL:[1412,664],rL:-1.4,handR:[1708,664],rR:-1.7,front:1,bL:-.8,bR:.8});glow(1180,330,700,.5)},{blur:1}));
s(TR+3.55,(u,t)=>world('hall',1.28,960,500,()=>generals(t,0,{salute:1,eyes:'wide',lk:0,happy:1})));
s(TR+4.6,(u,t)=>{world('kitchen',lerp(1.62,1.8,io(u/2.4)),350,430,()=>{const c=seg(u,.5,.9)-seg(u,1.7,2);M(t,{x:330,cup:1,front:1,handR:[lerp(690,604,io(c)),lerp(690,500,io(c))],closed:c>.6,lid:.62,lk:.2,rim:.5})},{blur:1})});
part2(s);part3(s);S.sort((a,b)=>a[0]-b[0])}
