// 3D-Welt. World.show(spec) zeigt eine Szene. Nach jeder Animation steht das Bild still:
// Bewegung gibt es nur, wenn sie etwas erklärt (und das spart Akku).
const World=(()=>{
const box=document.getElementById('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mood=m=>{document.documentElement.dataset.mood=m||'now'};
let r;try{r=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
if(!r)return{show:s=>mood(s.bad?'bad':s.mood),ok:false,busy:()=>false};
r.outputEncoding=THREE.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.setPixelRatio(Math.min(devicePixelRatio||1,2));box.append(r.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,2,.1,150);
sc.add(new THREE.HemisphereLight(0xffffff,0x8899aa,.62));
const sun=new THREE.DirectionalLight(0xfff2dd,.85);sun.position.set(-4,12,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-11,right:11,top:8,bottom:-8});sc.add(sun);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:.6,...o}),fl={flatShading:true,roughness:.85};
const M={grass:mat('#5fd08a',fl),autumn:mat('#ffa63d',fl),grey:mat('#a8a2b0',fl),rock:mat('#8d6f86',fl),rockA:mat('#a34f45',fl),rockG:mat('#77707f',fl),leaf:mat('#1fa172',fl),leafA:mat('#e2452b',fl),leafG:mat('#8b8594',fl),
 sun:mat('#ffe14d',{emissive:0x4a3800}),ghost:mat('#ffffff',{transparent:true,opacity:.35}),cloud:mat('#ffffff',{roughness:1,emissive:0x555560}),ink:mat('#17131f'),white:mat('#ffffff'),brown:mat('#8a4f24'),skin:mat('#f2b48a'),glass:mat('#9fd3ff'),pink:mat('#ff8fb0'),red:mat('#e2452b'),blue:mat('#3f7df0'),aqua:mat('#7ff0e0'),lime:mat('#b6f09c'),steel:mat('#a9b0ba'),orange:mat('#ff9b2e'),eye:mat('#7ff6ff',{emissive:0x35c8dd}),cream:mat('#fff0d8')};
const cache={},geo=(k,f)=>cache[k]||(cache[k]=f());
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const RB=(w,h,d,ra=.08)=>geo('b'+[w,h,d,ra],()=>new THREE.RoundedBoxGeometry(w,h,d,4,ra)),cyl=(a,b,h,n=28)=>geo('c'+[a,b,h,n],()=>new THREE.CylinderGeometry(a,b,h,n)),ball=a=>geo('s'+a,()=>new THREE.SphereGeometry(a,26,18)),tor=(a,b)=>geo('t'+[a,b],()=>new THREE.TorusGeometry(a,b,12,48));
const rock=geo('rock',()=>{const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),h=(Math.sin(Math.round(x*50)*12.9+Math.round(y*50)*78.2+Math.round(z*50)*37.7)*43758.5)%1;p.setXYZ(i,x*(1+h*.1),y>0?0:y*(1.15+h*.35),z*(1+h*.1))}g.computeVertexNormals();return g});
function island(p,x,rad,c='now',sx=1,trees=true){const g=new THREE.Group(),m={now:[M.grass,M.rock,M.leaf],past:[M.autumn,M.rockA,M.leafA],bad:[M.grey,M.rockG,M.leafG],later:[M.ghost,M.ghost,M.ghost]}[c];g.position.x=x;p.add(g);
 const a=add(g,rock,m[1],0,-.16,0);a.scale.set(rad*.97*sx,rad*(sx>1?.7:1),rad*.97);const t=add(g,geo('i'+rad,()=>new THREE.CylinderGeometry(rad,rad*1.02,.2,15)),m[0],0,-.1,0);t.scale.x=sx;
 if(trees)for(const[X,z,s]of[[-.62,-.5,1],[.5,-.66,.72]]){const q=new THREE.Group();add(q,cyl(.045,.06,.3,7),M.brown,0,.15,0);add(q,cyl(.001,.24,.42,7),m[2],0,.45,0);add(q,cyl(.001,.18,.36,7),m[2],0,.68,0);q.position.set(X*rad*sx,0,z*rad);q.scale.setScalar(s*Math.min(1.2,rad*1.15));g.add(q)}
 return g}
