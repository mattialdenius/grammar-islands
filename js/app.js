// Bedienung. Es wird nichts gespeichert und nichts gesendet: Der Stand lebt nur in diesem Tab.
{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// Neue Klasse: Datei js/klasse6.js anlegen und in index.html einbinden. Sie erscheint dann automatisch.
const YEARS=['5','6','7','8','9','10'];let K=null;
let lang='de',topic=null,tab=0,step=0,slot=0,pick=[],lv=0,nr=0,ans=null,typed='',tiles=[],put=[],checked=false,tries=0,done=new Set();
const L=p=>Array.isArray(p)?p[lang==='de'?0:1]:p,D=(de,en)=>lang==='de'?de:en;
const LV=['easy','mid','hard'];

// ---- Wortzug lesen ----
function parse(str){const n={};return str.split(' ').map(x=>{const bad=x.endsWith('!')&&x!=='e:!';if(bad)x=x.slice(0,-1);let id;const h=x.indexOf('#');if(h>0){id=x.slice(h+1);x=x.slice(0,h)}
 const j=x[0]==='+',g=x[0]==='&',w=(j?x.slice(1):x.slice(2)).replace(/_/g,' '),r=j?'j':x[0];id=id||(r==='e'?'end':w.toLowerCase());if(n[id])id+='~'+(++n[id]);else n[id]=1;return{w,r,j,g,bad,id}})}
const text=t=>t.map((k,i)=>(i&&!k.j&&k.r!=='e'?' ':'')+k.w).join('');
function show(c,opt={}){const s={...c,...opt};s.mood=s.mood||topic?.mood||'now';
 if(s.k==='train'){if(typeof s.t==='string')s.t=parse(s.t);if(c.cap)s.cap=Object.fromEntries(Object.entries(c.cap).map(([k,v])=>[k,L(v)]))}
 for(const k of['tag','when','now'])if(s[k])s[k]=L(s[k]);if(s.days)s.days=s.days.map(L);
 $('#stage').setAttribute('aria-label',s.k==='train'?text(s.t):[s.tag,s.when,...(s.g||[]).map(x=>x.l)].filter(Boolean).join(', ')||'3D');World.show(s)}

const ICON={ok:'<path d="M11 20l6 6 11-13"/>',no:'<path d="M13 13l12 12M25 13L13 25"/>',half:'<path d="M19 9v12M19 28.5v.5"/>',i:'<path d="M19 18v9M19 11.5v.5"/>'};
const say=(h,p,c='i')=>`<div class="say ${c}" aria-live="polite"><svg viewBox="0 0 38 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[c]}</svg><div><b>${h}</b><p>${p}</p></div></div>`;
const btn=(cls,a,v,html,x='')=>`<button class="${cls}" data-a="${a}" data-v="${v}" ${x}>${html}</button>`;
// *Wort* = englisches Wort im deutschen Text
const rich=s=>esc(s).replace(/\*(.+?)\*/g,'<em lang="en">$1</em>');
const mark=s=>esc(s).replace(/\*(.+?)\*/g,'<span class="v">$1</span>');

// ---- Ansehen: Tempo bestimmen die SuS selbst, am Ende steht der Merksatz fürs Heft ----
function watch(){const n=topic.watch.length,s=topic.watch[step];
 const nav=`<div class="row">${step?btn('chip','step',step-1,D('Zurück','Back')):''}${s?btn('chip','again','',D('Noch einmal zeigen','Show again')):''}${step<n?btn('go','step',step+1,step<n-1?D('Weiter','Next'):D('Zum Merksatz','Go to the rule')):btn('go','tab',1,D('Jetzt selbst testen','Now try it'))}</div>`;
 const dots=`<div class="dots" role="img" aria-label="${step+1} / ${n+1}">${Array.from({length:n+1},(_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`;
 if(!s)return dots+`<div class="rule"><h2>${D('Merke dir das und schreibe es in dein Heft:','Remember this and write it in your exercise book:')}</h2><ul>${topic.rule[lang==='de'?0:1].map(x=>`<li>${rich(x)}</li>`).join('')}</ul><div>${topic.rule[2].map(x=>`<p class="ex">${esc(x)}</p>`).join('')}</div></div>`+nav;
 return dots+(s.s?`<p class="sent">${mark(s.s)}</p>`:'')+say(rich(L(s.h)),rich(L(s.p)))+nav}
const sceneWatch=(o)=>show((topic.watch[step]||topic.watch[topic.watch.length-1]).c,step>=topic.watch.length?{still:true}:o);

// ---- Testen: Wörter tauschen und sehen, was passiert ----
const val=i=>{const o=topic.slots[i][pick[i]];return Array.isArray(o)?o[1]:o};
const res=()=>topic.f(...topic.slots.map((_,i)=>val(i)));
const isKind=i=>topic.kind===i||Array.isArray(topic.kind)&&topic.kind.includes(i);
function tryIt(){const r=res();
 const pill=(i,t,glue)=>btn((isKind(i)?'kind':'')+(glue?' glue':''),'slot',i,esc(t),`aria-pressed="${slot===i}"`);
 let html='',prev='';topic.slots.forEach((_,i)=>{if(isKind(i))html+=pill(i,L(topic.slots[i][pick[i]]))});
 const kinds=html;html='';r.p.split(/(\{[^}]+\})/).forEach(x=>{const m=/^\{(\d)(?:\|(.*))?\}$/.exec(x);if(m){html+=pill(+m[1],m[2]??val(+m[1]),/\}$/.test(prev))}else if(x.trim())html+=`<span>${esc(x.trim())}</span>`;prev=x});
 const opts=topic.slots[slot].map((o,i)=>btn('chip','opt',i,o==='–'?D('ohne','nothing'):rich(L(o)),`aria-pressed="${pick[slot]===i}"`)).join('');
 return (kinds?`<div class="sent words">${kinds}</div>`:'')+`<div class="sent words">${html}</div><p>${D('Tippe auf ein Feld und wähle etwas anderes aus.','Tap a box and choose something new.')}</p><div class="row">${opts}</div>`+say(r.ok?D('Das passt.','That fits.'):r.part?HALF():D('Das passt noch nicht.','That doesn’t fit yet.'),rich(L(r.m)),r.ok?'ok':r.part?'half':'no')}

