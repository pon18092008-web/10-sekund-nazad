// Рисовалка: персонажи и предметы из векторных фигур. Внешность — по 02_Визуальная_библия.md
const W=1920,H=1080,INK='#19253D',TQ='#13D5C5',SK='#B9764A',SKD='#9C5E39',HAIR='#35211C';
let g,KN=0; const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>cl((t-a)/(b-a));
const ez=t=>{t=cl(t);return t*t*(3-2*t)},eo=t=>1-Math.pow(1-cl(t),3),back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const rnd=i=>{const x=sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function T(x,y,s,r,f){g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1)g.scale(s,s);f();g.restore()}
function S(d,fill,lw=6,ink=INK){const p=typeof d==='string'?new Path2D(d):d;if(fill){g.fillStyle=fill;g.fill(p)}if(lw){g.lineWidth=lw;g.strokeStyle=ink;g.lineJoin=g.lineCap='round';g.stroke(p)}}
function clipS(d,f){g.save();g.clip(new Path2D(d));f();g.restore()}
function E(x,y,rx,ry,fill,lw=6,ink=INK,rot=0){const p=new Path2D();p.ellipse(x,y,max(.1,rx),max(.1,ry),rot,0,7);S(p,fill,lw,ink)}
function R(x,y,w,h,r,fill,lw=6,ink=INK){const p=new Path2D();p.roundRect(x,y,w,h,r);S(p,fill,lw,ink)}
function line(pts,c,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineJoin=g.lineCap='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function limb(p,w,c,lw=6){line(p,INK,w+lw*2);line(p,c,w)}
function cloud(b,fill,lw=6){for(const[x,y,r]of b){g.beginPath();g.arc(x,y,r+lw,0,7);g.fillStyle=INK;g.fill()}for(const[x,y,r]of b){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill()}}
function ik(a,b,l1,l2,bend){let dx=b[0]-a[0],dy=b[1]-a[1],d=cl(Math.hypot(dx,dy),abs(l1-l2)+2,l1+l2-1),B=Math.atan2(dy,dx),q=B+bend*Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[a,[a[0]+cos(q)*l1,a[1]+sin(q)*l1],[a[0]+cos(B)*d,a[1]+sin(B)*d]]}
const blinkAt=(t,s=0)=>{const p=(t+s)%3.4;return p<.14?abs(p-.07)/.07:1};
// ---------- лицо
function eye(x,y,o,lk,sz=1,iris='#5B3420'){const ry=35*sz*o;if(o<.13){line([[x-26*sz,y+4],[x,y+12],[x+26*sz,y+4]],INK,8);return}
 E(x,y,29*sz,ry,'#fff',6);g.save();const p=new Path2D();p.ellipse(x,y,26*sz,max(1,ry-3),0,0,7);g.clip(p);const ix=x+lk[0]*11,iy=y+lk[1]*12;E(ix,iy,17*sz,19*sz,iris,0);E(ix,iy,9*sz,10.5*sz,'#120C10',0);E(ix-6*sz,iy-8*sz,5.5*sz,5.5*sz,'#fff',0);g.restore()}
function mouth(k,o,x,y,gap){const dk='#6B1D2A';
 if(o>.06&&k!=='scream'&&k!=='grit'){const h=8+30*o,w=30+8*o;const d=`M${x-w},${y-4} Q${x},${y-12} ${x+w},${y-4} Q${x+w*.7},${y+h} ${x},${y+h} Q${x-w*.7},${y+h} ${x-w},${y-4}Z`;S(d,dk,6);clipS(d,()=>{R(x-w+8,y-14,2*w-16,14,3,'#fff',0);if(gap)R(x+2,y-14,12,15,1,dk,0);E(x,y+h+3,w*.6,12,'#E2697A',0)});return}
 if(k==='smile')line([[x-26,y-3],[x-12,y+7],[x+12,y+7],[x+26,y-3]],INK,7);
 else if(k==='flat')line([[x-22,y+2],[x+22,y]],INK,7);
 else if(k==='sad')line([[x-22,y+8],[x-8,y-1],[x+8,y-1],[x+22,y+8]],INK,7);
 else if(k==='wob')line([[x-26,y+3],[x-13,y-4],[x,y+4],[x+13,y-4],[x+26,y+3]],INK,7);
 else if(k==='o')E(x,y+4,12,15,dk,6);
 else if(k==='grin'){const d=`M${x-36},${y-10} Q${x},${y-2} ${x+36},${y-10} Q${x+26},${y+28} ${x},${y+28} Q${x-26},${y+28} ${x-36},${y-10}Z`;S(d,dk,6);clipS(d,()=>{R(x-34,y-14,68,20,3,'#fff',0);if(gap)R(x+3,y-14,14,21,1,dk,0);E(x,y+30,22,12,'#E2697A',0)})}
 else if(k==='grit'){R(x-32,y-10,64,28,10,'#fff',6);line([[x-30,y+4],[x+30,y+4]],INK,4);for(const i of[-16,0,16])line([[x+i,y-8],[x+i,y+16]],INK,4)}
 else if(k==='scream'){const d=`M${x-34},${y-18} Q${x},${y-32} ${x+34},${y-18} Q${x+44},${y+44} ${x},${y+46} Q${x-44},${y+44} ${x-34},${y-18}Z`;S(d,dk,6);clipS(d,()=>{R(x-26,y-34,52,18,3,'#fff',0);if(gap)R(x+3,y-34,14,19,1,dk,0);E(x,y+46,28,18,'#E2697A',0)})}}
function brows(p,x0,y,x1,w=13){const b=p.brow||0,r=p.raise||0,a=(p.raiseL||0);for(const s of[-1,1]){const yy=y-r*12-(s<0?a*14:0);line([[s*x0,yy+b*13],[s*(x0+x1)/2,yy-6],[s*x1,yy-b*9]],HAIR,w)}}
// ---------- Тим. Ноль координат — между стопами.
const PAT=()=>{};
function hand(p,c=SK,r=22,a=null,sd=1){if(a===null){E(p[0],p[1],r,r,c,6);return}T(p[0],p[1],r/22,a,()=>{E(2,-20*sd,9,16,c,5,INK,.9*sd);E(4,0,26,21,c,6);E(-2,-12*sd,9,8,c,0);line([[14,-7],[27,-7]],INK,3.5);line([[15,4],[28,4]],INK,3.5)})}
function miniWatch(a,b,k=.72,s=1,lights=0){const x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k),r=Math.atan2(b[1]-a[1],b[0]-a[0]);T(x,y,s,r,()=>{R(-9,-27,18,54,5,'#20232E',5);E(0,0,21,21,'#2A2E3B',5);E(0,0,14,14,'#454B5E',0);line([[0,0],[0,-9]],'#E9EEF7',3);line([[0,0],[7,3]],'#E9EEF7',3);if(lights)E(9,-11,4.5,4.5,TQ,0)})}
function tim(o){const p=Object.assign({x:0,y:0,s:1,r:0,drop:0,lf:[-36,-14],rf:[36,-14],lh:[-104,-228],rh:[104,-228],lb:1,rb:-1,look:[0,0],tilt:0,open:1,mouth:'flat',mo:0,watch:1,lights:0,t:0,hx:0,front:0,held:null,heldR:null,legs:1},o);
T(p.x,p.y,p.s,p.r,()=>{const br=sin(p.t*2.1)*2.5,U=p.drop+br;
 if(p.legs)for(const[q,sx,b]of[[p.lf,-30,p.klb||1],[p.rf,30,p.krb||-1]]){const L=ik([sx,-222+p.drop],q,108,108,b);limb(L,50,'#343947');
  T(q[0],q[1],1,p.footR||0,()=>{const sd=sx<0?-1:1;S(sd<0?'M22,-16 L22,14 L-44,14 Q-50,-10 -20,-18Z':'M-22,-16 L-22,14 L44,14 Q50,-10 20,-18Z','#fff',6);line(sd<0?[[-42,8],[20,8]]:[[42,8],[-20,8]],'#C5CEDB',5)})}
 g.save();g.translate(p.hx,U);
 const LA=ik([-66,-398],p.lh,96,94,p.lb),RA=ik([66,-398],p.rh,96,94,p.rb);
 const arm=(A,right)=>{limb(A,46,'#FF742B');const d=[(A[2][0]-A[1][0])/94,(A[2][1]-A[1][1])/94],c=[A[2][0]-d[0]*14,A[2][1]-d[1]*14];limb([[A[2][0]-d[0]*22,A[2][1]-d[1]*22],c],38,'#D9551A',6);
   const h=[A[2][0]+d[0]*10,A[2][1]+d[1]*10];hand(h,SK,22,Math.atan2(d[1],d[0]),right?-1:1);
   if(right){E(lerp(A[0][0],A[1][0],.45),lerp(A[0][1],A[1][1],.45),14,14,'#fff',4);if(p.watch===2){const m=[lerp(A[1][0],A[2][0],.88),lerp(A[1][1],A[2][1],.88)];E(m[0],m[1],17,17,SK,4,'#111');line([[m[0],m[1]-9],[m[0],m[1]],[m[0]+7,m[1]+3]],'#111',3)}else if(p.watch)miniWatch(A[1],A[2],.88,1,p.lights)}
   const f=right?p.heldR:p.held;if(f)T(h[0],h[1],1,0,f)};
 const arms=()=>{arm(LA,0);arm(RA,1)};
 const td='M-68,-428 Q0,-452 68,-428 Q92,-400 88,-320 L80,-206 Q0,-190 -80,-206 L-88,-320 Q-92,-400 -68,-428Z';
 S(td,'#FF742B',6);clipS(td,()=>{S('M40,-450 L120,-450 L120,-180 L52,-180 Q70,-320 40,-450Z','#E65F1C',0);S('M-26,-450 L26,-450 L22,-180 L-22,-180Z','#fff',5);S('M-90,-226 L90,-226 L90,-180 L-90,-180Z','#D9551A',5);S('M-20,-226 L20,-226 L20,-180 L-20,-180Z','#fff',0)});
 if(!p.front)arms();
 R(-20,-468,40,44,10,SKD,6);S('M-46,-436 Q0,-404 46,-436 L36,-452 Q0,-428 -36,-452Z','#D9551A',5);
 T(0,-448,1,p.tilt,()=>{g.translate(0,448+(p.hy||0));const lx=p.look[0]*9,ly=p.look[1]*6;
  E(-112,-545,20,26,SK,6);E(112,-545,20,26,SK,6);
  const hd='M-108,-590 Q-108,-672 0,-672 Q108,-672 108,-590 L106,-535 Q98,-448 0,-444 Q-98,-448 -106,-535Z';
  S(hd,SK,6);clipS(hd,()=>{S('M70,-690 Q104,-560 40,-430 L140,-430 L140,-690Z',SKD,0)});
  if(p.blush){g.globalAlpha=.35;E(-66+lx,-500,18,11,'#E8504A',0);E(66+lx,-500,18,11,'#E8504A',0);g.globalAlpha=1}
  g.save();g.translate(lx,ly);const o=p.open*(p.blink===undefined?blinkAt(p.t):p.blink);eye(-44,-552,o,p.look,p.eyeS||1);eye(44,-552,o,p.look,p.eyeS||1);
  brows(p,20,-600,72);line([[-6,-516],[4,-508],[10,-514]],'#7A4527',6);mouth(p.mouth,p.mo,0,-478);if(p.tears)for(const s of[-1,1]){const k=(p.t*1.1+(s>0?.4:0))%1;S(`M${s*47},${-520+k*62} q-13,24 0,28 q13,-4 0,-28Z`,'#7FD6F2',4)}g.restore();
  cloud([[-96,-606,26],[-104,-640,30],[-76,-672,34],[-34,-694,36],[14,-698,37],[58,-684,35],[92,-654,32],[104,-616,26],[-48,-654,24],[0,-662,26],[46,-656,24],[80,-634,20]],HAIR);
  g.globalAlpha=.5;for(const[x,y]of[[-78,-682],[-28,-706],[30,-706],[76,-682]]){g.beginPath();g.arc(x,y,16,3.4,5.4);g.strokeStyle='#6B4A3E';g.lineWidth=6;g.stroke()}g.globalAlpha=1;
  S('M-70,-678 Q-30,-690 -34,-646 Q-36,-618 -56,-616 Q-46,-634 -62,-640 Q-84,-652 -70,-678Z',TQ,5);
  if(p.bump){const b=p.bump;E(8,-632,20*b,15*b,'#E8705A',5)}
 });
 if(p.front)arms();if(p.after)p.after();
 g.restore()})}