const legs=(g,m,x,z,h)=>{for(const a of[-1,1])for(const b of[-1,1])add(g,cyl(h/5,h/5,h),m,a*x,h/2,b*z)};
const person=(shirt,hair)=>g=>{add(g,cyl(.13,.27,.56),shirt,0,.28,0);add(g,ball(.2),M.skin,0,.72,0);const h=add(g,ball(.215),hair,0,.77,-.045);h.scale.y=.86;for(const s of[-1,1])add(g,ball(.026),M.ink,s*.07,.72,.188)};
const O={
 house(g){add(g,RB(.8,.6,.7,.05),M.white,0,.3,0);const f=add(g,cyl(.001,.68,.5,4),M.ink,0,.84,0);f.rotation.y=Math.PI/4;add(g,RB(.18,.34,.06,.02),M.brown,-.14,.18,.35);add(g,RB(.2,.2,.05,.02),M.glass,.2,.36,.35)},
 ball(g){add(g,ball(.33),M.white,0,.33,0);for(const[x,y,z]of[[0,.38,.31],[.24,.5,.17],[-.25,.45,.18],[.12,.14,.25],[-.17,.12,.23]]){const s=add(g,ball(.075),M.ink,x,y,z);s.scale.setScalar(.9)}},
 dog(g){add(g,RB(.75,.36,.36,.14),M.brown,0,.45,0);add(g,RB(.36,.36,.34,.12),M.brown,.42,.75,0);add(g,RB(.22,.16,.2,.06),M.white,.62,.68,0);add(g,ball(.05),M.ink,.74,.73,0);for(const z of[-.1,.1])add(g,ball(.035),M.ink,.58,.84,z);for(const z of[-.17,.17])add(g,RB(.1,.26,.08,.04),M.ink,.34,.86,z);legs(g,M.brown,.26,.12,.32);const t=add(g,cyl(.04,.05,.34),M.brown,-.42,.68,0);t.rotation.z=.6},
 cat(g){add(g,RB(.6,.32,.3,.13),M.ink,0,.4,0);add(g,RB(.34,.32,.32,.12),M.ink,.34,.68,0);for(const z of[-.1,.1]){add(g,cyl(.001,.08,.16,4),M.ink,.32,.9,z);add(g,ball(.035),M.lime,.51,.72,z*.8)}add(g,ball(.03),M.pink,.53,.65,0);legs(g,M.ink,.2,.09,.28);const t=add(g,cyl(.035,.04,.46),M.ink,-.36,.62,0);t.rotation.z=.35},
 bike(g){for(const x of[-.36,.36]){add(g,tor(.25,.035),M.ink,x,.28,0)}const b=(x1,y1,x2,y2,m=M.red)=>{const l=Math.hypot(x2-x1,y2-y1),o=add(g,cyl(.03,.03,1,10),m,(x1+x2)/2,(y1+y2)/2,0);o.scale.y=l;o.rotation.z=Math.atan2(x1-x2,y2-y1)};b(-.36,.28,-.12,.66);b(-.36,.28,.02,.28);b(.02,.28,-.14,.72);b(-.12,.62,.26,.66);b(.02,.28,.26,.66);b(.36,.28,.24,.8);add(g,RB(.24,.06,.13,.03),M.ink,-.15,.75,0);const h=add(g,cyl(.025,.025,.34,10),M.ink,.24,.8,0);h.rotation.x=Math.PI/2},
 book(g){add(g,RB(.62,.14,.46,.03),M.blue,0,.07,0);add(g,RB(.56,.09,.44,.01),M.white,.045,.07,.02);const b=add(g,RB(.5,.12,.4,.03),M.pink,-.02,.2,0);b.rotation.y=.3},
 eraser(g){add(g,RB(.5,.2,.26,.06),M.pink,0,.1,0);add(g,RB(.28,.22,.28,.04),M.blue,-.12,.11,0)},
 pen(g){const p=new THREE.Group();const a=add(p,cyl(.06,.06,.7),M.blue,0,0,0);add(p,cyl(.06,.005,.16),M.ink,0,-.43,0);add(p,cyl(.065,.065,.14),M.ink,0,.36,0);p.rotation.z=1.15;p.position.y=.28;g.add(p)},
 shirt(g){add(g,RB(.5,.62,.2,.06),M.blue,0,.36,0);for(const s of[-1,1]){const a=add(g,RB(.2,.34,.19,.06),M.blue,s*.31,.51,0);a.rotation.z=s*.55}add(g,RB(.1,.26,.22,.02),M.sun,0,.5,.01)},
 box(g){add(g,RB(.6,.46,.5,.03),M.orange,0,.23,0);add(g,RB(.1,.47,.51,.01),M.cream,0,.235,0)},
 shelf(g){for(const x of[-.36,.36])add(g,RB(.06,.9,.3,.02),M.brown,x,.45,0);for(const y of[.05,.45,.86])add(g,RB(.74,.06,.3,.02),M.brown,0,y,0);for(const[x,y,m]of[[-.2,.6,M.red],[-.08,.6,M.blue],[.05,.6,M.lime],[.1,.2,M.pink],[.22,.2,M.sun]])add(g,RB(.1,.26,.2,.02),m,x,y,0)},
 cake(g){add(g,cyl(.4,.4,.28),M.cream,0,.14,0);add(g,cyl(.41,.41,.08),M.pink,0,.29,0);for(const a of[0,2.1,4.2]){add(g,cyl(.025,.025,.2,8),M.blue,Math.cos(a)*.2,.42,Math.sin(a)*.2);add(g,ball(.04),M.orange,Math.cos(a)*.2,.55,Math.sin(a)*.2)}},
 boat(g){const h=add(g,RB(.95,.26,.4,.12),M.red,0,.15,0);add(g,cyl(.025,.025,.85,8),M.brown,0,.65,0);const s=add(g,cyl(.001,.42,.62,3),M.white,.02,.75,0);s.scale.z=.08;s.rotation.y=.5},
 cow(g){add(g,RB(.8,.42,.42,.14),M.white,0,.52,0);add(g,RB(.3,.24,.43,.08),M.ink,-.1,.58,.005);add(g,RB(.34,.34,.32,.1),M.white,.5,.76,0);add(g,RB(.16,.2,.3,.07),M.pink,.64,.69,0);for(const z of[-.1,.1]){add(g,ball(.035),M.ink,.66,.85,z);add(g,cyl(.001,.04,.14,6),M.cream,.46,.98,z)}legs(g,M.ink,.28,.13,.34)},
 boy:person(M.blue,M.brown),girl:person(M.red,M.sun),mum:person(M.lime,M.ink),teacher:person(M.orange,M.steel)};