// ---- Üben: drei Stufen, Was/Wie getrennt, sofortige Rückmeldung ----
// Fünferrunden aus einem gemischten Stapel: Erst wenn alle Aufgaben dran waren, kommt eine wieder.
GI.round=5;GI.mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let set=[],deck={};
function round(){const pool=topic[LV[lv]],k=K.id+topic.id+lv;let d=deck[k]||[];if(!d.length)d=GI.mix(pool.slice());set=d.slice(0,GI.round);deck[k]=d.slice(GI.round);nr=0}
const task=()=>set[nr];
const {check,norm}=PRUEFEN,HALF=()=>D('Fast richtig!','Nearly right!');
// Übungssatz: „Vortext || Wortzug mit § als Lücke || Nachtext“
const cut=q=>{const a=q.q.split('||').map(x=>x.trim()),i=a.findIndex(x=>x.includes('§'));return{pre:a.slice(0,i).join(' '),t:a[i],post:a.slice(i+1).join(' ')}};
const fill=(q,w,bad)=>parse(cut(q).t).map(k=>k.w==='§'?{...k,w:w||'?',id:'gap',bad}:k);
function load(){tries=0;ans=null;typed='';checked=false;put=[];tiles=[];const q=task();if(q.w){const t=parse(q.w).filter(k=>k.r!=='e');tiles=t.map((k,i)=>({...k,id:'k'+i}));if(q.d)tiles.push({w:q.d,r:'x',id:'kd'});
 // feste Mischung, nie die Lösung
 const n=tiles.length,o=tiles.slice();tiles=o.map((_,i)=>o[(i*(n%2?2:3)+1+nr)%n]);if(new Set(tiles).size<n)tiles=o.slice().reverse()}}
