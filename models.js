// Герои и кухня. 1 единица = 100 точек прежней 2D-картинки; пол y=0, ширмы нет: всё настоящее, из объёмов.
const G3={},c_=M4.c,T_=M4.T,FACE={};
function build3(){const g=G3;g.ball=sphere();
g.fist=sculpt(p=>{let d=D.el(p,[0,0,0],[.27,.27,.22]);for(let i=0;i<4;i++){const y=.2-i*.135;d=sm(d,D.cap(p,[.12,y,.1],[.17,y,-.14],.085),.035)}return sm(d,D.cap(p,[-.05,.17,.17],[.16,.12,.22],.085),.04)},[-.45,-.45,-.45],[.45,.45,.45],.028);
g.point=sculpt(p=>{let d=D.el(p,[0,0,0],[.27,.25,.2]);d=sm(d,D.cap(p,[.15,.14,0],[.72,.16,0],.09,.08),.05);for(let i=0;i<3;i++)d=sm(d,D.cap(p,[.16,.02-i*.13,.08],[.2,.02-i*.13,-.1],.085),.035);return sm(d,D.cap(p,[-.05,.1,.17],[.22,.06,.22],.08),.04)},[-.45,-.45,-.4],[.95,.45,.45],.03);
// волосы героя: пряди-комки, голова радиусом 1
const tuft=[[-.72,.72,.35,.34],[-.4,1.0,.3,.38],[0,1.08,.28,.4],[.4,1.02,.26,.37],[.74,.74,.3,.33],[-.95,.38,-.05,.3],[.96,.38,-.05,.3],[-.62,.92,-.25,.42],[.62,.92,-.25,.42],[0,1.05,-.3,.5],[-.7,.4,-.65,.42],[.7,.4,-.65,.42],[0,.45,-.85,.45],[-.45,-.1,-.85,.32],[.45,-.1,-.85,.32],[-.82,.08,-.5,.36],[.82,.08,-.5,.36],[0,-.25,-.8,.42]];
const fr=[[-.86,.62,-.93,.2],[-.6,.56,-.68,.34],[-.28,.62,-.38,.32],[.06,.64,-.04,.36],[.36,.6,.3,.3],[.64,.56,.7,.36],[.88,.6,.94,.2]];
g.kidHair=sculpt(p=>{const shell=max(D.sp(p,[0,.03,-.05],1.09),-(p[1]*.86-p[2]*.62-.12));let d=shell;for(const[x,y,z,r]of tuft)d=sm(d,D.sp(p,[x,y,z],r),.2);for(const[x,y,x2,y2]of fr){const z=Math.sqrt(max(.05,1.13-x*x-y*y)),z2=Math.sqrt(max(.03,1.12-x2*x2-y2*y2));d=sm(d,D.cap(p,[x,y+.18,z-.13],[x2,y2+.06,z2],.25,.05),.1)}
d=sm(d,D.cap(p,[.0,1.35,.05],[.16,1.72,.05],.24,.15),.12);d=sm(d,D.cap(p,[.16,1.72,.05],[.5,1.86,.08],.15,.05),.1);return d},[-1.4,-.6,-1.45],[1.4,2.05,1.35],.05);
// волосы мамы: зачёс на бок
g.momHair=sculpt(p=>{const face=p[2]*.95-p[1]*.42-.22;let d=sM(D.el(p,[0,.02,-.06],[1.13,1.1,1.08]),face,.1);d=sm(d,D.el(p,[0,-.12,-.42],[1.06,.72,.74]),.2);d=sM(d,-(p[1]+.62+.25*p[2]),.25);
const q=[[.5,.98,.38],[.02,.94,.64],[-.5,.72,.76],[-.9,.36,.6],[-1.05,-.05,.26]];for(let i=0;i<4;i++)d=sm(d,D.cap(p,q[i],q[i+1],[.27,.31,.29,.22][i],[.31,.29,.22,.1][i]),.12);const w=[[.5,.98,.38],[.84,.62,.52],[1.0,.2,.36],[1.02,-.14,.18]];for(let i=0;i<3;i++)d=sm(d,D.cap(p,w[i],w[i+1],[.22,.2,.16][i],[.2,.16,.1][i]),.1);return d},[-1.4,-1.2,-1.4],[1.4,1.5,1.3],.05);
g.curl=box(1.02,.6,.6,.27);
// толстовка, капюшон лежит сзади
g.hood=sculpt(p=>{let d=D.rb(p,[0,2.38,0],[.92,.86,.6],.5);d=sm(d,D.cap(p,[-.72,2.72,0],[.72,2.72,0],.42),.2);d=sm(d,D.tor(p,[0,3.16,-.02],.72,.27,.86),.12);d=sm(d,D.el(p,[0,3.0,-.66],[.8,.42,.42]),.2);return sM(d,-D.el(p,[0,3.42,.1],[.6,.5,.5]),.1)},[-1.35,1.35,-1.35],[1.35,3.7,1.05],.055);
g.pocket=sculpt(p=>max(D.rb(p,[0,1.98,.46],[.6,.36,.2],.1),abs(p[0])*.75+p[1]-2.68),[-.7,1.5,.2],[.7,2.45,.75],.045);
g.hip=box(1.55,.75,1.0,.3);
g.shoe=sculpt(p=>{let d=D.cap(p,[0,.24,-.1],[0,.2,.38],.27,.24);d=sm(d,D.cap(p,[0,.42,-.14],[0,.3,.2],.2,.15),.12);return max(d,.05-p[1])},[-.4,-.05,-.5],[.4,.75,.75],.04);g.sole=box(.58,.13,1.06,.06);
g.slip=sculpt(p=>{let d=D.cap(p,[0,.22,.0],[0,.2,.42],.27,.27);return max(d,.03-p[1])},[-.4,-.05,-.4],[.4,.6,.8],.04);
// халат
const rob=p=>{const y=cl((p[1]-1.0)/3.6),R=lerp(1.42,.74,Math.pow(y,.75)),q=Math.hypot(p[0],p[2]/.76);return sM((q-R)*.8,abs(p[1]-2.75)-1.78,.35)};
g.robe=sculpt(p=>{let d=rob(p);d=sm(d,D.cap(p,[-.62,4.16,0],[.62,4.16,0],.4),.2);return d+.03*sin(Math.atan2(p[0],p[2])*9)*cl((2.3-p[1])*.8)},[-1.6,.85,-1.3],[1.6,4.75,1.3],.06);
g.belt=sculpt(p=>max(abs(rob(p)-.02)-.09,abs(p[1]-2.72)-.17)-.03,[-1.5,2.35,-1.25],[1.5,3.1,1.25],.055);
g.neck=sculpt(p=>D.cap(p,[0,4.2,.1],[0,5.1,.05],.36,.4),[-.6,3.6,-.5],[.6,5.7,.6],.06);
g.cup=lathe([[.01,-.46],[.34,-.46],[.4,-.42],[.46,0],[.49,.44],[.47,.48],[.42,.46],[.4,.3],[.38,.28],[.01,.28]]);g.disc=lathe([[.4,0],[.39,.01],[.01,.012]]);
g.sock=sculpt(p=>{const q=[p[0],p[1],p[2]*1.5];let d=D.cap(q,[0,.62,0],[0,-.02,0],.27,.28);d=sm(d,D.cap(q,[0,-.05,0],[.52,-.38,0],.28,.27),.1);d=sm(d,D.rb(q,[0,.78,0],[.31,.12,.3],.1),.03);return d*.75},[-.45,-.8,-.4],[.95,1.05,.4],.032);
g.jar=lathe([[.01,0],[.27,0],[.3,.04],[.3,.62],[.26,.7],[.01,.7]]);g.lid=lathe([[.01,.0],[.29,0],[.3,.04],[.3,.14],[.27,.18],[.01,.18]].reverse().map(x=>x).reverse());
g.pot=lathe([[.01,0],[.3,0],[.34,.03],[.42,.55],[.47,.56],[.47,.7],[.4,.7],[.38,.6],[.01,.6]]);
g.kettle=sculpt(p=>{let d=D.el(p,[0,.42,0],[.62,.46,.6]);d=max(d,-p[1]+.02);d=sm(d,D.cap(p,[.5,.4,0],[.92,.82,0],.13,.08),.1);return sm(d,D.sp(p,[0,.95,0],.1),.05)},[-.8,-.05,-.75],[1.15,1.15,.75],.05);
g.mitt=sculpt(p=>{let d=D.rb(p,[0,0,0],[.3,.42,.13],.13);return sm(d,D.cap(p,[.2,-.1,0],[.46,.12,0],.13),.08)},[-.45,-.6,-.25],[.75,.6,.25],.04);
g.leaf=sculpt(p=>D.el(p,[0,.5,0],[.13,.52,.04]),[-.25,-.1,-.12],[.25,1.1,.12],.035);
g.fly=sculpt(p=>un(.03,D.el(p,[0,0,0],[.09,.07,.12]),D.sp(p,[0,.02,.13],.06)),[-.2,-.15,-.2],[.2,.15,.25],.025);
g.plane=mesh(...grid(1,1,(u,v)=>[[u*2-1,1-v*2,0],[0,0,1]]));
for(const n of['mom','kid']){const c=new OffscreenCanvas(1024,1024),t=gl.createTexture();FACE[n]={c,x:c.getContext('2d',{willReadFrequently:true}),t}}}
// лицо рисуется тем же почерком, что и раньше, и ложится на шар головы
let face=function(n,o){const f=FACE[n];g=f.x;const k=n==='kid',[cx,cy,r]=k?[1560,560,172]:[566,360,178];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1024,1024);g.setTransform(512/r,0,0,512/r,512-cx*512/r,512-cy*512/r);const e={...o,bl:o.closed?1:blink(o.t,k?2:0)},y=o.fy||0;g.translate(0,y);
const X=k?[1504,1616]:[508,624],Y=k?572:372;if(o.eyes==='wide'){wide(X[0],Y+8,e);wide(X[1],Y+8,e)}else{lazy(X[0],Y,33,48,e);lazy(X[1],Y,33,48,e)}
for(const[x,s]of[[X[0]-34,1],[X[1]+34,1]]){const q=g.createRadialGradient(x,Y+70,2,x,Y+70,30);q.addColorStop(0,'rgba(255,120,150,.62)');q.addColorStop(1,'rgba(255,120,150,0)');g.fillStyle=q;g.beginPath();g.ellipse(x,Y+70,30,20,0,0,7);g.fill()}
mouth(k?1560:566,k?664:466,o,o.m||(k?'flat':'smile'));gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,f.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,f.c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return f.t}
const onHead=(x,y,h=1.015)=>{const z=Math.sqrt(max(.02,1-x*x-y*y));return[x*h,y*h,z*h]};
function brow(HM,pts,c){put(tube(pts.map(p=>M4.pt(HM,onHead(...p,1.02))),.085,12,.065),M4.id(),c,{ro:.6,sp:.25,lw:.01})}
let SKIN='#ffffff',SK={ro:.42,sp:.5,sss:.55};
// рука от плеча к кисти; el — куда отведён локоть
function arm3(B,s,h,elb,r,c,o={}){const m=V.add(V.mul(V.add(s,h),.5),elb),d=V.nrm(V.sub(h,m)),e=V.sub(h,V.mul(d,.24)),w=p=>M4.pt(B,p);put(tube([w(s),w(m),w(e)],r,24,r*.92),M4.id(),c,{ro:.8,sp:.15,k:10});const a=V.sub(h,V.mul(d,.42)),b=V.sub(h,V.mul(d,.24));put(tube([w(a),w(b)],r*1.16,4),M4.id(),o.cuff||c,{ro:.8,sp:.15});
const yaw=Math.atan2(-d[2],d[0]),pi=Math.asin(cl(d[1],-1,1));put(o.point?G3.point:G3.fist,c_(B,T_(...h),M4.Y(yaw),M4.Z(pi),M4.X(o.rx||0),M4.S(o.s||1)),SKIN,SK)}
function mug(M,t){put(G3.cup,M,'#ffc83d',{k:11,c2:'#e2453c',ro:.25,sp:.9});put(G3.disc,c_(M,T_(0,.3,0)),'#5a2c14',{ro:.15,sp:.7});put(tube([[.44,.24,0],[.8,.3,0],[.78,-.22,0],[.4,-.24,0]].map(p=>M4.pt(M,p)),.085,18),M4.id(),'#ffc83d',{ro:.25,sp:.9})}
/* МАМА. o: x,z,by(поворот тела),yaw,pitch,tilt, hR/hL — кисти в координатах тела, cup, sock, лицо */
function mom3(o){const t=o.t,w=o.walk,bob=(o.bob3||0)+(o.sitY||0)+(w!=null?abs(sin(w))*.14:sin(t*2.4)*.02),B=c_(T_(o.x,0,o.z??1.4),M4.Y(o.by||0)),U=c_(B,T_(0,bob,0),M4.Z(w!=null?sin(w)*.03:0));
if(o.sit){for(const s of[-1,1]){put(tube([[s*.42,1.15,.7],[s*.46,.95,1.25],[s*.48,.55,1.35],[s*.48,.3,1.35]].map(p=>M4.pt(B,p)),.23,14,.2),M4.id(),SKIN,SK);put(G3.slip,c_(B,T_(s*.48,-.02,1.3)),'#5fd0c2',{ro:.85,sp:.12})}put(G3.ball,c_(B,T_(0,1.15,.55),M4.S(1.3,.72,1.1)),'#f2507f',{k:1,c2:'#fff3f6',ro:.85,sp:.14})}else for(const[s,k]of[[-1,0],[1,PI]]){const u=w!=null?sin(w+k):0,l=w!=null?max(0,cos(w+k))*.25:0,f=[s*.48,l,u*.55+.12];put(tube([[s*.48,1.4,0],[s*.48,.8+l,u*.3],[s*.48,.36+l,u*.55+.08]].map(p=>M4.pt(B,p)),.23,10,.2),M4.id(),SKIN,SK);const F=c_(B,T_(...f),M4.X(-u*.3));put(G3.slip,F,'#5fd0c2',{ro:.85,sp:.12});put(G3.ball,c_(F,T_(0,.5,.4),M4.S(.15)),'#ffffff',{ro:.9,sp:.1})}
put(G3.robe,U,'#f2507f',{k:1,c2:'#fff3f6',ro:.85,sp:.14});put(G3.belt,U,'#b92c66',{ro:.8,sp:.15});put(tube([[.25,2.72,1.02],[.42,2.35,1.18],[.4,1.9,1.26]].map(p=>M4.pt(U,p)),.12,12,.09),M4.id(),'#b92c66',{ro:.8});put(G3.ball,c_(U,T_(.24,2.74,.98),M4.S(.19,.17,.14)),'#b92c66',{ro:.8});
put(G3.neck,U,SKIN,SK);for(const s of[-1,1])put(tube([[s*.42,4.62,.12],[s*.34,4.3,.52],[.02,3.55,.86]].map(p=>M4.pt(U,p)),.13,18,.09),M4.id(),'#ffffff',{ro:.85,sp:.12});
const hL=o.hL||[-1.02,2.72,.72],hR=o.hR||[1.02,2.72,.72],A={s:1.06,cuff:'#ffffff'};arm3(U,[-.86,4.12,.05],hL,o.eL||[-.75,.05,-.15],.33,'#f2507f',{...A,rx:o.rL||0,pose:o.pL,fl:-1});arm3(U,[.86,4.12,.05],hR,o.eR||[.75,.05,-.15],.33,'#f2507f',{...A,rx:o.rR||0,pose:o.pR});
if(o.cup)mug(c_(U,T_(hR[0]+(o.cx||-.05),hR[1]+.12,hR[2]+.42),M4.Y(o.cy??.15),M4.X(o.cr||0)),t);if(o.sock)put(G3.sock,c_(U,T_(hR[0]+.06,hR[1]+.62,hR[2]+.12),M4.Y(-(o.by||0)),M4.Z(sin(t*5)*.06),M4.S(1.15)),'#2f7fe6',{k:9,c2:'#ffc92e',ro:.9,sp:.1});
const Hm=c_(U,T_(0,5.02,.05),M4.Y(o.yaw||0),M4.X(o.pitch||0),M4.Z((o.tilt||0)+sin(t*1.7)*.012),T_(0,1.6,0),M4.S(1.78));put(G3.ball,Hm,SKIN,o.back?SK:{...SK,k:6,fc:face('mom',o)});if(o.back)put(G3.ball,c_(Hm,T_(0,-.10,-.02),M4.S(1.10,1.12,1.10)),'#e8601f',{ro:.42,sp:.55});onFace3(Hm,o);put(G3.momHair,Hm,'#e8601f',{ro:.42,sp:.55});
const b=o.brow||0;if(o.back);else if(o.sad){brow(Hm,[[-.54,.16],[-.34,.27],[-.12,.36]],'#2a0f63');brow(Hm,[[.16,.36],[.38,.27],[.58,.16]],'#2a0f63')}else{brow(Hm,[[-.52,.24],[-.32,.33+b*.02],[-.1,.25]],'#2a0f63');brow(Hm,[[.16,.25+b*.1],[.36,.34+b*.16],[.58,.24+b*.09]],'#2a0f63')}
if(o.on)o.on(Hm,U);if(!o.nocurl)for(const[x,y,z,r]of[[-.66,1.1,.34,.5],[-.02,1.33,.3,0],[.62,1.12,.3,-.5]])put(G3.curl,c_(Hm,T_(x,y,z),M4.Z(r),M4.S(.56)),'#58cfc4',{k:7,ro:.35,sp:.6})}
/* ГЕРОЙ КАНАЛА: чёрная толстовка без капюшона на голове, джинсы */
function kid3(o){const t=o.t,bob=(o.bob||0)+(o.walk!=null?abs(sin(o.walk))*.13:sin(t*2.8+1)*.018),B=c_(T_(o.x,0,o.z??1.4),M4.Y(o.by||0)),U=c_(B,T_(0,bob,0)),I=M4.id();
const w=o.walk;for(const s of[-1,1]){const u=w!=null?sin(w+(s>0?PI:0))*.5:0,l=w!=null?max(0,cos(w+(s>0?PI:0)))*.2:0,F0=o.sit?[s*.6,.0,1.05]:[s*.47,l,u*.9];put(tube((o.sit?[[s*.4,1.5,.1],[s*.55,1.62,.75],[s*.6,1.15,1.05],[s*.6,.56,1.0]]:[[s*.46,1.7,0],[s*.47,1.1+l,u*.4+.03],[s*.47,.56+l,u*.9]]).map(p=>M4.pt(B,p)),.33,14,.31),I,'#3a78d6',{k:10,ro:.85,sp:.12});put(tube([[F0[0],F0[1]+.62,F0[2]],[F0[0],F0[1]+.5,F0[2]]].map(p=>M4.pt(B,p)),.36,4),I,'#a9cdf8',{ro:.85,sp:.1});const F=c_(B,T_(F0[0],F0[1],F0[2]+.12),M4.Y(s*.12),M4.X(-u*.4));put(G3.shoe,F,'#ffffff',{ro:.5,sp:.35});put(G3.sole,c_(F,T_(0,.085,.13)),'#e2453c',{ro:.5,sp:.3})}
put(G3.hip,c_(U,T_(0,1.72,0)),'#3a78d6',{k:10,ro:.85,sp:.12});const HC=o.hc||'#2b2a35';put(G3.hood,U,HC,{k:10,ro:.8,sp:.3});if(!o.hc)put(G3.pocket,U,'#33323f',{k:10,ro:.8,sp:.28});
if(!o.hc)for(const s of[-1,1]){const q=[[s*.26,3.0,.72],[s*.28,2.72,.78],[s*(.3+sin(t*3)*.02),2.42,.72]].map(p=>M4.pt(U,p));put(tube(q,.085,14),I,'#ffffff',{ro:.8});put(G3.ball,c_(T_(...q[2]),M4.S(.13,.15,.13)),'#ffc83d',{ro:.25,sp:.9})}
const A={s:.98,cuff:o.cuff||(o.hc?o.hc:'#3a3947')};arm3(U,[-.86,2.78,0],o.hL||[-1.12,1.62,.45],o.eL||[-.55,.0,-.2],.27,HC,{...A,rx:o.rL||0,point:o.pL,pose:o.poL,fl:-1});arm3(U,[.86,2.78,0],o.hR||[1.12,1.62,.45],o.eR||[.55,.0,-.2],.27,HC,{...A,rx:o.rR||0,pose:o.poR});
const Hm=c_(U,T_(0,3.2,.02),M4.Y(o.yaw||0),M4.X(o.pitch||0),M4.Z((o.tilt||0)+sin(t*2)*.01),T_(0,1.55,.05),M4.S(1.72));put(G3.ball,Hm,SKIN,o.back?SK:{...SK,k:6,fc:face('kid',o)});put(o.knit?G3.h_short:G3.kidHair,Hm,'#6b3d28',{ro:.5,sp:.45});if(o.knit)knit(Hm,o.knit);if(o.on)o.on(Hm,U);onFace3(Hm,o,1);if(o.back)return;const b=o.brow||0,a=o.angry||(o.sad?-.9:0);
brow(Hm,[[-.54,.2+a*.1],[-.34,.26+b*.05],[-.13,.2-a*.12]],'#2a0f63');brow(Hm,[[.13,.2-a*.12+b*.05],[.34,.26+b*.12],[.54,.2+a*.1+b*.06]],'#2a0f63')}
const DX=-.9,DZ=-.62;// третий ящик: центр и передняя стенка тумбы
function fork3(M){const o={ro:.22,sp:1.3},c='#c3cad8',p=a=>a.map(q=>M4.pt(M,q)),I=M4.id();put(tube(p([[0,0,-.95],[0,.02,.05]]),.055,6,.05),I,c,o);put(tube(p([[-.17,0,.42],[-.16,0,.18],[0,0,.08],[.16,0,.18],[.17,0,.42]]),.045,18),I,c,o);for(const x of[-.17,0,.17])put(tube(p([[x,0,x?.35:.08],[x,.05,.95]]),.042,6,.03),I,c,o)}
function drawer3(o,{fork=1,fly,t=0,sock:sk}={}){const z=DZ+o*2.0,GN='#5dbb93',X=DX,Wd=4.1;const p=(m,x,y,zz,c,q)=>put(m,T_(X+x,y,zz),c,q);p(box(Wd+.16,1.0,.16,.07),0,3.32,z+.06,GN,{ro:.4,sp:.5});p(box(Wd-.35,.66,.06,.05),0,3.32,z+.13,'#6ccaa2',{ro:.4,sp:.5});p(box(1.0,.17,.17,.08),0,3.34,z+.32,'#f3b93c',{ro:.22,sp:1.2});
if(o>.02){p(box(Wd,.1,2.3,.03),0,2.92,z-1.15,'#c98f52',{k:5,ro:.6});for(const s of[-1,1])p(box(.12,.8,2.3,.04),s*(Wd/2-.06),3.28,z-1.15,'#b47a40',{k:5,ro:.6});p(box(Wd,.8,.12,.04),0,3.28,z-2.24,'#b47a40',{k:5,ro:.6});p(box(Wd+.05,.98,.04,.01),0,3.32,DZ+.03,'#160a10',{ro:1,sp:0,ns:1});if(fork)fork3(c_(T_(X+1.15,3.03,z-1.05),M4.Y(2.75)))}
if(fly){const M=c_(T_(...fly),M4.Y(t*5));put(G3.fly,M,'#33264a',{ro:.3,sp:.8});for(const s of[-1,1])put(G3.ball,c_(M,T_(s*.13,.08,-.02),M4.Z(s*(.3+.5*sin(t*70))),M4.S(.12,.012,.07)),'#e6f4ff',{ro:.2,sp:.8})}}
// кухня
function kitchen(t,o={}){const P_=(m,x,y,z,c,q)=>put(m,T_(x,y,z),c,q),I=M4.id(),WZ=-2.9;
P_(box(44,.2,30,.02),0,-.1,8,'#c5814a',{k:3,ro:.35,sp:.4});P_(box(44,20,.2,.02),0,10,WZ-.1,'#ffdca0',{nw:1,k:4,c2:'#ffd18a',ro:.95,sp:.05});P_(box(26,.4,.14,.05),-4,.2,WZ+.1,'#fff1da',{ro:.6});
// фартук из плитки, тумба, столешница
P_(box(20.2,2.3,.08,.02),-5.0,5.2,WZ+.03,'#3fb389',{k:2,c2:'#e9f3e6',ro:.22,sp:.9});P_(box(20,3.55,2.2,.04),-5.0,2.05,-1.76,'#4aa680',{ro:.5,sp:.3});P_(box(20,.35,1.9,.02),-5.0,.17,-1.8,'#2d5a49',{ro:.9});P_(box(20.4,.26,2.5,.09),-5.0,3.97,-1.68,'#d89a58',{k:5,ro:.35,sp:.55});
const dr=(x,y,w,h,k)=>{P_(box(w,h,.14,.07),x,y,DZ-.0,'#5dbb93',{ro:.4,sp:.5});P_(box(w-.35,h-.34,.06,.05),x,y,DZ+.07,'#6ccaa2',{ro:.4,sp:.5});k==='d'?P_(G3.ball,x+w*.36,y+h*.28,DZ+.18,'#f3b93c',{}):P_(box(.9,.15,.16,.07),x,y,DZ+.2,'#f3b93c',{ro:.22,sp:1.2})};
const kn=(x,y)=>put(G3.ball,c_(T_(x,y,DZ+.2),M4.S(.12)),'#f3b93c',{ro:.22,sp:1.2}),door=(x,y,w,h,s)=>{P_(box(w,h,.14,.07),x,y,DZ,'#5dbb93',{ro:.4,sp:.5});P_(box(w-.42,h-.42,.06,.05),x,y,DZ+.07,'#6ccaa2',{ro:.4,sp:.5});kn(x+s*w*.4,y+h*.3)};
for(const x of[-13.2,-9.1,-5.05]){dr(x,3.32,3.9,.98);door(x-1,1.55,1.9,2.4,1);door(x+1,1.55,1.9,2.4,-1)}door(DX-1.02,1.55,1.98,2.4,1);door(DX+1.02,1.55,1.98,2.4,-1);dr(3.1,3.32,3.5,.98);door(2.2,1.55,1.7,2.4,1);door(4.0,1.55,1.7,2.4,-1);
if(!o.noDrawer)drawer3(o.dr||0,o);if(o.after)return;
// пылинки в луче из окна
if(VOL)for(let i=0;i<90;i++){const d=rnd(i+.3)*11.5+1,a=(rnd(i+7.1)-.5)*4.2,b=(rnd(i+3.7)-.5)*3.2;const p=V.add(V.sub([-1.9+a,8.4+b,-2.7],V.mul(V.nrm(ENV.dir),d)),[.25*sin(t*.5+i),.2*sin(t*.37+i*2.1),.25*cos(t*.43+i)]);put(G3.ball,c_(T_(...p),M4.S(.014+.022*rnd(i+5.5))),'#ffe3a0',{em:3.2,ns:1,al:.85})}
// окно
const wx=-1.9,wy=8.4;put(G3.plane,c_(T_(wx,wy,WZ+.05),M4.S(2.4,1.9,1)),'#ffffff',{k:8,ns:1});for(const[x,y,w,h]of[[0,1.95,5.2,.28],[0,-1.95,5.2,.28],[-2.45,0,.28,4.1],[2.45,0,.28,4.1],[0,0,.16,3.9],[0,.5,4.8,.14]])P_(box(w,h,.3,.07),wx+x,wy+y,WZ+.15,'#ffffff',{ro:.35,sp:.5});P_(box(5.7,.16,.6,.06),wx,wy-2.12,WZ+.35,'#ffffff',{ro:.35,sp:.5});
for(const s of[-1,1])for(let i=0;i<4;i++){const x=wx+s*(1.75+i*.36);put(tube([[x,wy+2.35,WZ+.5],[x+s*.08,wy+.4,WZ+.5+.08*(i%2)],[x+s*.42,wy-2.3,WZ+.45]],.24,12),I,'#ef6a4e',{ro:.95,sp:.06,sss:.3})}put(tube([[wx-3.4,wy+2.4,WZ+.5],[wx+3.4,wy+2.4,WZ+.5]],.08,4),I,'#8a5228',{ro:.4});
// рамка, полка, варежка
frame3(FRX,8.75,WZ+.1,o.frame);
P_(box(4.0,.16,.9,.05),-8.3,8.6,WZ+.5,'#c98f52',{k:5,ro:.5});for(const x of[-9.6,-7])P_(box(.14,.5,.6,.04),x,8.3,WZ+.35,'#a9683a',{});['#e2453c','#f3b93c','#4aa6e8','#9a6be0'].forEach((c,i)=>{P_(G3.jar,-9.65+i*.9,8.68,WZ+.5,c,{ro:.15,sp:1});P_(box(.6,.2,.6,.08),-9.65+i*.9,9.45,WZ+.5,'#fff3da',{ro:.4})});
if(!o.nomitt){P_(G3.mitt,FRX,6.95,WZ+.2,'#e2453c',{ro:.95,sp:.05});P_(box(.5,.16,.3,.06),FRX,7.4,WZ+.2,'#ffffff',{ro:.9})}
// чайник, приборы, цветок
if(!noKettle()){put(G3.kettle,c_(T_(-4.0,4.1,-1.9),M4.Y(-.3)),'#4a90d9',{ro:.2,sp:1});put(tube([[-4.45,4.75,-1.8],[-4.1,5.6,-1.88],[-3.6,4.8,-1.98]],.07,16),I,'#33333f',{ro:.4});}
P_(G3.jar,-5.6,4.1,-1.9,'#fff3da',{ro:.3,sp:.6});['#e2453c','#c98f52','#f3b93c'].forEach((c,i)=>{const x=-5.6+(i-1)*.13;put(tube([[x,4.4,-1.9],[x+(i-1)*.22,5.7,-1.9]],.05,4),I,c,{});put(G3.ball,c_(T_(x+(i-1)*.25,5.85,-1.9),M4.S(.15,.23,.06)),c,{})});
P_(G3.pot,2.2,4.1,-2.0,'#d9693a',{ro:.7});for(let i=0;i<9;i++)put(G3.leaf,c_(T_(2.2,4.7,-2.0),M4.Y(i*2.4),M4.X(.35+.55*rnd(i)),M4.S(1.15)),i%2?'#4fae4a':'#3b9440',{ro:.5,sp:.3,sss:.3});
// холодильник
P_(box(3.5,9.0,2.7,.32),7.0,4.6,-1.4,'#f3f0f7',{ro:.22,sp:.8});P_(box(3.4,.07,.1,.02),7.0,6.1,-.06,'#b9b2c6',{});for(const[y,h]of[[7.1,1.3],[4.9,1.5]])P_(box(.16,h,.2,.08),5.75,y,.06,'#c3cad8',{ro:.2,sp:1.2});P_(box(1.1,1.3,.03,.01),7.2,7.6,-.03,'#fffbe8',{ro:.9});put(G3.ball,c_(T_(7.2,7.75,.0),M4.S(.22,.22,.02)),'#ffc83d',{});put(G3.ball,c_(T_(7.2,7.3,.0),M4.S(.42,.16,.02)),'#4fae4a',{});put(G3.ball,c_(T_(7.2,8.2,.02),M4.S(.09)),'#e2453c',{sp:.9,ro:.2});
P_(box(.35,14,.5,.06),10.0,7,WZ+.2,'#a9683a',{k:5});P_(box(5,14,.1,.02),12.6,7,WZ+.1,'#7dc4b4',{ro:.9})}

const FRX=3.3;let PHT;
function frame3(x,y,z,f){const r=f&&f.r||0,M=c_(T_(x,y,z),M4.Z(-r));put(box(2.06,1.74,.16,.06),M,'#a9683a',{k:5,ro:.4});put(box(1.64,1.32,.1,.02),c_(M,T_(0,0,.05)),'#f7e6c6',{ro:.9});if(f&&f.full&&PHT)put(G3.plane,c_(M,T_(0,0,.11),M4.S(.8,.62,1)),'#ffffff',{k:15,fc:PHT})}
