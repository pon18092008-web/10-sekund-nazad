// 2.5D: объём каждой детали, слои глубины, тени на стене. Подключается после всех рисунков
let SM=1,CAM=0,WS=0,LAY=0,NOV=0;const lays=[];
const sc=()=>{const m=g.getTransform();return Math.hypot(m.a,m.b)};
// мягкая внутренняя тень/свет: заливаем всё СНАРУЖИ фигуры, тень от этого падает внутрь
function inner(p,dx,dy,bl,col){const k=sc();g.save();g.clip(p);const q=new Path2D;q.rect(-4000,-4000,8000,8000);q.addPath(p);g.shadowColor=col;g.shadowBlur=bl*k;const m=g.getTransform(),D=60000;g.shadowOffsetX=D+dx*k;g.shadowOffsetY=dy*k;g.setTransform(m.a,m.b,m.c,m.d,m.e-D,m.f);g.fillStyle='#000';g.fill(q,'evenodd');g.restore()}
sh=function(d,f,w=8,c=K){const p=typeof d==='string'?P(d):d;if(f){g.fillStyle=f;g.fill(p);if(w>=7&&!NOV){inner(p,-16*SM,-20*SM,34*SM,'rgba(52,14,92,.44)');inner(p,11*SM,13*SM,16*SM,'rgba(255,255,255,.5)')}}if(w){g.lineWidth=w*(f?.8:1);g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.stroke(p)}};
// рука/нога как трубка: тёмный край, светлая середина, блик
limb=function(p,w,c,hl){sh(p,null,w+13);sh(p,null,w,c);g.save();sh(p,null,w,'rgba(40,10,80,.26)');for(const[k,o,a]of[[.74,.07,.3],[.52,.12,.3]]){g.save();g.translate(-w*o,-w*o);g.globalAlpha=a*2.2;sh(p,null,w*k,c);g.restore()}g.globalAlpha=.5;g.translate(-w*.2,-w*.2);sh(p,null,w*.16,hl||'#fff');g.restore()};
// персонаж рисуется на своём слое, потом кладётся с тенью на стену
const lift=f=>function(...a){if(LAY)return f.apply(this,a);const G=g,m=G.getTransform(),L=lays[0]||(lays[0]=new OffscreenCanvas(W,H).getContext('2d'));L.setTransform(1,0,0,1,0,0);L.globalAlpha=1;L.clearRect(0,0,W,H);L.setTransform(m);LAY=1;g=L;const sg=G.globalAlpha;try{f.apply(this,a)}finally{g=G;LAY=0}
const k=Math.hypot(m.a,m.b);G.save();G.setTransform(1,0,0,1,0,0);G.globalAlpha=sg;G.shadowColor='rgba(38,10,70,.42)';G.shadowBlur=34*k;G.shadowOffsetX=(30-CAM*10)*k;G.shadowOffsetY=20*k;G.drawImage(L.canvas,0,0);G.restore()};
const nov=f=>function(...a){const q=NOV;NOV=1;f.apply(this,a);NOV=q};wide=nov(wide);mouth=nov(mouth);lazy=nov(lazy);
const small=f=>function(...a){const q=SM;SM=.32;f.apply(this,a);SM=q};fist=small(fist);point=small(point);cup=small(cup);
mom=lift(mom);kid=lift(kid);soldier=lift(soldier);who=lift(who);car=lift(car);
// то, что висит на стене, ездит вместе со стеной
let INW=0;const wall=f=>function(...a){if(INW)return f.apply(this,a);INW=1;g.save();g.translate(WS,0);const r=f.apply(this,a);g.restore();INW=0;return r};
drawer=wall(drawer);FR=wall(FR);doorp=wall(doorp);
const HZ={kitchen:870,hall:905,landing:890,street:840,bedroom:870,living:860,garage:850,village:800,sunset:800,field:560,oldk:880,behind:860,drawer:0};
// размытые предметы у самой камеры
const FG={};function near(kind){if(FG[kind])return FG[kind];const c=new OffscreenCanvas(W+400,H),G=g;g=c.getContext('2d');NOV=1;g.filter='blur(13px)';const leaf=(x,y,r,l,cs)=>at(x,y,r,l,()=>sh('M0 0Q-70 -110 0 -260 70 -110 0 0Z',cs,0));
if(kind==='room'){for(const[r,l,cs]of[[-.9,1,'#2f7a63'],[-.45,1.25,'#3f9a78'],[0,1.35,'#347f68'],[.45,1.2,'#4aa884'],[.85,.95,'#2f7a63']])leaf(185,960,r,l*.9,cs);sh('M75 930H295L270 1100H100Z','#c9603f',0);sh('M2050 1100V860Q2180 830 2320 850V1100Z','#5a2f3f',0);el(2170,850,90,30,'#e9a93c')}
else if(kind==='out'){for(let i=0;i<9;i++)leaf(60+i*30,1110,-.5+i*.13,.75+rnd(i)*.4,i%2?'#3f8a58':'#2f7450');for(let i=0;i<9;i++)leaf(2060+i*30,1110,-.6+i*.13,.7+rnd(i+4)*.4,i%2?'#3f8a58':'#2f7450')}
g.filter='none';NOV=0;g=G;return FG[kind]=c}
const KIND={kitchen:'room',living:'room',bedroom:'room',village:'out',sunset:'out',street:'out'};
world=function(bg,z,x,y,f,{blur=0,rot=0,sx=0,sy=0}={}){const zb=1+(z-1)*(blur?.62:1),cc=(c,L,zz)=>zz<=1?L/2:max(L/2/zz,min(L-L/2/zz,c)),over=rot||sx||sy?1.03:1;
WS=bg==='drawer'?0:-CAM*(blur?30:20);const hz=HZ[bg]||0,im=B[bg+(blur?'_b':'')],kx=im.width/W,ky=im.height/H,ex=1.035;
g.save();g.translate(W/2+sx,H/2+sy);g.rotate(rot);g.scale(zb*over,zb*over);g.translate(-cc(x,W,zb),-cc(y,H,zb));
const row=(y0,h,s)=>g.drawImage(im,0,y0*ky,im.width,h*ky,W/2-W*ex/2+s,y0,W*ex,h+.8);
if(!hz)g.drawImage(im,0,0,W,H);else{row(0,hz,WS);for(let r=hz;r<H;r+=6)row(r,min(6,H-r),WS*(1-(r-hz)/(1010-hz)))}g.restore();
if(blur){g.save();g.globalAlpha=.16;g.fillStyle='#2a0f63';g.fillRect(0,0,W,H);g.restore()}
g.save();g.translate(W/2+sx,H/2+sy);g.rotate(rot);g.scale(z*over,z*over);g.translate(-(blur?x:cc(x,W,z)),-(blur?y:cc(y,H,z)));f();g.restore();
if(KIND[bg]&&!blur&&z<1.32){const n=near(KIND[bg]),q=1+(z-1)*2.2;g.save();g.translate(W/2+CAM*95+sx*2,H+sy*2);g.scale(q,q);g.drawImage(n,-n.width/2,-H+70);g.restore()}};
// орбита камеры: каждый кадр едет вбок, стороны чередуются
const frame0=frame;frame=function(t){let i=0;while(i+1<S.length&&t>=S[i+1][0])i++;const s=S[i][0],e=i+1<S.length?S[i+1][0]:TOTAL,d=max(1.2,e-s);CAM=(i%2?1:-1)*lerp(-1,1,(t-s)/d)*min(1,d/2.4);frame0(t)};
