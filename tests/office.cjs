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
const N=500000000000,day=86400000;
let now=Date.now(); Date.now=()=>now;
assert.equal(inquiries.length,40);
assert.equal(new Set(inquiries.map(t=>t.mode)).size,9);
assert.equal(new Set(terms.map(t=>t[2])).size,400);
assert.equal(new Set(terms.map(t=>t[3])).size,400);
assert.equal(new Set(inquiries.map(t=>t.title)).size,40);
assert.equal(new Set(inquiries.map(t=>t.video)).size,40);
assert.equal(trails.limit,N);
assert.equal(trails.ranges[0].left,0);
assert.equal(trails.ranges.at(-1).right,N);
const log=new Set();
function testID(id){
 const r=trails.decode(id);
 assert.equal(r.id,id);
 assert.equal(new Set(r.cards.map(i=>terms[i][0])).size,5);
 assert.equal(inquiries[r.unit].ch,terms[r.anchor][0]);
 assert(r.cards.includes(r.anchor));
 const signature=r.unit+'-'+r.cards.join(',');
 assert(!log.has(signature),signature);
 log.add(signature);
}
for(let k of ['','0','01e3','-10','7.5','20,00','+1','NaN','500000000001'])assert(!trails.parse(k));
assert.equal(trails.parse('500,000,000,000').id,N);
testID(1);testID(N);
for(let n=1;n<=100000;n++)testID(n*4999999);
let length=0,points=0;
for(const [i,r] of trails.ranges.entries()){
 const m=inquiries[i],block=trails.blocks[m.ch];
 assert.equal(r.left,length);
 assert(r.width>0&&r.width<=block.size);
 length=r.right;
 assert.equal(m.points.length,3);points+=m.points.length;
 assert.equal(m.test.length,3);assert.equal(new Set(m.test[1].split('/')).size,3);
 assert.equal(m.video.length,11);
 for(const a of trails.groups[m.ch])for(const sample of [0,.42,.999999999999]){
  const entry=trails.decode(trails.pick(i,a,sample));
  assert.equal(entry.unit,i);assert.equal(entry.anchor,a);
 }
}
assert.equal(points,120);
console.log('capacity',trails.capacity,'sample',log.size,'first and last',trails.decode(1),trails.decode(N));
for(let i=0;i<400;i++){
 let t=office.task('t'+i);
 assert.equal(new Set(t.choices).size,3);
 assert(t.choices.includes(i));
}
const check=()=>assert(!/undefined|NaN|\[object Object\]/.test(dlg.innerHTML),dlg.innerHTML.slice(0,120));
function run(command){menu(command);check()}
function solveField(r){
 const m=inquiries[r.unit],t=m.items;
 const choose=j=>run('oxPick:'+j);
 switch(m.mode){
 case '지도':case '연표':case '관계':case '대조':t.forEach((_,j)=>choose(j));break;
 case '복원':choose(1);choose(0);break;
 case '협상':t.forEach(()=>choose(0));break;
 case '판정':r.order.forEach(k=>choose(+t[k][1]));break;
 case '장부':t.forEach((x,j)=>{for(let n=0;n<+x[1]*(r.unit===23?3:r.unit===25?2:1);n++)run('oxPlus:'+j)});break;
 case '실험':choose(r.unit===14?1:0);choose(2);break
 }
 if(r.stage==='field')run('oxCheck');
 assert.equal(r.stage,'clue',m.title)
}
function clearDrill(r,review=false){
 let count=0;
 while(r.stage==='clue'||(review&&office.data().deck)){
  const t=r.test;
  if(t.hidden)run(review?'oxUnmaskReview':'oxUnmask');
  if(t.answer==null)run((review?'oxRecall:':'oxAnswer:')+(t.unit?0:t.index));
  run(review?'oxReviewNext':'oxNext');
  assert(++count<=10);
 }
}
for(const p of papers)for(let i=0;i<50;i++){
 const test=createTest(p.id);
 assert(inquiries[office.fromExam(test,i)])
}
run('oxHome');run('oxUnits');run('oxCodes');run('oxStats');
run('oxStart');const old=office.get();assert.equal(old.unit,25);
run('oxPlus:0');run('oxWho:1');assert(!office.get());run('oxWho:0');run('oxResume');assert.equal(office.get().totals[0],1);
run('oxReset');run('oxTip');solveField(old);
const first=old.test;
run('oxAnswer:'+first.choices.find(x=>x!==first.index));
run('oxNext');clearDrill(old);
assert.equal(office.data().book[first.key].first,false);
assert.equal(old.recovered,5);
run('oxSort:'+old.archive.find(x=>x!==old.anchor));run('oxSort:'+old.anchor);run('oxVerdict:1');run('oxVerdict:0');
assert.equal(office.data().book.u25.first,false);
run('oxReview');clearDrill(office.data().deck,true);
assert.equal(office.data().book.u25.step,1);assert.equal(office.data().book.u25.delayTotal,0);
now+=day;
run('oxReview');assert(office.data().deck.test.apply);
clearDrill(office.data().deck,true);
assert.equal(office.data().book.u25.transfer,true);assert.equal(office.data().book.u25.delayRight,1);
assert.equal(office.data().book.u25.step,2);
const records={};
trails.observe(records,'k',true,false,now);
trails.observe(records,'k',true,true,now+10);
assert.equal(records.k.step,1);assert.equal(records.k.delayTotal,0);
for(let stage of [2,3,4]){
 const at=records.k.due;
 trails.observe(records,'k',true,true,at);
 assert.equal(records.k.step,stage);assert.equal(records.k.due-at,[0,1,3,7,21][stage]*day);
}
assert.equal(records.k.delayRight,3);
run('oxWho:1');
for(let i=0;i<40;i++){
 run('oxUnit:'+i);let r=office.get();assert.equal(r.unit,i);
 solveField(r);clearDrill(r);assert.equal(r.stage,'sort');
 run('oxSort:'+r.anchor);assert.equal(r.stage,'end');run('oxVerdict:0');
 assert(!office.get());assert.equal(office.data().seen[i],1)
}
assert.equal(office.data().rounds,40);assert.equal(office.data().history.length,12);
assert.equal(office.due().length,0);assert.equal(Object.keys(journal().solved).length,0);
now+=day;for(let j=0;j<8;j++){run('oxReview');clearDrill(office.data().deck,true)}
assert.equal(Object.values(office.data().book).filter(x=>x.transfer).length,40);
assert.equal(office.data().rounds,40);
console.log('PASS 40 field cases, 40 transfer checks, 400 terms, all 9 modes, every anchor boundary, retries, hints, resume, two profiles, spaced recall.')
`,ctx);