// null = noch keine Antwort, sonst {r:'ok'|'typo'|'part'|'no', why, best}
function verdict(){const q=task();if(q.o){if(ans==null)return null;if(ans===q.i)return{r:'ok',best:q.o[q.i]};if(q.full)return{r:'no'};const v=check(q.o[ans],[q.o[q.i]],q.b,topic.form);return v.r==='typo'&&topic.form==='plural'&&q.b?{...v,r:'part',why:'plural'}:v.r==='part'?v:{r:'no'}}
 if(!checked)return null;
 if(q.w){const s=norm(put.map(i=>tiles[i].w).join(' ')),k=norm(parse(q.w).filter(k=>k.r!=='e').map(k=>k.w).join(' '));return{r:s===k||alts(q).some(a=>norm(a)===s)?'ok':'no'}}
 const post=cut(q).post,base=/^\((?:not )?([a-z ]+)\)$/.exec(post)?.[1]||'';return check(typed,q.a,topic.form==='poss'||/[A-Z]/.test(post)?post.replace(/[()]/g,''):base,topic.form)}
const good=v=>v&&(v.r==='ok'||v.r==='typo');
const solved=(q,v)=>{if(q.full)return text(parse(q.o[q.i]));if(q.w)return text(orderTokens(q));const c=cut(q);return[c.pre,text(fill(q,v?.best||(q.o?q.o[q.i]:q.a[0]))).replace(/ ’/g,'’')].filter(Boolean).join(' ')};
// Fertiger Satz: Die Wörter kuppeln sich zu Waggons je Satzglied (auch bei der zweiten richtigen Reihenfolge).
// Die Zeitangabe darf in Aussagesätzen auch vorn stehen.
function alts(q){const t=parse(q.w),e=t.pop(),l=t[t.length-1];return(q.alt||[]).concat(e.w==='.'&&l.r==='t'?[text([l,...t.slice(0,-1)])]:[])}
function orderTokens(q){const t=parse(q.w),e=t.pop();let k=t.map((x,i)=>({...x,id:'k'+i}));if(put.length===k.length&&checked){const o=put.map(i=>tiles[i]);k=o.map((x,i)=>({...k.find(y=>y.id===x.id),w:i?x.w.replace(/^(On|In|Every) /,m=>m.toLowerCase()):x.w[0].toUpperCase()+x.w.slice(1)}));k=k.map((x,i)=>i&&/^(My|We) ?/.test(x.w)&&k[0].r==='t'?{...x,w:x.w.replace(/^M/,'m').replace(/^W/,'w')}:x)}return[...k,e]}
function why(v,q){const e=`*${v.best}*`,E=v.best;const m={
 irr:[`Du hast erkannt, dass es vorbei ist. Aber *${v.base}* ist unregelmäßig. Hier hängst du kein *ed* an.`,`You know that it is finished. But ${v.base} is irregular. Don’t add ed here.`],
 aux:[`*${v.aux}* ist richtig. Danach steht das Verb in der Grundform.`,`${v.aux} is right. After it, use the basic form of the verb.`],
 plural:['Du hast erkannt, dass es mehrere sind. Nur die Endung stimmt noch nicht.','You know that it is more than one. Only the ending is not right yet.'],
 third:['Du hast an das *s* gedacht. Nur die Endung stimmt noch nicht ganz.','You remembered the s. Only the ending is not right yet.'],
 apo:topic.form==='poss'?['Du hast an das *s* gedacht. Es fehlt nur der Apostroph davor.','You remembered the s. Only the apostrophe is missing.']:['Deine Idee stimmt. Es fehlt nur der Apostroph.','Your idea is right. Only the apostrophe is missing.'],
 dbl:['Deine Idee stimmt. Achte auf den doppelten Buchstaben.','Your idea is right. Look at the double letter.'],
 sp:['Deine Idee stimmt. Es ist nur ein kleiner Schreibfehler.','Your idea is right. It is only a small spelling mistake.']}[v.why];
 return L(v.r==='typo'?[`${m[0]} Richtig geschrieben: ${e}.`,`${m[1]} The right spelling: ${E}.`]:m)}
