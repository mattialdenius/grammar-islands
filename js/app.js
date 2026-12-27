// Bedienung. Es wird nichts gespeichert und nichts gesendet: Der Stand lebt nur in diesem Tab.
{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const K=GI.classes[0],ALL=K.units.flatMap(u=>u.topics.map(t=>Object.assign(t,{unit:u.n})));
let lang='de',topic=null,tab=0,step=0,slot=0,pick=[],lv=0,nr=0,ans=null,typed='',tiles=[],put=[],checked=false,done=new Set();
const L=p=>Array.isArray(p)?p[lang==='de'?0:1]:p,D=(de,en)=>lang==='de'?de:en;
const LV=['easy','mid','hard'];

// ---- Wortzug lesen ----
function parse(str){const n={};return str.split(' ').map(x=>{const bad=x.endsWith('!')&&x!=='e:!';if(bad)x=x.slice(0,-1);let id;const h=x.indexOf('#');if(h>0){id=x.slice(h+1);x=x.slice(0,h)}
 const j=x[0]==='+',w=(j?x.slice(1):x.slice(2)).replace(/_/g,' '),r=j?'j':x[0];id=id||(r==='e'?'end':w.toLowerCase());if(n[id])id+='~'+(++n[id]);else n[id]=1;return{w,r,j,bad,id}})}
const text=t=>t.map((k,i)=>(i&&!k.j&&k.r!=='e'?' ':'')+k.w).join('');
function show(c,opt={}){const s={...c,...opt};s.mood=s.mood||topic?.mood||'now';
 if(s.k==='train'){if(typeof s.t==='string')s.t=parse(s.t);if(c.cap)s.cap=Object.fromEntries(Object.entries(c.cap).map(([k,v])=>[k,L(v)]))}
 for(const k of['tag','when','now'])if(s[k])s[k]=L(s[k]);if(s.days)s.days=s.days.map(L);
 $('#stage').setAttribute('aria-label',s.k==='train'?text(s.t):[s.tag,s.when,...(s.g||[]).map(x=>x.l)].filter(Boolean).join(', ')||'3D');World.show(s)}

const ICON={ok:'<path d="M11 20l6 6 11-13"/>',no:'<path d="M13 13l12 12M25 13L13 25"/>',i:'<path d="M19 18v9M19 11.5v.5"/>'};
const say=(h,p,c='i')=>`<div class="say" aria-live="polite"><svg viewBox="0 0 38 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[c]}</svg><div><b>${h}</b><p>${p}</p></div></div>`;
const btn=(cls,a,v,html,x='')=>`<button class="${cls}" data-a="${a}" data-v="${v}" ${x}>${html}</button>`;
const mark=s=>esc(s).replace(/\*(.+?)\*/g,'<span class="v">$1</span>');

// ---- Ansehen: Tempo bestimmen die SuS selbst, am Ende steht der Merksatz fürs Heft ----
function watch(){const n=topic.watch.length,s=topic.watch[step];
 const nav=`<div class="row">${step?btn('chip','step',step-1,D('Zurück','Back')):''}${s?btn('chip','again','',D('Noch einmal zeigen','Show again')):''}${step<n?btn('go','step',step+1,step<n-1?D('Weiter','Next'):D('Zum Merksatz','Go to the rule')):btn('go','tab',1,D('Jetzt selbst testen','Now try it'))}</div>`;
 const dots=`<div class="dots" role="img" aria-label="${step+1} / ${n+1}">${Array.from({length:n+1},(_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`;
 if(!s)return dots+`<div class="rule"><h2>${D('Merke dir das und schreibe es in dein Heft:','Remember this and write it in your exercise book:')}</h2><ul>${topic.rule[lang==='de'?0:1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div>${topic.rule[2].map(x=>`<p class="ex">${esc(x)}</p>`).join('')}</div></div>`+nav;
 return dots+(s.s?`<p class="sent">${mark(s.s)}</p>`:'')+say(esc(L(s.h)),esc(L(s.p)))+nav}
const sceneWatch=(o)=>show((topic.watch[step]||topic.watch[topic.watch.length-1]).c,step>=topic.watch.length?{still:true}:o);

// ---- Testen: Wörter tauschen und sehen, was passiert ----
const val=i=>{const o=topic.slots[i][pick[i]];return Array.isArray(o)?o[1]:o};
const res=()=>topic.f(...topic.slots.map((_,i)=>val(i)));
const isKind=i=>topic.kind===i||Array.isArray(topic.kind)&&topic.kind.includes(i);
function tryIt(){const r=res();
 const pill=(i,t,glue)=>btn((isKind(i)?'kind':'')+(glue?' glue':''),'slot',i,esc(t),`aria-pressed="${slot===i}"`);
 let html='',prev='';topic.slots.forEach((_,i)=>{if(isKind(i))html+=pill(i,L(topic.slots[i][pick[i]]))});
 const kinds=html;html='';r.p.split(/(\{[^}]+\})/).forEach(x=>{const m=/^\{(\d)(?:\|(.*))?\}$/.exec(x);if(m){html+=pill(+m[1],m[2]??val(+m[1]),/\}$/.test(prev))}else if(x.trim())html+=`<span>${esc(x.trim())}</span>`;prev=x});
 const opts=topic.slots[slot].map((o,i)=>btn('chip','opt',i,o==='–'?D('ohne','nothing'):esc(L(o)),`aria-pressed="${pick[slot]===i}"`)).join('');
 return (kinds?`<div class="sent words">${kinds}</div>`:'')+`<div class="sent words">${html}</div><p>${D('Tippe auf ein Feld und wähle etwas anderes aus.','Tap a box and choose something new.')}</p><div class="row">${opts}</div>`+say(r.ok?D('Das passt.','That fits.'):D('Das passt noch nicht.','That doesn’t fit yet.'),esc(L(r.m)),r.ok?'ok':'no')}