// ---------- Майя
function maya(o){const p=Object.assign({x:0,y:0,s:1,r:0,drop:0,lf:[-28,-12],rf:[28,-12],lh:[-78,-118],rh:[78,-118],lb:1,rb:-1,look:[0,0],tilt:0,open:1,mouth:'smile',mo:0,t:0,front:0,pig:0,hood:0,legs:1},o);
T(p.x,p.y,p.s,p.r,()=>{const U=p.drop+sin(p.t*2.6+1)*2,C1=p.coat?'#FFD23F':'#B79CED',C2=p.coat?'#E0AC1C':'#9A7DD6';
 if(p.legs)for(const[q,sx,b]of[[p.lf,-26,1],[p.rf,26,-1]]){const L=ik([sx,-104+p.drop],q,50,50,b);limb(L,40,'#4A78C2');const sd=sx<0?-1:1;T(q[0],q[1],1,p.footR||0,()=>{S(sd<0?'M20,-44 L-20,-44 L-22,-14 Q-46,-10 -42,12 L22,12Z':'M-20,-44 L20,-44 L22,-14 Q46,-10 42,12 L-22,12Z','#FFD23F',6);line(sd<0?[[-18,-34],[18,-34]]:[[18,-34],[-18,-34]],'#E0AC1C',6)})}
 g.save();g.translate(0,U);
 const hd=p.hood;S(`M-62,-214 Q${-86-hd*20},${-262-hd*50} 0,${-264-hd*30} Q${86},-262 62,-214Z`,C2,6);
 const LA=ik([-52,-196],p.lh,54,54,p.lb),RA=ik([52,-196],p.rh,54,54,p.rb);
 const arm=(A,f)=>{limb(A,36,C1);const d=[(A[2][0]-A[1][0])/54,(A[2][1]-A[1][1])/54],h=[A[2][0]+d[0]*10,A[2][1]+d[1]*10];hand(h,SK,17,Math.atan2(d[1],d[0]),A===RA?-1:1);if(f)T(h[0],h[1],1,0,f)};
 const arms=()=>{arm(LA,p.held);arm(RA,p.heldR)};
 const td='M-54,-220 Q0,-236 54,-220 Q76,-180 74,-130 Q72,-84 0,-80 Q-72,-84 -74,-130 Q-76,-180 -54,-220Z';
 S(td,C1,6);clipS(td,()=>{S('M34,-240 L100,-240 L100,-70 L30,-70 Q62,-150 34,-240Z',C2,0);if(p.coat){line([[0,-240],[0,-70]],INK,5);for(const y of[-190,-155,-120])E(12,y,6,6,'#fff',4)}else{S('M-80,-138 L-40,-138 L-40,-184 L40,-184 L40,-138 L80,-138 L80,-60 L-80,-60Z','#4A78C2',5);S('M-20,-160 h40 v28 q-20,12 -40,0Z','#3F67AA',4)}});
 if(!p.coat){line([[-34,-180],[-42,-222]],INK,20);line([[-34,-180],[-42,-222]],'#4A78C2',11);line([[34,-180],[42,-222]],INK,20);line([[34,-180],[42,-222]],'#4A78C2',11);E(-34,-178,6,6,'#FFD23F',3);E(34,-178,6,6,'#FFD23F',3);}
 if(!p.front)arms();
 T(0,-222,1,p.tilt,()=>{g.translate(0,222);const lx=p.look[0]*9,ly=p.look[1]*6,w=p.pig+sin(p.t*3)*.04;
  for(const s of[-1,1])T(s*92,-372,1,s*-w,()=>{cloud([[s*34,-10,30],[s*52,18,28],[s*30,30,26],[s*60,-14,22]],HAIR);E(s*8,2,11,16,TQ,5)});
  E(-100,-312,15,21,SK,6);E(100,-312,15,21,SK,6);
  const h='M-98,-350 Q-98,-424 0,-424 Q98,-424 98,-350 L98,-306 Q92,-220 0,-218 Q-92,-220 -98,-306Z';S(h,SK,6);clipS(h,()=>S('M66,-440 Q96,-320 36,-205 L130,-205 L130,-440Z',SKD,0));
  g.globalAlpha=.3;E(-62+lx,-272,18,11,'#E8504A',0);E(62+lx,-272,18,11,'#E8504A',0);g.globalAlpha=1;
  g.save();g.translate(lx,ly);const o=p.open*(p.blink===undefined?blinkAt(p.t,1.3):p.blink);eye(-41,-318,o,p.look,1.03);eye(41,-318,o,p.look,1.03);brows(p,20,-366,66,11);line([[-5,-286],[3,-280],[8,-285]],'#7A4527',5);mouth(p.mouth,p.mo,0,-254,1);if(p.tears)for(const s of[-1,1]){const k=(p.t*1.1+(s>0?.4:0))%1;S(`M${s*47},${-286+k*62} q-13,24 0,28 q13,-4 0,-28Z`,'#7FD6F2',4)}g.restore();
  cloud([[-88,-362,20],[-84,-394,26],[-52,-420,28],[-14,-430,28],[26,-430,28],[62,-414,28],[88,-386,24],[92,-356,17],[-36,-398,20],[36,-398,20]],HAIR);line([[0,-452],[-3,-424],[2,-398]],'#5A3B32',5)});
 if(p.front)arms();if(p.after)p.after();
 g.restore()})}