// Beim Schreiben: Nach dem zweiten Versuch steht die Lösung da, damit niemand festhängt.
const help=q=>q.a&&tries>1?' '+D(`Die Lösung ist *${q.a[0]}*. Schreibe sie jetzt selbst.`,`The answer is ${q.a[0]}. Now write it.`):'';
function scenePrac(){const q=task(),v=verdict();
 if(q.w)return show({k:'train',t:good(v)?orderTokens(q):put.map(i=>({...tiles[i],r:'x',solo:true})),bad:v?.r==='no'});
 if(q.full)return show({k:'train',t:ans==null?[]:parse(q.o[ans]),bad:v?.r==='no'});
 if(good(v))return show(q.c||{k:'train',t:fill(q,v.best)});
 // „Fast richtig“: Der Himmel behält seine Farbe, nur der eine Waggon steht schief.
 show({k:'train',t:v?fill(q,q.o?q.o[ans]:typed.trim(),true):fill(q,'?'),bad:v?.r==='no'})}
function practise(){const q=task(),V=verdict(),v=V?good(V):null,last=nr===set.length-1;let what,how,body='';
 if(q.w){what=D('Baue den richtigen Satz.','Make the right sentence.');how=(q.d?D('Tippe die Wörter in der richtigen Reihenfolge an. Ein Wort bleibt übrig.','Tap the words in the right order. You don’t need one word.'):D('Tippe die Wörter in der richtigen Reihenfolge an.','Tap the words in the right order.'));
  body=`<div class="slot">${put.map((i,n)=>btn('big','unput',n,esc(tiles[i].w),v?'disabled style="opacity:1"':'')).join('')||'&nbsp;'}</div>`+(v?'':`<div class="row">${tiles.map((t,i)=>btn('big'+(put.includes(i)?' used':''),'put',i,esc(t.w),put.includes(i)?'disabled':'')).join('')}</div>`)}
 else{const g=v?V.best:q.o&&ans!=null?q.o[ans]:'____',c=q.full?null:cut(q),s=q.full?'':[esc(c.pre),esc(text(fill(q,'§'))).replace('§',`<span class="v">${esc(g)}</span>`),esc(c.post)].filter(Boolean).join(' ');
  if(q.o){what=q.full?D('Finde den richtigen Satz.','Find the right sentence.'):D('Wähle das passende Wort.','Choose the right word.');how=D('Lies den ganzen Satz. Tippe dann auf eine Antwort.','Read the sentence. Then tap an answer.');
   body=(q.full?'':`<p class="sent">${s}</p>`)+`<div class="row">${q.o.map((o,i)=>btn('big','ans',i,q.full?esc(text(parse(o))):o==='–'?D('ohne','nothing'):esc(o),`aria-pressed="${ans===i}" ${v?'disabled':''}`)).join('')}</div>`}
  else{what=D('Ergänze den Satz.','Complete the sentence.');how=q.cue?D('Der Hinweis hilft dir: ','This helps you: ')+`<b>${rich(L(q.cue))}</b>`:D('Schreibe das Wort aus der Klammer in der richtigen Form.','Write the word in brackets in the right form.');
   if(/ \/ /.test(c.post))how=D('Schreibe das passende Wort aus der Klammer.','Write the right word from the brackets.');
   body=`<p class="sent">${s}</p>${v?'':`<form class="row"><input id="in" value="${esc(typed)}" aria-label="${D('Deine Antwort','Your answer')}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">${btn('go','check','',D('Prüfen','Check'))}</form>`}`}}
 const fb=v==null?'':V.r==='ok'?say(D('Richtig!','Right!'),esc(solved(q,V)),'ok'):V.r==='typo'?say(HALF(),rich(why(V,q)),'half'):V.r==='part'?say(HALF(),rich(why(V,q)+help(q)),'half'):say(D('Noch nicht. Versuch es noch einmal.','Not yet. Try again.'),rich(L(q.tip||topic.tip)+help(q)),'no');
 const act=v?(last?btn('chip','more','',D('Weitere Aufgaben','More tasks'))+(lv<2?btn('go','lv',lv+1,D('Nächste Stufe','Next level')):btn('go','menu','',D('Fertig – neues Thema wählen','Finished – choose a new topic'))):btn('go','next','',D('Nächste Aufgabe','Next task'))):q.w&&put.length?btn('go','check','',D('Prüfen','Check')):'';
 return `<div class="top lvl"><div class="row">${[D('Leicht','Easy'),D('Mittel','Medium'),D('Schwer','Hard')].map((x,i)=>btn('chip','lv',i,x,`aria-pressed="${lv===i}"`)).join('')}</div><div class="dots" role="img" aria-label="${D('Aufgabe','Task')} ${nr+1} / ${set.length}">${set.map((_,i)=>`<i class="${i<nr||i===nr&&v?'on':i===nr?'cur':''}"></i>`).join('')}</div></div>
 <div class="do"><p><b>${D('Was:','What:')}</b> ${what}</p><p><b>${D('Wie:','How:')}</b> ${how}</p></div>${body}${fb}${act?`<div class="row">${act}</div>`:''}`}