function bot(p){const b=new THREE.Group();p.add(b);add(b,RB(.5,.44,.42,.16),M.white,0,.62,0);add(b,RB(.4,.24,.1,.09),M.ink,0,.63,.18);for(const s of[-1,1]){const e=add(b,ball(.045),M.eye,s*.09,.64,.225);e.scale.y=1.5;add(b,ball(.08),M.pink,s*.31,.36,.04)}add(b,RB(.32,.28,.27,.12),M.pink,0,.28,0);add(b,cyl(.015,.015,.18),M.ink,0,.9,0);add(b,ball(.055),M.sun,0,1,0);return b}
const obj=(p,n,x,y,z,s=1)=>{const g=new THREE.Group();O[n](g);g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);return g};
const sky=[];for(let i=0;i<12;i++){const g=new THREE.Group(),n=3+i%3;for(let j=0;j<n;j++){const s=add(g,ball(.5),M.cloud,(j-n/2)*.62,Math.sin(j*2+i)*.12,Math.cos(j*3+i)*.2);s.castShadow=s.receiveShadow=false;s.scale.setScalar(.75+((i*7+j*5)%6)/8)}sky.push(g);g.position.set(-19+i*3.4,(i%2?2.4:-3.6)+((i*1.9)%2.6),-9-((i*3.7)%7));sc.add(g)}
const act=new THREE.Group();sc.add(act);
let labels=[],S=null,t0=0,run=false,key='',last=null;
const label=(txt,c,x,y,z,o={})=>{const e=document.createElement('span');e.textContent=txt;e.className=c;box.append(e);const l={e,p:new THREE.Vector3(x,y,z),dy:-50,on:0,...o};labels.push(l);return l};
const cl=v=>Math.min(1,Math.max(0,v)),ease=v=>{v=cl(v);return v*v*(3-2*v)},back=v=>{v=cl(v)-1;return 1+2.2*v*v*v+1.2*v*v};
const ROLE={s:M.sun,v:M.pink,h:M.pink,n:M.pink,o:M.white,p:M.glass,t:M.lime,q:M.orange,x:M.cream,e:M.cream};

