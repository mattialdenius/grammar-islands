// Prüft selbst geschriebene und ausgewählte Antworten.
// Ergebnis: ok = richtig · typo = nur ein Schreibfehler (zählt als gelöst) · part = Grundidee stimmt, Form noch nicht · no = falsch
{
const IRR={be:'was were been',become:'became',begin:'began begun',break:'broke broken',bring:'brought',build:'built',buy:'bought',catch:'caught',choose:'chose chosen',come:'came',cost:'cost',cut:'cut',do:'did done',draw:'drew drawn',drink:'drank drunk',drive:'drove driven',eat:'ate eaten',fall:'fell fallen',feed:'fed',feel:'felt',fight:'fought',find:'found',fly:'flew flown',forget:'forgot forgotten',get:'got gotten',give:'gave given',go:'went gone',grow:'grew grown',have:'had',hear:'heard',hide:'hid hidden',hit:'hit',hold:'held',hurt:'hurt',keep:'kept',know:'knew known',leave:'left',lend:'lent',lose:'lost',make:'made',mean:'meant',meet:'met',pay:'paid',put:'put',read:'read',ride:'rode ridden',ring:'rang rung',run:'ran',say:'said',see:'saw seen',sell:'sold',send:'sent',shoot:'shot',show:'showed shown',sing:'sang sung',sit:'sat',sleep:'slept',speak:'spoke spoken',spend:'spent',stand:'stood',steal:'stole stolen',swim:'swam swum',take:'took taken',teach:'taught',tell:'told',think:'thought',throw:'threw thrown',understand:'understood',wake:'woke woken',wear:'wore worn',win:'won',write:'wrote written'};
// Echte Wörter sind nie „nur vertippt“: his statt her ist ein Grammatikfehler.
const REAL=new Set(('a an the i you he she it we they me him her us them my your his its our their hers ours theirs am is are was were be been do does did done has have had can must will would could should not no yes this that these those there here '+'don\'t doesn\'t didn\'t isn\'t aren\'t wasn\'t weren\'t can\'t mustn\'t needn\'t won\'t').split(' '));
const forms=b=>{const r=new Set([b]),e=b.replace(/e$/,''),y=/[^aeiou]y$/.test(b)?b.slice(0,-1):null,irr=IRR[b],dbl=/^[^aeiou]*[aeiou][bdgklmnprt]$/.test(b)?b+b.slice(-1):null;
 if(irr)irr.split(' ').forEach(x=>r.add(x));else r.add(dbl?dbl+'ed':y?y+'ied':e+'ed');
 r.add(y?y+'ies':/(s|x|ch|sh|o)$/.test(b)?b+'es':b==='have'?'has':b+'s');r.add((dbl||(/ee$/.test(b)?b:e))+'ing');return r};
const norm=s=>s.toLowerCase().replace(/[’`´‘']/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ').trim();
// Abstand: vertauschte Nachbarn, fehlende, falsche oder doppelte Buchstaben zählen je 1
function dist(a,b){const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){const c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]}
const undouble=s=>s.replace(/([a-z])\1/g,'$1');
// typed: Antwort · list: richtige Lösungen · base: Grundform · form: past | third | plural | poss
function check(typed,list,base='',form=''){
 const n=norm(typed),L=list.map(norm);base=norm(base);
 const hit=L.indexOf(n);if(hit>=0)return{r:'ok',best:list[hit]};
 const e=L[0],best=list[0],real=new Set([...REAL,...(base?forms(base):[])]),no={r:'no',best};
 if(!n)return no;
 const bare=x=>x.replace(/'/g,''),ap=L.findIndex(x=>bare(x)===bare(n));
 if(ap>=0)return{r:form==='poss'?'part':'typo',why:'apo',best:list[ap]};
 // richtige Verneinung, aber Verb nicht in der Grundform: didn't went
 if(base&&/n't /.test(e)){const a=n.replace(/^(do|does|did) not /,"$1n't ").split(' ');if(a.length===2&&a[0]===e.split(' ')[0]&&a[1]!==base&&(forms(base).has(a[1])||a[1].startsWith(base)&&/(s|ed)$/.test(a[1])))return{r:'part',why:'aux',best,aux:e.split(' ')[0]}}
 const stem=base.replace(/[ey]$/,'').replace(/f$/,'');
 if(form==='past'&&IRR[base]&&n!==e&&/e?d$/.test(n)&&(n.startsWith(stem)||n.startsWith(e)))return{r:'part',why:'irr',best,base};
 if(form==='plural'&&/s$/.test(e)&&/s$/.test(n)&&n!==base&&n.startsWith(stem))return dist(n,e)===1&&!/(ss|xs|fs|ys|s's)$|[^e]s$/.test(n)?{r:'typo',why:'sp',best}:{r:'part',why:'plural',best};
 if(form==='third'&&/s$/.test(e)&&/s$/.test(n)&&n!==base&&n.startsWith(stem))return{r:'part',why:'third',best};
 // Schreibfehler: großzügig, aber nur wenn kein anderes echtes Wort daraus wird
 for(let i=0;i<L.length;i++){const a=n.split(' '),b=L[i].split(' ');
  if(a.length===b.length){if(a.some((x,j)=>x!==b[j]&&real.has(x)))continue}else if(n.replace(/ /g,'')!==L[i].replace(/ /g,''))continue;
  const d=dist(n,L[i]),len=L[i].length;if(undouble(n)===undouble(L[i])&&d<=2&&len>2)return{r:'typo',why:'dbl',best:list[i]};
  if(d<=(len>=8?2:len>=4?1:0)||len===3&&d===1&&n.length===3&&[...n].sort().join()===[...L[i]].sort().join())return{r:'typo',why:'sp',best:list[i]}}
 return no}
window.PRUEFEN={check,norm};
}
