'use strict';
function localNames(){
 try{let a=JSON.parse(localStorage.getItem('heestory-nicks'));if(Array.isArray(a)&&a.length===2&&a.every(n=>/^[가-힣A-Za-z0-9]{1,3}$/.test(n)))return a}catch{}
 return ['별이','달이']
}
'use strict';
const $=x=>document.getElementById(x), game=$('game'),dlg=$('overlay'),key='heestory-ages-2', names=localNames();
const art=(id,cls='')=>`<i aria-hidden="true" class="spr ${id} ${cls}"></i>`;
const B=(id,txt,cls='primary',extra='')=>`<button data-go="${id}" class="${cls}" ${extra}>${txt}</button>`;
const sub=(id,txt)=>B(id,txt,'sub'), small=(id,txt)=>B(id,txt,'small'), row=(...bs)=>`<div class="actions">${bs.join('')}</div>`;
const icon=(p)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const soundIcon=(on)=>icon(`<path fill="currentColor" d="M3 9h4l5-5v16l-5-5H3z"/>${on?'<path d="M16 8q4 4 0 8M19 4q7 8 0 16"/>':'<path d="m16 9 6 6m0-6-6 6"/>'}`);
const gear=icon('<path fill="currentColor" stroke-width="1" d="m10 2 4 0 .7 2.6 2.3 1 2.5-1.2 2.2 3.2-1.9 2 .4 2.4 2.5 1.5-1.3 3.7-2.9-.2-1.7 1.6.1 3-3.8 1.1-1.3-2.5-2.4-.4-2 1.8-3.2-2.4 1.3-2.6-1-2.1-2.8-.8v-4l2.8-.7 1-2.1-1.1-2.1 2.9-2.2 2.2 1.5z"/><circle cx="12" cy="12" r="4" fill="#67340e" stroke="none"/>');