// ---- Wortzug: Jedes Satzglied ist ein Waggon. Mehrere Wörter eines Satzglieds sitzen auf demselben Fahrgestell. ----
// Alle Teile des Prädikats (don't + play) sind rosa. In Fragen steht es geteilt, bleibt aber an der Farbe erkennbar.
function train(s){
 const tk=s.t,B=[],PR=/[hvn]/;tk.forEach((k,i)=>{B[i]=(k.j||k.g)&&i?B[i-1]:k.r});
 const same=i=>i>0&&!tk[i].solo&&!!(tk[i].j||tk[i].g||PR.test(tk[i].r)&&PR.test(B[i-1]));
 const W=tk.map(k=>k.j||k.r==='e'?Math.max(.4,k.w.length*.2+.2):Math.max(.66,k.w.length*.215+.34));let x=0;const X=tk.map((k,i)=>{if(i)x+=same(i)?0:.24;const c=x+W[i]/2;x+=W[i];return c}),len=Math.max(x,3);
 const off=x/2,old=last&&last.kind==='train'?last.pos:{},pos={},col=s.bad?'bad':s.mood==='past'?'past':'now';
 island(act,0,1.05,col,(len/2+.75)/1.05,false);for(const z of[-.24,.24])add(act,RB(1,.05,.06,.02),M.steel,0,.02,z).scale.x=len+.7;
 // Nur Wagen, die ihre Reihenfolge ändern, heben ab. Der Rest rückt auf der Schiene nach.
 const sh=tk.filter(k=>old[k.id]!=null),W8=k=>k.j?.5:k.r==='h'||k.r==='t'?.9:1,best=[];sh.forEach((k,i)=>{let b=[W8(k),[k.id]];for(let j=0;j<i;j++)if(old[sh[j].id]<old[k.id]&&best[j][0]+W8(k)>b[0])b=[best[j][0]+W8(k),[...best[j][1],k.id]];best.push(b)});
 const stay=new Set(best.reduce((a,b)=>b[0]>a[0]?b:a,[0,[]])[1]);
 const cars=tk.map((k,i)=>{const g=new THREE.Group(),w=Math.round(W[i]*50)/50,m=k.bad?M.steel:k.j?M.orange:ROLE[B[i]]||M.white,to=X[i]-off,from=old[k.id];act.add(g);
  add(g,RB(w,.6,.62,.09),m,0,.46,0);add(g,RB(w,.1,.5,.02),M.ink,0,.14,0);const a0=same(i),z0=i+1<tk.length&&same(i+1),wx=a0&&z0?[]:!a0&&!z0?(w>.8?[-w/2+.2,w/2-.2]:[0]):a0?[w/2-.2]:[-w/2+.2];for(const a of wx)for(const z of[-.24,.24]){const q=add(g,cyl(.11,.11,.07),M.ink,a,.12,z);q.rotation.x=Math.PI/2}
  pos[k.id]=to;const l=label(k.w,'wag',0,.46,.33,{fit:.36}),c=s.cap&&s.cap[k.r]?label(s.cap[k.r],'yr',0,-.12,1.05,{on:.5}):null;return{g,to,from,l,c,k,i,moved:from!=null&&!stay.has(k.id)}});
 let nn=0;for(const c of cars)if(c.from==null)c.d=.5*(Object.keys(old).length?1:0)+.09*nn++;
 const gone=last&&last.kind==='train'?last.cars.filter(c=>pos[c.k.id]==null).map(c=>{act.add(c.g);return c.g}):[];
 const half=len/2+.5;
 return{kind:'train',pos,cars,l:-half,r:half,y0:s.cap?-.75:-.5,y1:1.35,yaw:.06,el:.2,dur:1.9,pose(t){
  gone.forEach(g=>{g.position.y=t*4;g.visible=t<.5&&!calm});
  for(const c of cars){let x=c.to,y=0,z=0;if(c.from!=null){const u=ease((t-.15)/.95);x=c.from+(c.to-c.from)*u;if(c.moved){y=Math.sin(Math.PI*u)*(c.k.j?1.15:.85)}}else{const u=back((t-c.d)/.5);y=(1-u)*3.2;c.g.visible=t>c.d}
   c.g.position.set(x,y,z);c.g.rotation.z=c.k.bad?(t>.9?.09+Math.sin(Math.min(t,1.8)*22)*.05*cl(1.8-t):0):0;c.l.p.set(x,.46+y,.33);c.l.on=c.from==null?c.d+.12:0;if(c.c)c.c.p.x=x}}}}