// ---------- Лёва (портрет по пояс, ноль под подбородком)
function lyova(o){const p=Object.assign({x:0,y:0,s:1,t:0,mo:0,look:[0,0],mouth:'flat',raiseL:1},o),F='#FBD9BF',G='#D9692B',D='#EDBE9E';
T(p.x,p.y+sin(p.t*2)*2,p.s,0,()=>{
 S('M-104,300 L-118,60 Q-110,4 -40,-4 L40,-4 Q110,4 118,60 L104,300Z','#2F7D5B',6);clipS('M-104,300 L-118,60 Q-110,4 -40,-4 L40,-4 Q110,4 118,60 L104,300Z',()=>R(-140,96,280,34,0,'#fff',5));
 R(-26,-34,52,44,12,D,6);R(-46,-14,92,28,14,'#286B4E',6);
 E(-120,-122,20,26,F,6);E(120,-122,20,26,F,6);
 S('M-114,-170 Q-114,-256 0,-256 Q114,-256 114,-170 L116,-112 Q108,-18 0,-14 Q-108,-18 -116,-112Z',F,6);
 for(const[x,y]of[[-78,-84],[-60,-74],[-88,-68],[78,-84],[60,-74],[88,-68]])E(x,y,4,4,'#D98F62',0);
 g.save();g.translate(p.look[0]*8,p.look[1]*5);eye(-46,-130,blinkAt(p.t+1.3),p.look,1,'#3E9A5B');eye(46,-130,blinkAt(p.t+1.3),p.look,1,'#3E9A5B');
 for(const s of[-1,1])E(s*46,-130,43,43,null,8);line([[-5,-134],[5,-134]],INK,8);brows(p,22,-186,72);
 line([[-6,-92],[4,-84],[10,-90]],'#B9764E',6);mouth(p.mouth,p.mo,0,-54);g.restore();
 S('M-122,-150 Q-140,-262 -58,-280 L-70,-306 L-20,-286 L4,-318 L24,-284 L76,-300 L66,-272 Q140,-246 122,-150 L104,-188 L84,-206 L60,-184 L34,-212 L6,-186 L-22,-212 L-48,-186 L-78,-210 L-100,-184Z',G,6);
})}
function run(t,k=1){const a=t*11,f=s=>[s*18*k+sin(a+(s>0?PI:0))*46*k,-14-max(0,cos(a+(s>0?PI:0)))*44*k];return{lf:f(-1),rf:f(1),bob:-abs(sin(a))*10}}
// ---------- предметы
function ball(x,y,r,rot,sq=1){T(x,y,1,0,()=>{g.scale(2-sq,sq);g.rotate(rot);E(0,0,r,r,'#E8413C',6);g.save();const p=new Path2D();p.arc(0,0,r-2,0,7);g.clip(p);S(`M${-r},0 Q0,${-r*.55} ${r},0 L${r},${r*.32} Q0,${-r*.2} ${-r},${r*.32}Z`,'#fff',4);E(-r*.35,-r*.55,r*.22,r*.14,'#ffffffaa',0);g.restore()})}
function van(x,y,s,o={}){T(x,y+(o.bob||0),s,o.r||0,()=>{ // смотрит влево, ноль — земля под центром
 g.globalAlpha=.22;E(0,6,370,20,'#101a30',0);g.globalAlpha=1;
 const b='M-330,-70 L-330,-150 Q-326,-176 -290,-184 L-236,-290 Q-226,-306 -200,-306 L330,-306 Q346,-306 346,-288 L346,-70 Q346,-56 330,-56 L-316,-56 Q-330,-56 -330,-70Z';
 T(150,-306,1,0,()=>{S('M-44,-70 L44,-70 L0,34Z','#E9A854',6);line([[-24,-44],[14,2]],'#B87530',5);line([[24,-44],[-14,2]],'#B87530',5);cloud([[-26,-84,30],[26,-84,30],[0,-116,34]],'#FFB7CF');E(8,-152,11,11,'#E8413C',5)});
 S(b,'#FFF3E0',6);clipS(b,()=>{R(-400,-140,800,100,0,'#FF8FB3',5);R(-400,-76,800,30,0,'#E06E94',0);R(290,-310,70,260,0,'#00000014',0)});
 S('M-262,-190 L-218,-274 Q-212,-284 -196,-284 L-140,-284 L-140,-190Z','#A9E3F2',6);line([[-205,-210],[-176,-266]],'#ffffffcc',9);
 R(-60,-262,240,98,8,'#7FCFE0',6);R(-60,-262,240,98,8,'#1b3a5a33',0);
 for(let i=0;i<7;i++)S(`M${-72+i*38},-282 h38 v30 q-19,18 -38,0Z`,i%2?'#fff':'#E8413C',5);
 R(-74,-168,268,16,5,'#D9E2EC',5);
 E(-322,-122,12,20,'#FFE68A',5);R(-346,-84,60,20,8,'#C5CEDB',5);
 for(const wx of[-210,220]){E(wx,-52,58,58,'#252B3A',6);T(wx,-52,1,o.w||0,()=>{E(0,0,32,32,'#D9E2EC',5);for(let i=0;i<5;i++)T(0,0,1,i*PI*.4,()=>line([[0,-8],[0,-25]],'#8593A8',6));E(0,0,8,8,'#8593A8',0)})}
 // рожок на прилавке, шарик летает отдельно
 T(60,-168,1,0,()=>{const f=o.scoop||[0,0];S('M-15,-40 L15,-40 L0,4Z','#E9A854',5);T(f[0],-54+f[1],1,f[2]||0,()=>{E(0,0,19,18,'#8FE0C8',5);E(-6,-6,5,4,'#fff',0)})})})}
