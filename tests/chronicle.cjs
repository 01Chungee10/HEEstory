const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
let elements={},storage={};
class Element{
 constructor(){this.style={};this.classList={add(){},remove(){},toggle(){}}}
 close(){this.open=false}
 showModal(){this.open=true}
 focus(){}
 querySelector(sel){return elements[sel]??=new Element()}
 querySelectorAll(){return []}
 addEventListener(){}
 setAttribute(){}
 appendChild(){}
 scrollIntoView(){}
}
const doc={createElement:()=>new Element(),getElementById:k=>elements[k]??=new Element(),addEventListener(){}};
const ctx={console,assert,Date,Math,document:doc,window:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},location:{hash:''},matchMedia:()=>({matches:true}),setTimeout(){},clearTimeout(){},setInterval(){}};
vm.createContext(ctx);
const dir=__dirname+'/../';
for(let [,name] of fs.readFileSync(dir+'index.html','utf8').matchAll(/<script src="([^"]+)"/g))vm.runInContext(fs.readFileSync(dir+name,'utf8'),ctx)
vm.runInContext(String.raw`
let now=Date.now(),day=86400000;Date.now=()=>now;
const C=chronicle,all=C.items,indices=new Set(all.map(x=>x.id));
const check=()=>assert.ok(!/undefined|NaN|Invalid Date/.test(dlg.innerHTML),dlg.innerHTML.slice(0,100));
assert.equal(C.total,5000);assert.equal(C.extra,14);assert.equal(all.length,5014);
assert.equal(C.periods.length,12);
assert.equal(new Set(C.years.map(x=>x.date)).size,1221);
assert.deepEqual(C.ordered.filter(x=>x.dated),C.years);
assert.ok(C.years.every((x,i)=>!i||x.date>=C.years[i-1].date));
assert.equal(new Set(C.ordered.map(x=>x.pos)).size,5014);
assert.ok(C.ordered.every((x,i)=>C.ordered[x.pos]===x&&all[x.id]===x));
assert.deepEqual(C.periods.flat(),C.ordered);
for(const x of C.years){
 if(x.month&&x.month!==99)assert.ok(x.month>0&&x.month<=12);
 if(x.day&&x.day!==99)assert.ok(x.day>0&&x.day<=31);
 assert.ok(!/99월|99일|undefined/.test(C.date(x)));
}
const lookup=key=>C.years.find(x=>x.ref===key);
assert.ok(lookup('th_1894_05_03_0010').pos<all[225].pos&&all[225].pos<lookup('th_1894_05_10_0010').pos);
assert.ok(lookup('th_1894_06_24_0010').pos<all[226].pos&&all[226].pos<lookup('th_1894_06_29_0010').pos);
assert.match(C.date(all[262]),/1919년 4월 11일/);
const extraEvents=C.years.filter(x=>x.archive),existing=all.filter(x=>!x.archive);
assert.equal(extraEvents.length,4672);
assert.equal(new Set(extraEvents.map(x=>x.ref)).size,4672);
assert.equal(new Set(all.map(x=>x.title.replace(/[^가-힣a-z0-9]/gi,''))).size,5014);
assert.equal(extraEvents.filter(x=>x.ref.startsWith('th_')).length,4172);
assert.equal(C.years.filter(x=>x.unit).length,3404);
assert.equal(C.years.filter(x=>x.unit&&x.refs.length).length,2274);
assert.equal(examWordIndex.flat().filter(v=>v.length).length,1235);
assert.equal(examWordIndex.flat().length,1250);
assert.equal(new Set(C.years.map(x=>x.id)).size,5000);
assert.equal(new Set(all.filter(x=>x.unit).map(x=>x.unit)).size,39);
for(let k of ['title','hook','why'])assert.equal(new Set(existing.map(x=>x[k])).size,existing.length);
assert.equal(C.questions.length,1250);assert.equal(C.byQuestion.size,1120);
assert.equal(C.questions.filter(x=>x.i===0&&x.ch===0).length,papers.length);
assert.equal(C.years.filter(x=>x.refs.length).length,2676);
for(let l of [0,1])assert.deepEqual(C.periods.map((_,ch)=>C.questions.filter(q=>q.ch===ch&&q.p.level===l).length),l?[14,16,62,52,61,56,67,72,99,116,29,56]:[11,11,56,34,52,40,62,56,82,84,24,38]);
for(const x of all){
 if(x.unit)assert.ok(x.stamp[1]>0&&x.stamp[2]&&inquiries[x.unit-1].video.length===11);
 for(const [pid,i,w,h]of x.refs){
  const p=papers.find(t=>t.id===pid);
  assert.ok(p&&p.points[i]&&w.length>1&&typeof h==='boolean');
  assert.ok(C.forQuestion(pid,i).some(v=>v.item===x&&v.word===w));
 }
}
for(let i=1;i<=40;i++){menu('ctUnit:'+i);check()}
for(let i=0;i<12;i++){menu('ctPeriod:'+i);check();menu('ctDist:'+i);check()}
for(const p of papers){
 menu('ctPaper:'+papers.indexOf(p));check();
 for(let i=0;i<50;i++){menu('ctQuestion:'+(papers.indexOf(p)*50+i));check();assert.ok(dlg.innerHTML.includes(p.id+'/explanation#q'+(i+1)+'"'))}
 s.last[s.player]={paper:p.id,title:p.id};
 for(let i=0;i<50;i++){menu('ctExam:'+i);check();assert.match(dlg.innerHTML,/ctPlay:/)}
}
s.last[s.player]=null;menu('ctHome');check();
function solve(x,error=false,reverse=false){
 const click=i=>{menu('ctPick:'+i);check()};
 menu('ctPlay:'+x.id);check();const r=journal().chronicle.pending[x.id];
 assert.equal(r.reverse,reverse);
 for(const q of [r.first,r.last]){
  assert.ok(q.includes(x.id)&&q.length===3&&new Set(q).size===3);
  assert.ok(q.every(i=>indices.has(i)))
 }
 if(x.archive){
  const [a,b]=r.bounds.map(i=>all[i]);
  assert.ok(a.date<x.date&&x.date<b.date);
  assert.ok(r.first.filter(i=>i!==x.id).every(i=>all[i].date<a.date||all[i].date>b.date));
  assert.equal(all[r.compare].date===x.date,r.same);
  assert.ok(r.last.filter(i=>i!==x.id).every(i=>Math.abs(all[i].date-x.date)>Math.abs(all[r.compare].date-x.date)));
 }
 if(error){click(r.first.find(i=>i!==x.id));assert.equal(r.stage,0);assert.ok(r.miss.includes(0))}
 click(x.id);
 if(x.dated){
  assert.equal(r.order.length,3);assert.ok(r.order.includes(x.id));
  assert.ok(r.order.every((v,i)=>!i||all[v].date>all[r.order[i-1]].date));
  assert.deepEqual([...r.order].sort(),[...r.tiles].sort());
  assert.notDeepEqual(r.order,r.tiles);
  if(error){click(r.order[2]);assert.equal(r.picked.length,0)}
  for(let i of r.order)click(i)
 }else assert.equal(r.order.length,0);
 if(error)click(r.last.find(i=>i!==x.id));click(x.id);
 assert.ok(!journal().chronicle.pending[x.id]);assert.ok(journal().chronicle.book[x.id]);
 assert.ok(dlg.innerHTML.includes(x.title));
 if(x.archive)assert.ok(dlg.innerHTML.includes(x.ref)&&dlg.innerHTML.includes('data.go.kr'));
 else assert.ok(dlg.innerHTML.includes(x.why));
 assert.equal(dlg.innerHTML.includes('youtube.com/watch?v='),!!x.unit);
 assert.equal(dlg.innerHTML.includes('ctPeers'),x.dated&&C.years.filter(y=>y.date===x.date).length>1)
}
for(const x of extraEvents){
 solve(x,x.id%2===1);solve(x,false,true);
 delete journal().chronicle.book[x.id]
}
menu('ctWho:1');menu('ctWho:0');
existing.forEach(x=>solve(x,x.id%5===0));assert.equal(C.due().length,Math.ceil(existing.length/5));
for(let x of C.due())solve(x,false,true);
assert.equal(C.due().length,0);now+=day;assert.equal(C.due().length,existing.length);
existing.forEach(x=>solve(x,false,x.id%5!==0));assert.equal(C.due().length,0);
const z=trails.summary(journal().chronicle.book);assert.equal(z.right,existing.length);assert.equal(z.delayed,existing.length);
menu('ctWho:1');assert.equal(C.next().id,0);menu('ctPlay:139');menu('ctPick:139');
const old=JSON.stringify(s);s=JSON.parse(old);menu('ctHome');menu('ctPlay:139');
assert.equal(journal().chronicle.pending[139].stage,1);assert.equal(Object.keys(journal().chronicle.book).length,0);
menu('ctWho:0');assert.equal(Object.keys(journal().chronicle.book).length,existing.length);
assert.equal(C.drills.length,47);assert.equal(C.drills.filter(d=>d.outside).length,27);
assert.equal(new Set(C.drills.map(d=>d.pid+'/'+d.no)).size,47);
menu('ctPractice');check();let seenPositions=new Set();
for(let k=0;k<50;k++){
 let x=all[101];menu('ctPlay:'+x.id);const r=journal().chronicle.pending[x.id];
 seenPositions.add(r.order.indexOf(x.id));delete journal().chronicle.pending[x.id]
}
assert.equal(seenPositions.size,3);
for(const d of C.drills){
 const p=papers.find(p=>p.id===d.pid);assert.ok(p&&p.points[d.no-1]);
 const dates=d.chain.map(f=>f.date);
 assert.ok(dates.every((v,i)=>typeof v==='number'&&(!i||v>dates[i-1]||(v===dates[i-1]&&d.chain[i].when&&d.chain[i-1].when))),d.title);
 if(d.outside)for(let f of d.outside)assert.ok(f.date<dates[0]||f.date>dates[2]||f.when&&f.date===dates[2],d.title);
 s.last[s.player]={paper:p.id,title:p.id};menu('ctExam:'+(d.no-1));assert.ok(dlg.innerHTML.includes('ctDrill:'+d.id+'"'));
 menu('ctDrill:'+d.id);check();menu('ctTry:1');assert.equal(journal().chronicle.trial.miss,true);
 menu('ctTry:0');if(!d.outside)for(let i=1;i<d.chain.length;i++)menu('ctTry:'+i);
 check();assert.ok(dlg.innerHTML.includes(d.why)&&dlg.innerHTML.includes('/explanation#q'+d.no+'"'));
 assert.equal(journal().chronicle.trial,null)
}
assert.equal(Object.keys(journal().chronicle.drills).length,47);
location.hash='#year-1894';C.routeHash();assert.equal((dlg.innerHTML.match(/id="ctLine/g)||[]).length,24);
location.hash='#challenge-81-30';C.routeHash();assert.ok(dlg.innerHTML.includes('전주 화약'));
location.hash='#chronicle';C.routeHash();check();
for(const x of C.ordered)trails.observe(journal().chronicle.book,x.id,true,'evidence',now);
save();assert.ok(localStorage.getItem(key).length<1900000);
menu('ctHome');assert.ok(dlg.innerHTML.includes('5,000 / 5,000'));
console.log('PASS 27 interval exercises and 20 ordered sequences. Each is linked from the matching exam feedback and returns the source URL.');
console.log('PASS all 5,000 dated events, 14 backgrounds, 40 lecture pages, 1250 exam routes, chronological checks, feedback, delayed recall and separate user saves.');
`,ctx)