const nowGate=(p,x)=>{const g=island(p,x,1.1),k=add(g,tor(.86,.09),M.sun,.2,.9,-.3);k.rotation.y=.9;return g};
// ---- Vergangenheit: eine Insel ohne Verbindung zu „jetzt“ ----
function past(s){const x=-2.9,g=island(act,x,.95,s.bad?'bad':'past'),h=nowGate(act,2.7),o=s.o?obj(g,s.o,-.05,0,.2,.95):0;if(s.o2)obj(g,s.o2,.5,0,.4,.8);const b=bot(h);b.position.set(.35,0,.5);
 const line=add(act,cyl(.022,.022,8),M.white,-.1,-.55,1.5);line.rotation.z=Math.PI/2;for(const a of[x,2.7])add(act,ball(.08),M.white,a,-.55,1.5);
 label(s.when,'yr',x,-.72,1.5,{dy:0,on:.4});label(s.now,'now',2.7,-.72,1.5,{dy:0});if(s.tag)label(s.tag,'tag',x,1.7,0,{on:.9});
 return{l:-4.1,r:4,y0:-1.5,y1:1.8,yaw:.22,el:.26,dur:1.6,pose(t){const u=back(t/.9);g.position.y=-5*(1-u)}}}
// ---- Gewohnheit: dasselbe passiert immer wieder ----
function routine(s){const n=s.days.length,gs=s.days.map((d,i)=>{const x=(i-(n-1)/2)*1.95,g=island(act,x,.72,s.bad?'bad':'now',1,false),o=obj(g,s.o,0,0,.1,.82);label(d,'yr',x,-.42,.85,{dy:0,on:.1+i*.15});return{g,o,i}});
 if(s.tag)label(s.tag,'tag',0,1.55,0,{on:2.2});const w=n*1.95/2+.1;
 return{l:-w,r:w,y0:-.85,y1:1.5,yaw:.12,el:.28,dur:3.2,pose(t){for(const k of gs){k.g.position.y=-4*(1-back((t-k.i*.12)/.6));const u=cl((t-1-k.i*.38)/.45);k.o.position.y=Math.sin(Math.PI*u)*.5}}}}