// ---- Üben: drei Stufen, Was/Wie getrennt, sofortige Rückmeldung ----
const task=()=>topic[LV[lv]][nr];
const norm=s=>s.toLowerCase().replace(/[’`´‘']/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ').trim();
function load(){ans=null;typed='';checked=false;put=[];tiles=[];const q=task();if(q.w){const t=parse(q.w).filter(k=>k.r!=='e');tiles=t.map((k,i)=>({...k,id:'k'+i}));if(q.d)tiles.push({w:q.d,r:'x',id:'kd'});
 // feste Mischung, nie die Lösung
 const n=tiles.length,o=tiles.slice();tiles=o.map((_,i)=>o[(i*(n%2?2:3)+1+nr)%n]);if(new Set(tiles).size<n)tiles=o.slice().reverse()}}
function verdict(){const q=task();if(q.o)return ans==null?null:ans===q.i;if(!checked)return null;
 if(q.w){const s=norm(put.map(i=>tiles[i].w).join(' ')),k=norm(parse(q.w).filter(k=>k.r!=='e').map(k=>k.w).join(' '));return s===k||(q.alt||[]).some(a=>norm(a)===s)}
 return q.a.some(a=>norm(a)===norm(typed))}
const solved=q=>q.o?q.q.replace('___',q.o[q.i]):q.w?text(parse(q.w)):q.q.replace('___',q.a[0]).replace(/ \([^)]*\)$/,'').replace(/ ’/g,'’');
function sentTokens(s,q){ // Lösungssatz als Wortzug: Lücke hervorgehoben, Rest in Blöcken
 const gap=q.o?q.o[q.i]:q.a[0],[a,b]=q.q.replace(/ \([^)]*\)$/,'').split('___'),pre=a.split(/[.!?] /).pop().trim(),m=/^(.*?)([.!?])(?=\s|$)/.exec(b)||[0,b,'.'],out=[];
 if(!a.trim()&&!b.trim()){const e=gap.slice(-1);return gap.slice(0,-1).split(/ (?=on|in|to|pizza|football)/).map((w,i)=>({w,r:i?'x':'v',id:'a'+i})).concat({w:e,r:'e',id:'end'})}
 if(pre)out.push({w:pre,r:'x',id:'a'});out.push({w:gap,r:'v',id:'g'});if(m[1].trim())out.push({w:m[1].trim(),r:'x',id:'b'});out.push({w:m[2],r:'e',id:'end'});return out}
function scenePrac(){const q=task(),v=verdict();
 if(q.w){const e=parse(q.w).pop();const t=put.map((i,n)=>({...tiles[i],bad:false}));return show({k:'train',t:t.concat(v?[e]:[]),bad:v===false})}
 if(v)return show(q.c||{k:'train',t:sentTokens(solved(q),q)});
 if(v===false)return show({k:'train',t:sentTokens('',{...q,o:null,a:[q.o?q.o[ans]:typed.trim()||'?']}).map(k=>k.id==='g'?{...k,bad:true}:k),bad:true});
 show({k:'train',t:q.q==='___'?[]:sentTokens('',{...q,o:null,a:['?']})})}
function practise(){const q=task(),v=verdict(),set=topic[LV[lv]],last=nr===set.length-1;let what,how,body='';
 if(q.w){what=D('Baue den richtigen Satz.','Make the right sentence.');how=(q.d?D('Tippe die Wörter in der richtigen Reihenfolge an. Ein Wort bleibt übrig.','Tap the words in the right order. You don’t need one word.'):D('Tippe die Wörter in der richtigen Reihenfolge an.','Tap the words in the right order.'));
  body=`<div class="slot">${put.map((i,n)=>btn('big','unput',n,esc(tiles[i].w),v?'disabled style="opacity:1"':'')).join('')||'&nbsp;'}</div>`+(v?'':`<div class="row">${tiles.map((t,i)=>btn('big'+(put.includes(i)?' used':''),'put',i,esc(t.w),put.includes(i)?'disabled':'')).join('')}</div>`)}
 else{const g=v!=null&&(q.o||v)?(q.o?q.o[ans]:typed.trim()):'____',s=esc(q.q).replace('___',`<span class="v">${esc(g)}</span>`);
  if(q.o){what=q.q==='___'?D('Finde den richtigen Satz.','Find the right sentence.'):D('Wähle das passende Wort.','Choose the right word.');how=D('Lies den ganzen Satz. Tippe dann auf eine Antwort.','Read the sentence. Then tap an answer.');
   body=(q.q==='___'?'':`<p class="sent">${s}</p>`)+`<div class="row">${q.o.map((o,i)=>btn('big','ans',i,o==='–'?D('ohne','nothing'):esc(o),`aria-pressed="${ans===i}" ${v?'disabled':''}`)).join('')}</div>`}
  else{what=D('Ergänze den Satz.','Complete the sentence.');how=q.cue?D('Der Hinweis hilft dir: ','This helps you: ')+`<b>${L(q.cue)}</b>`:D('Schreibe das Wort aus der Klammer in der richtigen Form.','Write the word in brackets in the right form.');
   if(/ \/ /.test(q.q))how=D('Schreibe das passende Wort aus der Klammer.','Write the right word from the brackets.');
   body=`<p class="sent">${s}</p>${v?'':`<form class="row"><input id="in" value="${esc(typed)}" aria-label="${D('Deine Antwort','Your answer')}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">${btn('go','check','',D('Prüfen','Check'))}</form>`}`}}
 const fb=v==null?'':v?say(D('Richtig!','Right!'),esc(solved(q)),'ok'):say(D('Noch nicht. Versuch es noch einmal.','Not yet. Try again.'),esc(L(q.tip||topic.tip)),'no');
 const act=v?(last?(lv<2?btn('go','lv',lv+1,D('Nächste Stufe','Next level')):btn('go','menu','',D('Fertig – neues Thema wählen','Finished – choose a new topic'))):btn('go','next','',D('Nächste Aufgabe','Next task'))):q.w&&put.length?btn('go','check','',D('Prüfen','Check')):'';
 return `<div class="top lvl"><div class="row">${[D('Leicht','Easy'),D('Mittel','Medium'),D('Schwer','Hard')].map((x,i)=>btn('chip','lv',i,x,`aria-pressed="${lv===i}"`)).join('')}</div><div class="dots" role="img" aria-label="${D('Aufgabe','Task')} ${nr+1} / ${set.length}">${set.map((_,i)=>`<i class="${i<nr||i===nr&&v?'on':i===nr?'cur':''}"></i>`).join('')}</div></div>
 <div class="do"><p><b>${D('Was:','What:')}</b> ${what}</p><p><b>${D('Wie:','How:')}</b> ${how}</p></div>${body}${fb}${act}`}

// ---- Übersicht ----
const CHECK='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="OK"><path d="M4 11l4 4 8-10"/></svg>';
const menu=()=>K.units.map(u=>`<section class="unit"><h2>Unit ${u.n}</h2>${u.topics.map(t=>btn(t.mood||'','open',t.id,`<span>${esc(L(t.t))}</span>${done.has(t.id)?CHECK:''}`)).join('')}</section>`).join('');

const VIEW=[watch,tryIt,practise];
function render(){const f=document.activeElement?.dataset;document.documentElement.lang=lang;document.body.className=(topic?'':'menu')+(document.body.classList.contains('kb')?' kb':'');
 const lg=`<div class="cap lang" role="group" aria-label="Sprache / Language">${['de','en'].map(l=>btn('','lang',l,l.toUpperCase(),`aria-pressed="${lang===l}" aria-label="${l==='de'?'Deutsch':'English'}"`)).join('')}</div>`;
 $('#head').className=topic?'t':'';
 $('#head').innerHTML=topic?`<div class="cap">${btn('','menu','',D('Themen','Topics'))}</div><h1>${esc(L(topic.t))}</h1><nav class="cap tabs" role="tablist">${[D('Ansehen','Watch'),D('Testen','Try it'),D('Üben','Practise')].map((x,i)=>btn('','tab',i,x,`role="tab" aria-selected="${tab===i}"`)).join('')}</nav>${lg}`
  :`<h1>Grammar Islands · ${L(K.name)}</h1>${lg}`;
 $('#panel').innerHTML=topic?VIEW[tab]():menu();
 if(f?.a)document.querySelector(`[data-a="${f.a}"][data-v="${f.v}"]`)?.focus({preventScroll:true})}
function scene(o){if(!topic)World.show({k:'start',mood:'now',still:true});else[()=>sceneWatch(o),()=>show(res().c,o),scenePrac][tab]()}
const go=()=>{render();scene()};
function open(id){topic=ALL.find(t=>t.id===id)||null;tab=step=lv=nr=slot=0;if(topic){pick=topic.st.slice();slot=0;load()}go()}
// Jedes Thema hat eine eigene Adresse (#k5-g8), z. B. für einen QR-Code auf dem Arbeitsblatt.
const nav=v=>{location.hash='k'+K.id+(v?'-'+v:'');setTimeout(()=>{if((topic?.id||'')!==v)open(v)},80)};
const ACT={
 lang(v){lang=v;render();scene({still:true})},open(v){nav(v)},menu(){nav('')},
 tab(v){tab=+v;if(tab===0)step=0;go()},step(v){step=+v;go()},again(){scene()},slot(v){slot=+v;render()},opt(v){pick[slot]=+v;go()},
 lv(v){lv=+v;nr=0;load();go()},next(){nr++;load();go()},ans(v){ans=+v;mark3();go()},put(v){put.push(+v);checked=false;go()},unput(v){put.splice(+v,1);checked=false;go()},check(){typed=$('#in')?$('#in').value:typed;if($('#in')&&!typed.trim())return;checked=true;$('#in')?.blur();mark3();go()}};
function mark3(){if(verdict()&&lv===2&&nr===topic.hard.length-1)done.add(topic.id)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){e.preventDefault();ACT[b.dataset.a](b.dataset.v)}});
document.addEventListener('submit',e=>{e.preventDefault()});
document.addEventListener('input',e=>{if(e.target.id==='in'){typed=e.target.value;checked=false}});
const route=()=>{const m=/^#k(\d+)-(g\d+)$/.exec(location.hash);open(m&&m[1]===K.id?m[2]:'')};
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