function vanFront(x,y,s,t){T(x,y,s,sin(t*40)*.006,()=>{g.globalAlpha=.3;E(0,8,260,24,'#101a30',0);g.globalAlpha=1;for(const q of[-1,1])R(q*170-34,-90,68,96,16,'#252B3A',6);
 T(0,-470,1.25,0,()=>{S('M-44,-30 L44,-30 L0,60Z','#E9A854',6);cloud([[-26,-44,30],[26,-44,30],[0,-76,34]],'#FFB7CF');E(8,-112,11,11,'#E8413C',5)});
 R(-226,-430,452,390,34,'#FFF3E0',7);R(-226,-190,452,150,24,'#FF8FB3',7);R(-190,-398,380,190,22,'#A9E3F2',7);
 T(20,-262,1,0,()=>{S('M-60,54 Q-60,4 0,2 Q60,4 60,54Z','#F4F6FA',5);E(0,-34,38,42,'#F0C7A0',5);R(-40,-92,80,34,10,'#fff',5);E(-14,-36,9,11,'#fff',4);E(14,-36,9,11,'#fff',4);E(-14,-34,4,5,INK,0);E(14,-34,4,5,INK,0);E(0,-10,11,13,'#6B1D2A',4)});
 S('M-150,-390 L-80,-390 L-150,-250 L-184,-250 L-184,-320Z','#ffffff66',0);for(const q of[-1,1]){E(q*160,-134,38,38,'#FFF0A8',7);E(q*160,-134,20,20,'#fff',0)}R(-86,-150,172,46,10,'#D9E2EC',6);for(let i=-60;i<=60;i+=24)line([[i,-140],[i,-114]],INK,5);R(-240,-66,480,34,14,'#C5CEDB',7)})}