// ---- Dinge: Gruppen auf Inseln; hi = genau dieses, own = gehört zu ----
function things(s){const n=s.g.length,step=2.7,gs=s.g.map((k,i)=>{const x=(i-(n-1)/2)*step,c=k.n||1,wide=c>1||k.own,g=island(act,x,1.02,s.bad?'bad':s.mood==='past'?'past':'now',wide?1.18:1,false),d={i,g,o:[]};
  const P=k.own?[[.45,.15]]:c===1?[[0,.1]]:c===2?[[-.45,.12],[.45,.12]]:c===3?[[-.62,.3],[.02,-.15],[.62,.3]]:[[-.6,.42],[.12,.42],[.72,.2],[-.4,-.32],[.32,-.36]].slice(0,c);
  P.forEach(([a,z],j)=>{const nm=Array.isArray(k.o)?k.o[j%k.o.length]:k.o;d.o.push(obj(g,nm,a,0,z,c>3?.66:c>1?.76:.95));if(k.hi===j+1||k.hi===true){const q=add(g,tor(.44,.05),M.sun,a,.03,z);q.rotation.x=Math.PI/2}});
  if(k.own){obj(g,k.own,-.62,0,.15,1);const q=add(g,geo('arc',()=>new THREE.TorusGeometry(.5,.04,10,40,Math.PI)),M.sun,-.08,.98,.12);q.scale.y=.55}
  if(k.l)label(k.l,'tag',x,-.36,1.1,{dy:0,on:.35+i*.3});return d});
 const w=(n-1)*step/2+1.4;return{l:-w,r:w,y0:-.95,y1:1.4,yaw:.1,el:.3,dur:1.2+n*.3,pose(t){for(const d of gs){d.g.position.y=-4*(1-back((t-d.i*.3)/.65));d.o.forEach((o,j)=>o.visible=t>d.i*.3+.2+j*.12)}}}}
// ---- Schranke: can / can't / must / needn't ----
function gate(s){const no=s.is==='cant',may=s.is==='neednt';island(act,0,1.1,s.bad?'bad':'now',3.1,false);
 const goal=obj(act,s.o||'ball',2.5,0,.1,.95);add(act,cyl(.07,.07,1),M.ink,.35,.5,-.7);const arm=new THREE.Group();arm.position.set(.35,.72,-.7);act.add(arm);for(let i=0;i<5;i++){add(arm,RB(.13,.13,.3,.03),i%2?M.white:M.red,0,0,.15+i*.3)}add(act,ball(.13),no?M.red:M.lime,.35,1.12,-.7);
 if(s.is==='must'||may)for(let i=0;i<4;i++){for(const q of[-1,1]){const c=add(act,RB(.36,.04,.09,.02),may?M.ghost:M.sun,-1+i*.85,.02,.1+q*.11);c.rotation.y=q*.75;c.castShadow=false}}
 if(s.is==='must'){add(act,cyl(.03,.03,.8,8),M.ink,-2.6,.4,-.45);const q=add(act,cyl(.27,.27,.06),M.sun,-2.6,.95,-.45);q.rotation.x=Math.PI/2;add(act,RB(.07,.22,.05,.02),M.ink,-2.6,1,-.41);add(act,ball(.04),M.ink,-2.6,.82,-.41)}
 const b=bot(act);label(s.tag,'tag',0,2.45,0,{on:.9});
 return{l:-3.4,r:3.4,y0:-.7,y1:2.4,yaw:.16,el:.3,dur:2.6,pose(t){const u=no?0:ease(t/.6);arm.rotation.x=-u*1.25;const m=no?ease((t-.3)/.9)*1.7:may?0:ease((t-(s.is==='must'?.35:.6))/1.5)*3.6;b.position.set(-2+m,(!no&&!may&&m>0&&m<3.6)?Math.abs(Math.sin(m*4))*.12:0,.15);b.rotation.y=no?(t>1.2?Math.sin(Math.min(t,2.2)*18)*.25*cl(2.2-t):.35):.35}}}