// ---- Übersicht ----
const CHECK='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="OK"><path d="M4 11l4 4 8-10"/></svg>';
const menu=()=>K.units.map(u=>`<section class="unit"><h2>Unit ${u.n}</h2>${u.topics.map(t=>btn(t.mood||'','open',t.id,`<span>${rich(L(t.t))}</span>${done.has(K.id+t.id)?CHECK:''}`)).join('')}</section>`).join('');

// ---- Startbildschirm ----
const home=()=>YEARS.map(y=>{const c=GI.classes.find(c=>c.id===y);return btn('year','class',y,`<span>${D('Klasse','Class')} ${y}</span>${c?'':`<small>${D('kommt später','coming later')}</small>`}`,c?'':'disabled')}).join('');
function homeScene(o){const s=$('#stage').getBoundingClientRect();World.show({k:'classes',mood:'now',still:true,cells:[...document.querySelectorAll('.year')].map(b=>{const r=b.getBoundingClientRect(),c=GI.classes.find(c=>c.id===b.dataset.v);return{x:r.left-s.left+r.width/2,y:r.top-s.top+r.height*.42,w:r.width,h:r.height,on:!!c,o:c?.o||[]}})});$('#stage').setAttribute('aria-label',D('Schwebende Inseln','Floating islands'))}

const VIEW=[watch,tryIt,practise];
function render(){const f=document.activeElement?.dataset;document.documentElement.lang=lang;document.body.className=(topic?'':K?'menu':'start')+(document.body.classList.contains('kb')?' kb':'');
 const lg=`<div class="cap lang" role="group" aria-label="Sprache / Language">${['de','en'].map(l=>btn('','lang',l,l.toUpperCase(),`aria-pressed="${lang===l}" aria-label="${l==='de'?'Deutsch':'English'}"`)).join('')}</div>`;
 $('#head').className=topic?'t':'';
 $('#head').innerHTML=topic?`<div class="cap">${btn('','menu','',D('Themen','Topics'))}</div><h1>${rich(L(topic.t))}</h1><nav class="cap tabs" role="tablist">${[D('Ansehen','Watch'),D('Testen','Try it'),D('Üben','Practise')].map((x,i)=>btn('','tab',i,x,`role="tab" aria-selected="${tab===i}"`)).join('')}</nav>${lg}`
  :K?`<div class="cap">${btn('','home','',D('Klassen','Classes'))}</div><h1>${L(K.name)}: ${D('Wähle ein Thema','Choose a topic')}</h1>${lg}`:`<img src="icon.png" alt="Grammar Islands" width="76" height="76"><h1>${D('In welcher Klasse bist du?','Which class are you in?')}</h1>${lg}`;
 $('#panel').innerHTML=topic?VIEW[tab]():K?menu():home();
 if(f?.a)document.querySelector(`[data-a="${f.a}"][data-v="${f.v}"]`)?.focus({preventScroll:true})}