function pigeon(x,y,s,fl,dir=1){g.save();g.translate(x,y);g.scale(s*dir,s);S('M-46,4 L-84,-8 L-80,16Z','#8593A8',5);E(0,0,48,28,'#A9B5C8',5);E(42,-22,19,18,'#7C8BA5',5);S('M58,-24 L76,-17 L58,-13Z','#F2A33A',4);E(47,-26,4,4,INK,0);S(`M-22,-4 Q-10,${-10-70*fl} ${-34},${-20-84*fl} Q${22},${-10-60*fl} 22,-4Z`,'#C5CEDB',5);g.restore()}
function apple(x,y,s,r){T(x,y,s,r,()=>{S('M0,-28 Q-40,-46 -44,-4 Q-42,40 -12,40 Q0,34 12,40 Q42,40 44,-4 Q40,-46 0,-28Z','#E8413C',6);E(-20,-8,7,12,'#ffffff99',0,INK,.4);line([[0,-28],[4,-48]],'#6B4A2E',7);S('M4,-44 Q28,-62 36,-40 Q18,-30 4,-44Z','#5DB85B',4)})}
function phone(){T(0,-24,1,.12,()=>{R(-20,-42,40,78,8,'#252B3A',5);R(-14,-34,28,58,3,'#7FD6F2',0)})}
function box(x,y,s,lid=0){T(x,y,s,0,()=>{R(-80,-60,160,92,8,'#C9553F',6);R(-80,-26,160,24,0,'#F2C14E',5);E(0,-14,22,22,'#FFF3E0',5);S('M-10,-8 Q0,-34 12,-22 Q10,-4 -10,-8Z','#5DB85B',4);T(-80,-60,1,-lid,()=>R(-6,-22,172,26,7,'#A8402E',6))})}
function bigWatch(x,y,r,o={}){T(x,y,r/200,o.rot||0,()=>{
 if(o.strap!==0){S('M-92,-150 L-80,-620 L80,-620 L92,-150Z','#20232E',8);S('M-92,150 L-80,620 L80,620 L92,150Z','#20232E',8);line([[-66,-200],[-58,-620]],'#4A5064',4);line([[66,-200],[58,-620]],'#4A5064',4);line([[-66,200],[-58,620]],'#4A5064',4);line([[66,200],[58,620]],'#4A5064',4)}
 const b=o.press||0;R(196-b*16,-30,46,60,10,'#5A6178',8);line([[222-b*16,-22],[222-b*16,22]],INK,5);
 E(0,0,206,206,'#2A2E3B',9);g.beginPath();g.arc(0,0,192,3.4,4.9);g.strokeStyle='#59617A';g.lineWidth=9;g.stroke();
 if(o.backside){E(0,0,168,168,'#8E97AB',7);clipS('M-168,0 A168,168 0 1,0 168,0 A168,168 0 1,0 -168,0',()=>{g.globalAlpha=.35;for(let i=-4;i<5;i++)line([[i*50-140,180],[i*50+140,-180]],'#C5CEDB',i%2?10:22);g.globalAlpha=1});for(let i=0;i<4;i++)T(cos(i*PI/2+.78)*140,sin(i*PI/2+.78)*140,1,i,()=>{E(0,0,10,10,'#6C7488',4);line([[-6,0],[6,0]],INK,3)});
  g.font='bold 62px "Chalkboard SE","Comic Sans MS",cursive';g.textAlign='center';g.fillStyle='#2A2E3B';T(0,-14,1,-.05,()=>g.fillText('НЕ',0,0));T(6,56,1,.03,()=>g.fillText('ТЕРЯЙ',0,0));return}
 E(0,0,168,168,'#394056',6);E(-18,-18,140,140,'#454D66',0);
 for(let i=0;i<12;i++)T(0,0,1,i*PI/6,()=>line([[0,-118],[0,i%3?-108:-96]],'#C5CEDB',i%3?5:9));
 for(let i=0;i<48;i++){const a=-PI/2+i*PI/24,X=cos(a)*146,Y=sin(a)*146,on=i<(o.lights||0)?1:0,k=on*(o.glow===undefined?1:o.glow);if(k>0){const q=g.createRadialGradient(X,Y,2,X,Y,((o.lights||0)>12?26:70)*k);q.addColorStop(0,'#13D5C5cc');q.addColorStop(1,'#13D5C500');g.fillStyle=q;g.fillRect(X-90,Y-90,180,180)}E(X,Y,7,7,k>.15?TQ:'#232838',2.5);if(k>.5)E(X-2,Y-2,3,3,'#fff',0)}
 T(0,0,1,o.h||-1.05,()=>line([[0,14],[0,-62]],'#E9EEF7',13));T(0,0,1,o.m||.95,()=>line([[0,18],[0,-96]],'#E9EEF7',9));E(0,0,13,13,'#E9EEF7',5);
 g.globalAlpha=.16;S('M-120,-90 Q-60,-160 30,-154 L-110,60 Q-160,-20 -120,-90Z','#fff',0);g.globalAlpha=1})}
