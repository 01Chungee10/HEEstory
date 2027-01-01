function baekje(){
'use strict';
const Castles=[
 {name:'한성',place:'서울 일대',land:'한강 옆에 흙을 높이 쌓아 올린 성이 있어. 배를 타고 물자를 옮기기 좋지.',mark:'한강과 흙으로 쌓은 성',period:'475년 천도 전',fact:'고구려의 공격으로 한성을 잃은 건 475년이야. 그 전에는 한강 주변의 한성이 백제의 도읍이었어.',xy:[83,18]},
 {name:'웅진',place:'공주',land:'금강이 흐르고 가파른 산이 빙 둘러싸고 있어. 적을 막기 좋은 곳이지.',mark:'금강과 가파른 산',period:'475년 천도 후 ~ 538년 천도 전',fact:'475년, 백제는 한성을 잃고 웅진으로 도읍을 옮겼어. 산과 강이 방패가 되어 주는 곳이었지.',xy:[58.2,35.5]},
 {name:'사비',place:'부여',land:'금강 옆에 넓은 들판이 펼쳐져 있어. 많은 사람이 모여 살 수 있는 곳이야.',mark:'금강과 넓은 들판',period:'538년 천도 후 ~ 660년 멸망 전',fact:'538년, 성왕은 넓은 평야가 있는 사비로 도읍을 옮겼어. 금강을 따라 바다로 나가기도 좋았지.',xy:[42.3,59]}
];
const Episodes=[
 {title:'흙벽을 지켜라!',clue:'한성을 잃은 475년보다 5년 전이야. 편지를 쓴 해를 찾아 줘!',tell:'한강 옆 흙으로 쌓은 성벽에 금이 갔대. 서둘러 알려 줘!',hint:'475에서 5를 빼면 돼.',end:'성벽을 고칠 일꾼들이 도착했어!'},
 {title:'산성의 파수꾼',clue:'475년에 한성을 떠난 뒤 25년이 흘렀어. 지금은 몇 년일까?',tell:'금강과 가파른 산이 지키는 성으로 횃불을 보내 달래!',hint:'475에 25를 더해 봐.',end:'파수꾼이 횃불로 무사하다는 신호를 보냈어!'},
 {title:'새 도읍의 잔치',clue:'성왕이 도읍을 옮긴 538년에서 12년 뒤야. 잔치가 열릴 해를 찾아 줘!',tell:'금강 옆 넓은 들판에서 잔치가 열린대. 초대장을 전해 줘!',hint:'538에 12를 더해 봐.',end:'들판에 모인 사람들에게 초대장이 도착했어!'}
];
const Quiz=[
 ['백제가 도읍을 옮긴 순서로 옳은 것은?', ['한성 → 웅진 → 사비','웅진 → 한성 → 사비','사비 → 웅진 → 한성','한성 → 사비 → 웅진'],0,'한성에서 475년에 웅진으로, 538년에 사비로 옮겼어.'],
 ['백제가 한성을 잃고 도읍을 옮긴 직접적인 계기는?', ['신라의 삼국 통일','고구려의 한성 공격','조선의 건국','고려의 건국'],1,'475년 고구려 장수왕이 이끈 군대가 한성을 공격했어.'],
 ['한성 함락 이후, 사비 천도 이전에 왕궁을 찾으려면 오늘날 어디로 가야 할까?', ['서울','부여','공주','경주'],2,'그 사이의 도읍은 웅진이야. 지금의 공주에 해당해.'],
 ['백제 성왕이 538년에 한 일은?', ['웅진으로 도읍을 옮겼다.','한강 가에 나라를 세웠다.','고구려의 한성을 점령했다.','사비로 도읍을 옮겼다.'],3,'성왕은 넓은 평야가 있는 사비로 도읍을 옮겼어.'],
 ['다음 기록과 관련 있는 도읍은? “금강이 흐르고 주변의 산이 험해 방어에 유리했다. 475년부터 왕이 머물렀다.”', ['사비','웅진','한성','금성'],1,'방어에 유리한 지형과 475년이라는 두 단서가 모두 웅진을 가리켜.'],
 ['백제의 마지막 도읍에 대한 설명으로 옳은 것은?', ['오늘날의 부여에 있었다.','오늘날의 서울에 있었다.','475년에 도읍으로 정했다.','한강 유역에 있었다.'],0,'백제의 마지막 도읍 사비는 지금의 부여에 있었어.'],
 ['무령왕이 세상을 떠난 523년, 백제의 도읍은 어디였을까?', ['평양','한성','사비','웅진'],3,'523년은 웅진으로 옮긴 475년과 사비로 옮긴 538년 사이야.'],
 ['한성 시기의 백제와 가장 밀접한 강은?', ['낙동강','압록강','한강','영산강'],2,'한성은 지금의 서울 일대에 자리했어. 한강은 물자와 사람의 이동에 유리했지.']
];
const Pure={
 dates:[470,500,550],
 cityAt(y){return y<475?0:y<538?1:2},
 fresh(){return {letters:[false,false,false],bonus:[false,false],puzzle:false,best:[-1,-1],wrong:[[],[]],sound:true,solo:-1,started:false,round:0,first:0}},
 score(s){return s.letters.filter(Boolean).length*2+s.bonus.filter(Boolean).length+Number(s.puzzle)+s.best.filter(x=>x===5).length},
 roles(s,i){return s.solo===-1?[(i+1)%2,i%2]:[s.solo,s.solo]},
 shuffle(arr){const a=Array.from(arr);for(let i=a.length-1;i>0;--i){const k=Math.floor(Math.random()*(i+1));[a[k],a[i]]=[a[i],a[k]]}return a},
 questions(mistakes){return [...this.shuffle(mistakes),...this.shuffle(Quiz.map((_,i)=>i).filter(i=>!mistakes.includes(i)))].slice(0,5)},
 challenge(){
  const city=Math.floor(Math.random()*3),years=[440,480,540].map(y=>y+Math.floor(Math.random()*3)*10+Math.floor(Math.random()*4)+1)
  return {city,years}
 }
};
'use strict';
const $=x=>document.getElementById(x), game=$('game'),dlg=$('overlay'),key='heestory-baekje-1', names=localNames();
const art=(id,cls='')=>`<i aria-hidden="true" class="spr ${id} ${cls}"></i>`;
const B=(id,txt,cls='primary',extra='')=>`<button data-go="${id}" class="${cls}" ${extra}>${txt}</button>`;
const sub=(id,txt)=>B(id,txt,'sub'), small=(id,txt)=>B(id,txt,'small'), row=(...bs)=>`<div class="actions">${bs.join('')}</div>`;
const icon=(p)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const soundIcon=(on)=>icon(`<path fill="currentColor" d="M3 9h4l5-5v16l-5-5H3z"/>${on?'<path d="M16 8q4 4 0 8M19 4q7 8 0 16"/>':'<path d="m16 9 6 6m0-6-6 6"/>'}`);
const gear=icon('<path fill="currentColor" stroke-width="1" d="m10 2 4 0 .7 2.6 2.3 1 2.5-1.2 2.2 3.2-1.9 2 .4 2.4 2.5 1.5-1.3 3.7-2.9-.2-1.7 1.6.1 3-3.8 1.1-1.3-2.5-2.4-.4-2 1.8-3.2-2.4 1.3-2.6-1-2.1-2.8-.8v-4l2.8-.7 1-2.1-1.1-2.1 2.9-2.2 2.2 1.5z"/><circle cx="12" cy="12" r="4" fill="#67340e" stroke="none"/>');
let s=Pure.fresh(),persist=true;
try{let t=JSON.parse(localStorage.getItem(key));if(t&&t.letters?.length===3)s={...s,...t}}catch{persist=false}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{persist=false}}
let mode='home',round=0,pick=1,city=-1,info='',hinted=false,hard=null,busy=false,toastTimer,audioCtx,quiz,rot,activeBonus=0;
const completed=()=>s.letters.every(Boolean),dates=()=>hard?hard.years:Pure.dates,roles=()=>Pure.roles(s,round);
function beep(ok=0){
 if(!s.sound)return;
 try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();const ctx=audioCtx;ctx.resume();
 const osc=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime;
 osc.type=ok<0?'triangle':'sine';osc.frequency.setValueAtTime(ok>0?630:ok<0?215:460,t);osc.frequency.exponentialRampToValueAtTime(ok>0?1220:ok<0?125:690,t+.11);
 amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(.062,t+.012);amp.gain.exponentialRampToValueAtTime(.0001,t+(ok>0?.38:.14));osc.connect(amp).connect(ctx.destination);osc.start(t);osc.stop(t+.4)}catch{}
}
function toast(t){clearTimeout(toastTimer);$('notice').textContent=t;$('notice').classList.add('show');toastTimer=setTimeout(()=>$('notice').classList.remove('show'),2300)}
function close(){if(dlg.open)dlg.close()}
function modal(title,body,tag='',x='close'){
 $('notice').classList.remove('show');
 dlg.innerHTML=`${B(x,'×','close','aria-label="닫기"')}${tag?`<div class="kicker">${tag}</div>`:''}<h2 id="heading">${title}</h2>${body}`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function hud(){
 let turn=mode==='home'?-1:roles()[mode==='time'?0:1];
 $('hud').innerHTML=B('home',art('logo'),'brand','aria-label="HEEstory 시대 탐험으로 돌아가기"')+
 names.map((n,i)=>B('player:'+i,art('kid'+i)+`<span>${n}</span>`,'person '+(turn===i?'target':''),`aria-label="${n}의 기록"`)).join('')+
 B('journal',`<span class="star">★</span>${Pure.score(s)}`,'score','aria-label="별과 탐험 수첩"')+
 B('sound',soundIcon(s.sound),'round',`aria-label="효과음 ${s.sound?'끄기':'켜기'}"`)+B('settings',gear,'round','aria-label="설정"')
}
function markers(){
 $('pins').innerHTML=Castles.map((c,i)=>B('pin:'+i,`<b></b><span>${c.name}</span>`,'marker '+(city===i?'sel ':'')+(s.letters[i]&&mode==='home'?'done':''),`style="--px:${c.xy[0]}%;--py:${c.xy[1]}%" aria-label="${c.name} 살펴보기" aria-pressed="${city===i}"`)).join('')
}
function timebar(){
 $('timeline').innerHTML=B('chronology',art('glass')+'시간 연표','timeTitle','aria-label="시대별 탐험"')+
 `<div class="track" id="track">${dates().map((v,i)=>B('date:'+i,`<span class="gem"></span>${v}년`,'year '+(pick===i?'active':''),`aria-pressed="${pick===i}"`)).join('')}</div>`+B('journal',art('diary'),'reader','aria-label="탐험 수첩"')
}
function sheet(){
 const ep=Episodes[round],time=mode==='time',player=names[roles()[time?0:1]];
 let tag,title,img,body,act,button,extra='',disabled=false;
 if(mode==='home'){
  tag='백제 · '+(s.solo<0?'협동 미션':'혼자 탐험');title='사라진 왕의 편지';img=completed()?'crown':'scroll';
  body=completed()?'세 도읍에 편지를 전했어! 새로운 연도로 도전할까?':'빗물에 번진 편지 세 통! <br>언제, 어디로 보내야 할지 <br>찾아볼까?';
  act=completed()?'finish':'start';button=completed()?'다음 도전':s.letters.some(Boolean)?'이어 하기':'탐험 시작'
 }else{
  tag=player+' · '+(time?'연표':'지도')+' '+(hard?'도전':(round+1)+'/3');
  title=hard?'비밀 특급 배달':ep.title;
  img=time?'glass':city<0?'scroll':'compass';
  const cl=hard?['한성을 잃은 475년보다 앞선 해를 찾아 줘.','475년 천도와 538년 천도 사이의 해를 골라 줘.','538년 사비로 옮긴 뒤의 해를 골라 줘.'][round]:ep.clue;
  const tip=hard?'시간 순서대로 연표를 살펴봐.':ep.hint;
  body=time?cl:city<0?'들은 단서와 어울리는 곳을 찾아봐. 성을 누르면 주변을 살필 수 있어!':`<em>${Castles[city].name} · ${Castles[city].place}</em><br>${Castles[city].land}`;
  let tipText=info|| (time?(hinted?tip:pick<0?'아래 연표에서 해를 골라 줘.':dates()[pick]+'년으로 갈까?'):(hinted?Castles[round].mark:(city<0?'단서를 다시 볼 수도 있어.':Castles[city].name+'에 편지를 전할까?')));
  extra=`<div class="clue">${info?'<strong>'+info+'</strong>':tipText}</div>`;
  disabled=time?pick<0:city<0;button=time?'시간 확인':'편지 배달';act=time?'check':'send';
 }
 $('quest').innerHTML=art('tiger','peek')+`<div class="sheet ${mode!=='home'?'live':''}"><div class="badge">${tag}</div><h1>${title}</h1><div class="treasure">${art(img,'hopping')}</div><div class="divider"></div><p class="copy">${body}</p>${extra}${B(act,button,'primary',disabled?'disabled':'')}${mode==='home'?'':B(time?'hint':'again',time?'힌트 보기':'단서 다시 보기','hint')}</div>`
}
function paint(){
 game.classList.toggle('timeMode',mode==='time');hud();markers();sheet();timebar()
}
function resetView(){city=-1;info='';hinted=false}
function home(){close();mode='home';pick=1;round=0;hard=null;resetView();paint()}
function begin(i,challenge=null){
 close();hard=challenge;round=i;mode='time';pick=-1;resetView();s.started=true;save();paint()
}
function checkTime(){
 if(pick<0||mode!=='time')return;
 if(Pure.cityAt(dates()[pick])!==round){info=pick<round?'너무 일러! 더 뒤의 해를 골라 봐.':'너무 늦어! 더 앞의 해를 골라 봐.';beep(-1);sheet();return}
 share()
}
function share(){
 const [a,b]=roles();
 modal(s.solo<0?names[a]+'의 비밀 단서':'두 번째 단서',
 art('scroll','figure')+`<p class="lead">“${Episodes[round].tell}”</p><p>${s.solo<0?names[b]+'에게 위 단서를 말로 전해 줘. 버튼을 누르면 단서가 사라져!':'지형을 기억하고 지도에서 어울리는 성을 찾아 줘.'}</p>`+
 row(B('map',s.solo<0?names[b]+'에게 넘기기':'지도에서 찾기')),dates()[pick]+'년 · 시간 확인 완료')
}
function visit(i){
 const c=Castles[i];modal(c.name+' · '+c.place,art('compass','figure')+`<p class="lead">${c.mark}</p><p>${c.land}</p><div class="note"><b>도읍이었던 때</b><p>${c.period}</p></div>`+row(B('close','지도 보기')), '도읍 탐사')
}
function pin(i){
 if(mode==='time'){toast('먼저 아래 연표에서 시간을 확인해 줘.');return}
 city=i;info='';hinted=false;markers();if(mode==='home'){pick=i;timebar();visit(i)}else sheet()
}
function date(i){
 if(mode==='map'){toast('시간은 확인했어. 이제 지도에서 성을 골라 줘.');return}
 pick=i;info='';timebar();if(mode==='home'){city=i;markers();toast(Pure.dates[i]+'년의 도읍은 '+Castles[i].name+'이야.')}else sheet()
}
function burst(){
 const a=document.createElement('div');a.className='burst';a.setAttribute('aria-hidden','true');
 for(let j=0;j<18;j++)a.innerHTML+=`<i style="--dx:${Math.round(180*Math.cos(j*2.4))}px;--dy:${Math.round(210*Math.sin(j*2.4))}px">✦</i>`;
 dlg.appendChild(a);setTimeout(()=>a.remove(),1150)
}
async function send(){
 if(mode!=='map'||city<0||busy)return;
 if(city!==round){
  info=round===0?'한강과 흙벽이 함께 있는 곳이야.':city===0?'한강 말고 금강 주변을 찾아 봐.':round===1?'넓은 들보다 산이 필요해!':'산보다 넓은 들을 찾아 봐!';
  beep(-1);sheet();return
 }
 busy=true;game.classList.add('busy');
 try{
  const a=document.querySelector('.sheet .primary').getBoundingClientRect(),b=document.querySelector('.marker.sel').getBoundingClientRect();
  let courier=document.createElement('div');courier.className='flight spr scroll';game.appendChild(courier);
  let x=a.x+a.width/2,y=a.y,z=b.x+b.width/2,w=b.bottom+10;
  if(courier.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)await courier.animate([[x,y,1],[(x+z)/2,Math.min(y,w)-52,1.13],[z,w,.45]].map(([a,b,k])=>({transform:`translate(${a}px,${b}px) translate(-50%,-50%) scale(${k})`})),{duration:740,easing:'ease-in-out'}).finished;
 }catch{}finally{document.querySelectorAll('.flight').forEach(el=>el.remove());busy=false;game.classList.remove('busy')}
 let first=!s.letters[round];if(!hard){s.letters[round]=true;if(completed()&&!s.first)s.first=Date.now()}save();hud();beep(1);
 let c=Castles[round];modal(c.name+'에 도착했어!',art('scroll','figure')+`<p class="lead">${Episodes[round].end}</p><div class="note"><b>${dates()[pick]}년 · ${c.name} · 오늘날의 ${c.place}</b><p>${c.fact}</p></div>`+
 row(B(hard?'random':completed()?'finish':'next',hard?'다시 도전':completed()?'보물 확인':'다음 편지'))+row(small('home','지도 처음으로')),first&&!hard?'★ +2 · 배달 성공':'배달 성공','home');burst()
}

function settings(){
 modal('탐험 설정',`<p>플레이 방법</p><div class="actions">${['함께',names[0]+' 혼자',names[1]+' 혼자'].map((x,j)=>B('solo:'+(j-1),x,'tag '+(s.solo===j-1?'selected':''),`aria-pressed="${s.solo===j-1}"`)).join('')}</div><div class="note">${s.solo===-1?'한 기기를 번갈아 사용해. '+names[1]+'부터 연표를 맡고, '+names[0]+'는 지도를 맡아. 다음 편지에서는 역할이 바뀌어.':names[s.solo]+'가 연표와 지도를 차례로 맡아 단서를 이어 봐.'}</div>`+sub('toggle','효과음 '+(s.sound?'켜짐':'꺼짐'))+sub('help','놀이 방법과 역사 자료')+row(small('home','시대 탐험으로'),small('reset','기록 초기화'))+row(B('close','계속하기'))+`<p class="muted">${persist?'기록은 지금 사용하는 브라우저에만 저장돼.':'이 환경에서는 게임을 닫으면 기록이 사라져.'}</p>`)
}
function help(){
 modal('백제 시간 여행',art('tiger','figure')+`<div class="note"><b>1. 언제 쓴 편지일까?</b><p>연표의 보석을 누르거나 좌우로 끌어서 해를 골라. 시간을 확인하면 비밀 단서가 열려.</p><b>2. 어디로 보낼까?</b><p>단서를 말로 전한 뒤 기기를 넘겨 줘. 성을 눌러 강과 산을 살피고 편지를 배달해!</p><b>3. 다음 모험</b><p>모래시계는 시대 선택, 책은 탐험 수첩이야. 세 통을 전하고 왕관을 복원해 봐.</p></div>`+row(B('close','알겠어!'),small('chronology','시대 선택'))+`<p class="muted">도읍은 임금이 나라를 다스리던 중심 도시야. 천도는 도읍을 옮기는 일이야.</p><p class="muted">지형·성곽·왕관은 실제 모습이나 위치를 단순화한 게임용 상상도야. 세 성은 시대를 비교하려고 함께 표시했어. 편지와 사건은 창작 이야기야.</p><p class="muted">역사 참고 · 국사편찬위원회 우리역사넷 「성왕, 사비로 도읍을 옮기다」, 국립중앙박물관 주먹도끼·빗살무늬 토기 자료</p>`)
}
function entry(action,id,title,desc,flag){
 return B(action,art(id)+`<span>${title}<small>${desc}</small></span>${flag?'<b class="star">★</b>':''}`,'bookrow')
}
function chronology(){
 modal('시대별 탐험',entry('bonus:0','glass','구석기 · 강가의 사냥꾼','유물을 찾아 시간을 되돌려 봐.',s.bonus[0])+entry('bonus:1','glass','신석기 · 마을의 그릇','사라진 토기 이름표를 찾아 줘.',s.bonus[1])+`<p class="muted">시대를 건너 삼국 시대로</p>`+Castles.map((c,i)=>entry('level:'+i,'scroll',Pure.dates[i]+'년 · '+Episodes[i].title,c.name+' · '+c.place,s.letters[i])).join('')+row(small('journal','수첩'),B('close','돌아가기')),'한국사 · 체험편')
}
function journal(){
 let days=Math.max(0,Math.ceil(7-(Date.now()-s.first)/86400000));modal('탐험 수첩',`<p>편지 ${s.letters.filter(Boolean).length} / 3　·　유물 ${s.bonus.filter(Boolean).length} / 2</p>`+entry('chronology','glass','시대별 탐험','선사 시대부터 백제까지',s.bonus.every(Boolean))+entry('letters','scroll','백제 도읍 도감','지도와 천도 기록',completed())+entry(completed()?'puzzle':'locked','crown','황금 왕관 복원',completed()?'네 조각을 돌려 문양을 맞춰 봐.':'편지 세 통을 전하면 열려.',s.puzzle)+entry('exam','diary','한능검 기본 도전','각자 5문제 · 오답을 다시 풀어 봐.',s.best.every(x=>x===5))+(completed()?entry('random','compass','새 편지 도전',days?'일주일 복습까지 '+days+'일 · 미리 도전 가능':'복습할 때가 됐어! 새로운 연도로 출발.',false):'')+`<p class="muted">배달 6개 · 유물 2개 · 왕관 1개 · 각자 만점 1개씩</p>`+row(B('close','돌아가기')), '모은 별 ★ '+Pure.score(s)+' / 11')
}
function letters(){
 modal('백제 도읍 도감',Castles.map((c,i)=>`<div class="note"><b>${c.name} · ${c.place} ${s.letters[i]?'✓':''}</b><p>${c.period}</p>${c.fact}</div>`).join('')+row(small('journal','수첩'),B('chronology','편지 선택')))
}
function finish(){
 home();modal(s.puzzle?'백제의 시간 수호자':'세 통 모두 배달 성공!',art('crown','figure')+`<p>한성에서 웅진으로, 웅진에서 사비로!<br>이제 어디로 탐험을 떠날까?</p>`+row(B('puzzle',s.puzzle?'왕관 다시 맞추기':'황금 왕관 복원하기'))+row(small('exam','한능검 도전'),small('random','새 편지'),small('chronology','시대 선택')),'백제 · 완주')
}
function makePuzzle(){
 rot=[1,3,2,1];modal('황금 왕관 복원',`<p>조각을 누르면 오른쪽으로 돌아가. 왕관의 뾰족한 끝이 위로 오게 맞춰 봐.</p><div class="puzzle">${rot.map((r,i)=>B('rotate:'+i,'','piece',`aria-label="왕관 ${i+1}번 조각 돌리기" style="--bp:${80+i%2*20}% ${80+Math.floor(i/2)*20}%;--rot:${r*90}deg"`)).join('')}</div><p id="pieceReport" role="status">맞춘 조각 0 / 4</p><div id="endPuzzle">${small('rotateHint','힌트')}</div>`,'왕관 공방')
}
function rotate(i){
 rot[i]++;const b=dlg.querySelectorAll('.piece')[i];b.style.setProperty('--rot',rot[i]*90+'deg');if(rot[i]%4===0){b.disabled=true;beep(1)}
 const cnt=rot.filter(x=>x%4===0).length;$('pieceReport').textContent='맞춘 조각 '+cnt+' / 4';
 if(cnt===4){
  $('pieceReport').textContent=s.puzzle?'다시 완성했어!':'왕관을 완성했어! ★ +1';s.puzzle=true;save();hud();burst();
  $('endPuzzle').innerHTML=row(B('exam','한능검 도전'),small('finish','다음 모험'))
 }
}
function bonus(i){
 activeBonus=i;
 modal(i?'마을의 그릇':'강가의 사냥꾼',`${i?'':'<img class="river" src="art/river.webp" alt="강가를 따라 짐을 옮기는 구석기 사람들">'}<p>${i?'강가에 움집을 짓고 농사를 시작했어. 곡식을 담을 빗금무늬 그릇을 골라 줘!':'먹을 것을 찾아 이동 중이야. 돌을 떼어 날을 만든 도구로 고기를 자르자. 무엇을 가져갈까?'}</p><div class="relics">${['handaxe','comb-pot'].map((a,j)=>B('item:'+j,`<img src="art/${a}.webp" alt="">${['주먹도끼','빗살무늬 토기'][j]}`,'small')).join('')}</div><p id="itemNote" class="muted" role="status">유물을 눌러 골라 봐.</p>`,i?'신석기 시대':'구석기 시대')
}
function item(i){
 if(i!==activeBonus){beep(-1);$('itemNote').textContent=i?'토기는 그릇이야. 돌의 날을 찾아 봐.':'돌도끼에는 곡식을 담기 어려워. 흙으로 빚은 그릇은 어디 있지?';return}
 let fresh=!s.bonus[i];s.bonus[i]=true;save();hud();beep(1);modal(i?'빗살무늬 토기':'주먹도끼',`<img class="figure" src="art/${i?'comb-pot':'handaxe'}.webp" alt=""><p>${i?'신석기 시대에는 농경을 시작하고 음식을 보관하거나 익힐 토기를 만들었어.':'구석기 사람들은 돌을 깨뜨려 날을 만든 뗀석기로 사냥한 동물을 손질했어.'}</p>`+row(B(i?'level:0':'bonus:1',i?'백제 편지로':'신석기로'),small('chronology','시대 선택')),fresh?'유물 발견 ★ +1':'유물 확인');burst()
}
function profile(i){
 modal(names[i]+'의 탐험 기록',art('kid'+i,'figure')+`<p>한능검 연습 최고 기록 · ${s.best[i]===-1?'아직 도전 전':s.best[i]+' / 5'}</p><p>다시 풀 문제 ${s.wrong[i].length}개</p><p class="muted">모은 별과 배달 기록은 두 사람이 함께 쓰고, 연습 문제 기록은 각자 남아.</p>`+row(B('test:'+i,'5문제 풀기'),small('journal','수첩')))
}
function exam(){
 modal('한능검 기본 도전',`<p>누가 먼저 풀어 볼까?</p><div class="kids">${names.map((x,i)=>B('test:'+i,art('kid'+i)+'<br>'+x+'<br><small>'+(s.best[i]<0?'첫 도전':'최고 '+s.best[i]+'/5')+'</small>','subplayer')).join('')}</div><p class="muted">백제 창작 연습 5문제 · 한 번에 한 명씩<br>이전 오답을 먼저 내고, 나머지는 섞어서 출제해.<br>공식 기출이나 급수 판정은 포함하지 않아.</p>`+row(small('journal','수첩')))
}
function ask(){
 const q=Quiz[quiz.list[quiz.idx]];quiz.lock=false;quiz.order=Pure.shuffle([0,1,2,3]);
 modal('어떤 답이 맞을까?',`<p class="lead">${q[0]}</p><div class="opts">${quiz.order.map((v,j)=>B('answer:'+v,`<span>${'①②③④'[j]}</span>${q[1][v]}`,'opt')).join('')}</div><div id="reply" role="status"></div>`,names[quiz.who]+' · '+(quiz.idx+1)+' / 5')
}
function answer(i){
 if(quiz.lock)return;quiz.lock=true;
 let k=quiz.list[quiz.idx],q=Quiz[k],right=q[2]===i,who=quiz.who;
 if(right){quiz.score++;s.wrong[who]=s.wrong[who].filter(x=>x!==k)}else if(!s.wrong[who].includes(k))s.wrong[who].push(k);
 dlg.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;const v=quiz.order[j];if(v===q[2])b.classList.add('ok');else if(v===i)b.classList.add('bad')});
 beep(right?1:-1);save();
 $('reply').innerHTML=`<div class="note"><b>${right?'정답이야!':'정답은 '+q[1][q[2]]}</b><p>${q[3]}</p></div>${B('more',quiz.idx===4?'결과 보기':'다음 문제')}`;$('reply').scrollIntoView({block:'nearest'})
}
function more(){
 if(!quiz.lock)return;
 if(++quiz.idx<5){ask();return}
 let i=quiz.who,score=quiz.score,newStar=s.best[i]!==5&&score===5;
 s.best[i]=Math.max(s.best[i],score);save();hud();
 modal(names[i]+' · '+score+' / 5',art(score===5?'crown':'tiger','figure')+`<p>${score===5?'완벽해! 도읍을 옮긴 이유도 함께 말해 볼까?':'잘했어! 다시 도전하면 틀린 문제가 먼저 나와.'}</p>`+row(B('test:'+i,'한 번 더 풀기'),small('test:'+(1-i),names[1-i]+' 차례'),small('journal','수첩')),newStar?'첫 만점 ★ +1':'연습 결과');if(score===5)burst()
}
function menu(a){
 if(busy)return;
 const [cmd,n]=a.split(':'),i=Number(n);
 if(!['sound','toggle','send','answer'].includes(cmd))beep();
 switch(cmd){
 case 'close':close();break;
 case 'home':window.location.hash='';window.location.reload();break;
 case 'player':profile(i);break;
 case 'settings':settings();break;
 case 'solo':s.solo=i;save();hud();sheet();settings();break;
 case 'sound':case 'toggle':s.sound=!s.sound;save();hud();beep();if(cmd==='toggle')settings();else toast(s.sound?'효과음 켜짐':'효과음 꺼짐');break;
 case 'help':help();break;
 case 'journal':journal();break;
 case 'locked':modal('아직 봉인되어 있어',art('scroll','figure')+'<p>세 도읍에 편지를 전하면 왕관을 복원할 수 있어.</p>'+row(B('chronology','편지 선택')));break;
 case 'chronology':chronology();break;
 case 'letters':letters();break;
 case 'start':case 'next':begin(Math.max(0,s.letters.indexOf(false)));break;
 case 'level':begin(i);break;
 case 'hint':hinted=true;info='';sheet();break;
 case 'again':share();break;
 case 'pin':pin(i);break;
 case 'date':date(i);break;
 case 'check':checkTime();break;
 case 'map':close();mode='map';resetView();paint();break;
 case 'send':return send();
 case 'finish':finish();break;
 case 'puzzle':makePuzzle();break;
 case 'rotate':rotate(i);break;
 case 'rotateHint':$('pieceReport').textContent='네 귀퉁이에서 뾰족한 끝을 위로 돌려 봐. 맞으면 고정돼!';break;
 case 'bonus':bonus(i);break;
 case 'item':item(i);break;
 case 'exam':exam();break;
 case 'test':quiz={who:i,idx:0,list:Pure.questions(s.wrong[i]),score:0};ask();break;
 case 'answer':answer(i);break;
 case 'more':more();break;
 case 'random':{const x=Pure.challenge();begin(x.city,x);break}
 case 'reset':modal('기록을 지울까?','<p>두 사람의 별, 편지, 최고 점수와 오답 기록이 모두 사라져. 지운 뒤에는 되돌릴 수 없어.</p>'+row(B('settings','취소'),small('wipe','모두 지우기')));break;
 case 'wipe':s=Pure.fresh();save();home();toast('새로운 탐험을 시작해!');break;
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b&&!b.disabled)menu(b.dataset.go)});
let drag=null;
$('timeline').addEventListener('pointerdown',e=>{
 if(!e.target.closest('.track')||mode==='map'||busy)return;
 drag={id:e.pointerId,x:e.clientX,moved:false};$('timeline').setPointerCapture(e.pointerId)
});
function nearest(x){
 let a=[...$('timeline').querySelectorAll('.year')].map(b=>{let r=b.getBoundingClientRect();return Math.abs(x-r.x-r.width/2)});return a.indexOf(Math.min(...a))
}
$('timeline').addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 drag.moved=drag.moved||Math.abs(e.clientX-drag.x)>5;
 if(!drag.moved)return;
 const j=nearest(e.clientX);
 $('timeline').querySelectorAll('.year').forEach((el,i)=>el.classList.toggle('active',i===j))
});
$('timeline').addEventListener('pointerup',e=>{
 if(drag&&drag.id===e.pointerId){drag=null;date(nearest(e.clientX));beep()}
});
$('timeline').addEventListener('pointercancel',()=>{drag=null;timebar()});
document.addEventListener('keydown',e=>{
 if(dlg.open||busy||mode==='map'||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();
 date(Math.min(2,Math.max(0,pick+(e.key==='ArrowLeft'?-1:1))))
});
dlg.addEventListener('cancel',e=>{e.preventDefault();menu(dlg.querySelector('.close').dataset.go)});
$('guide').innerHTML=art('compass');
$('dust').innerHTML=Array.from({length:31},(_,i)=>`<i style="left:${(i*31.27)%99}%;top:${(i*11.73)%96}%;animation-delay:-${(i*.27)%3}s">✦</i>`).join('');
save();paint();

}