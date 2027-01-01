'use strict';
// 수사국 진도는 기존 50편, 시험 점수, 상대 탐정 기록과 분리한다.
const office=(()=>{
 const data=()=>journal().office??={book:{},runs:{},current:0,history:[],seen:{},rounds:0,deck:null};
 const get=()=>data().runs[data().current];
 const due=()=>trails.due(data().book,today());
 const unlocked=(key,now=today())=>{
  const item=data().book[key];
  return key[0]==='u'&&item&&item.transfer==null&&item.due<=now&&now-item.last>=86400000
 };
 const followUp=()=>due().filter(k=>unlocked(k));
 const pct=(a,b)=>b?Math.round(a*100/b)+'%':'기록 전';
 const fmt=n=>n.toLocaleString('ko-KR');
 const code=n=>'제 '+fmt(n)+'호';
 const seq=n=>Array.from({length:n},(_,i)=>i);
 const mix=xs=>{const ys=shuffle(xs);if(xs.length>1&&ys.every((v,i)=>xs[i]===v))ys.push(ys.shift());return ys};
 const who=()=>'<div class="kids">'+names.map((n,i)=>B('oxWho:'+i,art('kid'+i)+n,'tag '+(s.player===i?'selected':''),'aria-pressed="'+(s.player===i)+'"')).join('')+'</div>';
 const emblem=(ch,cls='')=>'<div class="oxArt '+cls+'">'+frame(ch)+'<small>'+nameOf(ch)+' · 상상화</small></div>';
 const tabs=active=>'<div class="oxTabs">'+[['oxHome','오늘'],['oxUnits','40강'],['oxStats','학습 기록'],['oxCodes','사건 번호']].map(([k,t],i)=>B(k,t,'tag '+(i===active?'selected':''),'aria-pressed="'+(i===active)+'"')).join('')+'</div>';
 function open(title,body,tag,feature=''){
  modal(title,body,tag);dlg.classList.add('office');
  if(feature)dlg.classList.add(feature)
 }
 const unitLabel=u=>(u+1)+'강 · '+inquiries[u].mode;
 function pickUnit(ch=-1){
  const d=data(),recent=d.history.slice(0,3).map(x=>inquiries[x.unit].mode);
  const options=inquiries.map((m,i)=>({i,score:(d.seen[i]||0)*100+(recent.includes(m.mode)?10:0)+((i-25+40)%40)}))
   .filter(o=>ch<0||inquiries[o.i].ch===ch);
  // 먼저 다양한 조작을 경험하고, 한 번씩 배운 다음에는 약한 개념을 우선한다.
  return options.sort((x,y)=>x.score-y.score)[0]?.i??0
 }
 function recommend(){
  const d=data(),keys=due();
  if(keys.length){
   const key=keys.find(k=>k[0]==='t'||!d.history.slice(0,2).some(x=>x.unit===+k.slice(1)));
   if(!key)return [pickUnit(),-1,'새로운 방식으로 연습'];
   if(key[0]==='u')return [+key.slice(1),-1,'기억 점검이 필요한 현장'];
   const a=+key.slice(1);
   return [pickUnit(terms[a][0]),a,'다시 만날 단서가 있어']
  }
  const weak=weakQuestion();
  if(weak&&d.rounds%3===1)return [weak.unit,-1,'최근 시험 '+(weak.index+1)+'번 연계 수사'];
  return [pickUnit(),-1,d.rounds?'다음 현장':'첫 추천 사건']
 }
 function fromExam(p,index){
  if(p.paper){
   const topic=coachTalks[orig(p).coaching[index]];
   if(topic===47)return 35;
   if(topic>=1&&topic<=40)return topic-1
  }else if(p.level===0){
   const topic=caseTalks[index].find(k=>k<=40);
   if(topic!=null)return topic-1
  }
  return pickUnit(idx(p,index))
 }
 function weakQuestion(){
  const p=last();if(!p)return null;
  const missed=evaluate(p).miss;
  if(!missed.length)return null;
  const attempted=missed.filter(i=>p.answers[i]!==-1);
  const pool=attempted.length?attempted:missed;
  const entry=pool.map(index=>({index,unit:fromExam(p,index)}));
  return entry.sort((a,b)=>(data().seen[a.unit]||0)-(data().seen[b.unit]||0))[0]
 }
 function homeView(){
  const d=data(),r=get(),[u,,reason]=r?[r.unit,-1,'이어 할 사건']:recommend();
  const m=inquiries[u],pending=due().length,done=Object.keys(d.seen).length;
  const resume=!!d.deck,apply=followUp().length;
  open('시간 수사국',tabs(0)+who()+
   '<section class="oxHero">'+emblem(m.ch)+'<div><b>'+reason+' · '+unitLabel(u)+'</b><h3>'+m.title+'</h3><p>'+m.scene+'</p>'+
   B(r?'oxResume':'oxStart',r?'수사 이어하기':'현장으로 출발')+'</div></section>'+
   '<div class="oxCounts">'+B('oxUnits','<b>'+done+' / 40</b>수사 주제','oxCount')+B('oxReview','<b>'+(resume?'이어서':pending+'개')+'</b>'+(apply?'새 자료 도전':'기억 점검'),'oxCount')+B('oxStats','<b>'+Object.keys(d.book).length+' / 440</b>만난 학습 항목','oxCount')+'</div>'+
   '<p class="muted">현장을 조사하고 다섯 시대의 기록을 되찾아 줘. 번호를 알면 같은 사건을 다시 열 수 있어.</p>'+
   row(small('oxRandom','무작위 사건'),small('dossier',dueIds().length?'이야기 복습 '+dueIds().length+'개':'이야기 수사 50편'),small('exams','한능검')),'5,000억 가지 사건 조합 · '+names[s.player])
 }
 function links(u){
  const m=inquiries[u];
  return '<details class="watch"><summary>큰별쌤 영상 · '+(u+1)+'강 '+m.lesson+'</summary>'+
  m.points.map(([w,n])=>ext('https://www.youtube.com/watch?v='+m.video+'&amp;t='+n+'s',Math.floor(n/60)+'분 '+String(n%60).padStart(2,'0')+'초 · '+w)).join('')+
  '<small>최태성TV 심화별개념1 · 유튜브에서 열려. 관련 용어를 찾은 시각이야.'+(u===25?' 이 강의는 자동 자막을 참고했어.':'')+'</small></details>'
 }
 function units(filter=-1){
  const d=data();
  const modes=[...new Set(inquiries.map(x=>x.mode))];
  const list=inquiries.map((m,i)=>filter<0||m.mode===modes[filter]?
   B('oxUnit:'+i,'<b>'+(i+1)+'</b><span>'+m.title+'<small>'+m.lesson+' · '+m.mode+'</small></span><em>'+(d.seen[i]?'✓':'›')+'</em>','oxRow'):'').join('');
  open('40강 수사 지도',tabs(1)+'<div class="oxModes">'+['전체',...modes].map((w,i)=>B('oxUnits:'+(i-1),w,'small '+(filter===i-1?'ok':''))).join('')+'</div>'+
   '<p class="muted">처음엔 한 주제로 다섯 시대를 비교해. 해결한 뒤에는 단서가 바뀌어. 조사 중인 사건은 번호 탭에 남아.</p><div class="oxList">'+list+'</div>',names[s.player]+' · '+Object.keys(d.seen).length+' / 40개 주제 해결')
 }
 function stats(){
  const d=data(),m=trails.summary(d.book),pending=due(),worst=weakQuestion();
  const applied=Object.values(d.book).filter(x=>x.transfer!=null),fresh=followUp().length;
  const nextTime=Math.min(...Object.values(d.book).map(x=>x.due).filter(n=>n>today()));
  const per=chapters.map(c=>{
   const a=trails.groups[c.id].map(n=>d.book['t'+n]).filter(Boolean);
   return B('oxFocus:'+c.id,'<div><strong>'+c.title+'</strong><small>'+a.length+' / '+trails.groups[c.id].length+'개념</small></div><progress max="'+trails.groups[c.id].length+'" value="'+a.length+'"></progress>','oxEra')
  }).join('');
  const metric=(t,k,n)=>'<div><small>'+t+'</small><strong>'+pct(k,n)+'</strong><span>'+k+' / '+n+'</span></div>';
  open('도움 없이 기억한 기록',tabs(2)+
   '<div class="oxMetrics">'+metric('첫 만남 정답',m.first,m.count)+metric('하루 뒤 정답',m.right,m.delayed)+'<div><small>3단계 이상</small><strong>'+m.solid+'개</strong><span>전체 440개</span></div></div>'+
   '<p class="muted">개념 400개와 사건의 핵심 판단 40개를 추적해. 힌트나 재시도는 첫 정답에서 제외해. 하루 이상 지나 복습할 때 맞힌 횟수도 따로 세어.</p>'+
   '<div class="oxApply"><b>새 자료로 적용하기 · '+(applied.length?applied.filter(x=>x.transfer).length+' / '+applied.length+' 첫 정답':'아직 기록이 없어')+'</b><p>현장 수사 뒤 하루 이상 지나면 같은 개념을 새로운 상황에 적용해 봐. 첫 도전만 기록해.</p><strong>'+(fresh?'지금 도전할 새 문제 '+fresh+'개':Number.isFinite(nextTime)?'다음 예약 복습 · '+Math.ceil((nextTime-today())/86400000)+'일 뒤':'현장을 해결하면 복습이 예약돼.')+'</strong></div>'+
   row(B('oxReview',d.deck?'기억 점검 계속':pending.length?'지금 복습 '+pending.length+'개':'연습 문제 풀기'),small('exams','한능검 실전 점검'))+
   (!worst?'':sub('oxExam:'+worst.index,'최근 시험 '+(worst.index+1)+'번 연계 수사 · '+inquiries[worst.unit].title))+
   '<h3>시대별로 만난 개념</h3><small>원하는 시대를 눌러 집중 수사해 봐.</small><div class="oxEras">'+per+'</div>'+
   '<details class="watch"><summary>복습 시기와 기록 보관</summary><p>혼자 맞히면 1일, 3일, 7일, 이후 21일 간격으로 다시 만나. 놓친 단서는 바로 복습할 수 있어. 미리 푼 것은 단계가 오르지 않아.</p><p>공개 시험 성적은 한능검 메뉴에서 따로 확인해. 이 기록은 같은 브라우저에만 저장돼.</p></details>',names[s.player]+' · 수사 완료 '+d.rounds+'회 · 복습 대기 '+pending.length+'개')
 }
 function codes(error=''){
  const d=data(),active=Object.values(d.runs).sort((a,b)=>b.updated-a.updated);
  const line=(r,state)=>B('oxId:'+r.id,'<span>'+code(r.id)+'<small>'+inquiries[r.unit].title+'</small></span><em>'+state+'</em>','oxRow oxCode');
  open('사건 번호 찾기',tabs(3)+
   '<label class="oxLabel" for="caseNumber">1부터 500,000,000,000까지 입력해 줘.</label><div class="oxInput"><input id="caseNumber" inputmode="numeric" autocomplete="off" maxlength="18" placeholder="예) 500000000000">'+B('oxGo','열기')+'</div>'+
   (error?'<p class="warn" role="alert">'+error+'</p>':'')+
   row(small('oxRandom','새 번호 뽑기'))+
   '<details class="watch"><summary>5,000억 가지는 어떻게 만들었을까?</summary><p>40개 현장 중 하나와 도감 400개념을 활용해. 현장 단원 기록 한 장에 서로 다른 네 단원의 기록을 한 장씩 더해. 같은 현장의 같은 다섯 장은 한 번만 세어.</p><p>가능한 '+fmt(trails.capacity)+'가지 중 5,000억 조합에 번호를 붙였어. 한 사건에서 보기를 섞거나 다시 푸는 건 같은 사건이야.</p></details>'+
   (active.length?'<h3>이어서 수사하기</h3>'+active.map(r=>line(r,'이어서')).join(''):'')+
   (d.history.length?'<h3>최근 해결한 사건</h3>'+d.history.map(r=>line(r,'다시')).join(''):''),
   '시간 수사국 · '+names[s.player]);
  $('caseNumber')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();action('oxGo')}})
 }
 function saveRun(r){r.updated=today();save()}
 function start(entry){
  if(!entry){codes('사건 번호가 범위를 벗어났어. 숫자를 확인해 줘.');return}
  const {id,unit}=entry,d=data();d.current=id;
  if(!d.runs[id]){
   // 방문했을 뿐 조작하지 않은 사건은 번호로 즉시 재생할 수 있다.
   const previews=Object.values(d.runs).filter(x=>!x.touched).sort((a,b)=>a.updated-b.updated);
   while(previews.length>=12)delete d.runs[previews.shift().id];
   const m=inquiries[unit];
   d.runs[id]={...entry,stage:'field',order:mix(seq(m.items.length)),flips:m.items.map(()=>shuffle([0,1])),picked:[],part:0,totals:m.items.map(()=>0),lab:{},wrong:0,tip:false,queue:shuffle(entry.cards),mistakes:[],recovered:0,archive:shuffle(entry.cards),verdict:shuffle([0,1])}
  }
  saveRun(get());view()
 }
 function request(unit,term=-1){
  const d=data();
  // 첫 탐험에서는 같은 주제의 기록을 비교하고 이후에는 다양한 기록을 섞어 회상한다.
  if(term===-1&&!d.seen[unit])return start(trails.decode(inquiries[unit].featured));
  let id;
  for(let j=0;j<10;j++){
   id=trails.pick(unit,term);
   if(!d.runs[id]&&!d.history.some(x=>x.id===id))break
  }
  start(trails.decode(id))
 }
 const url=id=>location.origin+location.pathname+'#case-'+id;
 function share(id){
  const out=$('oxShare');
  if(!out)return;
  out.innerHTML='<input class="oxUrl" id="oxUrl" aria-label="사건 주소" readonly value="'+escapeHTML(url(id))+'"><small id="oxCopied" role="status">주소를 선택해서 복사할 수 있어.</small>';
  $('oxUrl').select();
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url(id)).then(()=>{if($('oxCopied'))$('oxCopied').textContent='주소를 복사했어. 같은 번호로 함께 풀어 봐.'}).catch(()=>{})
 }
 const nav=id=>'<div class="oxNav">'+small('oxHome','수사국')+small('oxShare:'+id,'주소 복사')+small('close','지도로')+'</div><div id="oxShare"></div>';
 function scene(r,title,body){
  const index=['field','clue','sort','end'].indexOf(r.stage);
  const steps=['현장','기록 '+Math.min(5,r.recovered)+'/5','분류','결론'].map((x,i)=>'<span class="'+(index===i?'now':index>i?'done':'')+'">'+x+'</span>').join('');
  open(title,'<div class="oxSteps">'+steps+'</div>'+body+nav(r.id),names[s.player]+' · '+code(r.id)+' · '+unitLabel(r.unit),'oxPlay')
 }
 function view(){
  const r=get();if(!r)return homeView();
  if(r.stage==='field')return field(r);
  if(r.stage==='clue')return drill(r);
  if(r.stage==='sort')return classify(r);
  return verdict(r)
 }
 const err=t=>'<div class="oxReply" role="status">'+(t||'')+'</div>';
 function pick(n,t,state=false,cls=''){
  return B('oxPick:'+n,t,'oxPick '+cls+(state?' oxOn':''),'aria-pressed="'+state+'"')
 }
 function layout(m,r){
  const items=m.items,a=r.picked,i=a.length,l=r.lab;
  if(m.mode==='연표'||m.mode==='지도'){
   const map=m.mode==='지도';
   return '<h3>'+(map?'방문할 순서대로 길을 이어 줘.':'이른 일부터 차례로 눌러 줘.')+'</h3><div class="oxPath '+(map?'oxTrip':'')+'">'+items.map((_,k)=>'<span class="'+(i>k?'set':'')+'">'+(i>k?items[a[k]][0]:k+1)+'</span>').join('')+'</div>'+
   '<div class="oxGrid">'+r.order.filter(j=>!a.includes(j)).map(j=>pick(j,items[j][0])).join('')+'</div>'
  }
  if(m.mode==='복원'){
   return '<h3>필요한 증거 두 장 · '+i+'/2</h3><div class="oxGrid">'+r.order.map(j=>pick(j,(a.includes(j)?'✓ ':'')+items[j][0],a.includes(j))).join('')+'</div>'
  }
  if(m.mode==='장부'){
   const ratio=r.unit===23?3:r.unit===25?2:1;
   const total=items.reduce((s,x)=>s+Number(x[1])*ratio,0),left=total-r.totals.reduce((a,b)=>a+b,0);
   return '<div class="oxStore"><strong>남은 '+(ratio===3?'표시 ':'곡식 ')+left+(ratio===3?'개':'몫')+'</strong><div>'+seq(total).map(i=>'<i class="'+(i>=left?'out':'')+'"></i>').join('')+'</div></div>'+
   items.map(([n,v],j)=>'<div class="oxHouse"><span>'+n+(ratio===1?'':'<small>'+v+(ratio===2?'일':'결')+'</small>')+'</span>'+
   B('oxMinus:'+j,'−','small','aria-label="'+n+' 한 개 빼기" '+(r.totals[j]?'':'disabled'))+'<strong>'+r.totals[j]+'</strong>'+
   B('oxPlus:'+j,'+','small','aria-label="'+n+' 한 개 더하기" '+(left?'':'disabled'))+'</div>').join('')+'<small>수치를 단순화한 가상 장부야.</small>'
  }
  if(m.mode==='실험'){
   if(r.unit===14){
    return '<p>목표 인쇄물　<b>강 산</b></p><div class="oxTypes '+(l.movable?'loose':'')+'"><b>'+(l.swap?'강':'산')+'</b><b>'+(l.swap?'산':'강')+'</b></div>'+
     row(pick(0,'목판',!l.movable),pick(1,'낱활자',!!l.movable))+row(small('oxPick:2','두 글자 맞바꾸기'))
   }
   const meter=(label,n,text)=>'<div><b>'+label+'</b><div class="oxMeter">'+seq(3).map(i=>'<i class="'+(n>i?'on':'')+'"></i>').join('')+'</div>'+text+'</div>';
   return '<div class="oxPair">'+pick(0,l.dark?'햇빛 비추기':'햇빛 가리기',!!l.dark)+pick(1,l.dry?'물 틀기':'물 잠그기',!!l.dry)+'</div><div class="oxGauges">'+
    meter('앙부일구',l.dark?0:1+(l.tick||0),l.dark?'그림자 없음':'그림자 위치 '+(1+(l.tick||0)))+
    meter('자격루',l.dry?1:1+(l.tick||0),l.dry?'수위 고정':'물 높이 '+(1+(l.tick||0)))+'</div>'+
    B('oxPick:2','시간 한 칸 보내기','small',l.tick===2?'disabled':'')+'<small class="oxNote">원리 모형 · 조건을 바꾸면 처음부터 관찰해.</small>'
  }
  if(m.mode==='판정'||m.mode==='협상'){
   const num=m.mode==='판정'?r.order[i]:i,entry=items[num];
   return '<b>'+(m.mode==='판정'?'기록 판정':'교섭')+' '+(i+1)+' / '+items.length+'</b><p class="oxQuote">'+entry[0]+'</p>'+
   '<div class="oxPair">'+(m.mode==='판정'?pick(1,'맞는 설명')+pick(0,'맞지 않거나 근거 부족'):r.flips[i].map(j=>pick(j,entry[j+1])).join(''))+'</div>'
  }
  const isNet=m.mode==='관계';
  return '<h3>'+(isNet?'관계의 선을 이어 줘.':'빈칸에 넣을 짝을 골라 줘.')+'</h3><div class="oxRelations">'+items.map(([w],j)=>'<div class="'+(j===i?'current':'')+'"><span>'+w+'</span><i>'+(isNet?'→':'∙')+'</i><b>'+(j<i?items[a[j]][1]:j===i?'?':'…')+'</b></div>').join('')+'</div><div class="oxPair">'+r.order.filter(j=>!a.includes(j)).map(j=>pick(j,items[j][1])).join('')+'</div>'
 }
 function field(r){
  const m=inquiries[r.unit],check=['연표','지도','복원','장부','실험'].includes(m.mode);
  scene(r,m.title,'<div class="oxField"><section>'+emblem(m.ch)+'<p id="narration">'+m.scene+'</p>'+(window.speechSynthesis?B('listen','들어 보기','voice','id="voice"'):'')+'</section>'+
   '<section class="oxPanel">'+layout(m,r)+err(r.msg)+
   (r.tip?'<div class="oxHint">'+m.hint+'</div>':'')+
   row(...(check?[B('oxCheck','조사 확인')]:[]),...(r.tip?[]:[small('oxTip','힌트')]),small('oxReset','다시 놓기'))+'</section></div>')
 }
 function redraw(r){
  const last=document.activeElement?.dataset?.go,top=dlg.scrollTop;saveRun(r);view();
  if(r.stage==='field'){dlg.scrollTop=top;if(last&&/^ox(Plus|Minus|Pick):\d+$/.test(last))dlg.querySelector('[data-go="'+last+'"]')?.focus?.({preventScroll:true})}
 }
 function miss(r,msg){r.wrong++;r.msg=msg;if(r.wrong>=2)r.tip=true;beep(-1);redraw(r)}
 function nextField(r){r.stage='clue';r.msg='';r.tip=false;beep(1);redraw(r)}
 function operate(cmd,n){
  const r=get();if(!r||r.stage!=='field')return;
  const {mode,items}=inquiries[r.unit],a=r.picked,l=r.lab,i=a.length;r.msg='';r.touched=true;
  if(cmd==='oxReset'){r.picked=[];r.totals.fill(0);r.lab={}}
  else if(cmd==='oxTip'){r.tip=true;r.help=true}
  else if(cmd==='oxPlus'||cmd==='oxMinus'){r.totals[n]+=cmd==='oxPlus'?1:-1}
  else if(cmd==='oxPick'){
   if(mode==='협상'||mode==='판정'){
    const correct=mode==='협상'?0:+items[r.order[i]][1];
    if(n!==correct)return miss(r,mode==='협상'?'상대가 요구한 조건과 어긋났어. 다시 생각해 봐.':'그 기록을 뒷받침할 근거가 있는지 살펴봐.');
    a.push(n);if(a.length===items.length)return nextField(r);
    r.msg='좋아, 다음 기록도 살펴보자!'
   }else if(mode==='관계'||mode==='대조'){
    if(n!==i)return miss(r,'이 짝은 ‘'+items[n][0]+'’에 해당해. 다른 짝을 찾아봐.');
    a.push(n);if(a.length===items.length)return nextField(r)
   }else if(mode==='복원'){
    if(a.includes(n))a.splice(a.indexOf(n),1);
    else if(a.length<2)a.push(n);else r.msg='선택한 증거를 다시 누르면 바꿀 수 있어.'
   }else if(mode==='실험'){
    if(r.unit===14){
     if(n===2){if(!l.movable)r.msg='통판에서는 글자 하나만 옮길 수 없어.';else l.swap=!l.swap}
     else {l.movable=n===1;l.swap=false}
    }else if(n===2)l.tick=Math.min(2,(l.tick||0)+1);
    else{const k=n===0?'dark':'dry';l[k]=!l[k];l.tick=0}
   }else if(!a.includes(n))a.push(n)
  }else if(cmd==='oxCheck'){
   if(mode==='연표'||mode==='지도'){
    if(i<items.length)r.msg='남은 조각을 모두 이어 줘.';
    else{
     const cut=a.findIndex((v,j)=>v!==j);
     if(cut<0)return nextField(r);
     a.splice(cut);return miss(r,(cut+1)+'번째부터 다시 살펴봐. 맞힌 부분은 남겨 뒀어.')
    }
   }else if(mode==='복원'){
    if(i!==2)r.msg='증거를 두 장 골라 줘.';
    else if(a.every(j=>j<2))return nextField(r);
    else return miss(r,a.some(j=>j<2)?'한 장은 맞아. 다른 한 장을 바꿔 봐.':'두 장 모두 다른 자료야. 다시 살펴봐.')
   }else if(mode==='장부'){
    const ratio=r.unit===23?3:r.unit===25?2:1;
    const expected=items.map(e=>+e[1]*ratio);
    if(r.totals.every((v,j)=>v===expected[j]))return nextField(r);
    if(r.totals.reduce((sum,v,j)=>sum+expected[j]-v,0))r.msg='아직 남은 몫이 있어. 모두 나눠 줘.';
    else return miss(r,ratio===1?'생산량에서 반출량을 빼 봐.':'같은 한 단위당 돌아가는 양이 같은지 봐. 빼기 버튼으로 조절할 수 있어.')
   }else if(mode==='실험'){
    if(r.unit===14?l.movable&&l.swap:l.dark&&!l.dry&&l.tick)return nextField(r);
    if(r.unit===20&&!l.tick)r.msg='시간을 한 칸 보내고 변화를 관찰해 봐.';
    else return miss(r,r.unit===14?'낱활자로 목표 순서를 맞춰 줘.':'구름은 햇빛만 가려. 물은 계속 흘러야 해.')
   }
  }
  redraw(r)
 }
 // 사건 본편과 복습은 항목별로 같은 학습 기록을 쓰고, 진행 중인 문제는 따로 보관한다.
 function task(key,review=false){
  const index=+key.slice(1),previous=data().book[key],reverse=previous?!previous.form:false;
  if(key[0]==='u'){
   const m=inquiries[index],fresh=unlocked(key);
   if(fresh)return {key,index,unit:true,apply:true,reverse:true,prompt:m.test[0],choices:shuffle([0,1,2]),help:m.hint,hidden:true};
   return {key,index,unit:true,reverse:false,prompt:m.ask,choices:shuffle([0,1]),help:m.hint,hidden:review}
  }
  const [ch,cat,name,text]=terms[index];
  const question=name==='승정원'?'왕의 명령을 전달하고 매일 왕실의 업무를 일기에 적은 비서 기관':text;
  const candidates=trails.groups[ch].filter(j=>j!==index&&!terms[j][2].includes(name)&&!name.includes(terms[j][2]));
  const similar=shuffle(candidates.filter(j=>terms[j][1]===cat));
  const alt=[...new Set([...similar,...shuffle(candidates)])].slice(0,2);
  return {key,index,unit:false,reverse,prompt:reverse?name:question,choices:shuffle([index,...alt]),help:nameOf(ch)+' · '+cat+' 단원이야. '+(reverse?'핵심 낱말은 ‘'+text.split(' ')[0]+'’이야.':'이름의 첫 글자는 ‘'+name[0]+'’이야.'),hidden:!!previous&&(review||previous.due<=today())}
 }
 const target=t=>t.unit?0:t.index;
 const option=(t,x)=>t.apply?inquiries[t.index].test[1].split('/')[x]:t.unit?inquiries[t.index].options[x]:terms[x][t.reverse?3:2];
 function theme(r){
  const m=inquiries[r.unit];
  return m?.featured===r.id?m.theme:''
 }
 function drill(r){
  const solo=r.stage==='practice',current=r.queue[0];
  const t=r.test??=task(solo?current:'t'+current,solo);
  const complete=t.answer!=null,hit=t.answer===target(t);
  const title=t.apply?'새 자료로 도전':t.unit?'핵심 판단 다시 보기':t.reverse?'어떤 설명이 맞을까?':'기록의 이름을 찾아 줘';
  let body=(solo?'':(r.recovered===0?'<p class="oxGuide">'+(theme(r)?'<b>‘'+theme(r)+'’</b> 주제로 다섯 시대를 비교해 보자.':'현장에 다섯 시대의 기록이 섞였어.')+' 이름과 설명을 짝지은 뒤 같은 단원의 기록을 찾아 줘.</p>':''))+'<div class="oxPrompt"><b>'+(t.unit?unitLabel(t.index):t.reverse?'이름에서 설명 떠올리기':'설명에서 이름 떠올리기')+'</b><p id="narration">'+t.prompt+'</p></div>';
  if(complete){
   const detail=t.apply?inquiries[t.index].test[2]:t.unit?inquiries[t.index].why:terms[t.index][3];
   body+='<div class="oxResult '+(hit?'right':'retry')+'"><h3>'+(hit?(t.tip?'도움을 받아 찾았어':'맞아, 기록을 찾았어!'):'두 단서를 비교해 봐')+'</h3>'+
    '<p><b>'+(t.unit?option(t,0):terms[t.index][2])+'</b> · '+detail+'</p>'+
    (hit?'':t.unit?'<p>고른 답 · '+option(t,t.answer)+'</p>':'<p class="oxOther">고른 기록 · '+terms[t.answer][2]+'<br>'+terms[t.answer][3]+'</p>')+
    (hit&&!t.tip?'':'<small>잠시 뒤에 한 번 더 풀어 보자.</small>')+'</div>'+
    row(B(solo?'oxReviewNext':'oxNext',r.queue.length===1&&hit&&!t.tip?(solo?'결과 확인':'기록 분류하기'):'다음 단서'))
  }else{
   if(t.hidden)body+='<p>보기를 열기 전에 머릿속으로 답을 말해 봐.</p>'+row(B(solo?'oxUnmaskReview':'oxUnmask','보기 열기'));
   else body+='<div class="opts">'+t.choices.map((x,i)=>B((solo?'oxRecall:':'oxAnswer:')+x,'<span>'+('①②③'[i])+'</span>'+escapeHTML(option(t,x)),'opt')).join('')+'</div>'+
    (t.tip?'<div class="oxHint">'+t.help+'</div>':row(small(solo?'oxReviewTip':'oxClueTip','힌트 보기')))
  }
  save();
  if(solo)open(title,body+row(small('oxHome','잠시 멈추기')),names[s.player]+' · 기억 점검 '+r.recovered+' / '+r.size,'oxPlay');
  else scene(r,title,body)
 }
 function testAction(cmd,i){
  const solo=['oxRecall','oxReviewNext','oxReviewTip','oxUnmaskReview'].includes(cmd);
  const d=data(),r=solo?d.deck:get(),t=r?.test;
  if(!t||r.stage!==(solo?'practice':'clue'))return;
  if(cmd==='oxNext'||cmd==='oxReviewNext'){
   if(t.answer==null)return;
   const k=r.queue.shift();
   if(t.answer!==target(t)||t.tip)r.queue.push(k);
   else r.recovered++;
   r.test=null;
   if(!r.queue.length){
    if(solo){
     d.deck=null;save();beep(1);
     open('기억 점검 완료','<p class="oxQuote">'+r.size+'개를 모두 찾아냈어.</p><p>이번 점검에서 첫 시도에 혼자 맞힌 항목 '+(r.size-r.mistakes.length)+'개 · 다시 연습한 항목 '+r.mistakes.length+'개</p>'+row(B('oxHome','수사국으로'),small('oxStats','학습 기록'),...(due().length?[small('oxReview','복습 계속')]:[])),names[s.player]);burst();return
    }
    r.stage='sort';saveRun(r);return view()
   }
  }else if(t.answer==null){
   if(cmd==='oxReviewTip'||cmd==='oxClueTip')t.tip=true;
   else if(cmd==='oxUnmask'||cmd==='oxUnmaskReview')t.hidden=false;
   else{
    if(!t.choices.includes(i)||t.hidden)return;
    t.answer=i;
    const ok=i===target(t);
    if((!ok||t.tip)&&!r.mistakes.includes(t.key))r.mistakes.push(t.key);
    const mark=trails.observe(d.book,t.key,ok&&!t.tip,t.reverse,today());
    if(t.apply&&mark.transfer==null)mark.transfer=ok&&!t.tip;
    beep(ok?1:-1)
   }
  }
  r.updated=today();drill(r)
 }
 function review(){
  const d=data();
  if(!d.deck){
   let queue=[...new Set([...followUp(),...due()])].slice(0,5);
   if(!queue.length){
    queue=shuffle(Object.keys(d.book)).slice(0,5);
    if(!queue.length)queue=shuffle(trails.groups[room().id]).slice(0,5).map(i=>'t'+i)
   }
   d.deck={stage:'practice',queue,size:queue.length,mistakes:[],recovered:0}
  }
  drill(d.deck)
 }
 function classify(r){
  const m=inquiries[r.unit],ch=m.ch;
  const body='<p>다섯 기록 중 도감의 <strong>‘'+nameOf(ch)+'’</strong> 단원에 들어 있는 한 장을 골라 줘.</p>'+
   '<div class="oxCabinet">'+r.archive.map(j=>B('oxSort:'+j,terms[j][2]+(r.rejected?.includes(j)?'<small>'+nameOf(terms[j][0])+'</small>':''),'oxPick',r.rejected?.includes(j)?'disabled':'')).join('')+'</div>'+
   err(r.msg)+(r.tip?'<div class="oxHint">'+terms[r.anchor][3]+'</div>':row(small('oxSortTip','단서 다시 보기')))+
   '<small class="oxNote">여러 시대에 걸친 주제는 게임 도감의 분류를 기준으로 해.</small>';
  scene(r,'어느 서랍에 돌려놓을까?',body)
 }
 function sortRecord(i){
  const r=get();if(r?.stage!=='sort'||!r.archive.includes(i))return;
  if(i===r.anchor){r.stage='end';r.msg='';beep(1)}
  else{(r.rejected??=[]).push(i);r.wrong++;r.msg='이 기록은 ‘'+nameOf(terms[i][0])+'’ 칸에 있어. 다른 기록을 살펴봐.';beep(-1)}
  redraw(r)
 }
 function verdict(r){
  const m=inquiries[r.unit];
  scene(r,'최종 보고서','<div class="oxPrompt"><b>'+m.title+'</b><p>'+m.ask+'</p></div><div class="opts">'+r.verdict.map(i=>B('oxVerdict:'+i,m.options[i],'opt',i===1&&r.failed?'disabled':'')).join('')+'</div>'+err(r.failed?m.why:''))
 }
 function finish(i){
  const d=data(),r=get();
  if(!r||r.stage!=='end')return;
  const m=inquiries[r.unit];
  if(!r.failed)trails.observe(d.book,'u'+r.unit,i===0&&!r.wrong&&!r.help,false,today());
  if(i!==0){r.failed=true;beep(-1);return redraw(r)}
  const clean=!r.failed&&!r.wrong&&!r.help;
  d.rounds++;d.seen[r.unit]=(d.seen[r.unit]||0)+1;
  d.history=[{id:r.id,unit:r.unit},...d.history.filter(x=>x.id!==r.id)].slice(0,12);
  delete d.runs[r.id];d.current=0;
  save();paint();beep(1);
  const report='<div class="oxWin">'+loot(m.ch)+'<div><b>'+m.title+'</b><p>'+m.why+'</p></div></div>'+
   '<p>다섯 기록 중 첫 시도에 혼자 찾은 기록 <b>'+(5-r.mistakes.length)+'장</b> · '+(clean?'현장 추론 성공':'현장 추론 복습 예정')+'</p>'+
   row(B('oxStart','다음 수사'),...(due().length?[small('oxReview','기억 점검')]:[]),small('oxStats','학습 기록'))+
   '<details class="watch"><summary>되찾은 기록 5장'+(theme(r)?' · '+theme(r):'')+'</summary>'+r.cards.map(j=>'<p><b>'+nameOf(terms[j][0])+' · '+terms[j][2]+'</b><br>'+terms[j][3]+'</p>').join('')+'</details>'+
   links(r.unit)+row(small('train:'+m.ch,'이 시대 한능검 연습'),small('oxId:'+m.featured,'주제 수사 다시 풀기'))+nav(r.id);
  open('사건 해결!',report,names[s.player]+' · '+code(r.id)+' · '+Object.keys(d.seen).length+' / 40주제');burst()
 }
 function action(cmd,i){
  const d=data(),r=get();
  switch(cmd){
   case 'oxHome':return homeView();
   case 'oxUnits':return units(Number.isInteger(i)?i:-1);
   case 'oxWho':setWho(i);return homeView();
   case 'oxStats':return stats();
   case 'oxCodes':return codes();
   case 'oxGo':return start(trails.parse($('caseNumber').value));
   case 'oxShare':return share(i);
   case 'oxId':return start(trails.decode(i));
   case 'oxUnit':return request(i);
   case 'oxFocus':return request(pickUnit(i));
   case 'oxExam':if(last())return request(fromExam(last(),i));return stats();
   case 'oxRandom':return start(trails.decode(1+Math.floor(Math.random()*trails.limit)));
   case 'oxStart':{const [unit,term]=recommend();return request(unit,term)}
   case 'oxResume':return view();
   case 'oxReview':return review();
   case 'oxSortTip':if(r?.stage==='sort'){r.tip=true;r.help=true;redraw(r)}return;
   case 'oxSort':return sortRecord(i);
   case 'oxVerdict':return finish(i);
   case 'oxCheck':case 'oxTip':case 'oxReset':case 'oxPlus':case 'oxMinus':case 'oxPick':return operate(cmd,i);
   default:return testAction(cmd,i)
  }
 }
 function routeHash(){
  if(location.hash==='#cases')return homeView();
  if(location.hash.startsWith('#case-'))return start(trails.parse(location.hash.slice(6)))
 }
 return {action,routeHash,data,get,due,pickUnit,task,fromExam}
})();
