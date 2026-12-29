// Общий слой: планы, написанные для плоской картинки, получают настоящие объёмы.
// 100 точек = 1 единица; x=960 -> 0, y=1030 -> пол. Каждая фигура лепится пухлой и ложится поверх предыдущих.
let L3=false,AF=[1,0,0,1,0,0],BASE=null,Z0=1.4,STK=[],GA=1,EMI=0,PEND=null,FCI=0,HUD=false,SHOTI=0,WDONE=false,CTX=null,PAPER=0;
const FY=1030,RP=window.Path2D;
window.Path2D=class extends RP{constructor(d){super(d);this.c=typeof d==='string'?d:''}
moveTo(x,y){super.moveTo(x,y);this.c+=`M${x} ${y}`}lineTo(x,y){super.lineTo(x,y);this.c+=`L${x} ${y}`}quadraticCurveTo(a,b,x,y){super.quadraticCurveTo(a,b,x,y);this.c+=`Q${a} ${b} ${x} ${y}`}
rect(x,y,w,h){super.rect(x,y,w,h);this.R=[x,y,w,h];this.c+=`M${x} ${y}H${x+w}V${y+h}H${x}Z`}
roundRect(x,y,w,h,r){super.roundRect(x,y,w,h,r);r=min(r,w/2,h/2);this.c+=`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`}
ellipse(x,y,a,b,r,s,e){super.ellipse(x,y,a,b,r,s,e);let q='';for(let i=0;i<=24;i++){const k=i/24*2*PI,X=a*cos(k),Y=b*sin(k);q+=`${i?'L':'M'}${(x+X*cos(r)-Y*sin(r)).toFixed(2)} ${(y+X*sin(r)+Y*cos(r)).toFixed(2)}`}this.c+=q+'Z'}};
// разбор контура в ломаные
function flat(d){const T=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g),S=[];let i=0,c='',x=0,y=0,sx=0,sy=0,qx=0,qy=0,p=null;const n=()=>+T[i++],num=()=>i<T.length&&!/[a-zA-Z]/.test(T[i]);
while(i<T.length){if(!num())c=T[i++];const u=c.toUpperCase(),R=c!==u,ox=R?x:0,oy=R?y:0;
if(u==='M'){x=ox+n();y=oy+n();sx=x;sy=y;p=[[x,y]];p.z=false;S.push(p);c=R?'l':'L'}
else if(u==='L'){x=ox+n();y=oy+n();p.push([x,y])}else if(u==='H'){x=ox+n();p.push([x,y])}else if(u==='V'){y=oy+n();p.push([x,y])}
else if(u==='Q'||u==='T'){let a,b;if(u==='Q'){a=ox+n();b=oy+n()}else{a=2*x-qx;b=2*y-qy}const X=ox+n(),Y=oy+n();for(let k=1;k<=10;k++){const t=k/10,v=1-t;p.push([v*v*x+2*v*t*a+t*t*X,v*v*y+2*v*t*b+t*t*Y])}x=X;y=Y;qx=a;qy=b;continue}
else if(u==='Z'){x=sx;y=sy;p.push([x,y]);p.z=true;p=[[x,y]];p.z=false}
qx=x;qy=y}return S.filter(q=>q.length>1)}
const FLC=new Map(),flatC=d=>{let q=FLC.get(d);if(!q){q=flat(d);if(FLC.size>4000)FLC.clear();FLC.set(d,q)}return q};
const bbox=S=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of S)for(const[x,y]of p){a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y)}return[a,b,c,d]};
// кэш лепки
const MC_=new Map();function cache(k,f){let m=MC_.get(k);if(m){MC_.delete(k);MC_.set(k,m);return m}m=f();MC_.set(k,m);if(MC_.size>1400){const[o,q]=MC_.entries().next().value;MC_.delete(o);dyn.push(q)}return m}
function edt(f,w,h){const n=max(w,h),v=new Int32Array(n),z=new Float64Array(n+1),d=new Float64Array(n),q=new Float64Array(n),one=(get,set,m)=>{for(let i=0;i<m;i++)q[i]=get(i);let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let i=1;i<m;i++){let s=((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]);while(s<=z[k]){k--;s=((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k])}k++;v[k]=i;z[k]=s;z[k+1]=1e20}k=0;for(let i=0;i<m;i++){while(z[k+1]<i)k++;d[i]=(i-v[k])**2+q[v[k]]}for(let i=0;i<m;i++)set(i,d[i])};
for(let x=0;x<w;x++)one(i=>f[i*w+x],(i,s)=>f[i*w+x]=s,h);for(let y=0;y<h;y++)one(i=>f[y*w+i],(i,s)=>f[y*w+i]=s,w);return f}
// пухлая фигура по контуру: th — полутолщина в точках
function puff(d,th,rule='nonzero',N=46){const b=bbox(flatC(d)),L=max(b[2]-b[0],b[3]-b[1]),st=L/N,pp=3/st,pad=st*2.5,w=Math.ceil((b[2]-b[0]+2*pad)*pp),h=Math.ceil((b[3]-b[1]+2*pad)*pp),c=new OffscreenCanvas(w,h),x=c.getContext('2d',{willReadFrequently:true});x.setTransform(pp,0,0,pp,(pad-b[0])*pp,(pad-b[1])*pp);x.fill(new RP(d),rule);
const im=x.getImageData(0,0,w,h).data,I=new Float64Array(w*h),O=new Float64Array(w*h);for(let i=0;i<w*h;i++){const a=im[i*4+3]/255;I[i]=a>=1?1e12:a<=0?0:Math.max(0,a-.5)**2;O[i]=a<=0?1e12:a>=1?0:Math.max(0,.5-a)**2}edt(I,w,h);edt(O,w,h);let mx=0;const F=new Float32Array(w*h);for(let i=0;i<w*h;i++){F[i]=(Math.sqrt(O[i])-Math.sqrt(I[i]))/pp;mx=max(mx,-F[i])}
const H=min(th,max(mx*1.1,L*.02)),r=min(H*.85,mx*.75),sd=(X,Y)=>{const u=max(0,min(w-1.01,(X-b[0]+pad)*pp-.5)),v=max(0,min(h-1.01,(Y-b[1]+pad)*pp-.5)),i=u|0,j=v|0,a=u-i,e=v-j,k=j*w+i;return(F[k]*(1-a)+F[k+1]*a)*(1-e)+(F[k+w]*(1-a)+F[k+w+1]*a)*e};
const zs=Math.min(st,H/2.2),q=st/zs;// сетка тоньше по глубине
const m=sculpt(p=>{const s=sd(p[0],-p[1])+r,z=abs(p[2]/q)-H+r;return min(max(s,z),0)+Math.hypot(max(s,0),max(z,0))-r},[b[0]-st*2,-b[3]-st*2,-(H+zs*1.6)*q],[b[2]+st*2,-b[1]+st*2,(H+zs*1.6)*q],st);m.H=H;m.sz=1/q;return m}
// рамка координат: плоская матрица -> объёмная
const mulA=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
const sc_=()=>Math.sqrt(abs(AF[0]*AF[3]-AF[1]*AF[2])),apt=(x,y)=>[AF[0]*x+AF[2]*y+AF[4],AF[1]*x+AF[3]*y+AF[5]];
// z — глубина, k — масштаб точек (0.01 = точки, 1 = уже в единицах)
const A4=(z,k=.01)=>{const s=k*100;const m=[AF[0]*s*.01*1,-AF[1]*s*.01,0,0,-AF[2]*s*.01,AF[3]*s*.01,0,0,0,0,sc_()*s*.01,0,(AF[4]-960)/100,(FY-AF[5])/100,z,1];return BASE?M4.mul(BASE,m):m};
const nrmF=f=>{if(f==null)return null;if(typeof f!=='string')return K;let a=1;if(f[0]==='#'&&f.length===5){a=parseInt(f[4],16)/15;f=f.slice(0,4)}else if(f[0]==='#'&&f.length===9){a=parseInt(f.slice(7),16)/255;f=f.slice(0,7)}else if(f.startsWith('rgb')){const q=f.match(/[\d.]+/g).map(Number);a=q[3]??1;f='#'+q.slice(0,3).map(v=>(v|0).toString(16).padStart(2,'0')).join('')}return[f,a]};
// укладка поверх уже нарисованного: возвращает глубину центра
function lay(b,H){const P4=[apt(b[0],b[1]),apt(b[2],b[1]),apt(b[0],b[3]),apt(b[2],b[3])],X=P4.map(p=>p[0]),Y=P4.map(p=>p[1]),a=[min(...X),min(...Y),max(...X),max(...Y)],cx=(a[0]+a[2])/2,cy=(a[1]+a[3])/2;H*=sc_()/100;let f=null;for(const q of STK)if(cx>=q[0]&&cx<=q[2]&&cy>=q[1]&&cy<=q[3]&&(f===null||q[4]>f))f=q[4];const z=f===null?Z0:f+min(H,.09)-H;STK.push([...a,z+H]);return z}
const reg=(x0,y0,x1,y1,z)=>STK.push([x0,y0,x1,y1,z]);
const lws=v=>{v*=sc_()/100;return v<.13?{lw:0,pt:PT||1}:{lw:min(.055,v*.14)}};
const mat=c=>({ro:.5,sp:.4,em:EMI,...(c==='#fff'?{ro:.6,sp:.25}:{})});
function drawP(d,f,rule){const q=nrmF(f);if(!q||q[1]<.95&&L3!=='ov')return;if(GA<.12)return;const S=flatC(d);if(!S.length)return;const b=bbox(S),L=max(b[2]-b[0],b[3]-b[1]);if(L<2)return;const th=min(20,max(3,L*.13));const m=cache('P'+(rule||'')+d,()=>puff(d,th,rule));const z=lay(b,m.H);put(m,c_(A4(z),M4.S(1,1,m.sz)),q[0],{...mat(q[0]),al:GA,...lws(min(b[2]-b[0],b[3]-b[1]))})}
function tubeP(d,w,c){const q=nrmF(c);if(!q||q[1]<.95||GA<.08)return;const S=flatC(d);if(!S.length)return;const k='T'+w+'|'+d,m=cache(k,()=>{const P=[],N=[],I=[];const all=[];for(const s of S){let L=0;const l=[0];for(let i=1;i<s.length;i++){L+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);l.push(L)}if(L<.01)continue;const n=max(4,min(26,Math.round(L/max(w*.7,8))+2)),pt=[];for(let i=0,j=0;i<n;i++){const t=L*i/(n-1);while(j<l.length-2&&l[j+1]<t)j++;const u=(t-l[j])/((l[j+1]-l[j])||1);pt.push([lerp(s[j][0],s[j+1][0],u),-lerp(s[j][1],s[j+1][1],u),0])}const o=dyn;dyn=[];all.push(tube(pt,w/2,min(60,n*2+2)));dyn=o}return{list:all,get b(){return all.flatMap(a=>a.b)},v:null}});
const z=lay(bbox(S),w/2),M=A4(z);for(const t of m.list)put(t,M,q[0],{...mat(q[0]),al:GA,...lws(w)})}
const flushP=()=>{if(PEND){const q=PEND;PEND=null;const o=AF,z=Z0,g_=GA;AF=q.a;GA=q.g;tubeP(q.d,q.w,q.c);AF=o;GA=g_}};
// подмена рисовалок: в режиме L3 — объём, иначе обычный холст (лица)
const D2={sh,ln,el,rr,at,lin,skin,limb,shadow,txt,fist,point};
sh=function(d,f,w=8,c=K){if(!L3)return D2.sh(d,f,w,c);const s=typeof d==='string'?d:d.c;if(f){flushP();drawP(s,f)}else if(w&&c){if(PEND&&PEND.d===s&&w<PEND.w)PEND=null;else flushP();if(c===K&&w>=20);else if(c===K&&w>=14)PEND={d:s,w,c,a:AF,g:GA};else tubeP(s,w,c)}};
ln=(d,w,c=K)=>sh(d,null,w,c);
el=function(x,y,a,b,f,w=0,r=0){if(!L3)return D2.el(x,y,a,b,f,w,r);flushP();const q=nrmF(f);if(!q||q[1]<.95||GA<.12)return;const h=min(a,b)*(max(a,b)>150?.5:.8),z=lay([x-a,y-b,x+a,y+b],h);put(G3.ball,c_(A4(z),T_(x,-y,0),M4.Z(-r),M4.S(a,b,h)),q[0],{...mat(q[0]),al:GA,...lws(2*min(a,b))})};
rr=function(x,y,w,h,r,f,lw=0){if(!L3)return D2.rr(x,y,w,h,r,f,lw);flushP();if(!f||w<=0||h<=0)return;const q=nrmF(f);if(!q||q[1]<.95||GA<.12)return;r=min(r,w/2,h/2);const t=min(18,max(4,min(w,h)*.3));if(r>t*.95&&max(w,h)<900){const p=new Path2D;p.roundRect(+x.toFixed(1),+y.toFixed(1),+w.toFixed(1),+h.toFixed(1),+r.toFixed(1));return drawP(p.c,f)}const z=lay([x,y,x+w,y+h],t);put(box(+(w/100).toFixed(2)||.01,+(h/100).toFixed(2)||.01,t/50,max(.03,min(r/100,t/110))),c_(A4(z,1),T_((x+w/2)/100,-(y+h/2)/100,0)),q[0],{...mat(q[0]),al:GA})};
at=(x,y,r,s,f)=>{if(!L3)return D2.at(x,y,r,s,f);if(abs(s)<.01)return;flushP();const o=AF,c=cos(r),n=sin(r),S=abs(s);AF=mulA(AF,[c*s,n*s,-n*S,c*S,x,y]);const g_=GA,e_=EMI;f();flushP();AF=o;GA=g_;EMI=e_};
lin=(a,b,c,d,...q)=>L3?q[q.length>>1]&&(q.length===2?mix2(q[0],q[1]):q[1]):D2.lin(a,b,c,d,...q);
const mix2=(a,b)=>{a=nrmF(a)[0];b=nrmF(b)[0];const e=v=>v.length===4?'#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3]:v;a=e(a);b=e(b);return'#'+[1,3,5].map(i=>(parseInt(a.slice(i,i+2),16)+parseInt(b.slice(i,i+2),16)>>1).toString(16).padStart(2,'0')).join('')};
skin=(x,y,r)=>L3?'#fbf3ff':D2.skin(x,y,r);shadow=(x,y,w)=>{if(!L3)D2.shadow(x,y,w)};
limb=function(p,w,c,hl){if(!L3)return D2.limb(p,w,c,hl);flushP();tubeP(typeof p==='string'?p:p.c,w,typeof c==='string'?c:K)};
fist=function(x,y,r=0,s=1){if(!L3)return D2.fist(x,y,r,s);flushP();const z=lay([-40+x,-40+y,x+45,y+40],28*s);at(x,y,r,s*1.18,()=>put(G3.fist,c_(A4(z+.05,1)),SKIN,SK))};
point=function(x,y,r=0,s=1){if(!L3)return D2.point(x,y,r,s);flushP();const z=lay([-40+x,-40+y,x+90,y+40],28*s);at(x,y,r,s*1.18,()=>put(G3.point,c_(A4(z+.05,1)),SKIN,SK))};
// объёмные буквы
txt=function(s,x,y,sz,c=K,al='c',n=1e9){if(!L3)return D2.txt(s,x,y,sz,c,al,n);flushP();let w=0;for(const q of s)w+=(GL[q]||GL[' '])[0];const k=sz/1000,q0=nrmF(c);let X=x-(al==='c'?w*k/2:0),i=0;const zz=lay([X,y-sz*.75,X+w*k,y],sz*.05);for(const q of s){if(i++>=n)break;const G=GL[q]||GL[' '];if(G[1]){const m=cache('G'+q,()=>puff(G[1],52,'nonzero',44));put(m,c_(A4(zz),T_(X,-y,0),M4.S(k),M4.S(1,1,m.sz)),q0[0],{ro:.45,sp:.4,al:GA,em:EMI,lw:0,pt:PT||1})}X+=G[0]*k}return w*k};
// холст-заглушка для прямых обращений к g
const SG_=[];const g3={save(){flushP();SG_.push([AF,GA,CLIP,EMI,Z0])},restore(){flushP();const q=SG_.pop();if(q)[AF,GA,CLIP,EMI,Z0]=q},translate(x,y){flushP();AF=mulA(AF,[1,0,0,1,x,y])},rotate(r){flushP();const c=cos(r),n=sin(r);AF=mulA(AF,[c,n,-n,c,0,0])},scale(x,y=x){flushP();AF=mulA(AF,[x,0,0,y,0,0])},setTransform(a,b,c,d,e,f){flushP();AF=[a,b,c,d,e,f]},
beginPath(){this.p=new Path2D},rect(...a){(this.p||(this.p=new Path2D)).rect(...a)},moveTo(x,y){this.p.moveTo(x,y)},lineTo(x,y){this.p.lineTo(x,y)},arc(x,y,r){this.p.ellipse(x,y,r,r,0,0,7)},
clip(p){const q=p||this.p;if(q&&q.R){const a=apt(q.R[0],q.R[1]),b=apt(q.R[0]+q.R[2],q.R[1]+q.R[3]);CLIP=[(a[0]-960)/100,(FY-b[1])/100,(b[0]-960)/100,(FY-a[1])/100];if(CTX&&CTX.bg==='kitchen'&&!HUD)Z0=.35}},
fill(p,rule){const q=p&&p.c!==undefined?p:this.p;flushP();if(q)drawP(q.c,typeof this.fillStyle==='string'?this.fillStyle:null,rule)},stroke(){},drawImage(){},
fillRect(x,y,w,h){const f=this.fillStyle;if(typeof f!=='string')return;const q=nrmF(f);if(w>=W&&h>=H){if(q[1]<1){const c=[1,3,5].map(i=>parseInt(q[0].slice(i,i+2),16)/255);OVER=[...c.map(v=>v*v),cl(q[1])]}else if(!WDONE){const z=Z0;Z0=-3;put(box(60,40,.2,.02),T_(0,5,-3),q[0],{ro:1,sp:0});if(BASE)Qd[Qd.length-1].M=M4.mul(BASE,T_(0,5,-3));Z0=z}return}rr(x,y,w,h,0,f)},
createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),get globalAlpha(){return GA},set globalAlpha(v){flushP();GA=v}};
// лица: рисуем прежним почерком на своём холсте
const to2=f=>{const o=L3,g_=g;L3=false;try{return f()}finally{L3=o;g=g_}};
const FT=[];function faceTex(n,sz,draw,mips=true){let q=FT[n];if(!q){const c=new OffscreenCanvas(sz,sz);q=FT[n]={c,x:c.getContext('2d',{willReadFrequently:true}),t:gl.createTexture(),sz}}to2(()=>{g=q.x;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,q.sz,q.sz);draw()});upTex(q.t,q.c);return q.t}
function upTex(t,c){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
// выполнить f, поставив всё готовое 3D по текущей плоской матрице; ноги на полу места
function root(x,y,f,{z=0,flip=0}={}){flushP();const o=ROOT,s=sc_(),a=apt(x,y),X=(a[0]-960)/100,r=Math.atan2(AF[1],AF[0]);let Y=(FY-a[1])/100,zz=Z0+z*s;const E_=ENV.gnd;if(!HUD&&!BASE&&abs(r)<.01){if(E_){if(Y>-.6&&Y<E_[2]){zz+=(E_[0]-Y)/E_[1]}}else if(Y>-.75&&Y<.72){zz+=-Y*2.6;Y=0}}
const m=c_(T_(X,Y,zz),M4.Z(-r),M4.S(s*(flip?-1:1),s,s));ROOT=BASE?M4.mul(BASE,m):m;f();ROOT=o;return[X,Y,zz,s]}
// камера плоского плана -> настоящая: тот же кадр в плоскости героев, плюс живой облёт
function world(bg,z,x,y,f,{blur=0,rot=0,sx=0,sy=0}={}){if(WDONE||GA<.6)return;WDONE=true;HUD=false;flushP();const cz=z<=1?[W/2,H/2]:[max(W/2/z,min(W-W/2/z,x)),max(H/2/z,min(H-H/2/z,y))],cx=blur?x:cz[0],cy=blur?y:cz[1],S=SETS[bg];envReset();AF=[1,0,0,1,0,0];STK=[];Z0=1.4;BASE=null;CTX={bg,drawer:false,door:false,frame:null};if(S.env)S.env(ENV);if(S.base)BASE=S.base;
const X=(cx-960)/100,Y=(FY-cy)/100,fov=.5,hv=10.8/max(z,.98),d=hv/2/Math.tan(fov/2),T=CTX.t=NOW,ya=S.yaw??1,a=((SHOTI*.618%1)-.5)*.30*ya*(blur?1:.75)+sin(T*.45)*.022*ya,e=(S.el??.085)+.018*sin(SHOTI*2.1);
const at_=[X+sx/100,Y+sy/100,Z0-(blur?0:.1)],eye=V.add(at_,[sin(a)*cos(e)*d,sin(e)*d,cos(a)*cos(e)*d]);if(BASE){const q=S.cam(z,(cx-960)/100,(cy-560)/100,T);CAMR=q}else CAMR={eye,at:at_,fov,roll:rot,focus:d-.9,dof:blur?1.25:.32,deep:blur?1.9:4,mx:blur?26:14};autocam(bg,blur);
CEL=0;S.draw(T,CTX);CEL=1;f();flushP();CEL=0;if(S.after)S.after(T,CTX);CEL=1;BASE=null;AF=[1,0,0,1,0,0];hud()}
// всё, что рисуется вне места, висит перед камерой
function hud(){const F=CAMR,d=5,L=M4.look(F.eye,F.at,F.roll||0),z=[L[2],L[6],L[10]],x=[L[0],L[4],L[8]],y=[L[1],L[5],L[9]],s=2*d*Math.tan(F.fov/2)/10.8,o=V.sub(V.sub(F.eye,V.mul(z,d)),V.mul(y,(FY-540)/100*s));HUD=true;HQ=Qd.length;HUDL=[d,s];Z0=0;STK=[];BASE=[x[0]*s,x[1]*s,x[2]*s,0,y[0]*s,y[1]*s,y[2]*s,0,z[0]*s,z[1]*s,z[2]*s,0,...o,1]}
let HQ=0,HUDL=[5,1],NOW=0;
const tint=(c,a=1,op)=>{const q=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);if(op==='screen'){OVER=[...q.map(v=>v*v),a];return}TINT=TINT.map((v,i)=>v*lerp(1,q[i],a*.8));if(HUD)HUDF=1};let HUDF=0;
function mem(a=1){MEM=max(MEM,a);TINT=TINT.map((v,i)=>v*lerp(1,[1,.93,.8][i],.6*a))}
function glow(x,y,r,a,c='255,232,150'){flushP();if(a<.03||r<2)return;const p=apt(x,y),k=c.split(',').map(v=>(v/255)**2),w=[(p[0]-960)/100,(FY-p[1])/100,Z0+.9],W_=BASE?M4.pt(BASE,w):w,s=min(6,a*r/110);if(!LAMP||s>LAMP.s)LAMP={p:[W_[0],W_[1],W_[2]+.6],c:V.mul(k,s),s};if(!GLOW||a>GLOW.a0)GLOW={p:W_,a:min(.8,a*.75),a0:a,r:NOW*2,rays:GLOW&&GLOW.rays}}
function rays(x,y,r,t,a){flushP();if(a<.02)return;const p=apt(x,y),w=[(p[0]-960)/100,(FY-p[1])/100,Z0-.6];GLOW={p:BASE?M4.pt(BASE,w):w,a:min(.95,a*2.8),a0:9,r:t*3,rays:1}}
function spark(x,y,s,t){const k=abs(sin(t*4));at(x,y,0,s*(.4+k*.6),()=>{EMI=2.4;const q=cache('star',()=>puff('M0 -40Q5 -5 40 0 5 5 0 40-5 5-40 0-5-5 0-40Z',9));put(q,c_(A4(lay([-30,-30,30,30],9)+.25),M4.S(1,1,q.sz)),'#fff3c0',{em:2.2,ns:1})})}

const eve=()=>tint('#a08fd8',.7),night=()=>tint('#6a6ac0',.75),dim=()=>{};
