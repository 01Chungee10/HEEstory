'use strict';
// 각 탐험가는 자신의 사건, 복습 대기열, 시대별 최종 도전을 가진다.
function newJournal(){return {solved:{},badges:{},due:{},open:{},round:null,bookmark:null}}
const journal=()=>s.journals[s.player];
const solvedIn=c=>c.ids.filter(i=>journal().solved[i]).length;
const badgeCount=()=>Object.keys(journal().badges).length;
const solvedCount=()=>Object.keys(journal().solved).length;
const dueIds=()=>Object.keys(journal().due).map(Number).filter(i=>journal().due[i].time<=today())
 .sort((a,b)=>journal().due[a].time-journal().due[b].time);
const tally=(n,total)=>'<span class="ticks" aria-label="'+total+'개 중 '+n+'개 완료">'+Array.from({length:total},(_,j)=>'<i class="'+(j<n?'lit':'')+'"></i>').join('')+'</span>';
const caseNames=['돌에 남은 흔적','불 위의 그릇','누구의 무덤일까','곡식으로 갚는 벌','한겨울의 축제','배에 실은 돈','사라진 이름표','아버지와 아들의 비석','도망친 왕실','돌에 새긴 국경','어제의 동맹','강 하구로 간 함대','일본에 보낸 편지','해적이 막은 길','왕의 혼인','시험장의 문','전쟁을 멈춘 말','북쪽으로 가는 군대','무인들의 분노','섬으로 간 궁궐','마지막 항로','빼앗긴 논','두 번의 기념일','새 글자의 생일','사라진 법전 목차','학의 날개','두 집의 세금','성 안의 두 목소리','사라진 베 한 필','성벽 위의 돌','사라진 왕실의 책','재판은 누가 할까','농민들의 간판','논 주인의 증명서','황제의 밀서','신문에 실린 모금','칼을 찬 교사','두 번의 만세','찢어진 전투 일지','한 글자 다른 단체','두 도시의 기록','충칭의 깃발','두 장의 달력','첫 투표용지','멈춘 전투','투표함의 비밀','옷과 배가 들려준 이야기','광주에서 온 사진','내 손으로 뽑는 대통령','처음 만난 두 정상'];
function pendingCase(c){
 const j=journal();
 return c.ids.find(i=>j.open[i])??c.ids.find(i=>!j.solved[i])
}
function nextTask(){
 const j=journal();
 if(j.round)return ['roundResume',j.round.ch<0?'복습 이어하기':'결전 이어하기'];
 if(j.bookmark!=null&&j.open[j.bookmark])return ['case:'+j.bookmark,'수사 이어하기'];
 const open=Object.keys(j.open)[0];
 if(open!=null)return ['case:'+open,'수사 이어하기'];
 const c=chapters.find(x=>solvedIn(x)===x.ids.length&&!j.badges[x.id]);
 if(c)return ['boss:'+c.id,'시대 결전'];
 if(dueIds().length)return ['revisit','단서 복습'];
 const id=missions.findIndex(m=>!j.solved[m.id]);
 return id<0?['dossier','수사 기록']:['case:'+id,'수사 시작']
}
function shelfLabel(){
 const n=dueIds().length;
 return '사건 수첩'+(n?'<span class="alertDot" aria-label="복습 '+n+'개"></span>':'')
}
function dossier(){
 const j=journal(),n=dueIds().length,[go,label]=nextTask();
 const who=names.map((name,i)=>B('detective:'+i,art('kid'+i)+name,'tag '+(i===s.player?'selected':''),'aria-pressed="'+(i===s.player)+'"')).join('');
 const cards=chapters.map(c=>{
  let num=solvedIn(c),won=j.badges[c.id];
  return B('caseList:'+c.id,frame(c.id)+'<strong>'+c.title+'</strong><small>'+(won?'★ 인장 획득':num===c.ids.length?'결전 준비 완료':num+' / '+c.ids.length+' 해결')+'</small>','album')
 }).join('');
 modal('시간 탐정 수첩','<div class="kids">'+who+'</div><p class="muted">현장에서 선택하고 뒤섞인 단서 두 장을 찾아 봐.<br>한 시대를 모두 풀면 마지막 결전이 열려!</p><p class="dueLine">지금 복습 '+n+'개 · 예약 '+(Object.keys(j.due).length-n)+'개</p>'+
 row(...(go!=='dossier'?[B(go,label)]:[]),small('lessons','큰별쌤 영상'),...(n&&!j.round&&go!=='revisit'?[small('revisit','복습 '+n+'개')]:[]))+
 '<div class="shelves caseShelf">'+cards+'</div>'+row(small('collections','그림 도감'),small('shelf','지도 보물'),goin),
 '사건 '+solvedCount()+' / 50　·　인장 '+badgeCount()+' / 12');dlg.classList.add('wide')
}
function caseList(k){
 const j=journal(),c=chapters[k],done=solvedIn(c),won=j.badges[k];
 const action=done===c.ids.length?B('boss:'+k,won?'결전 다시 하기':'시대 결전 시작'):'';
 modal(c.title,frame(k,'banner')+(won?'<p class="seal">★ 시대 인장 · 최고 첫 시도 정답 '+won.best+' / '+c.ids.length+'</p>':'')+
 c.ids.map(i=>B('case:'+i,'<span>'+caseNames[i]+'</span><b>'+(j.open[i]?'이어서':j.solved[i]?'✓ 해결':'수사')+'</b>','bookrow')).join('')+
 row(action,small('talks:'+k,'영상과 빈칸'),small('dossier','사건 수첩'),small('chapter:'+k,'이야기와 지도')),
 '시간 탐정 · '+done+' / '+c.ids.length)
}
function caseArt(id){
 const k=missions[id].ch;
 const object=id===0||id===1;
 return '<div class="caseArt">'+(object?'<img src="art/'+(id?'comb-pot':'handaxe')+'.webp" alt="'+(id?'빗살무늬 토기':'주먹도끼')+' 복원 그림">':frame(k))+
 '<small>'+(object?'복원 그림':nameOf(k)+' 상상화')+'</small></div>'
}
function openCase(id){
 const j=journal();
 if(s.pos!==id||stage!=='home')begin(id,'home');
 j.bookmark=id;
 j.open[id]??={step:0,order:shuffle([0,1]),tiles:shuffle([0,1,2,3]),chosen:[],errs:0,wrong:false};
 save();paint();showCase(id)
}
function caseModal(id,body,step){
 const c=chapters[missions[id].ch];
 modal(caseNames[id],body+'<div class="caseNav">'+small('caseList:'+c.id,'사건 목록')+small('story:'+id,'그림 이야기')+small('close','지도로')+'</div>',
 names[s.player]+' · '+c.title+' · '+(step===0?'현장 조사':step===1?'단서 복원':'사건 해결'));
 dlg.classList.add('investigate')
}
function showCase(id){
 const c=cases[id],r=journal().open[id];
 if(!r)return;
 if(r.step===0){
  const actions=r.order.map(n=>B('act:'+n,c.actions[n],'opt choice '+(r.wrong&&n===1?'failed':''),r.wrong&&n===1?'disabled':'')).join('');
  caseModal(id,'<div class="caseGrid">'+caseArt(id)+'<section class="sceneText"><div class="lineHead"><strong>어떻게 할까?</strong>'+
    (window.speechSynthesis?B('listen','들어 보기','voice','id="voice"'):'')+'</div><p id="narration">'+c.scene+'</p>'+
    '<div class="opts">'+actions+'</div>'+(r.wrong?'<p class="advice" role="status">'+c.reason+' 다시 골라 봐.</p>':'')+'</section></div>',0);
  return
 }
 const cards=r.tiles.map(n=>B('tile:'+n,'<b aria-hidden="true">'+(r.chosen.includes(n)?'✓':'')+'</b>'+c.clues[n],'fragment','aria-pressed="'+r.chosen.includes(n)+'"')).join('');
 caseModal(id,'<div class="discovery">'+art('tiger')+'<p>'+c.reason+'</p></div>'+
 '<section class="board"><h3>'+c.labels[0]+'</h3><p>이 기록에 맞는 단서 두 장을 골라 줘.</p><div class="fragments">'+cards+'</div></section>'+
 '<div class="judge" role="status"></div>'+row(B('checkTiles','기록 맞추기 · '+r.chosen.length+'/2','primary',r.chosen.length!==2?'disabled':''))+
 '<div class="support">'+B('tip','단서 보기','under')+'</div>',1);
 if(r.tip)showTip(c)
}
function chooseAction(n){
 const r=journal().open[s.pos];if(!r||r.step!==0)return;
 if(n===0){r.step=1;beep(1)}else{r.wrong=true;r.errs++;beep(-1)}
 save();showCase(s.pos)
}
function pickTile(n){
 const r=journal().open[s.pos];if(!r||r.step!==1)return;
 const a=r.chosen;
 if(a.includes(n))a.splice(a.indexOf(n),1);
 else if(a.length<2)a.push(n);
 else{dlg.querySelector('.judge').textContent='바꾸려면 체크한 단서를 한 번 더 눌러 줘.';return}
 save();
 const el=dlg.querySelector('[data-go="tile:'+n+'"]'),ok=dlg.querySelector('[data-go="checkTiles"]');
 el.setAttribute('aria-pressed',String(a.includes(n)));el.querySelector('b').textContent=a.includes(n)?'✓':'';
 ok.disabled=a.length!==2;ok.textContent='기록 맞추기 · '+a.length+'/2';
 dlg.querySelector('.judge').textContent=''
}
function showTip(c){
 const r=journal().open[s.pos];if(!r||r.step!==1)return;
 r.tip=true;save();
 dlg.querySelector('.support').innerHTML='<p class="advice" role="status">다른 두 장은 <b>'+c.labels[1]+'</b> 기록이야. 그중 한 장은 ‘'+c.clues[2]+'’이야.</p>';
 dlg.querySelector('.support').scrollIntoView({block:'nearest'})
}
function judgeTiles(){
 const id=s.pos,j=journal(),r=j.open[id];if(!r||r.step!==1||r.chosen.length!==2)return;
 const hits=r.chosen.filter(i=>i<2).length;
 if(hits!==2){
  r.errs++;save();beep(-1);
  dlg.querySelector('.judge').textContent=(hits?'한 장은 맞았어. 체크한 단서 한 장을 바꿔 봐.':'두 장 모두 ‘'+cases[id].labels[1]+'’의 단서야. 두 장을 바꿔 봐.');
  if(r.errs>=2)showTip(cases[id]);
  return
 }
 const clean=!r.errs&&!r.tip,first=!j.solved[id];
 j.solved[id]={clean:clean||!!j.solved[id]?.clean};
 if(!clean)j.due[id]={time:0,step:0};
 else if(first)j.due[id]={time:today()+86400000,step:1};
 delete j.open[id];j.bookmark=null;save();paint();beep(1);revealCase(id,clean)
}
function comparison(c){
 return '<div class="evidence">'+c.labels.map((name,n)=>'<section><b>'+name+'</b>'+c.clues.slice(2*n,2*n+2).map(v=>'<span>'+v+'</span>').join('')+'</section>').join('')+'</div>'
}
function revealCase(id,clean){
 const c=cases[id],m=missions[id],ch=chapters[m.ch],next=pendingCase(ch),j=journal();
 const cta=next!=null?B('case:'+next,'다음 사건'):!j.badges[ch.id]?B('boss:'+ch.id,'시대 결전'):B('dossier','수첩 펼치기');
 modal('기록을 되찾았어!', '<div class="resultLine">'+loot(ch.id)+'<div><b>'+m.date+' · '+m.title+'</b>'+tally(solvedIn(ch),ch.ids.length)+'</div></div>'+
 '<div class="cause">'+stories[id][2].split('/').map(a=>'<span>'+a+'</span>').join('<i>›</i>')+'</div>'+comparison(c)+
 '<p class="muted">'+(clean?'두 기록을 스스로 구별했어.':'다른 문장으로 다시 풀 수 있게 수첩에 넣었어.')+'</p>'+
 row(cta,small('visit:'+id,'지도 미션'),small('caseList:'+ch.id,'사건 목록'))+lesson(id),
 names[s.player]+' · '+ch.title+' · '+solvedIn(ch)+' / '+ch.ids.length);dlg.classList.add('verdict');burst()
}
function startRound(k){
 const j=journal(),review=k<0;
 if(j.round){
  if(k===j.round.ch)return roundView();
  return modal('이어 풀던 결전이 있어', '<p>진행 중인 문제를 마치면 다른 도전을 시작할 수 있어.</p>'+row(B('roundResume','계속 풀기'),small('dossier','수첩')))
 }
 if(!review&&pendingCase(chapters[k])!=null)return caseList(k);
 const ids=review?dueIds().slice(0,5):chapters[k].ids;
 if(!ids.length)return dossier();
 const queue=shuffle(ids).map(id=>({id,side:Math.random()>.5?1:0,order:shuffle([0,1])}));
 j.round={queue,ch:k,total:ids.length,missed:[],feedback:null};
 save();paint();roundView()
}
function roundView(){
 const j=journal(),r=j.round;if(!r)return dossier();
 const title=r.ch<0?'단서 복습':nameOf(r.ch)+' 결전';
 const feedback=r.feedback,task=feedback?.task??r.queue[0];
 const c=cases[task.id],k=missions[c.id].ch;
 const bar=tally(r.total-r.queue.length,r.total);
 const choices=task.order.map(n=>B('match:'+n,c.labels[n],'opt choice')).join('');
 const info=feedback?'<div class="advice '+(feedback.ok?'yes':'')+'"><b>'+c.labels[task.side]+'</b> · '+c.checks[task.side]+'</div>'+comparison(c)+
 row(B('nextMatch',r.queue.length?'다음 기록':'결과 보기'))+lesson(c.id):
 '<div class="resultLine">'+loot(k)+'<b>이 문장이 가리키는 기록은?</b></div><p class="quote">'+c.checks[task.side]+'</p><div class="opts">'+choices+'</div>';
 modal(feedback?(feedback.ok?'단서를 찾았어!':'다른 기록과 비교해 봐'):'기록의 주인을 찾아라',bar+info+
 '<p class="muted">'+(feedback&&!feedback.ok?'헷갈린 두 기록은 한 번 더 나와.':'남은 기록 '+r.queue.length+'개 · 닫아도 이어할 수 있어.')+'</p>',
 names[s.player]+' · '+title);dlg.classList.add('verdict')
}
function matchRecord(n){
 const j=journal(),r=j.round;if(!r||r.feedback||!r.queue.length)return;
 const task=r.queue.shift(),{id,side}=task,ok=n===side;
 if(!ok){
  if(!r.missed.includes(id))r.missed.push(id);
  r.queue.push({id,side:1-side,order:shuffle([0,1])});j.due[id]={time:0,step:0}
 }else{
  const d=j.due[id];if(d&&d.time<=today()){
   if(d.step>=2)delete j.due[id];
   else j.due[id]={time:today()+(d.step===0?1:7)*86400000,step:d.step+1}
  }
 }
 r.feedback={task,ok};save();card();beep(ok?1:-1);roundView()
}
function nextRecord(){
 const j=journal(),r=j.round;if(!r||!r.feedback)return;
 if(r.queue.length){r.feedback=null;save();roundView();return}
 const k=r.ch,score=r.total-r.missed.length;
 if(k>=0)j.badges[k]={best:Math.max(j.badges[k]?.best||0,score)};
 j.round=null;save();paint();const [go,label]=nextTask();
 modal(k<0?'복습 완료':badgeCount()===12?'열두 시대 수사 완료!':nameOf(k)+' 인장 획득!',
 art('crown','figure')+'<p>첫 시도 정답 '+score+' / '+r.total+' · 다시 맞힌 기록 '+r.missed.length+'개</p>'+
 (r.missed.length?'<div class="note">한 번 더 살펴본 기록<p>'+r.missed.map(id=>cases[id].labels.join(' · ')).join('<br>')+'</p></div>':'')+
 '<p class="muted">모은 인장 '+badgeCount()+' / 12　·　지금 복습할 사건 '+dueIds().length+'개</p>'+
 row(B(go,label),...(go==='dossier'?[]:[small('dossier','사건 수첩')]),small('exams','한능검 도전')),names[s.player]+' · 시간 탐정');burst()
}
function detect(cmd,i){
 switch(cmd){
  case 'lessons':lectureShelf();break;
  case 'talks':lectureShelf(i);break;
  case 'lessonCard':showLesson(i);break;
  case 'blank':blankQuiz(i);break;
  case 'restore':restoreBlank(i);break;
  case 'dossier':dossier();break;
  case 'detective':setWho(i);paint();dossier();break;
  case 'caseList':caseList(i);break;
  case 'case':openCase(i);break;
  case 'act':chooseAction(i);break;
  case 'tile':pickTile(i);break;
  case 'tip':showTip(cases[s.pos]);break;
  case 'checkTiles':judgeTiles();break;
  case 'boss':startRound(i);break;
  case 'revisit':startRound(-1);break;
  case 'match':matchRecord(i);break;
  case 'roundResume':roundView();break;
  case 'nextMatch':nextRecord();break
 }
}
