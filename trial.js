const cam=(eye,at,o={})=>{CAMR={eye,at,fov:o.fov||.5,...o}},close=(x,y,z,u,o={})=>{const s=o.s||1,d=o.d||8;cam([x+s*(1.7-u*.35),y+.1,z+d-u*.35],[x+(o.ox||0),y+(o.oy||0),z],{fov:o.fov||.52,dof:o.dof??1.5,deep:1.7,focus:Math.hypot(1.5,d)-1.4,mx:26})};
function trial(s0){const KX=2.75,MX=-5.2,s=(t,f)=>s0(t,(u,q)=>{envReset();CTX={drawer:1};HUD=false;BASE=null;HQ=1e9;WDONE=true;f(u,q)});
const inside=(u,k,f)=>{const z=DZ+2;cam([DX+.15*sin(u),3.0+6.2-k*.6,z+1.5],[DX,2.95,z-1.02],{fov:.5,dof:0});kitchen(f.t,{dr:1,fork:1,...f})};
// 1 рука в ящике
s(0,(u,t)=>{const x=DX-.15+sin(t*9)*.75,z=DZ+.95+cos(t*13)*.28,I=M4.id();inside(u,u*.5,{t});const h=[x,3.42+abs(sin(t*9))*.12,z],q=[DX-.9+sin(t*9)*.3,5.6,DZ+4.4],d=V.nrm(V.sub(h,q)),e=V.sub(h,V.mul(d,.35));put(tube([q,V.mix(q,h,.5),e],.36,14,.33),I,'#2b2a35',{k:10,ro:.8,sp:.3});put(tube([V.sub(h,V.mul(d,.6)),e],.42,4),I,'#3a3947',{ro:.8});put(G3.point,c_(T_(...h),M4.Y(Math.atan2(-d[2],d[0])),M4.Z(-.3),M4.X(1.2),M4.S(1.35)),SKIN,SK)});
s(1.15,(u,t)=>{close(KX,4.75,1.4,u,{s:-1});kitchen(t,{dr:1});kid3({t,x:KX,by:-.2,yaw:-.1,tilt:-.05,lid:.62,lk:-.4,brow:.2})});
// 3 крик
s(A('k1')-.12,(u,t)=>{cam([-1.2+u*.5,6.8,22.6-u*1.1],[-1.0+u*.15,4.9,0],{fov:.52,dof:.25,deep:4,mx:14});kitchen(t,{dr:1});mom3({t,x:MX,by:.25,yaw:.1,cup:1,hR:[.75,3.1,1.05],eR:[.7,-.3,.1]});kid3({t,x:KX,by:-.5,yaw:-.6-.15*io(u*3),tilt:.08*back(u*4),pitch:-.12*back(u*4),bob:.12*sin(cl(u*3)*PI),talk:talk('k1',t),lid:.9,brow:1,hL:[-.95,4.1,1.35],eL:[-.6,-.6,.2]})});
s(A('m1')-.35,(u,t)=>{const d=io(seg(u,.1,.4));close(MX,6.45,1.4,u,{d:11});kitchen(t);mom3({t,x:MX,by:.1,yaw:.05,cup:1,hR:V.mix([.35,4.75,1.5],[.7,3.75,1.35],d),eR:[.85,-.5,.2],cx:-.12,lid:lerp(.55,.8,d),talk:talk('m1',t)})});
// 5 открывает
s(A('n2')-.2,(u,t)=>{const o=back(seg(u,.35,.75));cam([-3.6+u*.5,7.4,13.5-u*.8],[.6,4.0,.2],{fov:.58,dof:.3,deep:4,mx:14});kitchen(t,{dr:o});const kx=2.55,by=-.75,B=c_(T_(kx,0,1.6),M4.Y(by)),w=[DX+.35,3.36,DZ+.62+o*2],r=V.sub(w,[kx,0,1.6]),h=[r[0]*cos(by)-r[2]*sin(by),r[1],r[0]*sin(by)+r[2]*cos(by)];kid3({t,x:kx,z:1.6,by,yaw:-.25,pitch:.25,hL:h,eL:[-.2,-.35,.25],lid:.8,lk:-.5})});
s(Z('n2')-.75,(u,t)=>inside(u,u*.8,{t,fly:[DX+sin(t*3.1)*1.1,3.7+sin(t*4)*.2,DZ+1+sin(t*4.7)*.5]}));
s(A('k2')-.1,(u,t)=>{close(KX,4.6,1.4,u,{s:-1,d:7.2-back(u*5)*.5});kitchen(t,{dr:1});kid3({t,x:KX,by:-.25,yaw:-.25,tilt:.05,talk:talk('k2',t),angry:1,lid:1,lk:-.5})});
s(A('m2')-.2,(u,t)=>{const a=io(seg(u,.05,.35));close(MX,6.75,1.4,u,{d:9});kitchen(t);mom3({t,x:MX,by:.15,yaw:lerp(-.1,.38,a),brow:io(seg(u,.1,.4)),lid:.75,lk:.8,talk:talk('m2',t),cup:1,hR:[.7,3.4,1.3],eR:[.85,-.5,.2]})});
// 9 взгляд из ящика
s(A('n3')-.15,(u,t)=>{cam([DX+.25,3.12,DZ+.02],[DX,4.95-u*.1,2.7],{fov:1.12-u*.14,dof:0,near:.1});LAMP={p:[DX-.6,4.0,-1.2],c:[7,5.6,4]};kitchen(t,{dr:1,fork:0});kid3({t,x:DX,z:3.4,bob:.75,by:PI,yaw:0,pitch:.42+u*.06,tilt:sin(u*5)*.05,lid:lerp(.85,.45,io(u*1.2)),hL:[-1.25,3.05,1.2],hR:[1.25,3.05,1.2]});put(box(60,60,.2,.02),c_(T_(DX,15,4),M4.X(PI/2)),'#ffe9c0',{})});
s(Z('n3')-.85,(u,t)=>inside(u,.8+u*.4,{t,fly:u<.5?V.mix([DX,3.6,DZ+1],[DX+4,8,DZ-1],out(u*2)):null}));
// 11 мама идёт
s(A('n4')-.15,(u,t)=>{const x=lerp(-9.6,-3.7,seg(u,0,1.25)),st=u>1.25;cam([lerp(-3.4,-1.2,io(u/1.3)),6.8,19.2],[lerp(-2.6,-.7,io(u/1.3)),5.0,0],{fov:.52,dof:.25,deep:4,mx:14});kitchen(t,{dr:1-out(seg(u,1.05,1.2))});const w=u*8.4;mom3({t,x,by:st?lerp(1.1,.5,io(seg(u,1.25,1.5))):1.1,walk:st?null:w,yaw:.05,lid:.75,lk:.4,...(st?{}:{hL:[-1.0,2.6,.3-sin(w)*.6],hR:[1.0,2.6,.3+sin(w)*.6]})});kid3({t,x:3.0,by:-.6,yaw:-.45,lk:-.6,lid:.8})});
const reach=(x,by,w)=>{const r=V.sub(w,[x,0,1.5]);return[r[0]*cos(by)-r[2]*sin(by),r[1],r[0]*sin(by)+r[2]*cos(by)]};
s(A('n4')+1.25,(u,t)=>{const o=back(seg(u,.35,.62)),r=io(seg(u,.75,1.05)),w=seg(u,1.05,1.5),by=.55,x=-3.8;cam([.4-u*.4,7.8,17-u*.7],[-.6,4.9,.3],{fov:.52,dof:.3,deep:4,mx:14});kitchen(t,{dr:o});mom3({t,x,z:1.5,by,yaw:.0,pitch:.12,lid:.7,lk:.3,hR:reach(x,by,V.mix([DX-.55,3.4,DZ+.55+o*2],[DX-.4+sin(w*18)*.35,3.45,DZ+1.3],r)),eR:[.5,-.1+r*.5,.2]});kid3({t,x:3.0,z:1.5,by:-.6,yaw:-.45,lk:-.6,lid:.85})});
// 13 НОСОК
s(Z('n4')+.25,(u,t)=>{const p=back(u*3.2),y=lerp(1.2,5.3,p),z=DZ+1.6,I=M4.id();cam([DX+.9,5.2,z+9.4-u*.3],[DX+.25,6.0,z],{fov:.52,dof:1.4,deep:1.2,mx:26});LAMP={p:[DX+.2,y+.8,z+1.3],c:[2.2*p,1.6*p,.6*p]};GLOW={p:[DX+.2,y+.6,z],a:.95*p,r:t*3};kitchen(t,{dr:1});const h=[DX,y,z];put(tube([[DX-.7,y-3.4,z+.3],[DX-.25,y-1.8,z],[DX,y-.4,z]],.5,20,.42),I,'#f2507f',{k:10,ro:.85});put(tube([[DX-.03,y-.62,z],[DX,y-.4,z]],.52,4),I,'#ffffff',{ro:.85});put(G3.fist,c_(T_(...h),M4.Y(-.5),M4.Z(PI/2),M4.S(1.75)),SKIN,SK);put(G3.sock,c_(T_(DX+.08,y+1.15,z+.1),M4.Y(-.15),M4.Z(sin(t*3)*.07),M4.S(1.9)),'#2f7fe6',{k:9,c2:'#ffc92e',ro:.9,sp:.1})});
s(A('m3')-.35,(u,t)=>{const x=-3.8;close(x+.7,6.0,1.4,u,{d:11,dof:1.2});LAMP={p:[x+2.2,6,4],c:[1.0,.75,.3]};kitchen(t,{dr:1});mom3({t,x,by:.1,yaw:.2,lk:.5,lid:.62,brow:.8,talk:talk('m3',t),sock:1,hR:[1.75,4.5,1.2],eR:[.35,-.75,.1],rR:0})});
s(Z('m3')+.15,(u,t)=>{close(KX,4.5,1.4,u,{s:-1,d:8.2-1.3*io(u/1.7)});kitchen(t,{dr:1});kid3({t,x:KX,by:-.15,yaw:u>.9?-.3:-.05,lid:.7,lk:u>.9?-.9:0,brow:-.2})});
}
