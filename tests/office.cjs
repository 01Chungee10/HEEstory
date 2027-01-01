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
// 최초 추천 다섯 기록은 공개된 번호로 다시 찾을 수 있어야 한다.
const featuredTerms=[
 [
  "고인돌",
  "변한의 철",
  "금동 연가 7년명 여래 입상",
  "직지",
  "측우기"
 ],
 [
  "슴베찌르개",
  "세형 동검",
  "백제 금동 대향로",
  "상감 청자",
  "앙부일구"
 ],
 [
  "책화",
  "골품제",
  "신라 민정 문서",
  "향약",
  "농지 개혁법"
 ],
 [
  "광개토 대왕",
  "신라도",
  "벽란도",
  "통신사",
  "보빙사"
 ],
 [
  "공주 무령왕릉",
  "경주 불국사",
  "벽란도",
  "수원 화성",
  "부산 임시 수도"
 ],
 [
  "발해 문왕",
  "왕검성 함락",
  "태조 왕건",
  "정도전",
  "광무개혁"
 ],
 [
  "신라 민정 문서",
  "반달 돌칼",
  "전시과",
  "공법",
  "영정법"
 ],
 [
  "원효",
  "법흥왕",
  "의천",
  "지눌",
  "서학"
 ],
 [
  "신라 돌무지덧널무덤",
  "고인돌",
  "창원 다호리",
  "발해 정혜 공주 묘",
  "오페르트 도굴 사건"
 ],
 [
  "태조 왕건",
  "사출도",
  "법흥왕",
  "9주 5소경",
  "관찰사"
 ],
 [
  "묘청의 서경 천도 운동",
  "원종과 애노의 난",
  "만적의 난",
  "홍경래의 난",
  "암태도 소작 쟁의"
 ],
 [
  "서희",
  "살수 대첩",
  "삼별초 항쟁",
  "병자호란",
  "강화도 조약"
 ],
 [
  "전시과",
  "녹읍",
  "과전법",
  "직전법",
  "대동법"
 ],
 [
  "삼국유사",
  "삼국의 역사 편찬",
  "삼국사기",
  "조선왕조실록",
  "박은식"
 ],
 [
  "직지",
  "붓과 한자 사용",
  "임신서기석",
  "훈민정음 해례본",
  "한성순보"
 ],
 [
  "태종",
  "법흥왕",
  "신문왕",
  "광종",
  "정조"
 ],
 [
  "사헌부",
  "화백 회의",
  "발해 3성 6부",
  "중서문하성",
  "군국기무처"
 ],
 [
  "쓰시마섬 정벌",
  "백강 전투",
  "청해진",
  "통신사",
  "보빙사"
 ],
 [
  "직전법",
  "녹읍",
  "경정 전시과",
  "과전법",
  "대동법"
 ],
 [
  "향교",
  "고구려의 태학과 경당",
  "고려 국자감",
  "원산 학사",
  "민립 대학 설립 운동"
 ],
 [
  "자격루",
  "가락바퀴",
  "화통도감",
  "김정호",
  "경인선"
 ],
 [
  "환국",
  "6두품",
  "권문세족",
  "동인과 서인",
  "독립 협회"
 ],
 [
  "병자호란",
  "9서당 10정",
  "2군 6위",
  "훈련도감",
  "한국광복군"
 ],
 [
  "대동법",
  "신라 민정 문서",
  "전시과",
  "과전법",
  "공법"
 ],
 [
  "공명첩",
  "골품제",
  "6두품",
  "향·부곡·소",
  "조선의 중인"
 ],
 [
  "정약용",
  "갈돌과 갈판",
  "농사직설",
  "토지 조사 사업",
  "농지 개혁법"
 ],
 [
  "김홍도",
  "울주 반구대 암각화",
  "고구려 무용총",
  "허난설헌",
  "나운규"
 ],
 [
  "병인양요",
  "백강 전투",
  "삼별초 항쟁",
  "한산도 대첩",
  "인천 상륙 작전"
 ],
 [
  "강화도 조약",
  "서희",
  "통신사",
  "한미 상호 방위 조약",
  "한일 기본 조약"
 ],
 [
  "집강소",
  "원종과 애노의 난",
  "망이·망소이의 난",
  "임술 농민 봉기",
  "암태도 소작 쟁의"
 ],
 [
  "정미의병",
  "안시성 전투",
  "강감찬",
  "행주 대첩",
  "대한 광복회"
 ],
 [
  "방곡령",
  "변한의 철",
  "청해진",
  "벽란도",
  "송상"
 ],
 [
  "독립신문",
  "설총",
  "직지",
  "훈민정음 해례본",
  "조선어 학회"
 ],
 [
  "산미 증식 계획",
  "반달 돌칼",
  "공법",
  "이앙법",
  "방곡령"
 ],
 [
  "대한민국 임시 정부",
  "삼별초 항쟁",
  "행주 대첩",
  "신민회",
  "조선 건국 준비 위원회"
 ],
 [
  "신간회",
  "화랑도",
  "독립 협회",
  "좌우 합작 운동",
  "6월 민주 항쟁"
 ],
 [
  "조선어 학회",
  "임신서기석",
  "설총",
  "훈민정음 해례본",
  "한글 전용에 관한 법률"
 ],
 [
  "정전 협정",
  "황산벌 전투",
  "처인성 전투",
  "명량 해전",
  "한국광복군"
 ],
 [
  "6월 민주 항쟁",
  "화백 회의",
  "독립 협회",
  "신간회",
  "5·10 총선거"
 ],
 [
  "전태일",
  "공인",
  "화폐 정리 사업",
  "원산 총파업",
  "삼백 산업"
 ]
];
let length=0,points=0;
for(const [i,r] of trails.ranges.entries()){
 const m=inquiries[i],block=trails.blocks[m.ch];
 const chosen=trails.decode(m.featured);
 assert.equal(chosen.unit,i);
 assert.equal(terms[chosen.anchor][2],featuredTerms[i][0]);
 assert.deepEqual(chosen.cards.map(n=>terms[n][2]).sort(),featuredTerms[i].slice().sort());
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
run('oxStart');const old=office.get();assert.equal(old.unit,25);assert.equal(old.id,inquiries[25].featured);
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
