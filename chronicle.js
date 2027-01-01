'use strict';
const chronicle=(()=>{
 const items=chronicleData.map(([date,ch,title,hook,why,stamp,refs],id)=>({
  id,date,ch,title,hook,why,stamp,refs,unit:stamp[0],dated:Number.isInteger(date)
 }));
 const years=items.filter(x=>x.dated).sort((a,b)=>a.date-b.date);
 const periods=chapters.map((_,ch)=>items.filter(x=>x.ch===ch));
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
 const next=()=>items[data().at]||items.find(x=>!done(x))||items[0];
 const date=x=>!x.dated?x.date:x.date<0?'기원전 '+(-x.date)+'년'+(x.date===-194?'경':''):x.date+'년';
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
  if(/^#(event-|chronicle|year-|challenge|distribution|lectures|cases$)/.test(location.hash)&&window.history?.replaceState)
   window.history.replaceState(null,'',location.pathname+location.search)
 }
 function openHome(){
  const x=next();return period(x.ch,x.id)
 }
 function line(x,desc=''){
  const state=data().pending[x.id]?'이어서':done(x)?'해결':x.dated?x.unit+'강':'배경';
  return B('ctPlay:'+x.id,'<span>'+date(x)+'</span><b>'+x.title+(desc?'<small>'+desc+'</small>':'')+'</b><em>'+state+'</em>','ctLine'+(done(x)?' solved':'')+(focusId===x.id?' current':''),'id="ctLine'+x.id+'"')
 }
 function listing(a,desc){
  list=a.map(x=>x.id);
  return '<div class="ctList">'+(a.length?a.map(x=>line(x,desc?.(x))).join(''):'<p>일치하는 기록이 없어. 다른 이름이나 연도를 찾아봐.</p>')+'</div>'
 }
 function spotlight(x,headline,body,go,action){
  return '<div class="ctHero">'+frame(x.ch)+'<div class="ctIntro"><strong>'+headline+'</strong><p>'+body+'</p>'+B(go,action)+'</div></div>'
 }
 const searchBox=()=>'<form id="ctSearch"><input type="search" enterkeyhint="search" id="ctQuery" maxlength="45" aria-label="사건, 인물, 연도 검색" placeholder="인물 · 사건 · 연도 검색" value="'+escapeHTML(filter)+'"><button type="submit" class="small">찾기</button></form>';
 const who=()=>'<div class="ctPeople">'+names.map((name,i)=>B('ctWho:'+i,art('kid'+i)+name,'ctPerson','aria-pressed="'+(s.player===i)+'"')).join('')+'</div>';
 function period(n,focus=-1,scroll=false){
  if(!periods[n])return openHome();
  ch=n;filter='';focusId=focus;returnTo='ctPeriod:'+n;
  const a=periods[n],d=a.filter(x=>x.dated),b=a.length-d.length;
  const x=a.find(x=>x.id===focus)||a.find(y=>!done(y))||a[0];
  const amount=(d.length?'사건 '+count(d)+' / '+d.length:'')+(b?(d.length?'　':'')+'배경 '+(count(a)-count(d))+' / '+b:'');
  const sel='<select aria-label="시대 선택" id="ctEra">'+chapters.map((c,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+number(i+1)+'　'+c.title+'　'+count(periods[i])+'/'+periods[i].length+'</option>').join('')+'</select>';
  const control='<div class="ctSwitch">'+B('ctPeriod:'+Math.max(n-1,0),'‹','small','aria-label="이전 시대" '+(n?'':'disabled'))+sel+B('ctPeriod:'+Math.min(11,n+1),'›','small','aria-label="다음 시대" '+(n===11?'disabled':''))+'</div>';
  const hero=spotlight(x,chroniclePeriods[n][0],chroniclePeriods[n][1],'ctPlay:'+x.id,data().pending[x.id]?'수사 이어하기':done(x)?'다시 도전':x.dated?'사건 수사 시작':'배경 수사 시작');
  show('한국사 사건 연표',tabs('ctHome')+control+hero+
   '<div class="ctProgress"><b>'+amount+'</b><progress value="'+count(a)+'" max="'+a.length+'"></progress></div>'+
   searchBox()+listing(a)+
   (n<11?sub('ctPeriod:'+(n+1),'다음 시대 · '+nameOf(n+1)):'')+who()+
   row(small('oxHome','40강 조합 연습'),small('dossier','이야기 수사'),small('exams','시험 풀기')),
   names[s.player]+' · 사건 '+count(years)+' / '+total+' · 배경 '+extra+'건','ctWide');
  if(scroll&&focus>=0)$('ctLine'+focus)?.scrollIntoView?.({block:'center'})
 }
 function search(){
  const key=norm(filter);
  if(!key)return openHome();
  returnTo='ctFind';focusId=-1;
  const year=filter.match(/^(기원전\s*|-)?(\d{1,4})년?$/);
  const hits=year?years.filter(x=>x.date===Number(year[2])*(year[1]?-1:1)):
   items.filter(x=>[x.title,date(x),x.hook,x.why,x.stamp[2]].some(v=>norm(v).includes(key)));
  show('전체 시대 검색',tabs('ctHome')+searchBox()+'<p>일치하는 기록 '+hits.length+'건</p>'+listing(hits,x=>nameOf(x.ch)),names[s.player]+' · 연도순','ctWide')
 }
 document.addEventListener('submit',ev=>{
  if(ev.target.id!=='ctSearch')return;ev.preventDefault();filter=$('ctQuery').value.trim();search()
 });
 document.addEventListener('change',ev=>{if(ev.target.id==='ctEra')period(+ev.target.value)});
 function units(){
  show('큰별쌤 강의와 연표',tabs('ctUnits')+'<p class="ctTip">1강에서 시험의 구성을 살피고, 2~40강은 관련 기록을 연도순으로 풀어 봐.</p>'+
   '<div class="ctUnits">'+inquiries.map((m,i)=>{
    const a=items.filter(x=>x.unit===i+1);
    return B('ctUnit:'+(i+1),'<span>'+number(i+1)+'강</span><b>'+m.lesson+'</b><small>'+(i?count(a)+' / '+a.length:'시험 안내')+'</small>','ctUnit')
   }).join('')+'</div>', '최태성TV · 심화별개념1','ctWide')
 }
 function unit(u){
  if(u===1)return stats();
  returnTo='ctUnit:'+u;focusId=-1;
  const a=items.filter(x=>x.unit===u),m=inquiries[u-1];
  show(m.lesson,tabs('ctUnits')+row(small('ctUnits','전체 강의'),ext(video(u,0),u+'강 처음부터 ↗'))+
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
  show('기출은 어떻게 나왔을까?',tabs('ctStats')+intro+'<p class="ctTip">기본 '+n+'회 · 심화 '+(papers.length-n)+'회에서 시대별로 몇 번 나왔는지 세었어. 막대는 왼쪽부터 1~10번, 11~20번 순이야. 각 줄에서 가장 높은 막대가 그 시대의 최다 구간이야.</p>'+head+table+
   '<details class="ctPanel"><summary>분석한 시험과 연결 기준</summary><p>'+[0,1].map(l=>(l?'심화':'기본')+' '+papers.filter(p=>p.level===l).map(p=>p.num).join('·')+'회').join('<br>')+'</p><p>문항마다 게임의 대표 시대를 한 곳만 부여했어. 복합 시대 문항의 분류는 달라질 수 있어. 이 표는 표본에서 직접 센 값이야.</p><p>사건과 같은 시대 또는 이웃 시대의 기출 해설에서 핵심어를 비교했어. '+byQuestion.size+'문항에서 제목 또는 해설 본문에 일치하는 말이 있었어. 보기 속 인물일 수도 있으니 출제 의도는 문항 원문에서 확인해 봐.</p><p>강의는 40강의 한국어 자막을 검색했어. 26강은 자동 자막을 썼고 다른 강의도 일부 시점은 자동 자막을 참고했어. 단어가 나오는 시점과 사건 전체를 설명하는 시점은 다를 수 있어.</p>'+
   row(ext('https://www.historyexam.go.kr/pageLink.do?link=examInfo','공식 평가 안내 ↗'),ext('https://contents.history.go.kr/','우리역사넷 ↗'))+'</details>'+row(small('ctUnits','40강 보기'),small('exams','모의 시험')),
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
 function exam(i){
  const p=last();if(!p)return stats();
  const refs=forQuestion(p.paper,i).sort((a,b)=>b.subject-a.subject);
  const a=refs.length?refs.map(r=>r.item).sort((a,b)=>a.id-b.id):periods[idx(p,i)];
  focusId=-1;returnTo='ctExam:'+i;
  const linked=drills.find(d=>d.pid===p.paper&&d.no===i+1);
  show((i+1)+'번과 함께 볼 연표','<p class="ctTip">'+(refs.length?'기출 해설에서 같은 단어를 찾았어. 문항의 중심 주제와 다를 수 있어.':'같은 시대에 배정된 기록을 모았어. 개별 사건과 직접 연결된 문항은 확인되지 않았어.')+'</p>'+
   (linked?sub('ctDrill:'+linked.id,linked.kind+' 도전 · '+linked.title):'')+
   row(small('read:'+i,'문항 해설로'),small('ctHome','연표 전체'))+listing(a,x=>{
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
  const a=periods[x.ch].filter(y=>y.dated===x.dated&&x.id!==y.id);
  const pool=a.length<3?items.filter(y=>x.id!==y.id&&y.dated===x.dated):a;
  const score=y=>Math.abs(y.id-x.id)-(x.unit===y.unit?2:0)-(y.refs.some(r=>r[3])?1:0);
  return shuffle(pool.sort((a,b)=>score(a)-score(b)).slice(0,6)).slice(0,2)
 }
 function sequence(x){
  const s=years.filter(y=>y.date!==x.date);
  const before=s.filter(y=>y.date<x.date).slice(-7),after=s.filter(y=>y.date>x.date).slice(0,7);
  const candidates=shuffle([...before,...after]);
  const first=candidates[0],second=candidates.find(v=>v.date!==first.date)||s.find(v=>v.date!==first.date);
  const pool=[first,second];
  return [x,...pool].sort((a,b)=>a.date-b.date).map(y=>y.id)
 }
 let id=0;
 const run=()=>data().pending[id];
 const choice=(x)=>shuffle([x,...nearby(x)]).map(v=>v.id);
 function make(x){
  const order=x.dated?sequence(x):[],tiles=shuffle(order);
  if(order.length&&tiles.every((n,i)=>order[i]===n))tiles.push(tiles.shift());
  return {stage:0,miss:[],wrong:[],picked:[],order,tiles,first:choice(x),last:choice(x),reverse:data().book[x.id]?.form==='evidence'}
 }
 const steps=x=>x.dated?['현장 단서','시간 복원','의미 추론']:['현장 단서','의미 추론'];
 function start(i){
  const x=items[i];if(!x)return openHome();
  id=i;const d=data();d.at=i;d.pending[i]??=make(x);save();view()
 }
 function view(){
  const x=items[id],r=run(),k=r.stage,a=steps(x),sort=x.dated&&k===1;
  const phase='<div class="ctSteps">'+a.map((name,n)=>'<b class="'+(n<k?'past':n===k?'now':'')+'">'+(n<k?'✓':(n+1)+'.')+' '+name+'</b>').join('')+'</div>';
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
  const nextId=items.find(y=>y.id>id&&!done(y))||items.find(y=>!done(y));
  d.at=nextId?.id??0;
  save();paint();report(x,r);if(clean)burst()
 }
 function sources(x){
  const [u,t,word,kind]=x.stamp;
  const link=ext(video(u,t),u+'강 · '+time(t)+' ↗');
  const exam=x.refs.map(([pid,i,word,subject])=>{
   const p=paperById.get(pid);
   return '<div class="ctRef">'+ext(explanation(p,i),label(p)+' '+(i+1)+'번 ↗')+'<span>'+p.points[i]+'점 · '+(subject?'해설 제목':'해설 본문')+' 「'+word+'」</span></div>'
  });
  return '<section class="ctPanel ctRefs"><strong>큰별쌤 · '+inquiries[u-1].lesson+'</strong><div class="ctRef">'+link+'<span>'+(kind==='asr'?'자동 ':'')+'자막 「'+word+'」</span></div>'+
   (exam.length?'<details><summary>기출 해설에서 찾은 핵심어 · '+exam.length+'문항</summary><p>보기나 배경 설명에만 등장할 수도 있어. 링크에서 어느 맥락인지 확인해 봐.</p>'+exam.join('')+'</details>':'<p>대조한 기출 해설에서 직접 겹치는 핵심어를 찾지 못했어.</p>')+
   small('ctDist:'+x.ch,'이 시대 기출 분포')+'</section>'
 }
 function report(x,r){
  const i=list.indexOf(x.id),more=i>=0&&i+1<list.length?items[list[i+1]]:null;
  const n=more||(returnTo.startsWith('ctPeriod')||returnTo==='ctHome'?items[x.id+1]:null);
  const related=drills.filter(d=>d.chain.some(y=>y.id===x.id));
  const summary=r.miss.length?'다시 볼 부분 · '+r.miss.map(k=>steps(x)[k]).join(' / '):'첫 시도에 모두 맞혔어!';
  const when=x.dated?'<div class="ctOrder">'+r.order.map(v=>'<div class="'+(v===x.id?'ctHere':'')+'"><b>'+date(items[v])+'</b>'+items[v].title+'</div>').join('')+'</div>':'';
  const peers=x.dated?years.filter(y=>y.id!==x.id&&y.date===x.date):[];
  const same=peers.length?'<div class="ctPeers"><b>같은 해에 일어난 일</b>'+peers.map(y=>small('ctPlay:'+y.id,y.title)).join('')+'</div>':'';
  const actions=row(n?B('ctPlay:'+n.id,n.ch!==x.ch?'다음 시대 수사':n.dated?'다음 사건':'다음 배경'):B('ctHome','연표로 돌아가기'),small('ctList','목록'));
  show(x.title,'<div class="ctVerdict">'+summary+'</div><div class="ctPanel"><b>단서</b><p>'+x.hook+'</p><b>의미와 변화</b><p>'+x.why+'</p></div>'+
   actions+when+same+(related.length?'<details class="ctPanel"><summary>이 사건으로 기출 도전 · '+related.length+'개</summary>'+related.map(d=>sub('ctDrill:'+d.id,d.label+' · '+d.title)).join('')+'</details>':'')+sources(x)+row(small('ctPlay:'+x.id,'반대로 풀기'),small('ctReview','복습 수첩'),ext('#event-'+(x.id+1),'사건 링크 ↗')),date(x)+' · '+(x.dated?'사건':'배경')+' 해결','ctPlay')
 }
 // The practice register is deliberately independent of the dated-event count.
 const finer={224:'음력 1월',225:'음력 4월 초',226:'음력 5월',228:'음력 11월',342:'4월'};
 function fact(n){
  if(Array.isArray(n))return {date:n[0],title:n[1],when:n[2]};
  return {...items[n-1],when:finer[n]}
 }
 const drills=chroniclePractice.map(([pid,no,title,order,others,why],id)=>({
  id,pid,no,title,why,chain:order.map(fact),outside:others?.map(fact),
  label:label(paperById.get(pid))+' '+no+'번',kind:others?'사이 찾기':'순서 복원'
 }));
 const when=x=>date({...x,dated:true})+(x.when?' '+x.when:'');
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
  if(cmd==='ctJump'){list=[];returnTo='ctPeriod:'+items[i].ch;return start(i)}
  switch(cmd){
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
   case 'ctPlay':if(!list.includes(i)){list=[];returnTo='ctPeriod:'+items[i].ch}return start(i);
   case 'ctPick':return pick(i)
  }
 }
 function routeHash(){
  const hash=location.hash;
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
   list=[];returnTo='ctPeriod:'+items[v].ch;return start(v)
  }
  office.routeHash()
 }
 return {action,routeHash,drills,items,years,periods,next,due,total,extra,forQuestion,questions,byQuestion,date}
})();