function scene(o){if(!K)homeScene();else if(!topic)World.show({k:'start',mood:'now',still:true});else[()=>sceneWatch(o),()=>show(res().c,o),scenePrac][tab]()}
const go=()=>{render();scene()};
function open(cls,id){clearTimeout(wait);K=GI.classes.find(c=>c.id===cls)||null;topic=K?.units.flatMap(u=>u.topics).find(t=>t.id===id)||null;tab=step=lv=nr=slot=0;if(topic){pick=topic.st.slice();slot=0;round();load()}go()}
// Jedes Thema hat eine eigene Adresse (#k5-g8), z. B. für einen QR-Code auf dem Arbeitsblatt.
let wait=0;const nav=(c,v='')=>{clearTimeout(wait);location.hash=c?'k'+c+(v?'-'+v:''):'start';wait=setTimeout(()=>{if((K?.id||'')!==c||(topic?.id||'')!==v)open(c,v)},80)};
const ACT={
 lang(v){lang=v;render();scene({still:true})},open(v){nav(K.id,v)},menu(){nav(K.id)},home(){nav('')},class(v){nav(v)},
 tab(v){tab=+v;if(tab===0)step=0;go()},step(v){step=+v;go()},again(){scene()},slot(v){slot=+v;render()},opt(v){pick[slot]=+v;go()},
 lv(v){lv=+v;round();load();go()},more(){round();load();go()},next(){nr++;load();go()},ans(v){ans=+v;mark3();go()},put(v){put.push(+v);checked=false;go()},unput(v){put.splice(+v,1);checked=false;go()},check(){typed=$('#in')?$('#in').value:typed;if($('#in')&&!typed.trim())return;checked=true;tries++;$('#in')?.blur();mark3();go()}};
function mark3(){if(good(verdict())&&lv===2&&nr===set.length-1)done.add(K.id+topic.id)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){e.preventDefault();ACT[b.dataset.a](b.dataset.v)}});
document.addEventListener('submit',e=>{e.preventDefault()});
document.addEventListener('input',e=>{if(e.target.id==='in'){typed=e.target.value;checked=false}});
const route=()=>{const m=/^#k(\d+)(?:-(g\d+))?$/.exec(location.hash);open(m?m[1]:'',m?.[2]||'')};
// Beim Drehen des iPads die Inseln neu hinter die Schaltflächen setzen
let turn=0;const ro=new ResizeObserver(()=>{clearTimeout(turn);turn=setTimeout(()=>{if(!K)homeScene()},60)});ro.observe($('#stage'));
addEventListener('hashchange',route);

// ---- Kein Zoom: Zwei-Finger-Geste und Doppeltipp ----
for(const n of['gesturestart','gesturechange','gestureend'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('touchstart',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(e.target.id!=='in')e.preventDefault()});
// ---- Bildschirmtastatur: Die App passt sich an den sichtbaren Bereich an ----
const vv=window.visualViewport;function fit(){const h=vv?vv.height:innerHeight;document.body.style.setProperty('--h',h+'px');document.body.classList.toggle('kb',h<450&&document.activeElement?.id==='in');scrollTo(0,0)}
vv?.addEventListener('resize',fit);vv?.addEventListener('scroll',()=>scrollTo(0,0));addEventListener('resize',fit);document.addEventListener('focusin',()=>setTimeout(fit,50));document.addEventListener('focusout',()=>setTimeout(fit,50));
fit();route();
}
