// Режиссура всего фильма: камера меняет высоту и наклон, герои играют в каждом плане.
let SHU=0,SHL=2;const softT=t=>{const R=softT.R||(softT.R=[[A('a5'),Z('a6')+1.4],[A('c3'),SB('s5_01')-.1],[A('s5_03k')-.1,SB('s6_01')-.1],[SE('s6_03',5)+.7,SB('s6_03',6)-.1],[SB('s6_03',11)-.1,A('e1')+7]]);return R.some(r=>t>=r[0]&&t<r[1])};
const EARLY=41.6,NOCAM=/^(drawer|behind|win|duo|photo|night)$/;
function autocam(bg,blur){if(NOW<EARLY||NOCAM.test(bg)||HUDF)return;const n=SHOTI,C=CAMR,D=V.sub(C.eye,C.at),d=Math.hypot(...D),p=min(1,SHU/SHL),sf=softT(NOW),wide_=bg==='field'||bg==='street'||bg==='village'||bg==='sunset';
const m=n*5%7,R=[[0,-.17,.035],[.10,.10,-.03],[-.12,-.13,-.045],[0,.02,0],[.14,-.06,.03],[-.10,.15,.025],[.05,-.2,-.03]][m],q=sf?.35:wide_?.45:1;
let e=V.add(C.eye,[(R[0]*q+(p-.5)*.07*(n%2?1:-1))*d,R[1]*q*d,0]);
const L=SHL,snap=!sf&&blur&&L>1.5&&n%3!==1?back(seg(SHU,L*.52,L*.52+.22))*.13:0;e=V.add(C.at,V.mul(V.sub(e,C.at),1-snap));e[1]=max(.8,e[1]);C.eye=e;C.roll=(C.roll||0)+R[2]*(sf?0:wide_?.4:1);C.focus=Math.hypot(...V.sub(e,C.at))-.9}
// актёрский слой: вход в кадр, смена выражения посередине, жест
const act=(q,k,u1)=>{if(NOW<EARLY||q.back)return q;const sf=softT(NOW)?.3:1,L=SHL,b=L*.45+.1*((k*7)%3),x=L>1.1?back(seg(SHU,b,b+.2)):0,s=k%2?1:-1;
q.bob=(q.bob||0)+u1*(sf<1?0:Math.exp(-SHU*7)*sin(SHU*20)*.09*(1+.3*s));q.tilt=(q.tilt||0)+s*.05*sf*(x-.4);q.brow=(q.brow||0)+x*.7*sf*(k%3===0?.4:1);if(!q.closed&&q.eyes!=='joy')q.lv=(q.lv||0)+.12*x*s;return q};
mom3=(f=>function(o){const q=act({...o},1,1),t=NOW;if(o.lid!=null&&o.lid>=.7&&t>A('s4_01')&&t<A('e2')&&!o.closed)q.lid=1;return f(q)})(mom3);
kid3=(f=>function(o){return f(act({...o},2,1))})(kid3);
who=(f=>function(o){const k=o.k||0,T=o.t||0,q=act({...o},k+3,-100);if(NOW>=EARLY){const sl=o.nm==='papa';if(!sl){if(o.lid==null)q.lid=[.85,1,1,.62,1][k%5];else if(o.lid>=.6)q.lid=1}
if(!softT(NOW)&&o.walk==null&&!o.sit&&!o.closed)q.bob-=abs(sin(T*2.6+k*1.9))*5;
if(!softT(NOW)&&o.walk==null&&!o.sit&&!o.handR&&!o.fR&&!o.noarms&&!o.back&&!o.nosh&&!o.bust&&!o.gen&&SHL>1.2&&(k+SHOTI)%2===0){const h=back(seg(SHU,SHL*.35,SHL*.35+.25))*(1-seg(SHU,SHL-.35,SHL-.1));if(h>.02){q.handR=[lerp(130,185,h),lerp(-190,-300-14*sin(T*9+k),h)];q.fR=1}}}return f(q)})(who);
for(const n in PR)PR[n].nm=n;
// мама и ящик: разные способы одного и того же
const KM=(t,x,w,o={})=>{const by=o.by??.55;mom3({t,x,z:1.5,by,lid:.7,hR:w?reach3(x,1.5,by,w):[1.2,2.7,.6],eR:[.5,.15,.2],pR:'grab',hL:[-1.25,2.75,.55],eL:[-1.15,.35,-.2],pL:'fist',...o,...(o.hR?{hR:o.hR}:{})})};
const OV={
// бедром, не глядя, с кружкой в руках
hip:s3=>(u,t)=>{const h=sin(seg(u,.18,.5)*PI),o=back(seg(u,.34,.62));cam([2.6-u*.6,2.2,13.2-u*.8],[-1.3,5.0,.4],{fov:.62,dof:.3,deep:4,mx:14,roll:-.05});kitchen(t,{dr:o,fork:0});mom3({t,x:-3.5+h*.75,z:1.2,by:.15,yaw:-.25,lid:.62,lk:-.4,cup:1,closed:u<.3,rot:h*.1,tilt:-.1*h,brow:o,hR:V.mix([.34,4.78,1.6],[.9,3.5,1.35],io(seg(u,.3,.55))),eR:[.8,-.45,.1],hL:[-1.25,2.75,.55],eL:[-1.15,.35,-.2],pL:'fist'})},
// камера внутри ящика: свет, мамино лицо и рука, которая ныряет к нам
inside:()=>(u,t)=>{const l=seg(u,.02,.3),r=io(seg(u,.45,.8));cam([DX+.3,3.1,DZ+.75],[DX-.15,5.3-u*.12,2.6],{fov:1.1-u*.1,dof:0,near:.1});LAMP={p:[DX-.5,4.1,-1.0],c:[6*l,4.8*l,3.4*l]};kitchen(t,{dr:1,fork:0});mom3({t,x:DX-.3,z:3.6,bob:.55,by:PI,yaw:0,pitch:.34,lid:.7,lk:sin(u*4)*.5,lv:.5,brow:1,hR:[.75,lerp(4.4,3.0,r),lerp(1.5,2.4,r)],eR:[.6,.2,.2],pR:'open',hL:[-1.2,3.1,1.2]});put(box(160,160,.2,.02),c_(T_(DX,15,4),M4.X(PI/2)),'#ffe9c0',{})},
// сверху: рука шарит в ящике
top:()=>(u,t)=>{const o=back(seg(u,.05,.3)),w=u*13,h=[DX-.2+sin(w)*.7,3.5+max(0,cos(w))*.25,DZ+1.1+cos(w*1.3)*.35],I=M4.id(),q=[DX-2.6,6.8,DZ+5.6],d=V.nrm(V.sub(h,q));cam([DX+.5-u*.3,9.0-u*.5,DZ+4.0],[DX,3.0,DZ+1.0],{fov:.52,dof:0,roll:.07-u*.05});kitchen(t,{dr:o,fork:0});put(tube([q,V.add(V.mix(q,h,.5),[-.4,.2,0]),V.sub(h,V.mul(d,.25))],.42,16,.38),I,'#f2507f',{k:10});put(tube([V.sub(h,V.mul(d,.62)),V.sub(h,V.mul(d,.3))],.47,4),I,'#ffffff',{});hand3(c_(T_(...h),M4.Y(Math.atan2(-d[2],d[0])),M4.Z(-.25),M4.X(-1.1),M4.S(1.55)),[.4+.3*sin(w),.45+.3*sin(w+.6),.5+.3*sin(w+1.2),.7],t,-1)},
// смотрит на нас, а рука в это время сама открывает ящик
calm:(by=.2)=>(u,t)=>{const o=io(seg(u,.35,.9)),x=-3.5;cam([.6-u*.6,4.6,11.4-u*.7],[-1.9,5.0,.8],{fov:.60,dof:.5,deep:3,mx:18});kitchen(t,{dr:o});KM(t,x,V.mix([DX-.55,3.4,DZ+.45+o*2],[DX-.5,3.5,DZ+1.3],io(seg(u,1.0,1.3))),{by:.35,yaw:-.3,lk:0,lid:.75,m:'smile'})}};
// бумага и буквы на ней — один предмет для контура: буквы без двойной обводки
let INP=0;page=(f=>function(x,y,s,r,g_){flushP();PAPER=900;try{return f(x,y,s,r,()=>{flushP();PAPER=0;INP=1;try{g_()}finally{flushP();INP=0;PAPER=900}})}finally{flushP();PAPER=0}})(page);
txt=(f=>function(...a){if(!INP)return f(...a);flushP();PAPER=900;try{return f(...a)}finally{PAPER=0}})(txt);