function beep(ok=0){
 if(!s.sound)return;
 try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();const ctx=audioCtx;ctx.resume();
 const osc=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime;
 osc.type=ok<0?'triangle':'sine';osc.frequency.setValueAtTime(ok>0?630:ok<0?215:460,t);osc.frequency.exponentialRampToValueAtTime(ok>0?1220:ok<0?125:690,t+.11);
 amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(.062,t+.012);amp.gain.exponentialRampToValueAtTime(.0001,t+(ok>0?.38:.14));osc.connect(amp).connect(ctx.destination);osc.start(t);osc.stop(t+.4)}catch{}
}
function toast(t){clearTimeout(toastTimer);$('notice').textContent=t;$('notice').classList.add('show');toastTimer=setTimeout(()=>$('notice').classList.remove('show'),2300)}
function close(){stopReading();if(dlg.open)dlg.close()}
function modal(title,body,tag='',x='close'){
 stopReading();dlg.classList.remove('scene','withPdf','investigate','verdict','office','oxPlay','ct','ctPlay','ctWide');$('notice').classList.remove('show');
 dlg.innerHTML=`${B(x,'×','close','aria-label="닫기"')}${tag?`<div class="kicker">${tag}</div>`:''}<h2 id="heading" tabindex="-1">${title}</h2>${body}`;
 dlg.classList.remove('wide');if(!dlg.open)dlg.showModal();$('heading').focus?.({preventScroll:true});dlg.scrollTop=0
}
function nearest(x){
 let a=[...$('timeline').querySelectorAll('.year')].map(b=>{let r=b.getBoundingClientRect();return Math.abs(x-r.x-r.width/2)});return a.indexOf(Math.min(...a))
}
function burst(){
 const a=document.createElement('div');a.className='burst';a.setAttribute('aria-hidden','true');
 for(let j=0;j<18;j++)a.innerHTML+=`<i style="--dx:${Math.round(180*Math.cos(j*2.4))}px;--dy:${Math.round(210*Math.sin(j*2.4))}px">✦</i>`;
 dlg.appendChild(a);setTimeout(()=>a.remove(),1150)
}
const startData=()=>({sound:true,solo:-1,done:{},earned:[],pos:0,stars:[{},{}],review:[{},{}],logs:[[],[]],active:[null,null],last:[null,null],book:[{},{}],player:0,seen:[{},{}],history:[{},{}],master:[{},{}],mistakes:[{},{}],champ:[{},{}],matches:[{},{}],parts:[{},{}],journals:[newJournal(),newJournal()]});
let s=startData(),persist=true;
try{const v=JSON.parse(localStorage.getItem(key));if(v&&v.stars&&v.logs)s={...s,...v}}catch{persist=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}
 catch{if(persist)toast('기기 저장 공간을 확인해 줘. 이번 기록은 저장되지 않았어.');persist=false}
}
const shuffle=list=>{let a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const loot=(i,cls='')=>`<i class="loot ${cls}" aria-hidden="true" style="--lx:${(i%4)*100/3}%;--ly:${Math.floor(i/4)*50}%"></i>`;
const today=()=>Date.now(),numDone=()=>Object.keys(s.done).length,firstNew=()=>missions.findIndex(m=>!s.done[m.id]);
const nameOf=i=>chapters[i].title,escapeHTML=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const goBack=B('hub','탐험 수첩','small'),goin=B('close','지도 보기','small');
let stage='home',sel=-1,site=-1,msg='',audioCtx,toastTimer,quizOrder=[],order=[],steps=[],liveView='',timer,docs=[],url='',drag=null;
const focusM=()=>missions[s.pos],room=()=>chapters[focusM().ch],owner=(delta=0)=>s.solo===-1?(s.pos+delta)%2:s.solo;
const spotXY=[[[79,25],[53,40],[74,66]],[[77,26],[52,42],[74,67]],[[75,25],[52,41],[72,70]],[[76,24],[55,42],[70,71]],[[77,25],[51,43],[68,69]],[[77,24],[52,41],[73,68]],[[77,25],[59,42],[44,68]],[[53,39],[77,25],[71,68]],[[77,25],[46,49],[71,70]],[[77,24],[49,42],[71,69]],[[73,25],[46,58],[69,67]],[[76,24],[55,51],[72,69]]];
const docsLink='https://www.historyexam.go.kr/pst/list.do?bbs=dat';
function ext(h,t){return `<a class="ext" href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`}
function hud(){
 const need=stage==='home'?-1:owner(stage==='map'?1:0);
 $('hud').innerHTML=B('home',art('logo'),'brand','aria-label="첫 화면"')+
 names.map((n,i)=>B('profile:'+i,art('kid'+i)+`<span>${n}</span>`,'person '+(need===i?'target':''))).join('')+
 B('shelf',`<span class="star">★</span>${numDone()}`,'score','aria-label="별과 보물"')+
 B('sound',soundIcon(s.sound),'round',`aria-label="효과음 ${s.sound?'끄기':'켜기'}"`)+B('settings',gear,'round','aria-label="설정"');
 $('guidebar').innerHTML=B('ctHome','사건 연표'+(chronicle.due().length?'<span class="alertDot" aria-label="복습 있음"></span>':''),'mapTab caseTab')+B('atlas','시대 지도','mapTab')+B('index','전 범위','mapTab')+B('exams','한능검','mapTab accent');
}
function route(){
 const c=room(),pts=spotXY[c.id].map(([x,y],i)=>[i===1&&matchMedia('(max-aspect-ratio:6/5)').matches?Math.max(57,x):x,y]),seq=[...pts].sort((a,b)=>a[1]-b[1]);
 $('back').className='worldart focusMap bg'+Math.floor(c.id/4);
 $('back').style.backgroundPosition=`${c.id%2?99.6:.4}% ${c.id%4>1?99.6:.4}%`;
 const line=seq.map(([x,y])=>[x*15.85,y*9.92+20]);
 $('route').innerHTML=`<path d="M${line[0]} Q${line[1][0]-50},${line[0][1]-35} ${line[1]} Q${line[2][0]+95},${line[1][1]+100} ${line[2]}"/>`;
 $('pins').innerHTML=c.nodes.map((n,i)=>B('pin:'+i,`<b></b><span>${n}</span>`,'marker '+(site===i?'sel':''),`style="--px:${pts[i][0]}%;--py:${pts[i][1]}%" aria-label="${n}"`)).join('')
}
function rail(){
 const c=room();$('timeline').innerHTML=B('atlas',art('glass')+(c.id===1?'나라 비교':'시간 연표'),'timeTitle','aria-label="시대 지도"')+`<div class="track dates n${c.ids.length}" id="track">${c.ids.map(id=>B('date:'+id,`<span class="gem"></span>${missions[id].date.replace('기원전 ','기원전<br>')}`,'year '+(sel===id?'active ':'')+(s.done[id]?'cleared':''),`aria-pressed="${sel===id}"`)).join('')}</div>`+B('hub',art('diary'),'reader','aria-label="탐험 수첩"')
}
function card(){
 const m=focusM(),c=room(),i=c.ids.indexOf(m.id),time=stage==='time',atHome=stage==='home',hint=time?m.time:"들은 단서를 떠올려 봐. 지도에서 장소를 누르면 특징이 보여.";
 const ready=time?sel!==-1:site!==-1;
 const detail=msg||(time?(ready?missions[sel].date+' 선택':'아래에서 시간을 골라 봐.'):(ready?c.desc[site]:'지도에서 장소를 골라 봐.'));
 let title=m.title,tag=names[owner(time?0:1)]+' · '+(time?'시간':'장소')+' '+(i+1)+'/'+c.ids.length;
 let copy=hint,label=time?'시간 확인':'단서 확인',id=time?'confirm':'resolve',shown=m.id;
 if(atHome){
  const j=journal();
  if(j.solved[shown]&&!j.open[shown])shown=pendingCase(c)??shown;
  tag=c.title+' · 사건 '+(c.ids.indexOf(shown)+1)+'/'+c.ids.length;
  title=caseNames[shown];id='case:'+shown;
  copy=shown===0?'가죽을 자를 날이 필요해. 사냥꾼을 도와 단서 두 장을 찾아 봐!':cases[shown].scene.match(/^.*?[.!?]/)?.[0]||m.title;
  label=j.open[shown]?'수사 이어하기':shown===m.id?'수사 시작':'다음 사건';
  if(j.round){
   const r=j.round;
   id='roundResume';label='이어서 풀기';title=r.ch<0?'단서 복습':'시대 결전';
   tag=names[s.player]+' · '+(r.ch<0?'복습':nameOf(r.ch));
   copy=r.queue.length?'기록 '+r.queue.length+'개가 남았어. 어울리는 주인을 찾아 봐.':'마지막 단서를 찾았어. 결과를 확인해 봐!';
  }else if(!j.open[shown]&&j.solved[shown]){
   if(!j.badges[c.id]){id='boss:'+c.id;title='시대 결전';label='결전 시작';copy='새 단서로 기록의 주인을 찾아 인장을 받아 봐!'}
   else {[id,label]=nextTask();title='시대 인장 획득';copy='해결한 사건 '+solvedCount()+' / 50 · 모은 인장 '+badgeCount()+' / 12'}
  }
  if(!j.round&&!j.open[shown]&&m.id===0){
   const x=chronicle.next(),resume=!!j.chronicle.pending[x.id];
   tag='사건 '+chronicle.total.toLocaleString('ko-KR')+'건 · 배경 '+chronicle.extra+'건';
   id='ctHome';title='한국사 사건 연표';label=resume?'수사 이어하기':'연표 열기';
   copy=nameOf(x.ch)+' · 단서를 찾고 사건을 시간순으로 이어 봐.';
   if(resume)id='ctPlay:'+x.id;
  }
 }
 $('quest').innerHTML=art('tiger','peek')+`<div class="sheet ${atHome?'':'live'}"><div class="badge">${tag}</div><h1 class="${title.length>9?'long':''}">${title}</h1><div class="treasure">${atHome?(shown===0?'<img class="firstAxe hopping" src="art/handaxe.webp" alt="주먹도끼">':loot(c.id,'hopping')):art(time?'glass':'compass')}</div><div class="divider"></div><p class="copy">${copy}</p>${atHome?'':`<div class="clue">${detail}</div>`}${B(id,label,'primary',atHome||ready?'':'disabled')}${atHome?B('story:'+shown,'이야기 열기','storyLink'):B('hint','단서 풀이','hint')}</div>`
}
function paint(){game.classList.toggle('timeMode',stage==='time');hud();route();card();rail()}
function begin(id,phase='time'){
 close();stage=phase;s.pos=id;sel=phase==='home'?id:-1;site=-1;msg='';save();paint()
}
function home(){begin(journal().bookmark??(firstNew()<0?s.pos:firstNew()),'home')}
function select(id){
 if(stage==='map'){toast('지도에서 단서가 있는 곳을 골라 봐.');return}
 if(stage==='home'){begin(id,'home');story(id);return}
 sel=id;msg='';rail();card()
}
function pin(i){
 const c=room();
 if(stage==='home')return spot(i);if(stage!=='map'){modal(c.nodes[i],loot(c.id,'figure')+`<p class="lead">${c.desc[i]}</p><p>${c.title} 탐험 장소야. ${stage==='time'?'먼저 시간 단서를 풀어 줘.':'아래 연표를 눌러 봐.'}</p>`+row(goin,small('atlas','다른 시대')),c.title);return}
 site=i;msg='';route();card()
}
function confirmTime(){
 if(sel<0)return;
 const m=focusM();if(sel!==m.id){beep(-1);msg=(room().id===1?'다른 단서를 비교해 봐.':sel<m.id?'더 뒤의 시기야.':'더 앞의 시기야.')+' '+missions[sel].title+'의 단서와 달라.';card();return}
 beep(1);modal(s.solo<0?names[owner()]+'의 비밀 단서':'장소를 기억해 줘',art('scroll','figure')+`<p class="lead">“${m.hint}”</p><p>${s.solo===-1?'이야기를 전하고 기기를 넘겨 줘. 상대는 이 단서를 듣고 장소를 찾아.':'이제 지도에서 이 단서에 어울리는 장소를 골라 봐.'}</p>`+row(B('map',s.solo<0?names[owner(1)]+'에게 넘기기':'지도 탐색')),m.date+' · 시간 확인')
}
function hint(){let m=focusM();modal(m.title,art('tiger','figure')+`<p class="lead">${stage==='map'?m.hint:m.time}</p><div class="note">${m.why}</div><details><summary>아직 어렵다면 정답 보기</summary><p>${stage==='time'?m.date:room().nodes[m.place]}</p></details>`+row(B('close','다시 해 볼게')),'단서 풀이')}
function resolve(){
 let m=focusM();if(site!==m.place){msg='여기는 '+room().desc[site]+'. 다른 곳을 찾아봐!';beep(-1);card();return}
 beep(1);modal(m.title,loot(m.ch,'figure')+`<p class="lead">${m.date} · ${room().nodes[site]}</p><div class="note">${m.why}</div><p>한 문장으로 서로 설명해 봐. 이제 단서를 가리고 풀어 보자!</p>`+row(B('challenge','기억의 문 열기')),room().title)
}
function cardQ(q,o){return `${q.src?`<div class="source">${q.src}</div>`:''}<p class="lead">${q.stem}</p><div class="opts">${o.map((v,j)=>B('answer:'+v,`<span>${'①②③④⑤'[j]}</span>${q.choices[v][0]}`,'opt')).join('')}</div>`}
function solution(q,selected){
 return `<div class="note"><b>${selected===0?'정답이야!':'정답 · '+q.choices[0][0]}</b><p>${q.choices[0][1]}</p>${q.why?`<p>${q.why}</p>`:''}${selected>0?`<p class="warn">고른 보기 · ${q.choices[selected][0]}<br>${q.choices[selected][1]}</p>`:''}<details><summary>나머지 보기는 왜 다를까?</summary>${q.choices.slice(1).map(([t,r])=>`<p>${t} · ${r}</p>`).join('')}</details></div>`
}
let study=null;
function ask(qid,who,kind){
 const q=bank[qid];study={qid,who,kind};quizOrder=shuffle(q.choices.map((_,i)=>i));
 modal(kind==='play'?'기억의 문':'다시 꺼내 보기',cardQ(q,quizOrder),names[who]+' · '+skills[q.skill])
}
function schedule(who,id,right){
 const dict=s.review[who],r=dict[id]||{step:0};
 if(!right)dict[id]={step:0,due:0};
 else if(r.due>today())return;
 else if(r.step>=2)delete dict[id];
 else dict[id]={step:r.step+1,due:today()+(r.step===0?1:7)*86400000}
}
function reply(v){
 const {qid,who,kind}=study;const q=bank[qid],ok=v===0;
 schedule(who,qid,ok);if(ok)s.stars[who][qid]=1;
 if(ok&&kind==='play'){s.done[qid]=true;hud();rail()}
 save();beep(ok?1:-1);
 let act=kind==='play'?(ok?B('after','다음 탐험'):B('challenge','다시 풀기')):ok?B('review:'+who,'복습 목록'):B('retry','다시 풀기');
 modal(ok?(kind==='play'?'기억의 별을 찾았어!':'단서 확인 완료'):'헷갈린 단서를 찾아보자',solution(q,v)+row(act,small('atlas','시대 지도'),...(kind==='solo'?[small('train:'+q.ch,'다른 문제')]:[])),names[who]+' · '+nameOf(q.ch));if(ok)burst()
}
function complete(c){return c.ids.every(id=>s.done[id])}
function after(){
 let c=room();
 if(complete(c)&&!s.earned.includes(c.id)){sortGame(c.id);return}
 let k=missions.findIndex((m,i)=>i>s.pos&&!s.done[i]);if(k<0)k=firstNew();if(k>=0){begin(k,'home');story(k)}else finale()
}
let sortId=0;
function sortGame(i){
 sortId=i;order=shuffle(chapters[i].ids);if(order[0]===chapters[i].ids[0])order.push(order.shift());steps=[];sortView()
}
function sortView(wrong=false){
 let c=chapters[sortId],labels=id=>c.id===1?(id===3?'고조선':missions[id].date):missions[id].title;
 modal(c.id===1?'나라와 특징 연결하기':'연표 복원하기',`<p>${c.id===1?missions[c.ids[steps.length]].title+'에 맞는 나라는?':'가장 이른 사건부터 차례로 눌러 줘.'}</p><div class="note">${steps.map(j=>missions[j].date+' · '+missions[j].title).join('<br>')||'첫 번째 칸을 채워 봐.'}</div>${wrong?'<p class="warn">다시 생각해 봐. 아래 도움말에 단서가 있어.</p>':''}<div class="opts">${order.filter(j=>!steps.includes(j)).map(j=>sub('seq:'+j,labels(j))).join('')}</div><details><summary>도움말</summary><p>${missions[c.ids[steps.length]].why}</p></details>`,c.title+' · 보물 도전')
}
function seq(id){
 let c=chapters[sortId];if(id!==c.ids[steps.length]){beep(-1);sortView(true);return}
 steps.push(id);beep(1);if(steps.length<c.ids.length){sortView();return}
 if(!s.earned.includes(sortId))s.earned.push(sortId);save();modal(c.prize+' 획득!',loot(sortId,'figure')+'<p>'+c.title+'의 역사를 복원했어. 모은 보물은 '+s.earned.length+'개야.</p>'+row(B('nextWorld',firstNew()===-1?'탐험 결과':'다음 시대로'),small('shelf','보물함')),'시대 완료');burst()
}
function finale(){modal('한국사 시간 탐험대',art('tiger','figure')+`<p>역사 미션 ${numDone()}개 · 보물 ${s.earned.length}개</p><p>다음에는 보기를 처음 보는 기출로 확인해 보자.</p>`+row(B('exams','한능검 도전'),small('shelf','보물함')),'선사부터 현대까지')}
function atlas(showLoot=false){
 modal(showLoot?'나의 보물함':'시대 지도',`<p class="muted">${showLoot?'시대별 미션을 모두 풀고 연표를 복원하면 보물이 열려.':'원하는 시대로 바로 갈 수도 있어. 사건을 누르면 그림 이야기가 열려.'}</p><div class="eras">${chapters.map(c=>B('chapter:'+c.id,`${loot(c.id,showLoot&&!s.earned.includes(c.id)?'dim':'')}<span>${showLoot?c.prize:c.title}<small>${s.earned.includes(c.id)?'획득 완료':complete(c)?'보물 도전':c.ids.filter(x=>s.done[x]).length+' / '+c.ids.length+' 완료'}</small></span>`,'bookrow')).join('')}</div>`+row(small('classic','백제 특별편'),small('exams','한능검'),goin),'★ '+numDone()+' / 50 · 보물 '+s.earned.length+' / 12')
}
function chapter(i){
 let c=chapters[i];
 modal(c.title,sub('caseList:'+i,'시간 탐정 · '+solvedIn(c)+' / '+c.ids.length+' 해결')+sub('lab:'+i,'체험 공방 · '+labs[i][0])+sub('catalog:'+i,'이 시대 개념 펼치기')+`<div class="poster bg${Math.floor(i/4)}" style="background-position:${i%2?99.6:.4}% ${i%4>1?99.6:.4}%"></div><p class="muted">${i===1?'여러 나라가 공존했어. 부여와 변한은 시대 순서가 아닌 비교 활동이야.':'사건을 고르면 배경과 결과를 살펴볼 수 있어.'}</p>${c.ids.map(j=>B('story:'+j,`<span>${missions[j].date}　${missions[j].title}</span>${s.done[j]?'★':''}`,'bookrow')).join('')}`+row(...(complete(c)?[B('sort:'+i,'보물 도전')]:[]),small('atlas','시대 지도'),small('train:'+i,'실력 점검')),c.story)
}

function hub(){
 modal('탐험 수첩',sub('ctHome','사건 연표 · '+chronicle.total.toLocaleString('ko-KR')+'건')+sub('oxHome','시간 수사국 · 40강 조합 연습')+sub('lessons','큰별쌤 영상과 빈칸 도전')+sub('dossier','시간 탐정 · '+solvedCount()+' / 50 해결')+sub('collections','그림 도감 · 나의 발자취')+sub('index','전 범위 · 개념 탐험')+sub('atlas',art('glass')+'시대 지도 · 50개 미션')+sub('shelf',loot(2)+'모은 보물 '+s.earned.length+' / 12')+sub('exams',art('diary')+'한능검 · 모의시험과 기출')+sub('classic',art('scroll')+'백제 특별편 · 사라진 왕의 편지')+row(small('profile:0',names[0]+'의 기록'),small('profile:1',names[1]+'의 기록'),small('help','놀이 방법')),'★ '+numDone()+' / 50')
}
function setWho(i){s.player=i;save();paint()}
function profile(i){
 setWho(i);let scores=s.logs[i],wrong=Object.keys(s.review[i]);
 modal(names[i]+'의 탐험 기록',art('kid'+i,'figure')+sub('traveler:'+i,names[i]+'의 그림 도감')+sub('dossier','사건 '+solvedCount()+' / 50 · 인장 '+badgeCount()+' / 12')+`<p>맞힌 창작 문항 ${Object.keys(s.stars[i]).length} / 100</p><p>오답 ${wrong.filter(id=>s.review[i][id].step===0).length}개 · 오늘 복습 ${wrong.filter(id=>s.review[i][id].due<=today()).length}개</p>`+row(B('review:'+i,'복습 수첩'),small('exams','한능검'))+(s.last[i]?sub('last','최근 시험 상세 해설'):'')+scores.slice(0,8).map(x=>`<div class="note">${x.title} · ${x.score}점<br><small>${x.day} · ${x.label}</small></div>`).join(''))
}
function review(i){
 setWho(i);const w=s.review[i];let ids=Object.keys(w).sort((x,y)=>w[x].due-w[y].due);
 modal('복습 수첩','<p class="muted">틀리면 바로 다시 풀어. 맞히면 하루 뒤, 이후 7일 뒤에 다시 떠올려 봐. 미리 맞혀도 다음 복습 날짜는 그대로야.</p>'+(ids.length?ids.map(id=>B('recall:'+id,`<span>${nameOf(bank[id].ch)} · ${skills[bank[id].skill]}<small>${bank[id].stem}</small></span>${!w[id].step?'오답':w[id].due<=today()?'오늘':Math.ceil((w[id].due-today())/86400000)+'일 뒤'}`,'bookrow')).join(''):'<p>복습할 창작 문제가 없어. 실력 점검에 도전해 봐!</p>')+row(small('atlas','시대 지도'),small('exams','시험 선택')),names[i]+' · '+ids.length+'문제')
}
function train(i){
 const a=bank.filter(q=>q.ch===i);modal(nameOf(i)+' 실력 점검',a.map(q=>B('recall:'+q.id,`<span>${q.id<50?'기본':'심화'} · ${skills[q.skill]}<small>${q.stem}</small></span>${s.stars[s.player][q.id]?'★':''}`,'bookrow')).join('')+row(small('atlas','시대 지도'),small('exams','시험 도전')),names[s.player]+' · 자유 연습')
}
function settings(){
 modal('탐험 설정',`<div class="actions">${['함께',names[0]+' 혼자',names[1]+' 혼자'].map((x,i)=>B('solo:'+(i-1),x,'tag '+(s.solo===i-1?'selected':''))).join('')}</div><div class="note">함께 모드에서는 한 기기를 넘겨 가며 시간과 지도를 번갈아 맡아. 사건 수첩과 그림 도감에서 개인 기록을 바꿀 수 있어. 기억의 문은 시간 담당이 풀어. 지도 진도와 보물은 공유하고, 개인별 점수와 오답은 따로 남겨.</div>`+sub('rename','탐험가 별명 바꾸기')+sub('toggle','효과음 '+(s.sound?'켜짐':'꺼짐'))+sub('help','놀이 방법과 자료 출처')+row(small('wipeAsk','진도 초기화'),B('close','계속하기'))+`<p class="muted">${persist?'이 브라우저에만 저장돼. 기기끼리 동기화되지 않아.':'브라우저의 저장 기능이 꺼져 있어. 닫으면 기록이 사라져.'}</p>`)
}
function help(){
 modal('시간 여행 안내',`<div class="note"><b>사건 연표</b><p>핵심 사건은 단서를 읽고 추리해. 연표 기록은 두 기준점 사이의 기록을 찾고 같은 해나 가까운 때의 다른 일과 비교해. 세 사건을 먼저 일어난 순서로 복원한 다음, 어떤 의미가 있었는지 추론해. 같은 해의 사건은 보고서에서 함께 볼 수 있어. 연도가 없는 배경은 따로 세고 순서 문제를 내지 않아.</p><p>40강에서 강의별 연표를, 분석에서 기본과 심화의 출제 위치를 확인할 수 있어. 기출 도전은 두 사건 사이의 일을 찾거나 여러 기록을 순서대로 놓는 연습이야. 복습 수첩에서는 단서와 결과를 바꿔서 다시 풀어 봐.</p><b>조합 연습</b><p>수첩이나 연표 아래에서 기존 40강 현장과 다섯 시대의 기록을 이용한 조합 연습을 이어갈 수 있어.</p><b>시간 탐정</b><p>현장의 선택을 한 뒤 네 장 중 맞는 단서 두 장을 골라. 한 시대의 모든 사건을 해결하고 결전을 통과하면 인장을 받아. 수사는 지금 선택한 사람의 기록이야. 수첩에서 얼굴을 누르면 탐정이 바뀌어.</p><p>사건의 대화는 이해를 돕는 상상 장면이야. 최태성TV와 최태성 초등TV의 시대별 강의와 별채우기를 참고해 게임용으로 새로 썼어. 영상은 관련 주제를 공부하는 외부 자료야.</p><b>1. 연표</b><p>이야기 열기를 눌러 배경과 변화를 살펴봐. 미션을 시작하면 이야기와 맞는 연도를 골라. 보석을 누르거나 밀어도 돼.</p><b>2. 지도</b><p>장소 단서를 전하고 상대가 지도에서 장소를 찾아. 탐험 그림은 시대의 여러 공간을 한 화면에 모은 상상도야. 실제 위치나 국경을 표시하지 않아.</p><b>3. 기억의 문</b><p>읽은 단서를 가리고 질문에 답해. 모두 맞히면 시대마다 연표 퍼즐과 보물이 기다려.</p><b>4. 한능검</b><p>창작 문제로 공부하고 처음 보는 공식 기출을 풀어 봐. 100점은 게임의 목표야. 한 번 맞힌 점수로 실제 시험 성적을 예측할 수는 없어.</p></div>`+row(small('lessons','큰별쌤 영상'),small('sources','출제 근거'),small('settings','설정'),goin))
}
function sources(){
 modal('문제와 채점 기준',sub('lessons','최태성TV · 주제별 복습과 빈칸 도전')+`<div class="note"><b>실전 시험 방식</b><p>기본 4지선다 70분, 심화 5지선다 80분이야. 각각 50문제, 1~3점 차등 배점, 총점 100점이야. 60·70·80점부터 기본 6·5·4급, 심화 3·2·1급 구간이야.</p><b>공개 기출을 살펴본 방법</b><p>기본 61·63·64·66·67·69·71·73·75·77·79회와 심화 68~81회의 공개 풀이에서 번호별 주제와 점수를 확인했어. 문화유산 유추, 인물과 정책 연결, 순서와 지역사 등을 반영했어. 기본 79회, 심화 80·81회는 별도 정답 자료와도 대조했어.</p><p>창작 기본은 탐험 문제의 보기를 섞고, 심화는 다른 자료와 다섯 보기를 써. 배점 순서는 각각 79회 기본과 80회 심화를 참고했어. 각 모의시험은 한 세트라 다시 풀 때 지문은 같아.</p><b>자기 채점</b><p>공개 기출은 원본을 별도로 보고 답을 기록해. 정답과 배점, 추천 시대를 게임에 담았어. 연결 카드는 관련 배경지식이야. 해당 문항의 구체적인 풀이는 회차 해설에서 번호로 찾아봐. 복합 문제는 복습할 시대 하나를 추천해. 정정 공지가 있으면 공식 최종 정답표가 우선이야.</p></div>${row(ext('https://www.historyexam.go.kr/pageLink.do?link=examGuideline','공식 요강'),ext('https://www.historyexam.go.kr/pageLink.do?link=examInfo','출제 방향'),ext(docsLink,'시험 자료실'),ext('https://www.historyexam.go.kr/answer/list.do','공식 정답'),ext('https://five-talent.com/','회차별 공개 해설'),ext('https://contents.history.go.kr/','우리역사넷'))}`+row(small('exams','한능검으로')),'국사편찬위원회 · 공개 자료 기준')
}
const grade=(score,lev)=>score<60?'60점 미만':(score>=80?1:score>=70?2:3)+(lev?0:3)+'급 구간';
const gradeLine=lev=>lev?'1급 80점 · 2급 70점 · 3급 60점':'4급 80점 · 5급 70점 · 6급 60점';
function exams(){
 liveView='';const i=s.player,p=s.active[i];if(p&&p.end<=today())return finishExam();
 modal('한국사능력검정시험',`<div class="kids">${names.map((n,j)=>B('who:'+j,art('kid'+j)+'<br>'+n,'tag '+(i===j?'selected':''))).join('')}</div>${p?sub('resume',p.title+' · 이어 풀기'):''}<p class="muted">개인별로 시험 한 개씩 저장해. 창을 닫아도 시험 시간은 흘러가.</p>`+sub('index','전 범위 · 개념과 출제 유형')+sub('trophy','만점 도장 · 오답 재도전')+sub('plan:basic','창작 기본 · 50문제 · 70분')+sub('plan:deep','창작 심화 · 50문제 · 80분')+sub('past','공개 기출 25회 · 실전 도전')+row(small('profile:'+i,'성적과 오답'),small('records','기출 기록'),small('sources','출제 근거'),small('atlas','시대별 연습')),'100점에 도전하기')
}
function paperInfo(key){
 const p=papers.find(p=>p.id===key),level=p?p.level:Number(key==='deep');
 return {paper:p?.id||'',level,title:(p?'제'+p.num+'회 기출 ':'창작 ')+(level?'심화':'기본'),points:p?p.points:papers.find(v=>v.id===(level?'80':'basic-79')).points}
}
function pastScores(){
 const book=s.book[s.player],ids=Object.keys(book).filter(k=>book[k].paper);
 modal('기출 도전 기록','<p>만점을 받은 회차 '+ids.filter(k=>(s.champ[s.player][k]?.best??evaluate(book[k]).score)===100).length+' / 25</p><p class="muted">각 회차의 마지막 답안을 보관해. 틀린 번호에서 연결 카드를 읽고 해당 시대에 다시 도전해 봐.</p>'+papers.map(p=>{
 const r=book[p.id],e=r&&evaluate(r);
 return B((r?'record:':'plan:')+p.id,'<span>'+paperInfo(p.id).title+'<small>'+(e?e.score+'점 · 남은 구출 '+(s.mistakes[s.player][p.id]?.length??e.miss.length)+'개':'아직 도전 전')+'</small></span>'+((s.champ[s.player][p.id]?.best??e?.score)===100?'★':r?'채점표':'도전'),'bookrow')
 }).join('')+row(small('past','회차 선택')),names[s.player]);
}
function past(){
 modal('공개 기출 답안지',`<p>국사편찬위원회에서 문제지를 열거나 가지고 있는 PDF를 골라 줘. 문제는 원본으로 읽고 여기에 답을 표시해.</p>${row(ext(docsLink,'공식 문제지 받기'),small('library','내 PDF 불러오기'),small('records','회차별 기록'))}${[0,1].map(level=>`<h3>${level?'심화 · 5지선다':'기본 · 4지선다'}</h3><div class="papers">${papers.filter(p=>p.level===level).map(p=>small('plan:'+p.id,p.num+'회'+(s.champ[s.player][p.id]?.best===100?' ★':''))).join('')}</div>`).join('')}<p class="muted">원문·사진은 공식 시험지를 사용해. 문제지 없이 시작하면 답안지만 보여.</p>`+row(small('exams','시험 선택'),small('sources','자료 근거')),names[s.player]+' · 총 1,250문항')
}
function library(){
 modal('내 기출 PDF',`<p>문제지와 해설은 이 브라우저에서만 열어. 새로고침하면 다시 선택해 줘.</p><label class="sub">PDF 여러 개 고르기<input class="readerInput" type="file" accept="application/pdf,.pdf" multiple id="pdfs"></label><label class="sub">문제지 폴더 고르기<input class="readerInput" type="file" webkitdirectory multiple id="dir"></label><p class="muted">폴더에서는 파일명이나 하위 폴더에 ‘한국사’, ‘한능검’, ‘기출’, ‘심화’, ‘기본’ 또는 회차가 포함된 PDF만 찾아. 다른 문서가 섞이지 않은 시험 폴더를 골라 줘.</p>`+fileList()+row(small('past','기출 선택')))
}
function fileList(){
 return docs.length?`<p>PDF ${docs.length}개 · 제목을 눌러 열기</p>`+docs.map((f,j)=>B('doc:'+j,escapeHTML(f.name),'bookrow file')).join(''):''
}
function chooseDoc(i){
 if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(docs[i]);
 modal('PDF 열기',`<p class="file">${escapeHTML(docs[i].name)}</p>${ext(url,'새 탭에서 읽기')}<p class="muted">회차와 급수를 직접 확인한 뒤 해당 답안지를 골라 줘.</p>`+row(B('past','답안지 선택'),small('library','자료 목록'),...(s.active[s.player]?[small('resume','응시 중인 시험')]:[])))
}
function plan(id){
 const p=paperInfo(id);const k=p.level,m=s.active[s.player];
 modal(p.title,`<p class="lead">${k?5:4}지선다 · 50문제 · ${k?80:70}분</p><p>${gradeLine(k)}</p><div class="note">${p.paper?'‘기출 PDF 열기’로 외부 문제지를 새 탭에 열거나 공식 자료실에서 받아. 답은 이 게임의 시험 시작을 누르고 원본 보기 순서대로 표시해 줘.':k?'사료를 바탕으로 재구성한 단서와 사건 순서, 지역사 문제에 도전해 봐.':'탐험에서 만난 기억의 문 문제를 다시 섞어서 풀어 봐.'}<p>종료 시 자동 채점해. 정답과 해설은 제출한 뒤에 볼 수 있어.</p></div>${p.paper?row(pdfLink(id),ext(id==='basic-79'? 'https://www.historyexam.go.kr/pst/view.do?bbs=dat&pst_sno=1000030130':id==='80'?'https://www.historyexam.go.kr/pst/view.do?bbs=dat&pst_sno=1000030154':docsLink,'공식 문제지'),small('library','내 PDF'),url?ext(url,'열어 둔 PDF'):''):''}${m?'<p class="warn">새 시험을 시작하면 진행 중인 '+m.title+' 답안은 지워져.</p>':''}`+row(B('run:'+id,m?'교체하고 시작':'시험 시작'),small('exams','돌아가기')),names[s.player])
}
function createTest(id){
 const p=paperInfo(id);return {...p,end:today()+(p.level?80:70)*60000,at:0,answers:Array(50).fill(-1),flags:Array(50).fill(false),orders:p.paper?null:Array.from({length:50},()=>shuffle(p.level?[0,1,2,3,4]:[0,1,2,3]))}
}
const active=()=>s.active[s.player],last=()=>s.last[s.player],getQ=(p,i)=>bank[i+50*p.level],orig=p=>papers.find(x=>x.id===p.paper),idx=(p,i)=>p.paper?parseInt(orig(p).era[i],16):getQ(p,i).ch;
function correct(p,i){return p.paper?+orig(p).answers[i]-1:p.orders[i].indexOf(0)}
function evaluate(p){
 let score=0,miss=[],counts={};p.answers.forEach((v,i)=>{let c=idx(p,i);if(!counts[c])counts[c]=[0,0];counts[c][1]++;if(v===correct(p,i)){score+=+p.points[i];counts[c][0]++}else miss.push(i)});
 return {score,miss,counts,label:grade(score,p.level)}
}
function remaining(p){let left=Math.max(0,Math.ceil((p.end-today())/1000));return Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
function testGrid(p,review=false){
 return `<div class="numbers">${p.answers.map((v,j)=>B((review?'read:':'jump:')+j,(j+1)+(p.flags[j]?'⚑':''),'num '+(review?(correct(p,j)===v?'ok':'bad'):v>=0?'ok':'')+(!review&&j===p.at?' current':''),`aria-label="${j+1}번 ${v>=0?v+1+' 선택':'미응답'}"`)).join('')}</div>`
}
function take(){
 const p=active();if(!p)return exams();if(p.end<=today())return finishExam();
 let i=p.at,q=getQ(p,i);liveView='test';
 let task=p.paper?`<p class="muted">공식 문제지 ${i+1}번의 답을 골라 줘.</p><div class="marking">${Array.from({length:p.level+4},(_,j)=>B('mark:'+j,'①②③④⑤'[j],'opt '+(p.answers[i]===j?'ok':''))).join('')}</div>${pdfLink(p.paper)+(url?ext(url,'내 PDF 보기'):small('library','PDF 불러오기'))}`:
 `${q.src?`<div class="source">${q.src}</div>`:''}<p class="lead">${q.stem}</p><div class="opts">${p.orders[i].map((v,j)=>B('mark:'+j,`<span>${'①②③④⑤'[j]}</span>${q.choices[v][0]}`,'opt '+(p.answers[i]===j?'ok':''))).join('')}</div>`;
 modal(p.title+' · '+names[s.player],`<div class="examTop"><b>${i+1} / 50　${p.points[i]}점</b><b id="clock">${remaining(p)}</b></div>${task}${row(B('jump:'+Math.max(0,i-1),'이전','small',i===0?'disabled':''),small('flag',p.flags[i]?'표시 해제':'검토 표시'),B(i<49?'jump:'+(i+1):'submit',i<49?'다음':'제출','small ok'))}${testGrid(p)}${row(small('submit','답안 제출'),small('pause','저장 후 나가기'))}`,'응답 '+p.answers.filter(v=>v>=0).length+' / 50','pause');dlg.classList.add('wide')
}
function tick(){
 let p=active();if(!p||!dlg.open||!dlg.querySelector('#clock'))return;
 if(today()>=p.end){finishExam();return}if($('clock'))$('clock').textContent=remaining(p)
}
function finishExam(){
 const p=active();if(!p)return;let res=evaluate(p);let w=s.player;
 if(!p.paper)p.answers.forEach((v,i)=>{let id=getQ(p,i).id;if(v===correct(p,i)){s.stars[w][id]=1;schedule(w,id,true)}else schedule(w,id,false)});
 register(p,res);s.logs[w].unshift({title:p.title,score:res.score,label:res.label,day:new Date().toLocaleDateString('ko-KR')});s.logs[w]=s.logs[w].slice(0,25);
 s.last[w]=p;s.book[w][p.paper||(p.level?'deep':'basic')]=p;s.active[w]=null;save();results()
}
function results(){
 const p=last();if(!p)return profile(s.player);const {score,miss,counts,label}=evaluate(p);liveView='results';
 const pending=s.mistakes[s.player][examKey(p)]??=miss.slice();
 modal(score+'점 · '+label,`<p>${50-miss.length}개 정답 · 오답과 미응답 ${miss.length}개</p>${score===100?'<p>이번 세트는 만점이야! 다음에는 다른 회차에 도전해 봐.</p>':''}<div class="note">${Object.keys(counts).map(i=>B('train:'+i,nameOf(i)+' '+counts[i].join('/'),'eraScore')).join('')}</div>${row(...(miss.length?[...(pending.length?[B('repair','오답 구출 · '+pending.length+'개')]:['<strong class="seal">오답 구출 완료</strong>']),small('read:'+(pending[0]??miss[0]),'해설')]:[]),small('plan:'+(p.paper||(p.level?'deep':'basic')),'새 시험'),...(miss.length?[small('oxStats','약점 수사')]:[]),small('trophy','만점 도장'),small('exams','시험 선택'))}<p class="muted">번호를 누르면 정답과 복습할 내용을 볼 수 있어. 초록은 정답, 살구색은 오답과 미응답이야.</p>${testGrid(p,true)}`,names[s.player]+' · '+p.title);dlg.classList.add('wide')
}
function readResult(i){
 const p=last(),right=correct(p,i),v=p.answers[i];let q=getQ(p,i),ch=idx(p,i);let miss=evaluate(p).miss;
 const tip=p.paper?coaches[orig(p).coaching[i]]:null;
 let note=p.paper?`<div class="note"><b>연결 카드 · ${tip[0]}</b><p>${tip[1]}</p><small>함께 살펴볼 시대 · ${nameOf(ch)}</small></div>${row(ext('https://five-talent.com/quiz/'+p.paper+'/explanation#q'+(i+1),'이 문항 해설 열기'),ext('https://www.historyexam.go.kr/answer/list.do','공식 정답'))}`:
 `${q.src?`<div class="source">${q.src}</div>`:''}<p>${q.stem}</p>${solution(q,v<0?-1:p.orders[i][v])}`;
 modal((i+1)+'번 · '+(right===v?'정답':v===-1?'미응답':'오답'),`<p>내 답 ${v<0?'없음':'①②③④⑤'[v]}　정답 ${'①②③④⑤'[right]}　${p.points[i]}점</p>${note}`+paperLesson(p,i)+row(small('ctExam:'+i,'관련 사건 연표'),small('oxExam:'+i,'조합 연습'),small('caseList:'+ch,'시간 탐정'),small('story:'+chapters[ch].ids[0],'그림 이야기'),small('catalog:'+ch,'이 시대 개념'),small('chapter:'+ch,'시대 탐험'),small('last','채점표'),...(miss.length>1?[small('read:'+(miss.find(n=>n>i)??miss[0]),'다음 오답')]:[])),p.title)
}

function menu(a){
 const [cmd,n]=a.split(':'),i=+n,p=active();
 if(cmd.startsWith('ct'))return chronicle.action(cmd,i);
 if(cmd.startsWith('ox'))return office.action(cmd,i);
 if(p&&p.end<=today()&&['jump','flag','mark','submit','finishTest'].includes(cmd))return finishExam();
 if(!['sound','toggle','answer','listen','match','checkTiles','act','pickTerm','fix'].includes(cmd))beep();
 switch(cmd){
 case 'close':case 'pause':close();break;
 case 'home':home();break;
 case 'pin':pin(i);break;
 case 'date':select(i);break;
 case 'visit':begin(i);break;
 default:extra(cmd,n);break;
 case 'start':begin(s.pos);break;
 case 'confirm':confirmTime();break;
 case 'map':begin(s.pos,'map');break;
 case 'hint':hint();break;
 case 'resolve':resolve();break;
 case 'challenge':ask(s.pos,owner(),'play');break;
 case 'answer':reply(i);break;
 case 'after':after();break;
 case 'sort':sortGame(i);break;
 case 'seq':seq(i);break;
 case 'nextWorld':if(firstNew()<0)finale();else begin(firstNew(),'home');break;
 case 'atlas':atlas();break;
 case 'shelf':atlas(true);break;
 case 'chapter':chapter(i);break;
 case 'classic':location.hash='baekje';location.reload();break;
 case 'help':help();break;
 case 'hub':hub();break;
 case 'settings':settings();break;
 case 'solo':s.solo=i;if(i>=0)s.player=i;save();paint();settings();break;
 case 'sound':case 'toggle':s.sound=!s.sound;save();hud();beep();if(cmd==='toggle')settings();else toast(s.sound?'효과음 켜짐':'효과음 꺼짐');break;
 case 'profile':profile(i);break;
 case 'retry':ask(study.qid,study.who,study.kind);break;
 case 'review':review(i);break;
 case 'train':train(i);break;
 case 'recall':ask(i,s.player,'solo');break;
 case 'who':setWho(i);exams();break;
 case 'sources':sources();break;
 case 'exams':exams();break;
 case 'past':past();break;
 case 'records':pastScores();break;
 case 'record':s.last[s.player]=s.book[s.player][n];results();break;
 case 'library':library();break;
 case 'doc':chooseDoc(i);break;
 case 'plan':plan(n);break;
 case 'run':s.active[s.player]=createTest(n);save();take();break;
 case 'resume':take();break;
 case 'flag':p.flags[p.at]=!p.flags[p.at];save();take();break;
 case 'mark':p.answers[p.at]=i;save();take();break;
 case 'jump':p.at=i;save();take();break;
 case 'submit':modal('답안을 제출할까?',`<p>남은 시간 <span id="clock">${remaining(p)}</span></p><p>미응답 ${p.answers.filter(v=>v<0).length}문제 · 검토 표시 ${p.flags.filter(Boolean).length}문제</p><p>빈 답은 0점으로 처리해.</p>`+row(small('resume','답안 검토'),B('finishTest','채점하기')),p.title,'resume');break;
 case 'finishTest':finishExam();break;
 case 'last':results();break;
 case 'read':readResult(i);break;
 case 'wipeAsk':modal('진도를 지울까?','<p>두 사람의 시대 탐험 기록과 시험 답안이 모두 사라져. 백제 특별편은 유지돼.</p>'+row(B('settings','취소'),small('wipe','모두 지우기')));break;
 case 'wipe':s=startData();save();home();break;
 }
}
function launch(){
 game.classList.add('erasGame');
 $('guide').innerHTML=art('compass');$('dust').innerHTML=Array.from({length:28},(_,j)=>`<i style="left:${j*13.73%100}%;top:${j*17.63%100}%;animation-delay:-${j%3}s">✦</i>`).join('');
 document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b&&!b.disabled)menu(b.dataset.go)});
 document.addEventListener('change',e=>{let t=e.target;if(!['dir','pdfs'].includes(t.id))return;
 docs=Array.from(t.files).filter(f=>/\.pdf$/i.test(f.name)&&(t.id==='pdfs'||/한국사|한능검|기출|심화|기본|\d+\s*회/.test((f.webkitRelativePath||f.name).normalize('NFC'))));if(url){URL.revokeObjectURL(url);url=''}library();if(!docs.length)dlg.insertAdjacentHTML('beforeend','<p>조건에 맞는 PDF가 없어. 개별 파일을 선택해 봐.</p>')});
 $('timeline').addEventListener('pointerdown',e=>{if(!e.target.closest('.track')||stage==='map')return;drag=e.pointerId;$('timeline').setPointerCapture(e.pointerId)});
 $('timeline').addEventListener('pointermove',e=>{if(drag!==e.pointerId)return;let k=nearest(e.clientX);$('timeline').querySelectorAll('.year').forEach((el,j)=>el.classList.toggle('active',j===k))});
 $('timeline').addEventListener('pointerup',e=>{if(drag===e.pointerId){drag=null;select(room().ids[nearest(e.clientX)]);beep()}});
 $('timeline').addEventListener('pointercancel',()=>{drag=null;rail()});
 document.addEventListener('keydown',e=>{if(dlg.open||stage!=='time'||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();let ids=room().ids;select(ids[Math.max(0,Math.min(ids.length-1,ids.indexOf(sel)+(e.key==='ArrowLeft'?-1:1)))])});
 dlg.addEventListener('cancel',e=>{e.preventDefault();menu(dlg.querySelector('.close').dataset.go)});
 window.addEventListener?.('resize',()=>{route()});
 if(!persist)toast('이 환경은 기록이 저장되지 않아.');begin(journal().bookmark??s.pos,'home');timer=setInterval(tick,1000);
}


