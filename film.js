let J,LN={},TOTAL,S=[];
const A=k=>LN[k].start,Z=k=>LN[k].end;
const talk=(k,t)=>{const l=LN[k];if(t<l.start||t>l.end)return 0;const e=l.env,i=(t-l.start)*30,a=e[floor(i)]||0,b=e[floor(i)+1]||0;return cl(lerp(a,b,i%1)*1.1)};
const spk=(t,...ks)=>max(...ks.map(k=>talk(k,t)));
const M=(t,o)=>mom({t,x:380,...o}),Q=(t,o)=>kid({t,x:1230,...o});
const SIP=[640,650],LIP=[600,494];
function build(){const s=(t0,f)=>S.push([t0,f]);
trial(s);
// 16. стук в дверь
const KN=A('g1')-1.05;LN.KN=KN;const low=(dy,roll=0,dz=0,dx=0)=>{CAMR.eye=V.add(CAMR.eye,[dx,dy,dz]);CAMR.roll=roll};
s(KN-.15,(u,t)=>{const k=[.15,.4,.65].map(x=>u>x?Math.exp(-(u-x)*16):0).reduce((a,b)=>a+b),o=out(seg(u,.86,1.05));world('hall',lerp(1.05,1.12,u),960,560,()=>{if(o)generals(t,0);doorp(o,k)},{sx:k*7*sin(t*90)})});
// 17. генерал
s(A('g1')-.02,(u,t)=>{world('hall',lerp(1.2,1.42,io(u/1.2)),960,lerp(560,500,io(u/1.2)),()=>{generals(t,spk(t,'g1'),{salute:u<.55,lid:1})});low(-3.6,-.04,-.5,-1.2)});
s(24.02,(u,t)=>{world('hall',lerp(2.0,2.35,io(u/1.5)),960,395,()=>generals(t,spk(t,'g1'),{eyes:'wide',lk:u<.9?0:sin(u*14),sweat:1,look:1,sadb:1}),{blur:1,sx:2*sin(t*45)});low(-1.2,.05)});
// 18. мальчик: глаза на маму
s(Z('g1')+.08,(u,t)=>{world('kitchen',lerp(2.0,2.5,back(seg(u,.05,.3))),1240,545,()=>Q(t,{eyes:'wide',lk:u<.35?.8:lerp(.8,-1,io((u-.35)*7)),m:'o',brow:1.4,tilt:.05}),{blur:1});low(-1.6,.06)});
// 19. мама пьёт. долго
s(Z('g1')+.85,(u,t)=>{world('kitchen',lerp(1.7,2.25,io(u/1.35)),lerp(620,585,u),440,()=>{const d=io(seg(u,.95,1.2));M(t,{x:560,cup:1,front:1,handR:[lerp(604,680,d),lerp(500,730,d)],closed:u<.85,lid:.68,lk:.6,turn:.12*d,brow:d*1.4})},{blur:1});low(.8,0,0,2.2*(1-u*.7))});
s(A('m4')-.1,(u,t)=>{world('kitchen',lerp(2.0,2.2,io(u/1.4)),585,440,()=>M(t,{x:560,lid:.8,lk:.75,talk:spk(t,'m4'),turn:.2,brow:1.2+.8*io(seg(u,.5,.8)),nod:-6*io(seg(u,.5,.8)),cup:1,front:1,handR:[700,742]}),{blur:1});low(-2.6,-.055)});
// 20. генерал потеет
s(Z('m4')+.18,(u,t)=>{world('hall',lerp(1.7,1.9,u/1.2),960,430,()=>generals(t,0,{sweat:1,lk:u<.35?0:u<.75?-1:1,eyes:'wide',lidS:1,look:u<.75?2:1}),{blur:1});low(-1.4,.05)});
s(A('g2')-.17,(u,t)=>{world('hall',lerp(2.7,3.0,back(u*3)),960,372,()=>generals(t,spk(t,'g2'),{sweat:1,lk:0,lv:-.2,eyes:'wide',lidS:1,look:1}),{blur:1,sx:3*sin(t*52)});low(-.8,-.06)});
// 21. Угу
s(A('m5')-.25,(u,t)=>world('kitchen',2.1,580,400,()=>M(t,{x:560,lid:.6,lk:.5,talk:spk(t,'m5')*.6,nod:sin(cl(u*2)*PI)*12,cup:1,front:1,handR:[690,760]}),{blur:1}));
// 22. открывает: гул и свет
const OP=Z('m5')+.2;LN.OP=OP;openShot(OP);
// 23. внутри ящика летят фары
// 24. поезд!
const TR=OP+2.85;LN.TR=TR;const wideS=(u,t)=>{const p=out(u/2.2)*1.16,q=8*Math.exp(-u*.9);world('kitchen',lerp(1.18,1.02,out(u/1.6)),lerp(1000,960,u),560,()=>{M(t,{x:330,turn:.7,lk:.8,lid:.62,handL:[462,770],cup:1,handR:[650,700],front:1,rim:.6});drawer(1,()=>{},1);g.save();g.beginPath();g.rect(-200,-300,2500,1022);g.clip();train(p,t);g.restore();FR(1);for(let i=0;i<14;i++){const v=lerp(380,900,rnd(i)),an=-PI/2+(rnd(i+40)-.5)*2.2,x=870+cos(an)*v*u,y=690+sin(an)*v*u*1.3+620*u*u;if(y<1150)i%3?sock(x,y,.45,u*6*(rnd(i)-.5)):at(x,y,u*7,.3,()=>fork(0,0,0))}Q(t,{x:1500,turn:-.5,eyes:'wide',lk:-.5,lv:-.6,m:'o',brow:1.2,sweat:1,handL:[1412,664],rL:-1.4,handR:[1708,664],rR:-1.7,front:1,bL:-.8,bR:.8,rim:.6});glow(870,690,560,.4*Math.exp(-u))},{sx:sin(t*59)*q,sy:cos(t*51)*q});if(u<.25){g.fillStyle=`rgba(255,250,220,${1-u*4})`;g.fillRect(0,0,W,H)}};
trainShots(TR);s(TR+3.55,(u,t)=>world('hall',1.28,960,500,()=>generals(t,0,{salute:1,eyes:'wide',lk:0,happy:1})));
part2(s);part3(s);S.sort((a,b)=>a[0]-b[0])}
