// надписи контурами: одинаково на любом компьютере
function txt(s,x,y,sz,c=K,al='c',n=1e9){let w=0;for(const q of s)w+=(GL[q]||GL[' '])[0];const k=sz/1000;g.save();g.translate(x-(al==='c'?w*k/2:0),y);g.scale(k,k);g.fillStyle=c;let i=0;for(const q of s){if(i++>=n)break;const G=GL[q]||GL[' '];if(G[1])g.fill(P(G[1]));g.translate(G[0],0)}g.restore();return w*k}
function specs(x,y,s=1){at(x,y,0,s,()=>{ln('M-150 -10L-108 0M108 0L150 -10',9);for(const X of[-62,62]){g.globalAlpha=.35;el(X,4,48,42,'#bfe8ff');g.globalAlpha=1;el(X,4,48,42,null,0);const p=new Path2D;p.ellipse(X,4,48,42,0,0,7);ln(p,19);ln(p,8,'#d95f9a');ln(`M${X-22} 6l18-22`,6,'#fff')}ln('M-16 0Q0 -12 16 0',12)})}
function goggles(x,y,o={}){at(x,y,0,1,()=>{for(const X of[-58,58]){rr(X-54,-46,108,92,40,'#ff8a4a',9);rr(X-40,-33,80,66,28,lin(X-40,-33,X+40,33,'#d9f6ff','#6fc0e8'),6);if(o.gog<.5){g.save();const p=new Path2D;p.roundRect(X-40,-33,80,66,28);g.clip(p);if(o.eyes==='wide'){el(X+(o.lk||0)*12,2,15,21,K);el(X+(o.lk||0)*12-4,-7,6,6,'#fff')}else if(o.closed)ln(`M${X-22} 8Q${X} 22 ${X+22} 8`,10);else{sh(`M${X-26} -6H${X+26}Q${X+22} 24 ${X} 24T${X-26} -6Z`,'#4a2a90',0);el(X+8+(o.lk||0)*6,4,6,6,'#fff');ln(`M${X-30} -6H${X+30}`,10)}g.restore()}g.globalAlpha=.8;ln(`M${X-26} 14L${X-6} -20`,7,'#fff');g.globalAlpha=1}ln('M-8 0H8',14)})}
/* ЛЮДИ: опорная точка между ног. Рост 742*s. Пресеты ниже */
const HAIR={
bald:()=>{ln('M-60 -716Q-20 -734 30 -730',10,'#fff');},
short:c=>sh('M-160 -600Q-180 -760 -40 -766 90 -790 150 -700 176 -640 158 -596 130 -650 90 -676 20 -650 -60 -676 -130 -650 -160 -600Z',c),
spike:c=>sh('M-160 -606L-176 -690 -130 -690 -128 -760 -70 -730 -30 -800 10 -738 70 -790 84 -726 140 -738 136 -680 174 -668 158 -600 110 -668 0 -676 -110 -668Z',c),
crazy:c=>{sh('M-140 -640Q-250 -640 -220 -560 -270 -590 -240 -680 -270 -760 -180 -750 -130 -830 -60 -780 0 -840 60 -780 140 -830 180 -750 270 -760 240 -680 270 -590 220 -560 250 -640 140 -640 90 -720 0 -720 -90 -720 -140 -640Z',c)},
bob:c=>sh('M-168 -500Q-200 -790 0 -776 200 -790 168 -500L120 -520Q150 -620 110 -690 0 -640 -110 -690 -150 -620 -120 -520Z',c),
curls:c=>{for(const[x,y,r]of[[-150,-560,48],[150,-560,48],[-162,-630,54],[162,-630,54],[-120,-710,60],[120,-710,60],[-50,-762,62],[50,-762,62],[0,-720,58]])el(x,y,r,r,c,8);for(const[x,y]of[[-120,-710],[50,-762],[-162,-630]])ln(`M${x-22} ${y}q10-26 34-24`,7,'#fff8')},
bun:c=>{el(0,-800,58,52,c,8);sh('M-162 -596Q-180 -776 0 -776 180 -776 162 -596 110 -690 0 -700 -110 -690 -162 -596Z',c)},
messy:c=>sh('M-160 -596Q-190 -720 -110 -742 -96 -790 -40 -768 20 -800 60 -764 130 -776 140 -720 184 -680 160 -596 130 -640 96 -668 60 -640 20 -670 -30 -640 -80 -672 -130 -640 -160 -596Z',c)};
const HATS={
pilot:()=>{sh('M-140 -668Q-100 -800 40 -806 150 -780 150 -690 0 -720 -140 -668Z',lin(-140,-800,140,-680,'#4b6fd0','#2a3f8a'));ln('M-130 -690Q0 -740 146 -712',8,'#ffd24a');el(20,-762,18,18,'#ffd24a',6)},
scarf:c=>{sh('M-168 -520Q-206 -790 0 -790 206 -790 168 -520 140 -650 0 -676 -140 -650 -168 -520Z',c);for(const[x,y]of[[-120,-690],[-40,-740],[50,-730],[124,-680],[-150,-610],[150,-610]])el(x,y,10,10,'#fff');sh('M-30 -434Q-90 -400 -60 -350L0 -420 60 -350Q90 -400 30 -434Z',c,7)},
chef:()=>{for(const x of[-80,0,80])el(x,-800,66,62,'#fff',8);rr(-130,-800,260,60,20,'#fff');sh('M-138 -770H138L130 -690Q0 -720 -130 -690Z','#fff');ln('M-60 -760v44M0 -762v40M60 -760v44',5,'#c9bfe0')},
beret:c=>{sh('M-170 -680Q-190 -800 20 -804 210 -790 176 -690 0 -740 -170 -680Z',c);ln('M10 -804v-24',14)},
cap:c=>{sh('M-154 -650Q-160 -790 0 -792 160 -790 154 -650 0 -700 -154 -650Z',c);sh('M-30 -690Q120 -720 220 -650 120 -640 -20 -660Z',c)},
rail:()=>{sh('M-158 -640Q-190 -770 -96 -800 0 -826 96 -800 190 -770 158 -640Q0 -690 -158 -640Z',lin(0,-810,0,-640,'#4b5fa8','#28326a'));sh('M-160 -640Q0 -700 160 -640L156 -676Q0 -734 -156 -676Z','#c93a3a',7);sh('M-150 -640Q0 -690 150 -640 100 -606 0 -614 -100 -606 -150 -640Z','#2a1a40',7);el(0,-736,34,26,'#ffd24a',7);ln('M-14 -736h28M0 -748v24',6)}};
function who(o){const T=o.t||0,w=o.walk,c=o.c||['#8fc0f0','#4b80c8','#2f4f98'],H=o.hair,nk=o.fat||1,bob=(o.bob||0)+(w!=null?-abs(sin(w))*14:sin(T*2.3+(o.k||0)*2)*2.5);g.save();g.translate(o.x,o.y??1030);const s=o.s||1.05;g.scale(s*(o.flip?-1:1),s);if(o.rot){g.translate(0,-300);g.rotate(o.rot);g.translate(0,300)}
if(!o.nosh)shadow(0,-4,190*nk);
if(!o.bust)if(o.sit){if(!(o.kick>.15))for(const k of[-52,52]){const u=(o.kick||0)*70;limb(`M${k} -130L${k*(1+(o.kick||0)*.5)} ${-46-u}`,54,o.legs||'#4a5a8c');at(k*(1+(o.kick||0)*.5),-u,(o.kick||0)*.5*Math.sign(-k),1,()=>sh('M-44 0Q-46 -44 0 -46 48 -44 46 0Z',o.shoe||'#3a2a3f'))}}else for(const[k,a]of[[-46,0],[46,PI]]){const u=w!=null?sin(w+a)*32:0;limb(`M${k} -190L${k+u} -40`,o.skirt?46:58,o.legs||'#4a5a8c');sh(`M${k+u-46} 0Q${k+u-48} -46 ${k+u} -48 ${k+u+50} -46 ${k+u+48} 0Z`,o.shoe||'#3a2a3f')}
g.translate(0,bob+(o.sit?60:0));const B=nk>1?'M-104 -420Q0 -462 104 -420 176 -300 160 -170 0 -120 -160 -170 -176 -300 -104 -420Z':o.skirt?'M-104 -420Q0 -462 104 -420 128 -300 168 -110 0 -70 -168 -110 -128 -300 -104 -420Z':'M-108 -420Q0 -462 108 -420 136 -290 124 -150 0 -126 -124 -150 -136 -290 -108 -420Z';
if(o.back&&H)(HAIR[H]||(()=>{}))(o.hc);sh(B,lin(-120,-430,130,-130,...c));if(o.deco){g.save();g.clip(P(B));o.deco();g.restore();ln(B,8)}
if(o.sit&&o.kick>.15)for(const k of[-50,50]){limb(`M${k} -170L${k*1.5} -150`,50,o.legs);el(k*1.7,-150,38,46,o.shoe||'#3a2a3f',8);ln(`M${k*1.7-16} -162h32M${k*1.7-16} -142h32`,5,'#8a7aa8')}
const aL=()=>arm([-104,-388],o.handL||[-130,-190],o.bL??.4,52,o.sl||c[0],'#fff',{s:.82,r:o.rL,cuff:o.cuff}),aR=()=>arm([104,-388],o.handR||[130,-190],o.bR??-.4,52,o.sl2||o.sl||c[1],'#fff',{s:.82,r:o.rR,cuff:o.cuff});
if(!o.fL)aL();if(!o.fR)aR();
g.save();g.translate(0,-450);g.rotate((o.tilt||0)+sin(T*1.9+(o.k||0))*.008);g.translate(0,450);if(H==='crazy'||H==='bob'||H==='bun')0;el(0,-590,152,152,skin(0,-590,152),8);
if(o.back){HAIR[H==='bald'?'short':H||'short'](o.hc||'#6a4634');el(0,-600,140,146,o.hc||'#6a4634')}else{const e={...o,bl:o.closed?1:blink(T,o.k||0)};g.save();g.translate((o.turn||0)*42,o.nod||0);
if(o.eyes==='wide'){wide(-50,-580,e);wide(50,-580,e)}else if(o.eyes==='joy')ln('M-82 -566Q-50 -612 -18 -566M18 -566Q50 -612 82 -566',14);else{lazy(-50,-594,30,42,e);lazy(50,-594,30,42,e)}
if(o.sad)ln('M-86 -632Q-56 -650 -20 -662M86 -632Q56 -650 20 -662',13,o.bc);else if(o.angry)ln('M-88 -656L-22 -632M88 -656L22 -632',14,o.bc);else ln(`M-80 ${-642-(o.brow||0)*14}Q-50 ${-656-(o.brow||0)*18} -20 ${-642-(o.brow||0)*14}M20 -642Q50 -656 80 -642`,13,o.bc);
g.globalAlpha=.45;el(-86,-530,22,13,'#ff9db0');el(86,-530,22,13,'#ff9db0');g.globalAlpha=1;
if(o.gl){for(const X of[-52,52]){const p=new Path2D;p.ellipse(X,-580,46,46,0,0,7);ln(p,17);ln(p,7,'#ffd24a')}ln('M-8 -584H8',9)}
if(o.lash)ln('M-84 -598l-18-12M84 -598l18-12',9);
mouth(0,-508,o,o.m||'flat');if(o.stub){g.globalAlpha=.22;el(0,-490,84,42,'#5a4a7a');g.globalAlpha=1}
if(o.mus)sh(`M0 ${-530-(o.talk||0)*8}Q-50 -560 -84 -516 -40 -500 0 -512 40 -500 84 -516 50 -560 0 ${-530-(o.talk||0)*8}Z`,o.mus,7);
if(o.tear)for(const X of[-78,78]){const u=(T*.7+(X>0?.5:0))%1;g.globalAlpha=1-u*.7;sh(`M${X} ${-560+u*70}q22 34 0 46-22-12 0-46z`,'#8fd8ff',5);g.globalAlpha=1}
if(o.sweat)sh('M128 -640q22 34 0 46-22-12 0-46z','#8fd8ff',5);g.restore();if(H&&!(o.hat&&H==='bun'&&0))HAIR[H](o.hc)}
if(o.ear)for(const X of o.ear>1?[-156,156]:[-156]){el(X,-520,13,13,'#ffd24a',6);sh(`M${X} -508l16 24-16 20-16-20z`,'#e2574c',6)}
if(o.hat)HATS[o.hat](o.htc);g.restore();if(o.fL)aL();if(o.over)o.over();if(o.fR)aR();g.restore()}
const stripe=(c,n=7,h=16)=>()=>{for(let i=0;i<n;i++)rr(-220,-410+i*42,440,h,0,c)};
const apron=c=>()=>{sh('M-70 -380H70L104 -110H-104Z',c,7);rr(-44,-250,88,60,12,'#fff',6)};
const PR={
cond:{c:['#5a7ad8','#3a55b0','#24367a'],skirt:1,hair:'bun',hc:'#f0b84a',hat:'pilot',legs:'#f6efff',lash:1,k:1,deco:()=>{ln('M0 -430V-80',6);for(const y of[-360,-290,-220])el(16,y,9,9,'#ffd24a',5);sh('M-30 -430L0 -380 30 -430Z','#e2574c',6)}},
nei:{c:['#c89af0','#9a62d0','#5f3a98'],skirt:1,hair:'curls',hc:'#e87ab0',legs:'#f6efff',shoe:'#c9527c',lash:1,k:2,deco:()=>{for(let i=0;i<14;i++)el(-140+(i*67)%290,-390+(i*83)%300,13,13,'#ffe07a')}},
vit:{c:['#fff','#eef0fa','#c9c5e0'],fat:1.2,hair:'bald',mus:'#8a5a3a',sl:'#fff',legs:'#4b6fae',shoe:'#5a7a9a',k:3,deco:stripe('#4b70c0')},
coach:{c:['#ff8068','#e2453f','#94264a'],hat:'cap',htc:'#e2453f',hair:'short',hc:'#5a4a5a',legs:'#c9353f',shoe:'#fff',mus:'#5a4a5a',k:4,deco:()=>{ln('M0 -430V-140',7,'#fff');ln('M-60 -430L0 -300 60 -430',7,'#ffd24a');el(0,-290,20,16,'#ffd24a',6)}},
sci:{c:['#fff','#f0f2fb','#c5c9e4'],hair:'crazy',hc:'#e8e6f5',gl:1,legs:'#6a5a7a',k:5,deco:()=>{ln('M0 -430V-120',6);sh('M-36 -440L0 -340 36 -440Z','#5f9c80',6);rr(40,-320,52,54,6,'#fff',6);ln('M54 -330v30',7,'#e2574c')}},
wum:{c:['#8fcf9a','#4f9c70','#2f6a5a'],skirt:1,hair:'bob',hc:'#a5533a',hat:'beret',htc:'#e2574c',legs:'#5a4a7a',lash:1,k:6,deco:()=>{ln('M0 -430V-80',6);for(const y of[-360,-290,-220])el(18,y,10,10,'#2f6a5a',5)}},
pir:{c:['#ffd98a','#f2b23c','#c97a2c'],fat:1.15,hat:'chef',mus:'#3a2a3f',k:7,deco:apron('#fff')},
papa:{c:['#8fd0e8','#4f94c0','#2f5f90'],fat:1.15,hair:'messy',hc:'#8a5a3a',stub:1,legs:'#7a8a9a',shoe:'#c98850',k:8,deco:()=>{g.globalAlpha=.35;for(let i=-4;i<5;i++){rr(i*48-10,-460,16,360,0,'#fff');rr(-220,i*48-280,440,16,0,'#1f3f70')}g.globalAlpha=1}},
zoya:{c:['#a9c0f0','#7a90d0','#4a5a9c'],skirt:1,hat:'scarf',htc:'#e2574c',gl:1,legs:'#c9a08a',k:9,deco:apron('#fff0d0')},
bab1:{c:['#f0a0b8','#c96a90','#8a3f6a'],skirt:1,hat:'scarf',htc:'#4b8fc0',legs:'#c9a08a',k:10},
bab2:{c:['#a0d0b0','#5f9c80','#3a6a5a'],skirt:1,hat:'scarf',htc:'#c97ad0',gl:1,legs:'#c9a08a',k:11},
mash:{c:['#6a80d0','#3f55a0','#28326a'],hat:'rail',mus:'#c9c2d6',k:12},
ded:{c:['#d9b08a','#a9764f','#6d4438'],hair:'bald',mus:'#e8e6f5',gl:1,k:13},
stu:{c:['#7ae0d0','#35a8a0','#1f6a78'],hair:'spike',hc:'#4a3a8a',legs:'#4a4a6a',k:14},
gma:{c:['#ffd98a','#f0a85a','#c0703a'],skirt:1,hair:'bun',hc:'#d9683a',legs:'#f6efff',lash:1,k:15,deco:()=>{for(let i=0;i<14;i++)el(-140+(i*67)%290,-390+(i*83)%300,12,12,'#e2574c')}}};
const PLH=[['short','#5a3a2f'],['spike','#f0b84a'],['messy','#a5533a'],['bald',0],['curls','#3a2a3f']];
const pl=(i,o)=>who({c:['#ffe07a','#f5b530','#c9782a'],hair:PLH[i][0],hc:PLH[i][1],legs:'#fff',shoe:'#3a3448',k:20+i,...o,deco:()=>txt(String([7,10,3,1,9][i]),0,-220,150,'#c93a3a')});
const p=(n,o)=>who({...PR[n],...o});
const QN=['nei','vit','stu','wum','ded','bab1','sci','pir','bab2','coach'];
// КОТ: сидит, опорная точка внизу. walk — идёт вбок
function cat(x,y,s,o={}){at(x,y,o.r||0,s,()=>{const T=o.t||0,c=['#ffb45a','#ee8a34','#b0552a'];if(o.flip)g.scale(-1,1);if(!o.held)shadow(0,0,110);
if(o.walk!=null){ln(`M-96 -92Q-170 -120 -160 ${-190+sin(T*4)*14}`,38);ln(`M-96 -92Q-170 -120 -160 ${-190+sin(T*4)*14}`,22,c[1]);for(const[X,a]of[[-74,0],[-44,PI],[44,PI],[72,0]]){limb(`M${X} -70L${X+sin(o.walk+a)*20} -14`,24,c[1])}rr(-112,-140,220,92,44,lin(0,-140,0,-50,...c),8);for(const X of[-60,-20,20])ln(`M${X} -134v34`,13,'#b0552a')}
else{const tl=`M70 -30Q150 -20 150 -90T${170+sin(T*2.6)*14} -160`;ln(tl,38);ln(tl,22,c[1]);sh('M-84 0Q-104 -110 -50 -170H50Q104 -110 84 0Z',lin(-80,-170,80,0,...c));el(0,-52,40,46,'#fff3dd');for(const X of[-34,34])el(X,-8,30,18,'#fff',7);ln('M-84 -80h30M-80 -50h26M84 -80h-30M80 -50h-26',11,'#b0552a')}
g.translate(o.walk!=null?96:0,o.walk!=null?-30:0);g.save();g.translate(0,-200);g.rotate((o.tilt||0));sh('M-96 -30L-100 -124 -44 -82Q0 -94 44 -82L100 -124 96 -30Q112 74 0 78 -112 74 -96 -30Z',lin(-90,-110,90,80,...c));sh('M-84 -60L-86 -100 -56 -78Z M84 -60L86 -100 56 -78Z','#ffc0c8',0);ln('M-16 -84v26M0 -88v34M16 -84v26',10,'#b0552a');
const e={lid:o.lid??.7,lk:o.lk||0,bl:o.closed?1:blink(T,5)};if(o.eyes==='wide'){wide(-42,-10,{...e});wide(42,-10,{...e})}else{lazy(-42,-22,28,34,e);lazy(42,-22,28,34,e)}if(o.angry)ln('M-76 -50L-20 -34M76 -50L20 -34',12);el(0,36,34,22,'#fff3dd');sh('M-10 22H10L0 34Z','#e2577c',5);ln(o.smile?'M-18 38Q-8 50 0 38 8 50 18 38':'M-18 50Q-8 38 0 40 8 38 18 50',7);ln('M-60 26l-54-8M-60 38l-52 8M60 26l54-8M60 38l52 8',5);g.restore()})}
function hare(x,y,s,r=0){at(x,y,r,s,()=>{const c=['#d9cfe0','#a99bb8'];for(const k of[-1,1])at(k*34,-150,k*.16+(k>0?.5:0),1,()=>{rr(-24,-120,48,150,24,lin(-24,0,24,0,...c),8);rr(-10,-100,20,100,10,'#ffc0c8')});sh('M-58 60Q-74 -20 0 -34 74 -20 58 60 40 96 0 96T-58 60Z',lin(-60,0,60,60,...c));el(0,38,32,34,'#fff3ff');for(const k of[-1,1]){el(k*68,16,20,34,c[0],8,k*-.6);el(k*36,96,28,20,c[0],8)}el(0,-84,76,68,lin(-70,0,70,0,...c),8);el(-28,-92,11,13,K);el(-31,-97,4,4,'#fff');ln('M18 -102l20 20M38 -102l-20 20',8);sh('M-9 -70H9L0 -58Z','#e2577c',5);ln('M0 -58Q-12 -44 -22 -52M0 -58Q12 -44 22 -52',6);rr(16,20,34,30,4,'#6fc0ff',5);ln('M22 14v8M34 14v8M44 14v8',4)})}
// ПРЕДМЕТЫ, центр 0,0, размер около 150
const IT={
earring:()=>{ln('M0 -80q34 0 34 34T0 -10',22);ln('M0 -80q34 0 34 34T0 -10',9,'#ffd24a');el(0,8,20,20,'#ffd24a',7);sh('M0 26l40 50-40 52-40-52z',lin(-40,26,40,120,'#ff9a8a','#e2374c','#8f1b45'));ln('M-14 70l14-22',8,'#fff')},
ball:()=>{el(0,0,92,92,lin(-60,-80,60,90,'#fff','#e8e4f6','#b9aed8'),9);sh('M0 -34L32 -10 20 28H-20L-32 -10Z',K,0);for(let i=0;i<5;i++)at(0,0,i*2*PI/5,1,()=>{ln('M0 -34V-62',8);sh('M-26 -84L0 -62 26 -84Q0 -98 -26 -84Z',K,0)})},
fork:()=>at(0,0,.3,.8,()=>fork(0,0,0)),
sock:()=>sock(0,0,1.3),
hare:()=>hare(0,20,1),
cat:t=>cat(0,130,1,{t,held:1,lid:.5}),
suit:()=>{ln('M-44 -70V-100Q-44 -118 -26 -118H26Q44 -118 44 -100V-70',30);ln('M-44 -70V-100Q-44 -118 -26 -118H26Q44 -118 44 -100V-70',14,'#d9a06a');rr(-130,-76,260,176,24,lin(0,-76,0,100,'#d98a4e','#8f4f2c'),9);rr(-86,-76,26,176,0,'#ffd98a',6);rr(60,-76,26,176,0,'#ffd98a',6);rr(-22,-20,44,34,8,'#ffd24a',6);at(4,56,-.1,1,()=>rr(-34,-14,68,28,4,'#6fc0ff',5))},
umb:()=>{ln('M0 -80V90Q0 116 26 112',22);ln('M0 -80V90Q0 116 26 112',9,'#d9a06a');sh('M-130 -10Q-120 -130 0 -136 120 -130 130 -10 100 -34 66 -10 34 -34 0 -10 -34 -34 -66 -10 -100 -34 -130 -10Z',lin(-120,-130,120,0,'#ff9ac0','#d9467c','#8f2a68'));ln('M-66 -10Q-50 -110 0 -136 50 -110 66 -10',6)},
coin:()=>{el(0,0,72,72,lin(-60,-60,60,60,'#fff0a0','#ffc93a','#c9821f'),9);el(0,0,52,52,null);const p=new Path2D;p.ellipse(0,0,54,54,0,0,7);ln(p,5,'#a9641a');txt('5',0,34,96,'#a9641a')},
mitten:()=>{sh('M-56 -40H50V0Q74 70 40 120 0 146 -46 118 -72 90 -60 40 -108 48 -116 14 -112 -12 -60 -4Z',lin(-90,-40,60,130,'#ff7a68','#d93440','#8f1b45'));g.globalAlpha=.5;for(let i=0;i<4;i++)ln(`M-40 ${24+i*24}q14 12 26 0t26 0 26 0`,6,'#fff');g.globalAlpha=1;rr(-66,-84,126,50,20,'#fff',8);ln('M-40 -76v34M-14 -78v38M12 -78v38M38 -76v34',5,'#c9bfe0')},
keys:()=>{const p=new Path2D;p.ellipse(0,-50,44,44,0,0,7);ln(p,24);ln(p,10,'#c9d3e6');for(const[r,c]of[[.35,'#ffd24a'],[-.3,'#c9d3e6']])at(0,-10,r,1,()=>{el(0,24,30,30,c,8);el(0,18,9,9,K);ln('M0 54V130M0 100H22M0 124H28',24);ln('M0 54V130M0 100H22M0 124H28',10,c)});at(-40,-10,.7,.5,()=>IT.mitten())},
glasses:()=>specs(0,0,1.2),
pie:()=>{sh('M-90 20Q-80 -56 0 -56T90 20Q60 52 0 52T-90 20Z',lin(0,-56,0,50,'#ffd98a','#e8a04a','#a9602a'));ln('M-50 -6Q0 -30 50 -6M-34 -14l-6 18M0 -22v18M34 -14l6 18',7,'#a9602a');ln('M-60 -14q10-20 34-26',8,'#fff')},
paste:()=>{const p=P('M-70 40Q-80 -50 0 -50T70 40');ln(p,52);ln(p,36,'#ffd98a');ln('M-76 20Q-74 -40 -6 -58',7,'#fff');el(-70,42,17,8,'#a9702a',6);el(70,42,17,8,'#a9702a',6)},
pan:()=>{el(0,70,150,26,'#fff',8);el(0,62,112,15,'#dfe6f5');for(let i=0;i<7;i++)el((i%2)*8-4,56-i*17,112-i*2,18,lin(0,40-i*17,0,72-i*17,'#ffd98a','#e09a44'),7);rr(-22,-76,44,28,8,'#fff0a0',6);sh('M-70 -40Q-60 -62 0 -62T74 -36Q60 -10 40 -30 20 20 0 -26 -30 10 -40 -28 -66 -10 -70 -40Z','#d9803a',5);rr(-20,-74,40,24,8,'#fff6b0',6)},
butter:()=>{sh('M-120 40H120L100 76H-100Z','#dfe6f5');sh('M-90 -30L-50 -66H100L90 40H-90Z',lin(-90,-60,90,40,'#fffbd0','#ffe07a','#e8b23c'));ln('M-90 -30H62L100 -66M62 -30V40',7);txt('МАСЛО',-14,24,46,'#e2574c')},
bell:()=>{},
dumb:()=>{ln('M-70 0H70',36);ln('M-70 0H70',20,'#c9d3e6');for(const k of[-1,1]){rr(k*84-22,-62,44,124,12,'#4a4a6a',8);rr(k*122-14,-42,28,84,10,'#6a6a90',8)}},
shoe:()=>{sh('M-130 -80H-20Q0 -20 90 -4 150 6 146 60H-134Q-150 0 -130 -80Z',lin(-130,-80,60,60,'#b8743f','#7a4326','#4a2430'));rr(-142,54,296,30,12,'#e8cfa8',8);el(-76,-80,56,17,'#2a1430',8);ln('M-20 -44l-40 18M4 -24l-36 26M30 -10l-30 30',9,'#fff')}};
const it=(n,x,y,s=1,r=0,t=0)=>at(x,y,r,s,()=>IT[n](t));
// ФОТО: девочка в красных варежках и её мама
function photo(x,y,s,r=0){at(x,y,r,s,()=>{rr(-330,-250,660,500,10,'#fff8ea',10);g.save();g.beginPath();g.rect(-298,-218,596,408);g.clip();g.fillStyle=lin(0,-218,0,190,'#ffd9a0','#ffedc8');g.fillRect(-298,-218,596,408);el(-190,-130,46,46,'#fff6d8');sh('M-300 60Q-150 0 0 50T300 40V200H-300Z','#e8d9b0',0);for(let i=0;i<22;i++)el(-290+(i*137)%580,-200+(i*89)%380,7,7,'#fff');at(110,330,0,.62,()=>{who({...PR.gma,x:0,y:0,s:1,eyes:'joy',m:'grin',talk:.5,handL:[-234,-330],bL:.3})});
at(-110,250,0,.5,()=>{const c=['#8fd0f0','#4f94d0','#2f5f90'];who({x:0,y:0,s:1,c,skirt:1,hair:'bob',hc:'#e8743a',legs:'#f6efff',eyes:'joy',m:'smile',handR:[150,-250],handL:[-170,-330],bL:-.4,k:3,over:()=>{it('mitten',-176,-350,.62,.2);it('mitten',150,-262,.62,-2.4)}})});g.globalAlpha=.16;g.fillStyle='#a9602a';g.fillRect(-300,-220,600,420);g.restore();const p=new Path2D;p.rect(-298,-218,596,408);ln(p,5)})}
// РАМКА на стене кухни
function pic(x,y,s,r=0,full=0){at(x,y,r,s,()=>{g.globalAlpha=.3;rr(-88,-66,194,166,8,'#4a2230');g.globalAlpha=1;rr(-98,-82,194,164,8,lin(0,-82,0,82,'#d98a4e','#8f4f2c'),7);rr(-78,-62,154,124,3,'#f7e6c6',6);if(full){g.save();g.beginPath();g.rect(-76,-60,150,120);g.clip();photo(0,2,.27);g.restore()}})}
// ТЕТРАДЬ
function page(x,y,s,r,f){at(x,y,r,s,()=>{g.globalAlpha=.3;rr(-470,-330,980,740,20,'#2a1030');g.globalAlpha=1;rr(-490,-360,980,740,20,'#fffdf4',10);for(let i=0;i<11;i++)ln(`M-470 ${-270+i*60}H470`,3,'#b9d3f0');ln('M-380 -350V370',4,'#ff9db0');for(let i=0;i<8;i++)el(-440,-290+i*84,13,13,'#8a7aa8',5);f()})}
function sign(x,y,s,r,L,sz=92){at(x,y,r,s,()=>{ln('M-150 -110L0 -190 150 -110',7);el(0,-190,11,11,'#c9d3e6',6);const h=60+L.length*sz*1.1;rr(-330,-120,660,h,16,'#fff8ea',9);L.forEach((l,i)=>txt(l,0,-120+sz*1.12+i*sz*1.1,sz,i===0?'#d9364c':K))})}