// ---------- фоны
function sky(a='#7FD6F2',b='#D8F4F5'){const q=g.createLinearGradient(0,0,0,700);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(-900,-700,3800,2500)}
function tree(x,y,s){T(x,y,s,0,()=>{S('M-26,0 L-18,-240 L18,-240 L26,0Z','#8A5A3C',6);line([[0,-200],[52,-270]],INK,26);line([[0,-200],[52,-270]],'#8A5A3C',14);cloud([[-90,-290,70],[-30,-370,86],[60,-360,80],[110,-280,66],[10,-270,80]],'#5DB85B');for(const[X,Y]of[[-70,-330],[20,-400],[80,-320]]){g.beginPath();g.arc(X,Y,34,3.4,5.2);g.strokeStyle='#8AD67A';g.lineWidth=9;g.stroke()}})}
function cloudW(x,y,s){T(x,y,s,0,()=>{for(const[a,b,r]of[[-70,0,40],[-20,-24,54],[44,-10,46],[90,6,30]]){g.beginPath();g.arc(a,b,r,0,7);g.fillStyle='#fff';g.fill()}R(-108,0,226,38,19,'#fff',0)})}
function yard(t=0){sky();cloudW(980+t*4,130,1.2);cloudW(1640+t*3,220,.8);cloudW(-300,160,1);
 for(const[x,h,c]of[[1080,250,'#BFD9E6'],[1330,310,'#AFCFE0'],[1600,230,'#BFD9E6'],[1850,330,'#AFCFE0'],[2150,260,'#BFD9E6']])R(x,640-h,230,h+20,4,c,0);
 R(-900,620,3800,480,0,'#8ED07A',0);line([[-900,620],[2900,620]],INK,6);
 // дом
 R(-560,-260,1180,900,6,'#F6B48F',7);R(560,-260,60,900,0,'#DF9673',6);R(-590,-290,1240,40,6,'#C9735A',7);
 for(let r=0;r<5;r++)for(let c=0;c<6;c++){const x=-510+c*180,y=-190+r*165;if(r==4&&c==3)continue;R(x,y,96,104,5,'#FFF3E0',6);R(x+10,y+10,76,84,2,(r*3+c)%4?'#8CCBE0':'#FFE08A',4);line([[x+48,y+10],[x+48,y+94]],INK,4);if((r+c)%3==0){R(x-14,y+72,124,50,4,'#E8D3BE',5);for(let k=1;k<5;k++)line([[x-14+k*25,y+76],[x-14+k*25,y+118]],INK,3)}}
 R(24,470,110,172,6,'#6E8FA8',6);E(114,560,6,6,'#FFD23F',3);R(6,452,146,20,4,'#C9735A',6);
 // площадка
 R(840,430,22,210,4,'#F2C14E',6);R(950,430,22,210,4,'#F2C14E',6);R(826,440,160,18,4,'#4A78C2',6);S('M816,380 L906,316 L996,380Z','#4A78C2',6);for(let i=0;i<4;i++)line([[846,480+i*40],[966,480+i*40]],INK,7);S('M972,446 Q1060,470 1100,590 Q1118,640 1170,640 L1170,618 Q1140,616 1124,570 Q1080,430 972,420Z','#E8413C',6);
 tree(1370,660,.95);tree(690,660,.8);
 // забор с проходом
 const F=(a,b)=>{for(let x=a;x<b;x+=44)S(`M${x},700 L${x},600 L${x+14},586 L${x+28},600 L${x+28},700Z`,'#58B368',5);R(a-8,624,b-a+4,14,4,'#3F9552',5);R(a-8,668,b-a+4,14,4,'#3F9552',5)};F(-880,880);F(1290,2860);
 // тротуар и дорога
 R(-900,700,3800,74,0,'#CBD3DD',6);for(let x=-900;x<2900;x+=170)line([[x,703],[x-26,771]],'#9AA5B5',4);R(-900,772,3800,20,0,'#E4E9EF',6);
 R(-900,792,3800,700,0,'#59627A',6);for(let x=-900;x<2900;x+=260)S(`M${x},934 h140 l-10,18 h-140Z`,'#F4F6FA',0);
 g.globalAlpha=.12;for(let i=0;i<40;i++)E(-800+rnd(i)*3600,810+rnd(i+90)*400,20+rnd(i+7)*30,4,'#fff',0);g.globalAlpha=1}