function start(){[['ball','dog'],['house'],['boy','girl'],['book'],['bike']].forEach(([a,b],i)=>{const g=island(act,(i-2)*2.7,.98,'now');obj(g,a,b?-.35:0,0,.25,.85);if(b)obj(g,b,.42,0,.3,.8)});return{l:-6.4,r:6.4,y0:-1,y1:1.1,yaw:.1,el:.24,dur:0,pose(){}}}
// ---- Startbildschirm: Jede Insel sitzt genau hinter ihrer Schaltfläche (cells = Mitte und Größe in Pixeln) ----
function classes(s){const fix=()=>{cam.position.set(0,3.4,15);cam.lookAt(0,0,0);cam.updateMatrixWorld()};size();fix();const w=box.clientWidth,h=box.clientHeight,ppu=h/2/Math.tan(Math.PI/12)/15.4;
 for(const c of s.cells){const v=new THREE.Vector3(c.x/w*2-1,1-c.y/h*2,.5).unproject(cam).sub(cam.position),k=-cam.position.z/v.z,g=new THREE.Group(),q=Math.min(c.w*.33,c.h*.36)/ppu;g.position.set(cam.position.x+v.x*k,cam.position.y+v.y*k,0);g.scale.setScalar(q);act.add(g);
  island(g,0,1,c.on?'now':'later',1,c.on);if(c.on)c.o.forEach((o,i)=>obj(g,o,(i-(c.o.length-1)/2)*.8,0,.25,.8))}
 return{l:0,r:0,y0:0,y1:0,yaw:0,el:0,dur:0,fix,pose(){}}}
const KIND={classes,train,past,routine,things,gate,start};

function camera(){if(S.fix)return S.fix();const w=box.clientWidth,h=box.clientHeight,head=Math.min(60,h*.3),asp=w/h,tan=Math.tan(Math.PI/12),hw=(S.r-S.l)/2+.2,hh=(S.y1-S.y0)/2,free=(h-head)/h,y=S.yaw,
 d=Math.max(hw*Math.cos(y)/(tan*asp)+hw*Math.sin(y)+.7,(hh/free)*1.08/tan+1),cx=(S.l+S.r)/2,cy=(S.y0+S.y1)/2+(head/2/h)*2*tan*d;
 cam.position.set(cx+Math.sin(y)*d*Math.cos(S.el),cy+d*Math.sin(S.el),Math.cos(y)*d*Math.cos(S.el));cam.lookAt(cx,cy,0);cam.updateMatrixWorld()}
const v3=new THREE.Vector3();
function frame(t){S.pose(t);r.render(sc,cam);const w=box.clientWidth,h=box.clientHeight;
 for(const l of labels){v3.copy(l.p).project(cam);let x=(v3.x+1)/2*w,y=(1-v3.y)/2*h;if(l.fit){const y1=y;v3.copy(l.p);v3.y+=1;v3.project(cam);l.e.style.fontSize=Math.max(11,(y1-(1-v3.y)/2*h)*l.fit)+'px'}
  else{const W=l.e.offsetWidth/2+4;x=Math.min(w-W,Math.max(W,x));if(l.dy===0)y=Math.min(y,h-l.e.offsetHeight-2)}
  l.e.style.opacity=t>=l.on?1:0;l.e.style.transform=`translate(${x}px,${y}px) translate(-50%,${l.dy}%)`}}
function size(){const w=box.clientWidth,h=box.clientHeight,k=w+'x'+h;if(w&&h&&k!==key){key=k;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}return w&&h}
function loop(){const t=(performance.now()-t0)/1000;if(size()){camera();frame(t)}if(t<S.dur+.1)requestAnimationFrame(loop);else run=false}
const ro=new ResizeObserver(()=>{if(S&&!run&&size()){camera();frame(99)}});ro.observe(box);
return{ok:true,busy:()=>run,show(s){last=S;labels.forEach(l=>l.e.remove());labels=[];act.clear();mood(s.bad?'bad':s.mood);S=KIND[s.k](s);sky.forEach(g=>g.visible=s.k!=='classes');
 t0=performance.now()-(calm||s.still?99e3:0);if(calm||s.still){if(size()){camera();frame(99)}}else if(!run){run=true;loop()}}}
})();
