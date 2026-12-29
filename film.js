let B={},J,LN={},TOTAL,S=[];
const A=k=>LN[k].start,Z=k=>LN[k].end;
const talk=(k,t)=>{const l=LN[k];if(t<l.start||t>l.end)return 0;const e=l.env,i=(t-l.start)*30,a=e[floor(i)]||0,b=e[floor(i)+1]||0;return cl(lerp(a,b,i%1)*1.1)};
const spk=(t,...ks)=>max(...ks.map(k=>talk(k,t)));
async function load(){const j=await(await fetch('lines.json')).json();TOTAL=j.total;j.lines.forEach(l=>LN[l.id]=l);
for(const n of['kitchen','hall','drawer','landing','street','behind','bedroom','living','garage','village','sunset','field','oldk']){const b=await createImageBitmap(await(await fetch('bg_'+n+'.jpg')).blob());B[n]=b;const c=new OffscreenCanvas(960,540),x=c.getContext('2d');x.filter='blur(9px)';x.drawImage(b,-20,-12,1000,564);B[n+'_b']=c}build()}
// камера: z — приближение, x,y — куда смотрим; фон отстаёт (глубина)
function world(bg,z,x,y,f,{blur=0,rot=0,sx=0,sy=0}={}){const zb=1+(z-1)*(blur?.62:1);const clampc=(c,L,zz)=>zz<=1?L/2:max(L/2/zz,min(L-L/2/zz,c));
g.save();g.translate(W/2+sx,H/2+sy);g.rotate(rot);const over=rot||sx||sy?1.03:1;g.scale(zb*over,zb*over);g.translate(-clampc(x,W,zb),-clampc(y,H,zb));g.drawImage(B[bg+(blur?'_b':'')],0,0,W,H);g.restore();
g.save();g.translate(W/2+sx,H/2+sy);g.rotate(rot);g.scale(z*over,z*over);g.translate(-(blur?x:clampc(x,W,z)),-(blur?y:clampc(y,H,z)));f();g.restore()}
// третий ящик на кухне: o — насколько открыт
let FR=(o)=>{const y=lerp(655,728,o),h=lerp(74,118,o),w=lerp(400,432,o),x=870-w/2;rr(x,y,w,h,13,lin(0,y,0,y+h,'#9bd8b3','#5a9d82'),8);g.globalAlpha=.5;rr(x+18,y+14,w-36,h-28,8,null,0);const p=new Path2D;p.roundRect(x+18,y+14,w-36,h-28,8);ln(p,4,'#3f7d66');g.globalAlpha=1;rr(820,y+h*.4,100,19,10,'#f0c36a',6)};
function drawer(o,inside,lit=0){rr(670,738,400,130,9,lin(0,738,0,868,'#8accA5','#5a9d82'));el(1040,765,9,9,'#f0c36a');if(o>.02){rr(676,652,388,80,4,'#24102f');if(lit){g.globalAlpha=lit;rr(676,652,388,80,4,lin(0,652,0,732,'#fff6c0','#ffc94a'));g.globalAlpha=1}if(inside)inside()}FR(o)}
function glow(x,y,r,a,c='255,232,150'){g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function rays(x,y,r,t,a,n=12){g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(t*.25);for(let i=0;i<n;i++){g.rotate(2*PI/n);const q=g.createLinearGradient(0,0,r,0);q.addColorStop(0,`rgba(255,230,140,${a})`);q.addColorStop(1,'rgba(255,230,140,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(r,-r*.11);g.lineTo(r,r*.11);g.fill()}g.restore()}
function spark(x,y,s,t){const k=abs(sin(t*4));at(x,y,0,s*(.4+k*.6),()=>sh('M0 -40Q5 -5 40 0 5 5 0 40-5 5-40 0-5-5 0-40Z','#fff',0))}
const fork=(x,y,r)=>at(x,y,r,1,()=>{ln('M0 -40V210',44);ln('M-46 -150V-90Q-46 -30 0 -30T46 -90V-150M0 -150V-30',32);ln('M0 -40V210',28,'#cfd6e6');ln('M-46 -150V-90Q-46 -30 0 -30T46 -90V-150M0 -150V-30',16,'#cfd6e6');ln('M-6 0V180',6,'#fff')});
const big=(x,y,r,m=1,kind=point)=>{const p=new Path2D;at(x,y,r,m*2.5,()=>{p.moveTo(-330,30);p.quadraticCurveTo(-160,-10,-40,0);limb(p,78,'#3d394e','#a9a3c4');rr(-64,-48,38,92,16,'#565069',8);kind(0,0,0,1.2)})};
function fly(t){const x=960+sin(t*3.1)*330,y=520+sin(t*4.7)*170;g.save();g.globalAlpha=.25;el(x+20,y+60,20,8,'#2a1030');g.restore();at(x,y,sin(t*5)*.4,1.3,()=>{const f=abs(sin(t*60));g.globalAlpha=.7;el(-12,-16,20,10+f*8,'#e8f4ff',4,-.6);el(12,-16,20,10+f*8,'#e8f4ff',4,.6);g.globalAlpha=1;el(0,0,18,14,'#4a3a6a',5);el(14,-3,6,6,'#fff',3)})}
const M=(t,o)=>mom({t,x:380,...o}),Q=(t,o)=>kid({t,x:1230,...o});
const SIP=[640,650],LIP=[600,494];
function build(){const s=(t0,f)=>S.push([t0,f]);
// 1. рука шарит в пустом ящике
s(0,(u,t)=>world('drawer',lerp(1.12,1.2,u/1.2),960,560,()=>{fork(1330,520,.5+sin(t*17)*.05);big(700+sin(t*9)*230,640+cos(t*13)*70,-.35+sin(t*9)*.18)}));
// 2. лицо: достало
s(1.15,(u,t)=>world('kitchen',lerp(1.75,1.86,out(u/1.2)),1240,590,()=>Q(t,{turn:-.3,lid:.62,lk:-.4,m:'flat',tilt:-.03}),{blur:1}));
// 3. общий план: крик
s(A('k1')-.12,(u,t)=>world('kitchen',lerp(1.0,1.09,io(u/1.9)),lerp(960,900,u/2),560,()=>{drawer(1);M(t,{x:330,turn:.1,cup:1,front:1,handR:SIP,k:1});steam(420,570,t);Q(t,{turn:-1,tilt:-.07*back(u*4),bob:-10*sin(cl(u*3)*PI),talk:spk(t,'k1'),lid:.9,handL:[1392,690],rL:-1.1,bL:-.7,front:1,brow:1})}));
// 4. мама не оборачивается
s(A('m1')-.35,(u,t)=>world('kitchen',lerp(1.7,1.8,u/1.6),420,440,()=>{const d=io(seg(u,.1,.35));M(t,{cup:1,front:1,handR:[lerp(LIP[0],SIP[0]+20,d),lerp(LIP[1]+20,690,d)],lid:lerp(.55,.8,d),lk:0,talk:spk(t,'m1')});steam(480,620,t)},{blur:1}));
// 5. открывает
s(A('n2')-.2,(u,t)=>{const o=back(seg(u,.35,.75));world('kitchen',lerp(1.25,1.4,io(u)),1010,700,()=>{drawer(o);Q(t,{x:1190,turn:-.9,nod:22,handL:[1290,lerp(700,790,o)],bL:.3,rL:PI,front:1,lid:.8,lk:-.6})})});
// 6. пусто
s(Z('n2')-.75,(u,t)=>world('drawer',lerp(1,1.13,out(u*1.2)),960,560,()=>{fork(1330,520,.5);fly(t)}));
// 7. Тут нет!
s(A('k2')-.1,(u,t)=>world('kitchen',1.9+back(u*5)*.12,1240,585,()=>Q(t,{turn:-.5,talk:spk(t,'k2'),angry:1,lid:1,lk:-.6,tilt:-.05}),{blur:1}));
// 8. мама: бровь
s(A('m2')-.2,(u,t)=>world('kitchen',lerp(2.05,2.25,u/1.7),392,400,()=>M(t,{turn:lerp(0,.55,io(seg(u,.05,.3))),lk:1,brow:io(seg(u,.1,.35)),lid:.75,talk:spk(t,'m2'),cup:1,front:1,handR:[660,740]}),{blur:1}));
// 9. взгляд изнутри ящика
s(A('n3')-.15,(u,t)=>world('kitchen',lerp(1.6,2.7,io(u/1.2)),1230,lerp(560,580,u),()=>Q(t,{lid:lerp(.8,.42,io(u*1.2)),nod:12,tilt:sin(u*5)*.05,m:'flat',handL:[1470,960],handR:[1650,960]}),{blur:1}));
// 10. всё ещё пусто
s(Z('n3')-.85,(u,t)=>world('drawer',lerp(1.14,1.2,u),960,560,()=>{fork(1330,520,.5);if(u<.5)at(lerp(960,1500,out(u*2)),lerp(500,-100,out(u*2)),0,1,()=>fly(0))}));
// 11. мама идёт
s(A('n4')-.15,(u,t)=>{const x=lerp(80,560,seg(u,0,1.25)),st=u>1.25;world('kitchen',1.22,lerp(620,860,io(u/1.3)),620,()=>{drawer(1-out(seg(u,1.05,1.2)));M(t,{x,walk:st?null:u*8.4,turn:.75,lk:.8,lid:.75,handR:[600+sin(u*8.4)*50,780],handL:[500-sin(u*8.4)*50,780]});Q(t,{x:1290,turn:-1,lk:-.8,lid:.8})})});
// 12. тот же ящик
s(A('n4')+1.25,(u,t)=>{const o=back(seg(u,.35,.62)),r=io(seg(u,.75,1.05)),w=seg(u,1.05,1.5);world('kitchen',lerp(1.42,1.52,u/1.6),830,620,()=>{drawer(o);M(t,{x:560,turn:.35,lk:.1,lid:.7,front:1,bR:-.8,handR:[lerp(lerp(800,816,o),850+sin(w*18)*30,r),lerp(lerp(672,770,o),715,r)],rR:1.4});g.save();g.beginPath();g.rect(640,722,460,200);g.clip();FR(o);g.restore();Q(t,{x:1290,turn:-1,lk:-.9,lid:.85})})});
// 13. НОСОК
s(Z('n4')+.25,(u,t)=>world('kitchen',1.5,900,500,()=>{const p=back(u*3.2),y=lerp(1100,560,p);rays(900,500,900,t,.34*p);glow(900,500,520,.5*p);at(860,y+70,0,1.9,()=>{const a=new Path2D;a.moveTo(-60,420);a.quadraticCurveTo(-30,160,0,30);limb(a,64,'#e8628a','#ffc6d3');rr(-46,40,86,36,14,'#fff',8)});sock(910,y-60,2.3,sin(t*3)*.06);fist(866,y+30,-1.2,1.75);[[620,300,1],[1190,340,1.4],[1120,720,.9],[660,700,1.2]].forEach(([x,yy,s],i)=>spark(x,yy,s*p,t+i))},{blur:1}));
// 14. А это что?
s(A('m3')-.35,(u,t)=>world('kitchen',lerp(1.62,1.7,u),640,480,()=>{M(t,{x:560,turn:.35,lk:.7,lid:.62,brow:.8,talk:spk(t,'m3'),front:1,sock:.95,handR:[806,560],rR:-1.2,bR:.8});glow(870,500,240,.35)},{blur:1}));
// 15. немая сцена
s(Z('m3')+.15,(u,t)=>world('kitchen',lerp(1.8,2.25,io(u/1.7)),1240,580,()=>Q(t,{lid:.7,lk:u>.9?-.9:0,m:'flat',turn:u>.9?-.12:0}),{blur:1}));
// 16. стук в дверь
const KN=A('g1')-1.05;LN.KN=KN;s(KN-.15,(u,t)=>{const k=[.15,.4,.65].map(x=>u>x?Math.exp(-(u-x)*16):0).reduce((a,b)=>a+b),o=out(seg(u,.86,1.05));world('hall',lerp(1.05,1.12,u),960,560,()=>{if(o)generals(t,0);doorp(o,k)},{sx:k*7*sin(t*90)})});
// 17. генерал
s(A('g1')-.02,(u,t)=>world('hall',lerp(1.18,1.42,io(u/1.9)),960,lerp(560,470,io(u/1.9)),()=>{generals(t,spk(t,'g1'),{salute:u<.5})}));
// 18. мальчик: глаза на маму
s(Z('g1')+.08,(u,t)=>world('kitchen',lerp(2,2.06,u),1240,580,()=>Q(t,{eyes:'wide',lk:u<.35?.6:lerp(.6,-1,io((u-.35)*7)),m:'flat',brow:.4}),{blur:1}));
// 19. мама пьёт. долго
s(Z('g1')+.85,(u,t)=>world('kitchen',lerp(1.7,2.0,io(u/2.6)),lerp(600,580,u),430,()=>{const d=io(seg(u,.95,1.2));M(t,{x:560,cup:1,front:1,handR:[lerp(604,680,d),lerp(500,730,d)],closed:u<.8,lid:.68,lk:.6,talk:spk(t,'m4'),turn:.12*d,brow:d*.9});if(d>.5)steam(700,660,t)},{blur:1}));
// 20. генерал потеет
s(Z('m4')+.18,(u,t)=>world('hall',lerp(1.95,2.15,u/1.7),960,400,()=>generals(t,spk(t,'g2'),{free:1,sweat:1,lk:u<.6?-1:u<1?1:0,eyes:'wide',lidS:1}),{blur:1}));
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
part2(s);S.sort((a,b)=>a[0]-b[0])}
function doorp(o,k){const w=lerp(720,120,o);g.save();g.beginPath();g.rect(560,60,820,860);g.clip();rr(600,110,w,800,6,lin(600,0,600+w,0,'#9a5a34','#c47f48','#8f4f2c'),8);if(o<.5)for(const[y,h]of[[160,290],[500,360]])for(const x of[.1,.55])rr(600+w*x,y,w*.35,h,10,lin(0,y,0,y+h,'#a9683c','#d3935a'),6);el(600+w*.93,510,20,20,'#ffd24a',7);g.restore();if(k>.05)for(const[a,b]of[[-60,-40],[0,-70],[60,-40]])ln(`M${960+a*1.4} ${430+b}l${a*k} ${b*k}`,12,'#fff')}
function generals(t,tk,o={}){g.save();g.beginPath();g.rect(600,-400,720,2000);if(!o.free)g.clip();soldier(715,985,.72,{t,k:1,lid:.8,...(o.lidS?{lk:1}:{}),sweat:0});soldier(1210,985,.72,{t,k:2,lid:.8,...(o.lidS?{lk:-1}:{})});g.restore();soldier(960,1035,1.02,{t,gen:1,k:3,talk:tk,lid:.8,salute:o.salute,eyes:o.eyes,lk:o.lk,sweat:o.sweat})}
function frame(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';let i=0;while(i+1<S.length&&t>=S[i+1][0])i++;const u=t-S[i][0];S[i][1](u,t);
// пылинки, тёплый свет, виньетка
g.save();g.fillStyle='#fff6c8';for(let k=0;k<34;k++){g.globalAlpha=.2+.5*rnd(k);const x=(rnd(k+9)*W+t*(8+rnd(k)*14)+i*97)%W,y=(rnd(k+70)*H-t*(5+rnd(k+3)*12)+H*20)%H;g.beginPath();g.arc(x,y,1.5+rnd(k+5)*3,0,7);g.fill()}g.restore();
const v=g.createRadialGradient(W*.47,H*.46,H*.55,W*.5,H*.5,H*1.08);v.addColorStop(0,'rgba(42,15,67,0)');v.addColorStop(1,'rgba(42,15,67,.42)');g.fillStyle=v;g.fillRect(0,0,W,H);
if(t>TOTAL-.35){g.fillStyle=`rgba(0,0,0,${seg(t,TOTAL-.35,TOTAL-.05)})`;g.fillRect(0,0,W,H)}}