function kitchen(o={}){R(-900,-700,3800,1500,0,'#FFEFD2',0);for(let i=-900;i<2900;i+=120)R(i,-700,44,1420,0,'#FBE4BC',0);
 // пол
 g.save();const f=new Path2D('M-900,700 H2900 V1700 H-900Z');S(f,'#FFF3E0',0);g.clip(f);for(let r=0;r<8;r++)for(let c=-24;c<24;c++)if((r+c)&1){const y=q=>700+Math.pow(q,1.35)*46,k=q=>1+q*.32,x=(c,q)=>960+c*120*k(q);S(`M${x(c,r)},${y(r)} L${x(c+1,r)},${y(r)} L${x(c+1,r+1)},${y(r+1)} L${x(c,r+1)},${y(r+1)}Z`,'#DB8A66',0)}g.restore();line([[-900,700],[2900,700]],INK,6);
 // дверь слева
 R(-40,120,250,584,4,'#E3B98A',7);R(-4,156,178,548,2,'#C7DDE0',6);
 // шкафы и окно
 for(const x of[300,470,1250])R(x,30,164,250,6,'#D9A869',6),R(x+16,48,132,214,4,'#E7BE85',5),E(x+136,240,7,7,INK,0);
 R(664,20,560,380,8,'#FFF9EE',8);g.save();g.beginPath();g.rect(684,40,520,340);g.clip();if(KN||o.n){sky('#1B2A5E','#4A5C9C');for(let i=0;i<14;i++)E(690+rnd(i)*500,50+rnd(i+5)*170,3,3,'#fff',0);E(1100,110,40,40,'#FFF3C9',0);R(930,260,180,200,2,'#6A5488',5);for(let i=0;i<4;i++)R(948+(i%2)*76,280+(i>1?54:0),40,34,2,i%3?'#FFE08A':'#4A3F6B',3)}else{sky('#8FDCF5','#FFF3C9');E(1100,120,52,52,'#FFE68A',0);cloudW(820,150,.8);tree(760,440,.7);R(930,260,180,200,2,'#F6B48F',5)}R(1110,300,160,160,2,'#AFCFE0',5);g.restore();line([[944,24],[944,396]],INK,14);line([[944,24],[944,396]],'#FFF9EE',6);S('M664,20 Q700,180 650,330 L640,20Z','#F2C14E',6);S('M1224,20 Q1190,180 1240,330 L1250,20Z','#F2C14E',6);R(650,396,590,24,5,'#F0E2C8',6);
 R(290,470,1130,34,6,'#B9B2A6',6);R(300,504,1110,200,0,'#D9A869',6);for(let x=300;x<1400;x+=185){R(x+14,524,157,164,5,'#E7BE85',5);R(x+72,540,42,10,5,'#8A6A48',4)}R(850,446,190,26,6,'#C5CEDB',6);S('M940,446 V392 Q940,372 966,372 Q990,372 990,396','',14);line([[940,446],[940,392],[962,374],[988,392]],'#D9E2EC',8);E(400,440,34,30,'#E8413C',6);R(520,410,46,60,8,'#7FCFE0',6);
 // холодильник
 R(1490,70,310,640,22,'#9FE3C8',7);line([[1492,270],[1798,270]],INK,6);R(1512,190,14,60,6,'#E9F7F1',5);R(1512,300,14,110,6,'#E9F7F1',5);R(1760,84,30,612,10,'#7CCBAE',0);
 for(const[x,y,c,r]of[[1570,110,'#FFD9A0',-.06],[1680,130,'#BDE3FF',.07],[1580,310,'#FFC7D6',.05],[1690,330,'#FFF1B0',-.05],[1600,430,'#CFF0C0',-.04],[1700,470,'#BDE3FF',.05]])T(x,y,1,r,()=>{R(0,0,74,86,2,'#fff',4);R(7,7,60,56,0,c,0);E(26,42,11,12,SK,0);E(46,46,9,10,SK,0);E(26,32,11,7,HAIR,0);E(46,38,9,6,HAIR,0);E(37,0,6,6,'#E8413C',3)});
 if(o.party){const c=['#FF742B',TQ,'#FFD23F','#B79CED','#E8413C'];g.beginPath();g.moveTo(-60,-10);g.quadraticCurveTo(900,150,1960,-20);g.strokeStyle=INK;g.lineWidth=5;g.stroke();for(let i=0;i<17;i++){const u=(i+.5)/17,x=lerp(lerp(-60,900,u),lerp(900,1960,u),u),y=lerp(lerp(-10,150,u),lerp(150,-20,u),u);T(x,y,1,sin((o.t||0)*1.6+i)*.07,()=>S('M-26,0 L26,0 L0,56Z',c[i%5],5))}}
 }
