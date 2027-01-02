'use strict';
const chronicle=(()=>{
 const items=chronicleData.map(([date,ch,title,hook,why,stamp,refs],id)=>({
  id,date,ch,title,hook,why,stamp,refs,unit:stamp[0],dated:Number.isInteger(date)
 }));
 // The original 342 IDs are permanent. Order by historical time, never by the storage ID.
 const added=historyArchive.map(([date,ch,title,ref,raw,origin,stamp,refs],j)=>{
  const [,mm,dd]=raw.split('-'),cal=raw.endsWith('L1')?'윤':raw.endsWith('L0')?'음':'';
  return {id:j+items.length,date,ch,title,ref,raw,origin,archive:true,month:+mm,day:parseInt(dd),cal,stamp,refs,unit:stamp[0]||0,dated:true}
 });
 items.push(...added);
 const ranges={0:-3800,1:-3700,2:-3600,3:-3500,4:-3300,5:-3200,8:-91,9:-90,10:-89,11:-88,12:-87,13:-86,58:741,193:1798};
 // Core events keep their public numbers. MM00 indicates month-only precision.
 // Dates before 1896 use the lunar calendar. For a process, sort by its opening.
 const coreDate={
  17:1000,29:600,30:100,31:500,33:900,35:700,37:700,41:100,42:800,43:1000,47:700,55:500,65:300,68:200,71:600,76:900,
  95:1201,98:1222,113:601,117:1124,128:826,135:516,139:1200,146:726,149:902,150:408,157:400,158:700,159:1000,
  160:200,162:100,163:900,164:1100,169:312,171:100,173:1200,174:130,184:300,187:900,196:1200,201:1209,202:413,
  203:100,204:700,205:900,209:821,211:706,212:800,213:400,214:406,215:609,216:823,218:1001,220:1000,
  224:100,225:400,226:507,227:625,228:1100,232:211,233:407,234:702,235:1000,237:1029,238:817,239:918,
  241:223,243:822,245:1117,246:200,247:400,248:600,249:724,250:801,251:100,252:904,253:1026,254:829,255:1229,
  258:813,261:208,262:301,263:411,264:415,265:1100,267:800,268:600,269:1000,270:1000,273:425,275:611,276:610,
  277:215,278:527,279:100,280:1100,283:429,287:604,289:1010,293:1001,295:800,296:815,297:1200,298:320,
  301:403,302:400,303:510,304:717,305:815,306:900,307:1019,309:625,310:915,311:104,312:700,313:727,314:1000,
  316:315,317:419,318:800,319:516,320:100,321:603,324:707,325:1113,326:704,327:1227,328:1000,329:1026,330:1212,
  331:518,332:920,333:610,334:1000,335:900,336:1200,337:812,338:1100,339:1118,340:615,341:1004,342:400
 };
 const finer={225:'음력 4월 초',226:'음력 5월 7~8일경',227:'음력 6월 25일부터'};
 for(const x of items){
  const md=coreDate[x.id+1];if(!md||x.archive||!x.dated)continue;
  x.month=Math.floor(md/100);x.day=md%100||99;x.cal=x.date<1896?'음':''
 }
 const rank=x=>x.dated?x.date:ranges[x.id];
 const slot=x=>(x.month||0)*100+(x.cal==='윤'?40:0)+(x.day===99?0:x.day||0);
 const ordered=items.slice().sort((a,b)=>rank(a)-rank(b)||a.ch-b.ch||slot(a)-slot(b)||a.id-b.id);
 ordered.forEach((x,i)=>x.pos=i);
 const years=ordered.filter(x=>x.dated),core=years.filter(x=>!x.archive);
 const periods=chapters.map((_,ch)=>ordered.filter(x=>x.ch===ch));
 const yearIndex=new Map();
 years.forEach((x,i)=>{
  x.ypos=i;
  if(!yearIndex.has(x.date))yearIndex.set(x.date,[]);
  yearIndex.get(x.date).push(x)
 });
 const tie=x=>yearIndex.get(x.date)||[];
 const epoch=x=>!x.dated?x.date:(x.date<0?'기원전 '+Math.abs(x.date)+'년'+(x.date===-194?'경':''):x.date+'년');
 const precision=x=>finer[x.id+1]||(x.month&&x.month!==99?(x.cal==='윤'?'음력 윤':x.cal==='음'?'음력 ':'')+x.month+'월'+(x.day!==99?' '+x.day+'일':''):'');
 const date=x=>epoch(x)+(precision(x)?' '+precision(x):'');
 const countFmt=n=>n.toLocaleString('ko-KR');
 const sourceName=x=>x.ref.startsWith('th_')?'오늘의 역사':'고대사연표';
 const portal=x=>'https://www.data.go.kr/data/'+(x.ref.startsWith('th_')?'15053642':'15051036')+'/fileData.do';
 const credit=x=>'<div class="ctCredit">국사편찬위원회 · '+sourceName(x)+' · '+(x.ref.startsWith('th_')?'공공누리 4유형':'공공누리 1유형')+'</div>';
 const refPanel=x=>'<div class="ctPanel ctOrigin"><strong>'+date(x)+'</strong><p>'+x.title+'</p>'+credit(x)+
  '<small>'+x.ref+(x.origin?' · '+x.origin:'')+'</small>'+row(ext(portal(x),'연표 출처 ↗'),small('ctInfo','선정 기준'))+'</div>';
 const matchNote=['해설 제목','해설 본문','보기 설명'];
 const inputStats=[[693, 1824], [899, 2109], [1133, 2882], [972, 2427], [1391, 3469], [1394, 3461], [710, 1923], [1688, 4052], [1412, 3762], [1324, 4030], [888, 2796], [1428, 4534], [795, 2544], [907, 3152], [913, 3285], [1253, 4181], [850, 2954], [1041, 3749], [797, 1948], [724, 2760], [764, 2815], [1104, 3993], [559, 2169], [1353, 3091], [846, 3110], [1505, 3406], [791, 1959], [1391, 3912], [2225, 5662], [2280, 5994], [1799, 5110], [1308, 3241], [1005, 3987], [1040, 4276], [1178, 4675], [1569, 6286], [1010, 3764], [1268, 4636], [1700, 6519], [1795, 4665]];
 const wordFor=(p,i)=>examWordIndex[papers.indexOf(p)]?.[i]||[];
 const overallQ=examWordIndex.flat();
 const sourceInfo=()=>{
  const a=years.filter(x=>x.unit),b=years.filter(x=>x.refs.length),both=a.filter(x=>x.refs.length);
  const qa=matchNote.map((str,i)=>str+' '+overallQ.filter(r=>r[3]===i).length+'개').join(' · ');
  show('사건을 고른 기준',tabs('')+'<div class="ctPanel"><strong>연도가 있는 사건 5,000건</strong><p>핵심 수사 328건과 연표 기록 4,672건을 합쳤어. 생활과 전승 등 배경 14건과 도전 문제 수는 빼고 셌어.</p><p>한 해에 일어난 서로 다른 일은 각각 볼 수 있어. 월을 모르는 기록은 시대 안에서 해당 연도의 앞에 두었어. 여러 날에 걸친 사건은 시작 시점이나 대표 날짜를 썼어. 같은 해의 표시 순서만으로 선후를 판단하지 마.</p></div>'+
   '<div class="ctPanel"><strong>강의 자막과 기출의 공통어</strong><p>강의와 겹치는 사건 '+countFmt(a.length)+'건 · 기출 해설과 겹치는 사건 '+countFmt(b.length)+'건 · 양쪽 모두 '+countFmt(both.length)+'건 · 연표에서만 찾은 사건 '+countFmt(total-a.length-b.length+both.length)+'건</p><p>40강 자막 47,702구간을 약 25초씩 묶고 기출 해설 1,250개와 보기 설명 5,700개를 대조했어. 26강은 자동 자막을 썼어. 1강은 공부법 안내에 연결했어.</p><p>문항별 강의 검색 결과는 '+qa+'야. 공통어를 찾지 못한 '+overallQ.filter(r=>!r.length).length+'문항은 단원으로 안내해. 공통어는 주제를 찾는 길잡이야. 강의가 사건을 직접 설명하거나 그 사건이 정답이라는 뜻은 아니야.</p></div>'+
   '<div class="ctPanel"><strong>교육부 국사편찬위원회</strong><p>고대사연표는 국명과 한글 표기를 정리했어. 옛 기록의 연대와 오늘날 연구 결과가 다를 수 있어.</p>'+ext('https://www.data.go.kr/data/15051036/fileData.do','한국역사자료 메타데이터 정보 연표 · 제1유형 ↗')+
   '<p>우리역사넷의 오늘의 역사 표제는 원문대로 실었어. 이 표제에는 출처 표시·상업적 이용 금지·변경 금지 조건이 적용돼.</p>'+ext('https://www.data.go.kr/data/15053642/fileData.do','우리역사넷 오늘의 역사 · 제4유형 ↗')+
   '<p>연표에서 음력과 윤달은 따로 적었어. 비교하는 두 사건이 반드시 원인과 결과인 것은 아니야.</p></div>'+row(small('ctHome','연표로'),small('ctPaper:0','기출별 대조')), '출처와 범위','ctWide')
 };
 const paperById=new Map(papers.map(p=>[p.id,p]));
 const questions=papers.flatMap(p=>Array.from(p.era,(era,i)=>({p,i,ch:parseInt(era,16)})));
 const byQuestion=new Map();
 for(const item of items)for(const [pid,q,word,subject] of item.refs){
  const key=pid+'/'+q;
  if(!byQuestion.has(key))byQuestion.set(key,[]);
  byQuestion.get(key).push({item,word,subject})
 }
 const forQuestion=(pid,q)=>byQuestion.get(pid+'/'+q)||[];
 const data=()=>journal().chronicle??={book:{},pending:{},at:0};
 const done=x=>!!data().book[x.id];
 const due=()=>trails.due(data().book,today()).map(i=>items[i]).filter(Boolean);
 const next=()=>items[data().at]||ordered.find(x=>!done(x))||items[0];
 const total=years.length,extra=items.length-total;
 const count=a=>a.filter(done).length;
 const number=n=>String(n).padStart(2,'0');
 const label=p=>(p.level?'심화':'기본')+' '+p.num+'회';
 const time=t=>(t>=3600?Math.floor(t/3600)+':':'')+number(Math.floor(t/60)%60)+':'+number(t%60);
 const video=(n,t)=>'https://www.youtube.com/watch?v='+inquiries[n-1].video+'&t='+t+'s';
 const explanation=(p,i)=>'https://five-talent.com/quiz/'+p.id+'/explanation#q'+(i+1);
 const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
 const title=(x)=>date(x)+' · '+x.title;
 const show=(h,body,tag,more='')=>{
  modal(h,body,tag,'ctClose');dlg.classList.add('ct');if(more)dlg.classList.add(more)
 };
 let ch=0,filter='',list=[],returnTo='ctHome',focusId=-1;
 const pct=(n,d)=>Math.round(n*100/d)+'%';
 const tabs=key=>'<div class="ctTabs">'+[['ctHome','연표'],['ctUnits','40강'],['ctPractice','기출 도전'],['ctStats','분석'],['ctReview','복습'+(due().length?' '+due().length:'')]].map(([id,t])=>B(id,t,'ctTab','aria-pressed="'+(key===id)+'"')).join('')+'</div>';
 const nav=()=>row(small('ctList','목록으로'),small('ctPractice','기출 도전'));
 function clearHash(){
  if(/^#(event-|paper-|papers|sources|chronicle|year-|challenge|distribution|lectures|cases$)/.test(location.hash)&&window.history?.replaceState)
   window.history.replaceState(null,'',location.pathname+location.search)
 }
 function openHome(){
  const x=next();lens=0;return period(x.ch,x.id)
 }
 let pageIndex=0,lens=0,listKey='',renderRows=null;
 const size=32;
 const modes=[['모두',()=>true],['핵심',x=>!x.archive],['기출어',x=>x.refs.length>0],['강의어',x=>x.unit>0],['연표 기록',x=>x.archive]];
 const chooseLens=()=>'<div class="ctLenses">'+modes.map(([name],n)=>B('ctLens:'+n,name,'ctLens','aria-pressed="'+(n===lens)+'"')).join('')+'</div>';
 function line(x,desc=''){
  const state=data().pending[x.id]?'이어서':done(x)?'해결':!x.dated?'배경':!x.archive?'핵심':x.unit?x.unit+'강':x.refs.length?'기출어':'연표';
  return B('ctPlay:'+x.id,'<span>'+epoch(x)+(precision(x)?'<small>'+precision(x)+'</small>':'')+'</span><b>'+x.title+(desc?'<small>'+desc+'</small>':'')+'</b><em>'+state+'</em>','ctLine'+(done(x)?' solved':'')+(focusId===x.id?' current':''),'id="ctLine'+x.id+'"')
 }
 function listing(a,desc){
  const key=returnTo+'/'+filter+'/'+lens+'/'+s.player;
  list=a.map(x=>x.id);
  const focus=list.indexOf(focusId);
  if(key!==listKey||focus>=0)pageIndex=focus<0?0:Math.floor(focus/size);
  listKey=key;
  renderRows=()=>{
   const pages=Math.ceil(a.length/size);
   pageIndex=Math.max(0,Math.min(pages-1,pageIndex));
   const buttons=pages<=1?'':'<div class="ctSwitch ctPaged">'+B('ctPage:'+(pageIndex-1),'‹','small','aria-label="이전 묶음" '+(pageIndex?'':'disabled'))+
    '<select id="ctPage" aria-label="연표 범위 선택">'+Array.from({length:pages},(_,n)=>{
     const lo=a[n*size],hi=a[Math.min(a.length,(n+1)*size)-1];
     return '<option value="'+n+'" '+(pageIndex===n?'selected':'')+'>'+(n+1)+'/'+pages+'　'+epoch(lo)+(lo.date===hi.date?'':' ~ '+epoch(hi))+'</option>'
    }).join('')+'</select>'+B('ctPage:'+(pageIndex+1),'›','small','aria-label="다음 묶음" '+(pageIndex===pages-1?'disabled':''))+'</div>';
   const shown=a.slice(pageIndex*size,(pageIndex+1)*size);
   return buttons+'<div class="ctList">'+(a.length?shown.map(x=>line(x,desc?.(x))).join(''):'<p>해당하는 기록이 없어. 다른 범위나 검색어를 골라 봐.</p>')+'</div>'+
    (shown.some(x=>x.archive)?'<div class="ctCredit">국사편찬위원회 · 고대사연표 및 오늘의 역사<br>'+B('ctInfo','원자료와 선정 기준 보기','ctText')+'</div>':'')+
    (pageIndex+1<pages?sub('ctPage:'+(pageIndex+1),'계속 보기 · '+epoch(a[(pageIndex+1)*size])):'')
  };
  return '<div id="ctRows">'+renderRows()+'</div>'
 }
 function changePage(i){
  const target=$('ctRows');if(!renderRows||!target)return;
  pageIndex=i;target.innerHTML=renderRows();target.scrollIntoView?.({block:'start'});$('ctPage')?.focus?.({preventScroll:true})
 }
 function spotlight(x,headline,body,go,action){
  return '<div class="ctHero">'+frame(x.ch)+'<div class="ctIntro"><strong>'+headline+'</strong><p>'+body+'</p>'+B(go,action)+'</div></div>'
 }
 const searchBox=()=>'<form id="ctSearch"><input type="search" enterkeyhint="search" id="ctQuery" maxlength="45" aria-label="사건, 인물, 연도 검색" placeholder="인물 · 사건 · 연도 검색" value="'+escapeHTML(filter)+'"><button type="submit" class="small">찾기</button></form>';
 const who=()=>'<div class="ctPeople">'+names.map((name,i)=>B('ctWho:'+i,art('kid'+i)+name,'ctPerson','aria-pressed="'+(s.player===i)+'"')).join('')+'</div>';
 function period(n,focus=-1,scroll=false){
  if(!periods[n])return openHome();
  ch=n;filter='';focusId=focus;returnTo='ctPeriod:'+n;
  const a=periods[n].filter(modes[lens][1]),d=a.filter(x=>x.dated),b=a.length-d.length;
  const x=a.find(x=>x.id===focus)||a.find(y=>!done(y))||a[0]||periods[n][0];
  const amount=!a.length?'해당하는 사건이 없어':(d.length?'사건 '+count(d)+' / '+d.length:'')+(b?(d.length?'　':'')+'배경 '+(count(a)-count(d))+' / '+b:'');
  const sel='<select aria-label="시대 선택" id="ctEra">'+chapters.map((c,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+number(i+1)+'　'+c.title+'　'+count(periods[i])+'/'+periods[i].length+'</option>').join('')+'</select>';
  const control='<div class="ctSwitch">'+B('ctPeriod:'+Math.max(n-1,0),'‹','small','aria-label="이전 시대" '+(n?'':'disabled'))+sel+B('ctPeriod:'+Math.min(11,n+1),'›','small','aria-label="다음 시대" '+(n===11?'disabled':''))+'</div>';
  const hero=!a.length?sub('ctLens:0','전체 사건 보기'):spotlight(x,chroniclePeriods[n][0],chroniclePeriods[n][1],'ctPlay:'+x.id,data().pending[x.id]?'수사 이어하기':done(x)?'다시 도전':x.dated?'사건 수사 시작':'배경 수사 시작');
  show('한국사 사건 연표',tabs('ctHome')+control+hero+chooseLens()+
   '<div class="ctProgress"><b>'+amount+'</b><progress value="'+count(a)+'" max="'+(a.length||1)+'"></progress></div>'+
   searchBox()+(n===0?B('ctYear:1894','1894년 · 사건 '+tie({date:1894}).length+'건 살펴보기 →','ctSample'):'')+listing(a)+
   (n<11?sub('ctPeriod:'+(n+1),'다음 시대 · '+nameOf(n+1)):'')+who()+
   row(small('ctInfo','자료 안내'),small('oxHome','조합 연습'),small('dossier','이야기 수사'),small('exams','시험 풀기')),
   names[s.player]+' · 사건 '+countFmt(count(years))+' / '+countFmt(total)+' · 배경 '+extra+'건','ctWide');
  if(scroll&&focus>=0)$('ctLine'+focus)?.scrollIntoView?.({block:'center'})
 }
 function search(){
  const key=norm(filter);
  if(!key)return openHome();
  returnTo='ctFind';focusId=-1;
  const year=filter.match(/^(기원전\s*|-)?(\d{1,4})년?$/);
  const hits=year?years.filter(x=>x.date===Number(year[2])*(year[1]?-1:1)):
   ordered.filter(x=>[x.title,date(x),x.hook,x.why,x.stamp[2]].some(v=>v&&norm(v).includes(key)));
  show('전체 시대 검색',tabs('ctHome')+searchBox()+'<p>일치하는 기록 '+hits.length+'건</p>'+listing(hits,x=>nameOf(x.ch)),names[s.player]+' · 연도순','ctWide')
 }
 document.addEventListener('submit',ev=>{
  if(ev.target.id!=='ctSearch')return;ev.preventDefault();filter=$('ctQuery').value.trim();search()
 });
 document.addEventListener('change',ev=>{if(ev.target.id==='ctEra'){pageIndex=0;period(+ev.target.value)}if(ev.target.id==='ctPage')changePage(+ev.target.value);if(ev.target.id==='ctSelectPaper')paper(+ev.target.value)});
 function units(){
  show('큰별쌤 강의와 연표',tabs('ctUnits')+'<p class="ctTip">1강에서 시험의 구성을 살피고, 2~40강은 관련 기록을 연도순으로 풀어 봐.</p>'+
   '<div class="ctUnits">'+inquiries.map((m,i)=>{
    const a=ordered.filter(x=>x.unit===i+1);
    return B('ctUnit:'+(i+1),'<span>'+number(i+1)+'강</span><b>'+m.lesson+'</b><small>'+(i?count(a)+' / '+a.length:'시험 안내')+'</small>','ctUnit')
   }).join('')+'</div>', '최태성TV · 심화별개념1','ctWide')
 }
 function unit(u){
  if(u===1)return stats();
  returnTo='ctUnit:'+u;focusId=-1;
  const a=ordered.filter(x=>x.unit===u),m=inquiries[u-1];
  const [segments,secs]=inputStats[u-1];
  const related=questions.filter(t=>wordFor(t.p,t.i)[0]===u);
  const linkBox='<details class="ctPanel"><summary>관련 핵심어가 있는 기출 '+related.length+'문항</summary>'+related.map(({p,i})=>small('ctQuestion:'+(papers.indexOf(p)*50+i),label(p)+' '+(i+1)+'번 · '+wordFor(p,i)[2])).join(' ')+'</details>';
  show(m.lesson,tabs('ctUnits')+'<div class="ctCredit">'+(u===26?'자동 ':'')+'자막 '+segments+'구간 · 마지막 자막 '+time(secs)+'</div>'+linkBox+row(small('ctUnits','전체 강의'),ext(video(u,0),u+'강 처음부터 ↗'))+
   '<p class="ctTip">연도순으로 묶은 관련 기록이야. 수사 보고서에서 자막에 해당 표현이 나오는 시점으로 이동할 수 있어.</p>'+
   listing(a,x=>'자막 · '+x.stamp[2]+' '+time(x.stamp[1]))+
   (u<40?sub('ctUnit:'+(u+1),(u+1)+'강 보기'):''),u+'강 · '+count(a)+' / '+a.length,'ctWide')
 }
 function stats(){
  const n=papers.filter(p=>!p.level).length;
  const guide=inquiries[0].points.find(([w])=>w==='기출');
  const intro='<section class="ctPanel"><strong>1강 · '+inquiries[0].lesson+'</strong><p>분석한 '+papers.length+'회 모두 첫 문항은 선사 시대였어. 한 시대를 익힌 뒤에는 서로 다른 시기의 기록도 비교해 봐.</p>'+ext(video(1,guide[1]),'큰별쌤 1강 · 기출 '+time(guide[1])+' ↗')+'</section>';
  const head='<div class="ctGrid ctHeading"><b>시대</b><b>기본</b><b>심화</b><b>문항 위치</b></div>';
  const table=periods.map((a,ch)=>{
   const q=questions.filter(v=>v.ch===ch),k=q.filter(v=>v.p.level===0).length;
   const buckets=Array.from({length:5},(_,j)=>q.filter(v=>Math.floor(v.i/10)===j).length),mx=Math.max(1,...buckets);
   return B('ctDist:'+ch,'<b>'+nameOf(ch)+'</b><span>'+k+'</span><span>'+(q.length-k)+'</span><span class="ctPlot" aria-label="10문항 구간별 '+buckets.join(', ')+'건">'+buckets.map(v=>'<i style="height:'+Math.max(2,Math.round(v*100/mx))+'%"></i>').join('')+'</span>','ctGrid')
  }).join('');
  show('기출은 어떻게 나왔을까?',tabs('ctStats')+sub('ctPaper:0','1,250문항과 강의 대조 보기')+intro+'<p class="ctTip">기본 '+n+'회 · 심화 '+(papers.length-n)+'회에서 시대별로 몇 번 나왔는지 세었어. 막대는 왼쪽부터 1~10번, 11~20번 순이야. 각 줄에서 가장 높은 막대가 그 시대의 최다 구간이야.</p>'+head+table+
   '<details class="ctPanel"><summary>분석한 시험과 연결 기준</summary><p>'+[0,1].map(l=>(l?'심화':'기본')+' '+papers.filter(p=>p.level===l).map(p=>p.num).join('·')+'회').join('<br>')+'</p><p>문항마다 게임의 대표 시대를 한 곳만 부여했어. 복합 시대 문항의 분류는 달라질 수 있어. 이 표는 표본에서 직접 센 값이야.</p><p>사건과 같은 시대 또는 이웃 시대의 기출 해설에서 핵심어를 비교했어. '+byQuestion.size+'문항에서 제목 또는 해설 본문에 일치하는 말이 있었어. 보기 속 인물일 수도 있으니 출제 의도는 문항 원문에서 확인해 봐.</p><p>강의는 40강의 한국어 자막을 검색했어. 26강은 자동 자막을 썼고 다른 강의도 일부 시점은 자동 자막을 참고했어. 단어가 나오는 시점과 사건 전체를 설명하는 시점은 다를 수 있어.</p>'+
   row(small('ctInfo','분석과 출처'),ext('https://www.historyexam.go.kr/pageLink.do?link=examInfo','공식 평가 안내 ↗'),ext('https://contents.history.go.kr/','우리역사넷 ↗'))+'</details>'+row(small('ctUnits','40강 보기'),small('exams','모의 시험')),
   '한능검 '+papers.length+'회 · '+questions.length.toLocaleString('ko-KR')+'문항','ctWide')
 }
 function dist(ch){
  const qs=questions.filter(v=>v.ch===ch);
  const report=[0,1].map(l=>{
   const a=qs.filter(q=>q.p.level===l),bins=Array.from({length:5},(_,k)=>a.filter(q=>Math.floor(q.i/10)===k).length);
   return '<h3>'+(l?'심화':'기본')+' · '+a.length+'문항</h3>'+bins.map((n,k)=>'<div class="ctBar"><b>'+(10*k+1)+'~'+(10*k+10)+'번</b><progress value="'+n+'" max="'+Math.max(...bins)+'"></progress><span>'+n+'</span></div>').join('')
  }).join('');
  const byPaper=papers.map(p=>{
   const a=qs.filter(q=>q.p===p);
   return !a.length?'':'<details class="ctPanel"><summary>'+label(p)+' · '+a.length+'문항</summary>'+a.map(({i})=>ext(explanation(p,i),(i+1)+'번 · '+p.points[i]+'점 ↗')).join(' ')+'</details>'
  }).join('');
  show(nameOf(ch),tabs('ctStats')+report+row(B('ctPeriod:'+ch,'이 시대 연표'),small('ctStats','전체 분포'))+'<p class="ctTip">회차를 펴면 이 시대에 배정된 문항의 해설을 볼 수 있어.</p>'+byPaper,'한능검 · 출제 위치','ctWide')
 }
 let paperIndex=0;
 function paper(k){
  const p=papers[k];if(!p)return stats();
  paperIndex=k;
  const chooser='<select id="ctSelectPaper" aria-label="기출 회차">'+papers.map((t,j)=>'<option value="'+j+'" '+(j===k?'selected':'')+'>'+label(t)+'</option>').join('')+'</select>';
  const grid=Array.from({length:50},(_,i)=>{
   const link=wordFor(p,i);
   return B('ctQuestion:'+(k*50+i),'<b>'+(i+1)+'번</b><span>'+nameOf(parseInt(p.era[i],16))+'</span><strong>'+(link.length?link[2]:'단원 보기')+'</strong><small>'+(link.length?link[0]+'강 · '+matchNote[link[3]]:'검색어 없음')+'</small>','ctQCard')
  }).join('');
  show('기출과 강의 대조',tabs('ctStats')+'<div class="ctSwitch">'+chooser+small('ctInfo','분석 기준')+'</div><p class="ctTip">각 문항을 열어 강의와 해설에 공통으로 나오는 말, 연관 사건, 원문 해설을 확인해 봐.</p><div class="ctQGrid">'+grid+'</div>',label(p)+' · 50문항','ctWide')
 }
 function wordBlock(p,i){
  if(!p)return '';
  const info=wordFor(p,i),[u,t,word,loc]=info;
  return '<section class="ctPanel"><strong>'+nameOf(parseInt(p.era[i],16))+' · '+p.points[i]+'점</strong>'+
   (info.length?'<p>'+matchNote[loc]+'과 '+u+'강 자막에 「'+word+'」이 나와. 영상을 열면 관련 구간부터 시작해.</p>'+ext(video(u,t),u+'강 '+time(t)+(u===26?' · 자동 자막':'')+' ↗'):'<p>특정 자막과 일치하는 핵심어가 없어. 이 시대의 기록부터 살펴봐.</p>')+' '+ext(explanation(p,i),'원문 해설 ↗')+'</section>'
 }
 function question(k){
  const p=papers[Math.floor(k/50)],i=k%50;if(!p)return stats();
  const matches=forQuestion(p.id,i),a=matches.length?matches.map(r=>r.item).sort((x,y)=>x.pos-y.pos):periods[parseInt(p.era[i],16)];
  const linked=drills.find(d=>d.pid===p.id&&d.no===i+1);
  focusId=-1;returnTo='ctQuestion:'+k;paperIndex=Math.floor(k/50);
  show(label(p)+' '+(i+1)+'번',tabs('ctStats')+wordBlock(p,i)+
   row(small('ctPaper:'+paperIndex,'문항 목록'),small('ctQuestion:'+(paperIndex*50+(i+1)%50),'다음 문항'))+
   (linked?sub('ctDrill:'+linked.id,linked.kind+' 도전 · '+linked.title):'')+
   '<p class="ctTip">'+(matches.length?'제목이나 해설에 공통어가 있는 기록이야. 문항의 정답과 다를 수 있어.':'이 사건 목록은 문항의 대표 시대에 해당해.')+'</p>'+
   listing(a,x=>{const r=matches.find(t=>t.item===x);return r?(r.subject?'해설 제목':'해설 본문')+' · '+r.word:'같은 시대'}),'기출과 강의 대조','ctWide')
 }
 function exam(i){
  const p=last();if(!p)return stats();
  const refs=forQuestion(p.paper,i).sort((a,b)=>b.subject-a.subject);
  const a=refs.length?refs.map(r=>r.item).sort((a,b)=>a.pos-b.pos):periods[idx(p,i)];
  focusId=-1;returnTo='ctExam:'+i;
  const linked=drills.find(d=>d.pid===p.paper&&d.no===i+1);
  show((i+1)+'번과 함께 볼 연표','<p class="ctTip">'+(refs.length?'기출 해설에서 같은 단어를 찾았어. 문항의 중심 주제와 다를 수 있어.':'같은 시대에 배정된 기록을 모았어. 개별 사건과 직접 연결된 문항은 확인되지 않았어.')+'</p>'+
   (linked?sub('ctDrill:'+linked.id,linked.kind+' 도전 · '+linked.title):'')+
   wordBlock(paperById.get(p.paper),i)+row(small('read:'+i,'문항 해설로'),small('ctHome','연표 전체'))+listing(a,x=>{
    const r=refs.find(z=>z.item===x);return r?(r.subject?'해설 제목':'해설 본문')+' · '+r.word:'같은 시대'
   }),p.title,'ctWide')
 }
 function review(){
  const queue=due(),z=trails.summary(data().book);
  returnTo='ctReview';focusId=-1;
  const later=Object.values(data().book).filter(x=>x.due>today()).sort((a,b)=>a.due-b.due)[0];
  show('복습 수첩',tabs('ctReview')+
   '<div class="ctPanel"><strong>첫 수사에서 한 번에 해결　'+z.first+' / '+z.count+'</strong><p>하루 이상 지난 복습에서 첫 시도에 성공　'+(z.delayed?z.right+' / '+z.delayed:'아직 기록 없음')+'</p><p>하나라도 놓치면 다시 복습해. 도움 없이 모두 맞히면 1일, 3일, 7일, 21일 간격으로 다시 만나.</p></div>'+
   (queue.length?listing(queue):'<p>지금 바로 복습할 기록이 없어.</p>'+sub('ctHome','사건 연표로'))+
   (later?'<p class="muted">다음 복습 · '+new Date(later.due).toLocaleDateString('ko-KR')+'</p>':'')+who(),names[s.player]+' · 사건과 배경 합계','ctWide')
 }
 // Prefer nearby, easily confused topics. Vary the comparison on later attempts.
 function nearby(x){
  const a=periods[x.ch].filter(y=>!y.archive&&y.dated===x.dated&&x.id!==y.id);
  const pool=a.length<3?items.filter(y=>!y.archive&&x.id!==y.id&&y.dated===x.dated):a;
  const score=y=>Math.abs(y.id-x.id)-(x.unit===y.unit?2:0)-(y.refs.some(r=>r[3])?1:0);
  return shuffle(pool.sort((a,b)=>score(a)-score(b)).slice(0,6)).slice(0,2)
 }
 // One year per option. Never force a relative order within an imprecisely dated year.
 function sequence(x){
  const candidates=distinctNear(x,6);
  return [x,...shuffle(candidates).slice(0,2)].sort((a,b)=>a.date-b.date).map(y=>y.id)
 }
 function distinctNear(x,n){
  const out=[];
  for(const direction of [-1,1]){
   let seen=x.date,count=0;
   for(let i=x.ypos+direction;years[i]&&count<n;i+=direction){
    const y=years[i];if(y.date===seen)continue;
    out.push(y);seen=y.date;count++
   }
  }
  return out
 }
 function boundaries(x){
  let i=x.ypos,j=i;
  while(years[i]?.date===x.date)i--;
  while(years[j]?.date===x.date)j++;
  return [years[i],years[j]]
 }
 function archiveTask(x,r){
  // Pick actual events on either side of a dated anchor. The clues never depend on shuffled case IDs.
  const near=distinctNear(x,14);
  const bounds=boundaries(x);
  r.bounds=bounds.map(y=>y.id);
  const decoys=shuffle(near.filter(y=>y.date<bounds[0].date||y.date>bounds[1].date));
  r.first=shuffle([x.id,...decoys.slice(0,2).map(y=>y.id)]);
  const used=new Set([...r.first,...r.order,...r.bounds]);
  const other=shuffle(tie(x).filter(y=>y!==x));
  let pool=near.filter(y=>!used.has(y.id));
  if(pool.length<4)pool=near;
  const distance=y=>Math.abs(y.date-x.date);
  const closest=other[0]||pool.slice().sort((a,b)=>distance(a)-distance(b))[0];
  const far=shuffle(pool.filter(y=>distance(y)>distance(closest)));
  r.compare=closest.id;r.same=!!other.length;
  r.last=shuffle([x.id,...far.slice(0,2).map(y=>y.id)]);
  return r
 }
 function archiveStep(x,r,phase){
  const first=r.stage===0,wrong=items[r.wrong.at(-1)];
  const response=wrong?'<div class="ctFeedback" role="status"><b>'+title(wrong)+'</b><p>'+(first?'이 기록의 연도를 확인하고 다시 골라 봐.':r.same?'이 기록은 해가 달라.':'연도 차이가 더 작은 기록이 있어.')+'</p></div>':'';
  const [before,after]=r.bounds.map(i=>items[i]);
  const ask=first?(r.reverse?'이 해에 일어난 일을 찾아 봐':'두 기록 사이에 일어난 일은?'):(r.same?'같은 해에 일어난 다른 일은?':'연도 차이가 가장 작은 일은?');
  const clue=first?(r.reverse?'<div class="ctClue">'+loot(x.ch)+'<strong>'+epoch(x)+' · '+nameOf(x.ch)+'</strong></div>':
   '<div class="ctOrder"><div>'+title(before)+'</div><div class="ctHere">?　이 사이에 들어갈 기록</div><div>'+title(after)+'</div></div>'):'<div class="ctClue">'+loot(x.ch)+'<div><small>'+date(x)+'</small><p>'+x.title+'</p></div></div>';
  const options=(first?r.first:r.last).map((v,j)=>{
   const y=items[!first&&v===x.id?r.compare:v];
   return B('ctPick:'+v,'<i>'+('가나다'[j])+'</i><span>'+y.title+'</span>','ctOption',r.wrong.includes(v)?'disabled':'')
  }).join('');
  show(ask,phase+clue+response+options+'<p class="ctCredit">국사편찬위원회 · 고대사연표 및 오늘의 역사</p>'+nav(),nameOf(x.ch)+' · 연표 수사','ctPlay')
 }
 function archiveResult(x,r,actions,when,same){
  const y=items[r.compare],gap=Math.abs(y.date-x.date);
  const text=r.same?'같은 해의 기록':gap+'년 차이로 가장 가까운 기록';
  const note='<div class="ctPanel"><strong>'+text+'</strong><p>'+title(y)+'</p>'+small('ctJump:'+y.id,'이 기록도 수사하기')+'</div>';
  const [a,b]=r.bounds.map(i=>items[i]);
  const flow='<details class="ctPanel"><summary>연표에서 앞뒤 기록 보기</summary><p>'+title(a)+'</p><p><b>'+title(x)+'</b></p><p>'+title(b)+'</p></details>';
  const summary=r.miss.length?'다시 볼 부분 · '+r.miss.map(k=>steps(x)[k]).join(' / '):'첫 시도에 모두 맞혔어!';
  show('연표 수사 보고서','<div class="ctVerdict">'+summary+'</div>'+refPanel(x)+actions+note+flow+when+same+sources(x)+
   row(small('ctPlay:'+x.id,'다시 풀기'),small('ctReview','복습 수첩'),ext('#event-'+(x.id+1),'사건 링크 ↗')),epoch(x)+' · 사건 해결','ctPlay')
 }
 let id=0;
 const run=()=>data().pending[id];
 const choice=(x)=>shuffle([x,...nearby(x)]).map(v=>v.id);
 function make(x){
  const order=x.dated?sequence(x):[],tiles=shuffle(order);
  if(order.length&&tiles.every((n,i)=>order[i]===n))tiles.push(tiles.shift());
  const r={stage:0,miss:[],wrong:[],picked:[],order,tiles,reverse:data().book[x.id]?.form==='evidence'};
  return x.archive?archiveTask(x,r):{...r,first:choice(x),last:choice(x)}
 }
 const steps=x=>x.archive?['기록 판독','시간 복원','교차 확인']:x.dated?['현장 단서','시간 복원','의미 추론']:['현장 단서','의미 추론'];
 function start(i){
  const x=items[i];if(!x)return openHome();
  id=i;const d=data();d.at=i;d.pending[i]??=make(x);save();view()
 }
 function view(){
  const x=items[id],r=run(),k=r.stage,a=steps(x),sort=x.dated&&k===1;
  const phase='<div class="ctSteps">'+a.map((name,n)=>'<b class="'+(n<k?'past':n===k?'now':'')+'">'+(n<k?'✓':(n+1)+'.')+' '+name+'</b>').join('')+'</div>';
  if(x.archive&&!sort)return archiveStep(x,r,phase);
  const wrong=items[r.wrong.at(-1)];
  const feedback=wrong?'<div class="ctFeedback" role="status"><b>'+title(wrong)+'</b><p>'+(sort?'이보다 앞선 기록이 남아 있어.':k===0?wrong.hook:wrong.why)+'</p></div>':'';
  let question,body;
  if(sort){
   question='먼저 일어난 순서대로 눌러 봐';
   body='<p class="ctTip">먼저 일어난 사건부터 골라 봐. 하나씩 연도가 드러나.</p><div class="ctSort">'+r.order.map((v,i)=>'<div class="'+(i<r.picked.length?'fixed':'')+'"><b>'+(i+1)+'</b>'+(i<r.picked.length?title(items[v]):i===r.picked.length?'여기에 놓을 사건은?':'…')+'</div>').join('')+'</div>'+
    feedback+r.tiles.filter(v=>!r.picked.includes(v)).map(v=>B('ctPick:'+v,items[v].title,'ctOption',''+(r.wrong.includes(v)?'disabled':''))).join('')
  }else{
   const first=k===0,reverse=r.reverse;
   question=first?(reverse?'이 변화가 가리키는 기록은?':'단서와 맞는 기록은?'):(reverse?'이때 남긴 단서는?':'어떤 의미가 있을까?');
   const clue=first?(reverse?x.why:x.hook):title(x);
   body='<div class="ctClue">'+loot(x.ch)+'<div><small>'+(first?(reverse?'다시 보는 결과':'수사 기록'):'확인한 기록')+'</small><p>'+clue+'</p></div></div>'+
    feedback+(first?r.first:r.last).map((v,j)=>{
     const y=items[v],bad=r.wrong.includes(v);
     return B('ctPick:'+v,'<i>'+('가나다'[j])+'</i><span>'+(first?y.title:reverse?y.hook:y.why)+'</span>','ctOption',bad?'disabled':'')
    }).join('')
  }
  show(question,phase+body+nav(),nameOf(x.ch)+' · '+(x.dated?'사건':'배경')+' 수사','ctPlay')
 }
 function pick(v){
  const r=run(),x=items[id];if(!r||r.wrong.includes(v))return;
  const sort=x.dated&&r.stage===1;
  const opts=sort?r.tiles:r.stage?r.last:r.first;
  if(!opts.includes(v)||(sort&&r.picked.includes(v)))return;
  const key=sort?r.order[r.picked.length]:id;
  if(v!==key){
   r.wrong.push(v);if(!r.miss.includes(r.stage))r.miss.push(r.stage);
   save();beep(-1);return view()
  }
  beep(1);r.wrong=[];
  if(sort){
   r.picked.push(v);
   if(r.picked.length<r.order.length){save();return view()}
  }
  r.stage++;
  if(r.stage<steps(x).length){save();return view()}
  const d=data(),clean=!r.miss.length;
  trails.observe(d.book,x.id,clean,r.reverse?'reverse':'evidence',today());
  delete d.pending[id];
  const nextId=ordered.slice(x.pos+1).find(y=>!done(y))||ordered.find(y=>!done(y));
  d.at=nextId?.id??0;
  save();paint();report(x,r);if(clean)burst()
 }
 function sources(x){
  const [u,t,word,kind]=x.stamp;
  const link=u&&ext(video(u,t),u+'강 · '+time(t)+' ↗');
  const exam=x.refs.map(([pid,i,word,subject])=>{
   const p=paperById.get(pid);
   return '<div class="ctRef">'+ext(explanation(p,i),label(p)+' '+(i+1)+'번 ↗')+'<span>'+p.points[i]+'점 · '+(subject?'해설 제목':'해설 본문')+' 「'+word+'」</span></div>'
  });
  return '<section class="ctPanel ctRefs">'+(u?'<strong>큰별쌤 · '+inquiries[u-1].lesson+'</strong><div class="ctRef">'+link+'<span>'+(kind==='asr'?'자동 ':'')+'자막 「'+word+'」</span></div>':'<p>대조한 자막에서 연결할 핵심어가 없었어.</p>')+
   (exam.length?'<details><summary>기출 해설에서 찾은 핵심어 · '+exam.length+'문항</summary><p>보기나 배경 설명에만 등장할 수도 있어. 링크에서 어느 맥락인지 확인해 봐.</p>'+exam.join('')+'</details>':'<p>대조한 기출 해설에서 직접 겹치는 핵심어를 찾지 못했어.</p>')+
   small('ctDist:'+x.ch,'이 시대 기출 분포')+'</section>'
 }
 function report(x,r){
  const i=list.indexOf(x.id),more=i>=0&&i+1<list.length?items[list[i+1]]:null;
  const n=more||(returnTo.startsWith('ctPeriod')||returnTo==='ctHome'?modes[lens][1](x)?ordered.slice(x.pos+1).find(modes[lens][1]):ordered[x.pos+1]:null);
  const related=drills.filter(d=>d.chain.some(y=>y.id===x.id));
  const summary=r.miss.length?'다시 볼 부분 · '+r.miss.map(k=>steps(x)[k]).join(' / '):'첫 시도에 모두 맞혔어!';
  const when=x.dated?'<div class="ctOrder">'+r.order.map(v=>'<div class="'+(v===x.id?'ctHere':'')+'"><b>'+date(items[v])+'</b>'+items[v].title+'</div>').join('')+'</div>':'';
  const peers=tie(x).filter(y=>y.id!==x.id);
  const same=peers.length?'<div class="ctPeers"><b>같은 해에 일어난 일</b>'+peers.slice(0,3).map(y=>small('ctPlay:'+y.id,y.title)).join('')+(peers.length>3?small('ctYear:'+x.date,'이 해 기록 전부 보기'):'')+'</div>':'';
  const actions=row(n?B('ctPlay:'+n.id,n.ch!==x.ch?'다음 시대 수사':n.dated?'다음 사건':'다음 배경'):B('ctHome','연표로 돌아가기'),small('ctList','목록'));
  if(x.archive)return archiveResult(x,r,actions,when,same);
  show(x.title,'<div class="ctVerdict">'+summary+'</div><div class="ctPanel"><b>단서</b><p>'+x.hook+'</p><b>의미와 변화</b><p>'+x.why+'</p></div>'+
   actions+when+same+(related.length?'<details class="ctPanel"><summary>이 사건으로 기출 도전 · '+related.length+'개</summary>'+related.map(d=>sub('ctDrill:'+d.id,d.label+' · '+d.title)).join('')+'</details>':'')+sources(x)+row(small('ctPlay:'+x.id,'반대로 풀기'),small('ctReview','복습 수첩'),ext('#event-'+(x.id+1),'사건 링크 ↗')),date(x)+' · '+(x.dated?'사건':'배경')+' 해결','ctPlay')
 }
 // The practice register is deliberately independent of the dated-event count.
 function fact(n){
  if(Array.isArray(n))return {date:n[0],title:n[1],when:n[2]};
  const x=items[n-1];return {...x,when:precision(x)}
 }
 const drills=chroniclePractice.map(([pid,no,title,order,others,why],id)=>({
  id,pid,no,title,why,chain:order.map(fact),outside:others?.map(fact),
  label:label(paperById.get(pid))+' '+no+'번',kind:others?'사이 찾기':'순서 복원'
 }));
 const when=x=>epoch({...x,dated:true})+(x.when?' '+x.when:'');
 const mark=d=>d.pid+'/'+d.no;
 const scores=()=>data().drills??={};
 const progress=d=>scores()[mark(d)];
 let drillFilter=0;
 function practice(f=0){
  drillFilter=f;
  const a=drills.filter(d=>f===0||f===1&&d.outside||f===2&&!d.outside||f===3&&progress(d)?.miss);
  show('기출 연표 도전',tabs('ctPractice')+'<p class="ctTip">기출 해설 제목에서 ‘사이’ 27개와 ‘순서’ 20개를 골랐어. 각 문항의 주제와 풀이 방식에 맞춰 새로 쓴 연습이야. 끝나면 원문 해설과 비교해 봐.</p>'+
   '<div class="ctFilters">'+['전체','사이 찾기','순서 복원','다시 풀기'].map((t,i)=>B('ctPractice:'+i,t,'small','aria-pressed="'+(i===f)+'"')).join('')+'</div>'+
   (a.map(d=>B('ctDrill:'+d.id,'<span>'+d.kind+'</span><b>'+d.title+'<small>'+d.label+' 연계</small></b><em>'+(progress(d)?progress(d).miss?'복습':'해결':'›')+'</em>','ctLine')).join('')||'<p>다시 풀 도전이 없어.</p>'),
   names[s.player]+' · 도전 '+drills.filter(progress).length+' / '+drills.length,'ctWide')
 }
 function startDrill(i){
  const d=drills[i],all=d.outside?[d.chain[1],...d.outside]:d.chain;
  const order=shuffle(all.map((_,j)=>j));
  if(!d.outside&&order.every((n,j)=>n===j))order.push(order.shift());
  if(data().trial?.id!==i)data().trial={id:i,order,wrong:[],at:0,miss:false};
  save();drillView()
 }
 function drillView(){
  const r=data().trial,d=drills[r.id],gap=!!d.outside;
  const all=gap?[d.chain[1],...d.outside]:d.chain;
  const content=d.chain.map((x,i)=>{
   const visible=gap?i!==1:i<r.at;
   return '<div class="'+(visible?'fixed':'')+'"><b>'+(i+1)+'</b>'+(visible?(gap?'':when(x)+' · ')+x.title:gap?'두 사건 사이의 기록':i===r.at?'다음에 놓을 기록':'…')+'</div>'
  }).join('');
  const incorrect=all[r.wrong.at(-1)];
  show(gap?'두 사건 사이에 일어난 일은?':'시간순으로 놓아 봐',
   '<p class="ctTip">'+d.title+'</p><div class="ctSort">'+content+'</div>'+
   (incorrect?'<div role="status" class="ctFeedback">'+when(incorrect)+' · '+incorrect.title+'<p>'+(gap?'두 기준점 밖에 있어.':'이보다 앞선 기록을 먼저 찾아 봐.')+'</p></div>':'')+
   r.order.filter(n=>n>=r.at).map(n=>B('ctTry:'+n,all[n].title,'ctOption',r.wrong.includes(n)?'disabled':'')).join('')+
   row(small('ctPractice:'+drillFilter,'도전 목록'),small('ctHome','사건 연표')),d.label+' · 응용','ctPlay')
 }
 function tryDrill(n){
  const r=data().trial;if(!r||!r.order.includes(n)||n<r.at||r.wrong.includes(n))return;
  const d=drills[r.id];
  if(n!==r.at){
   r.miss=true;r.wrong.push(n);save();beep(-1);return drillView()
  }
  beep(1);r.wrong=[];r.at++;
  if(!d.outside&&r.at<d.chain.length){save();return drillView()}
  const score=scores()[mark(d)]??={tries:0,first:!r.miss};
  score.tries++;score.miss=r.miss;data().trial=null;save();
  const target=drills.find(e=>e.id>d.id&&(drillFilter===0||drillFilter===1&&e.outside||drillFilter===2&&!e.outside||drillFilter===3&&progress(e)?.miss));
  show(d.title,'<div class="ctVerdict">'+(r.miss?'힌트를 확인했어. 한 번 더 풀어 봐.':'시간 흐름을 정확히 찾았어!')+'</div><div class="ctOrder">'+
   d.chain.map((x,i)=>'<div class="'+(d.outside&&i===1?'ctHere':'')+'"><b>'+when(x)+'</b>'+x.title+'</div>').join('')+'</div><p class="ctTip">'+d.why+'</p>'+
   row(...(target?[B('ctDrill:'+target.id,'다음 도전')]:[]),small('ctPractice:'+drillFilter,'도전 목록'))+
   '<div class="ctPanel"><b>출제 맥락 확인</b><p>원문은 자료와 보기가 다를 수 있어.</p>'+ext(explanation(paperById.get(d.pid),d.no-1),d.label+' 기출 해설 ↗')+'</div>'+
   d.chain.filter(x=>x.id!=null).map(x=>sub('ctJump:'+x.id,title(x)+' 수사')).join(''),d.kind+' · '+d.label,'ctPlay')
 }

 function action(cmd,i){
  if(cmd==='ctPractice')return practice(Number.isInteger(i)?i:0);
  if(cmd==='ctDrill')return startDrill(i);
  if(cmd==='ctTry')return tryDrill(i);
  if(cmd==='ctJump'){lens=0;list=[];returnTo='ctPeriod:'+items[i].ch;return start(i)}
  switch(cmd){
   case 'ctPage':return changePage(i);
   case 'ctInfo':return sourceInfo();
   case 'ctLens':lens=i;pageIndex=0;return period(ch);
   case 'ctPaper':return paper(i);
   case 'ctQuestion':return question(i);
   case 'ctYear':filter=i+'년';return search();
   case 'ctClose':clearHash();close();paint();break;
   case 'ctWho':setWho(i);return openHome();
   case 'ctHome':return openHome();
   case 'ctPeriod':return period(i);
   case 'ctList':if(returnTo.startsWith('ctPeriod:'))return period(items[id].ch,id,true);return menu(returnTo);
   case 'ctFind':return search();
   case 'ctUnits':return units();
   case 'ctUnit':return unit(i);
   case 'ctStats':return stats();
   case 'ctDist':return dist(i);
   case 'ctReview':return review();
   case 'ctExam':return exam(i);
   case 'ctPlay':if(!list.includes(i)){lens=0;list=[];returnTo='ctPeriod:'+items[i].ch}return start(i);
   case 'ctPick':return pick(i)
  }
 }
 function routeHash(){
  const hash=location.hash;
  if(hash==='#sources')return sourceInfo();
  if(hash==='#papers')return paper(0);
  if(/^#paper-(basic-)?[0-9]+-[0-9]+$/.test(hash)){
   const key=hash.slice(7),j=key.lastIndexOf('-'),idx=papers.findIndex(p=>p.id===key.slice(0,j)),q=Number(key.slice(j+1));
   if(idx>=0&&q>=1&&q<=50)return question(idx*50+q-1)
  }
  if(hash==='#chronicle'||hash==='#cases')return openHome();
  if(hash==='#challenge')return practice();
  if(hash.startsWith('#challenge-')){
   const d=drills.find(d=>hash==='#challenge-'+d.pid+'-'+d.no);
   drillFilter=0;return d?startDrill(d.id):practice()
  }
  if(/^#year-[0-9]{1,4}$/.test(hash)){filter=hash.slice(6)+'년';return search()}
  if(hash==='#lectures')return units();
  if(hash==='#distribution')return stats();
  if(hash==='#practice')return office.action('oxHome');
  if(hash.startsWith('#event-')){
   const v=Number(hash.slice(7))-1;
   if(!items[v])return openHome();
   lens=0;list=[];returnTo='ctPeriod:'+items[v].ch;return start(v)
  }
  office.routeHash()
 }
 return {action,routeHash,drills,items,ordered,years,periods,next,due,total,extra,forQuestion,questions,byQuestion,date}
})();
