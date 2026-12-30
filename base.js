// Общие приёмы фильма: время реплик, камера в объёме, актёрский слой
let J,LN={},TOTAL,S=[];
const A=k=>LN[k].start,Z=k=>LN[k].end,SB=(k,i=1)=>{const v=LN[k].sent[i-1];if(v==null)console.log('нет предложения',k,i),fetch('/log2',{method:'POST',body:'нет предложения '+k+' '+i});return v??LN[k].end};
const SE=(k,i=1)=>{const l=LN[k],n=l.sent[i];let e=l.end;if(n!=null)for(const w of l.words)if(w[0]<n-.01)e=w[1];return e};
const WD=(k,p,n=1)=>{for(const w of LN[k].words)if(w[2].startsWith(p)&&!--n)return w[0];throw Error('нет слова '+k+' '+p)};
const talk=(k,t)=>{const l=LN[k];if(t<l.start||t>l.end)return 0;const e=l.env,i=(t-l.start)*30,a=e[floor(i)]||0,b=e[floor(i)+1]||0;return cl(lerp(a,b,i%1)*1.1)};
let BYW=null;const say=(w,t)=>{BYW||(BYW={});const L=BYW[w]||(BYW[w]=Object.values(LN).filter(l=>l.who===w&&!l.sfx).map(l=>l.id));let v=0;for(const k of L)v=max(v,talk(k,t));return v};
let SHU=0,SHL=2;
// игра: вход в кадр, смена выражения посередине
const act=(q,k,u1)=>{if(q.back||q.still)return q;const L=SHL,b=L*.45+.1*((k*7)%3),x=L>1.1?back(seg(SHU,b,b+.2)):0,s=k%2?1:-1;q.bob=(q.bob||0)+u1*Math.exp(-SHU*7)*sin(SHU*20)*.06;q.tilt=(q.tilt||0)+s*.04*(x-.4);q.brow=(q.brow||0)+x*.55*(k%3===0?.4:1);return q};
mom3=(f=>function(o){return f(act({...o},1,1))})(mom3);kid3=(f=>function(o){return f(act({...o},2,1))})(kid3);who=(f=>function(o){return f(act({...o},(o.k||0)+3,-100))})(who);
// место в объёме + камера: c0,c1 = [глаз xyz, куда xyz, угол, наклон]
const set3=(bg,t,C={})=>{envReset();CTX={bg,...C};HUD=false;BASE=null;ROOT=null;WDONE=true;HQ=1e9;AF=[1,0,0,1,0,0];STK=[];Z0=1.4;const Q=SETS[bg];if(Q.env)Q.env(ENV,CTX);ENV.gnd=null;CEL=0;Q.draw(t,CTX);if(Q.after)Q.after(t,CTX);CEL=1};
const lp=(a,b,k)=>a.map((v,i)=>lerp(v,b[i]??v,k));
const cam3=(c,t,o={})=>{const e=[c[0]+sin(t*.55)*.05,c[1]+sin(t*.7+1)*.04,c[2]],a=[c[3],c[4],c[5]],d=Math.hypot(...V.sub(a,e));CAMR={eye:e,at:a,fov:c[6]||.6,roll:c[7]||0,dof:o.dof??.5,deep:o.deep??2.5,mx:o.mx??16,focus:(o.focus??d)-(o.fd??0),near:o.near||.3,far:o.far||160}};
// кадр: SH(место,[камера от],[камера до]|0,рисунок,{ease,shake,...})
const PCH=L=>L>5?L/3:L*.52;
const SH=(bg,c0,c1,f,o={})=>(u,t)=>{const k=o.snap!=null?back(seg(u,o.snap,o.snap+.25)):io(u/max(.4,SHL));set3(bg,t,typeof o.C==='function'?o.C(u,t):o.C);const c=lp(c0,c1||c0,c1?k:0);if(!c1){c[0]+=(u/SHL-.5)*.25;c[2]-=u/SHL*.35}if(!o.calm){const pz=o.np?1:SHL>2.3&&u>PCH(SHL)?1-.16*back(seg(u,PCH(SHL),PCH(SHL)+.2)):1,pz2=!o.np&&SHL>5&&u>PCH(SHL)*2?1+.2*back(seg(u,PCH(SHL)*2,PCH(SHL)*2+.22)):1,kz=(1+.1*(1-out(seg(u,0,.3))))*pz*pz2,sw=.018*sin(t*1.7)+.012*sin(t*2.9+1);for(let i=0;i<3;i++)c[i]=c[i+3]+(c[i]-c[i+3])*kz;c[0]+=sw*4;c[1]+=.05*sin(t*2.3);c[7]=(c[7]||0)+(o.np?0:.012*sin(t*1.3)+(pz<1?.02*(floor(SHL*7)%2?1:-1)*seg(u,PCH(SHL),PCH(SHL)+.2):0))}if(o.shake){const q=o.shake*(o.sd?Math.exp(-u*o.sd):1);c[0]+=sin(t*71)*q;c[1]+=cos(t*63)*q}cam3(c,t,o);f(u,t)};
const PX=X=>960+X*100,PY=Y=>1030-Y*100;
// человек в точке (X,Y,Z)
const man=(n,X,Y,Zz,s,o={})=>{flushP();const z=Z0;Z0=Zz;const q={...PR[n],...o,nm:n,x:PX(X),y:PY(Y),s};if(q.back)delete q.deco;if(q.say){q.talk=max(q.talk||0,say(q.say,NOW)*.9);}who(q);flushP();Z0=z};
const hero=(t,x,z,by=0,o={})=>{const q=o.s||1,f=()=>kid3({t,x:0,z:0,by,talk:say('K',t),lid:.8,...o});xf(c_(T_(x,o.y||0,z),M4.S(q)),f)};
const mR=(n,X,Y,Zz,yaw,s,o={})=>{flushP();const q=[BASE,ROOT];BASE=c_(T_(X,Y,Zz),M4.Y(yaw));ROOT=null;man(n,0,0,0,s,o);[BASE,ROOT]=q};
const noKettle=()=>false;
// крупно: голова человека n ростом s в месте bg
const CU=(n,bg,s,o={},q={})=>{const x=q.x||0,y=q.y||0,z=q.z??1.5,d=(q.d||8.2)*s,dx=q.dx??.12,h=q.h??5.75;return SH(bg,[x+dx*d,y+h*s+(q.up||0),z+d,x+(q.ox||0),y+(h-.15)*s+(q.oy||0),z,q.fov||.6,q.roll||0],q.to?[x+(dx*.6)*d,y+h*s+(q.up||0)*.6,z+d*q.to,x+(q.ox||0),y+(h-.1)*s+(q.oy||0),z,q.fov||.6,q.roll||0]:0,(u,t)=>{if(q.bg)q.bg(u,t);man(n,x,y,z,s,{t,...(typeof o==='function'?o(u,t):o)});if(q.fg)q.fg(u,t)},{dof:1,deep:2,fd:1,mx:20,...q})};
const CK=(bg,o={},q={})=>{const x=q.x||0,y=q.y||0,z=q.z??1.5,s=q.s||1,d=(q.d||8.6)*s,dx=q.dx??-.12,h=q.h??4.75;return SH(bg,[x+dx*d,y+h*s+(q.up||0),z+d,x+(q.ox||0),y+(h-.1)*s+(q.oy||0),z,q.fov||.6,q.roll||0],q.to?[x+dx*.6*d,y+h*s+(q.up||0)*.6,z+d*q.to,x+(q.ox||0),y+(h-.1)*s+(q.oy||0),z,q.fov||.6,q.roll||0]:0,(u,t)=>{if(q.bg)q.bg(u,t);hero(t,x,z,q.by||0,{y,s,...(typeof o==='function'?o(u,t):o)});if(q.fg)q.fg(u,t)},{dof:1,deep:2,fd:1,mx:20,...q})};
const mama=(t,x,z,by=0,o={})=>{const f=()=>mom3({t,x,z,by,lid:.75,talk:say('M',t),...o});o.y?xf(T_(0,o.y,0),f):f()};
// плоский рисунок в точке пространства: 100 точек = 1 единица
const flat2=(M,f)=>{flushP();const q=[BASE,ROOT,AF,Z0,STK];BASE=M;ROOT=null;AF=[1,0,0,1,960,1030];Z0=0;STK=[];f();flushP();[BASE,ROOT,AF,Z0,STK]=q};
// объёмный текст на матрице, центр в нуле
const text3=(M,s,sz,c,o={})=>{let w=0;for(const q of s)w+=(GL[q]||GL[' '])[0];const k=sz/1000;let X=-w*k/2;for(const q of s){const G=GL[q]||GL[' '];if(G[1]){const m=cache('G'+q,()=>puff(G[1],52,'nonzero',44));put(m,c_(M,T_(X,-sz*.35,0),M4.S(k),M4.S(1,1,m.sz*.4)),c,{ro:.5,sp:.2,lw:0,pt:PT||1,...o})}X+=G[0]*k}};
function begin(t,i){NIGHT=0;NOW=t;SHOTI=i;WDONE=false;WN=0;HUDF=0;L3=true;CEL=1;g=g3;AF=[1,0,0,1,0,0];GA=1;EMI=0;PEND=null;STK=[];SG_.length=0;CTX={};envReset();ENV.vol=0;CAMR={eye:[0,5.4,21.1],at:[0,5.4,0],fov:.5,dof:0,deep:4,mx:14,focus:5};hud();ENV.vol=1;HUD=true}
function done(){flushP();L3=false;ROOT=null;AL=1;CLIP=null}
function frame(t){let i=0;while(i+1<S.length&&t>=S[i+1][0])i++;const u=t-S[i][0];begin(t,i);SHU=u;SHL=(S[i+1]?S[i+1][0]:TOTAL)-S[i][0];S[i][1](u,t);done();if(t>TOTAL-.6)OVER=[0,0,0,seg(t,TOTAL-.6,TOTAL-.1)];render(t)}
function shotList(){return S.map(s=>+s[0].toFixed(3))}
function autocam(){}