function lamp(){line([[960,-400],[960,-20]],INK,7);S('M880,60 Q890,-30 960,-34 Q1030,-30 1040,60Z','#FFD23F',7);g.globalAlpha=.13;S('M880,62 L1040,62 L1500,900 L420,900Z','#FFF3A0',0);g.globalAlpha=1}
function chair(x,y,c){R(x-70,y-250,140,150,20,c,6);R(x-40,y-220,80,80,12,'#00000022',0)}
function table(){R(910,800,100,300,10,'#A8703F',7);E(960,812,560,92,'#8A5A32',7);E(960,790,560,92,'#D89B5C',7);g.globalAlpha=.3;E(860,776,330,40,'#F2C28A',0);g.globalAlpha=1}
function cupcake(x,y,t){T(x,y,1,0,()=>{S('M-44,-40 L44,-40 L32,20 L-32,20Z','#E06E94',6);for(const i of[-20,0,20])line([[i,-36],[i*.8,16]],'#B94F75',5);cloud([[-26,-50,24],[26,-50,24],[0,-68,26]],'#FFF3E0');for(const[i,c]of[[-14,'#FF742B'],[14,TQ]]){R(i-5,-124,10,44,3,c,4);const f=sin(t*13+i)*3;S(`M${i},${-156} Q${i+13+f},-132 ${i},-128 Q${i-13+f},-132 ${i},-156Z`,'#FFC93C',4)}})}
function market(){sky('#C9B7F2','#FFE3C2');for(const[x,c,d]of[[120,'#E8413C','#FFF3E0'],[700,'#F2C14E','#FFF3E0'],[1300,TQ,'#FFF3E0']]){R(x,430,20,420,3,'#8A5A3C',5);R(x+480,430,20,420,3,'#8A5A3C',5);R(x+20,470,460,260,0,'#5B4A78',0);for(let i=0;i<6;i++)S(`M${x-20+i*90},300 L${x-40+i*97},440 q48,44 97,0 L${x+70+i*90},300Z`,i%2?c:d,6)}
 R(-900,760,3800,900,0,'#D9B98C',6)}
function seller(x,y,s,t,o={}){T(x,y,s,0,()=>{S('M-150,0 Q-160,-250 -60,-290 L60,-290 Q160,-250 150,0Z','#8A6242',7);R(-110,-130,60,56,6,'#C08A55',5);R(50,-210,50,46,6,'#6E8F5B',5);
 T(0,-300,1,sin(t*1.3)*.05,()=>{E(0,-70,92,96,'#F3DAC2',7);S('M-86,-44 Q-90,120 0,150 Q90,120 86,-44 Q40,-14 0,-20 Q-40,-14 -86,-44Z','#F4F6FA',7);for(const q of[-1,1]){E(q*36,-84,25,27,'#fff',6);E(q*36+(o.lx||0),-88+sin(t*1.3)*3,12,12,'#C3CBD6',0);line([[q*14,-126+q*4],[q*56,-134-q*6]],'#F4F6FA',12)}S('M-14,-66 Q0,-40 16,-60','#E8BFA0',6);mouth('o',0,0,-8);S('M-98,-136 Q-100,-224 0,-228 Q100,-224 98,-136Z','#8593A8',7);R(-106,-164,212,38,16,'#A9B5C8',7);E(0,-232,20,20,'#A9B5C8',6)})})}
function sneakers(x,y,s){T(x,y,s,-.1,()=>{for(const[dx,dy]of[[40,-34],[0,0]])T(dx,dy,1,0,()=>{S('M-110,30 L-108,-46 Q-80,-34 -52,-58 Q-10,-6 70,0 Q108,8 104,34Z','#fff',7);S('M-112,28 L106,28 L104,50 L-108,50Z','#FF742B',6);S('M-60,20 Q0,18 30,-16 L46,-8 Q20,32 -60,20Z','#13D5C5',4);for(const i of[0,18,36])line([[-46+i,-44+i*.9],[-30+i,-56+i*.95]],INK,5)})})}
// ---------- эффекты
function speed(t,c='#ffffff',n=34,cx=960,cy=540,r0=430){g.globalAlpha=.8;for(let i=0;i<n;i++){const a=i/n*2*PI+rnd(i+Math.floor(t*15))*.15,r=r0+rnd(i*3+Math.floor(t*15))*220,w=.012+rnd(i)*.016;S(`M${cx+cos(a)*r},${cy+sin(a)*r} L${cx+cos(a-w)*1500},${cy+sin(a-w)*1500} L${cx+cos(a+w)*1500},${cy+sin(a+w)*1500}Z`,c,0)}g.globalAlpha=1}
function wash(c,a){if(a<=0)return;g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=1}
function vign(a=.35,c='10,16,34'){const q=g.createRadialGradient(960,540,520,960,540,1150);q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
function cam(x,y,z,f,r=0){g.save();g.translate(W/2,H/2);g.rotate(r);g.scale(z,z);g.translate(-x,-y);f();g.restore()}
const CA={};function blurBG(key,f,b=9){if(!CA[key]){const m=g,a=new OffscreenCanvas(W,H),c=new OffscreenCanvas(W,H);g=a.getContext('2d');f();g=c.getContext('2d');g.filter=`blur(${b}px)`;g.drawImage(a,-30,-17,W+60,H+34);g=m;CA[key]=c}return CA[key]}
function bg(key,f,dx=0,dy=0,z=1.06,b){const c=blurBG(key,f,b);g.save();g.translate(W/2+dx,H/2+dy);g.scale(z,z);g.drawImage(c,-W/2,-H/2);g.restore()}
