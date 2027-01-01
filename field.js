'use strict';
function rename(){
 modal('탐험가 이름표',names.map((n,i)=>'<label class="alias">'+art('kid'+i)+'<input id="name'+i+'" maxlength="3" aria-label="탐험가 '+(i+1)+' 별명" value="'+n+'"></label>').join('')+'<p>한글, 영문, 숫자로 1~3자씩 정해 줘. 별명은 이 기기에만 저장돼.</p>'+row(B('keepnames','저장하기'),small('settings','취소')))
}
function saveNames(){
 let a=[0,1].map(i=>$('name'+i).value.trim());if(a[0]===a[1]||!a.every(n=>/^[가-힣A-Za-z0-9]{1,3}$/.test(n))){$('name0').focus();$('name0').setCustomValidity('서로 다른 별명으로 1~3자씩 적어 줘.');$('name0').reportValidity();$('name0').oninput=()=>$('name0').setCustomValidity('');return}
 names.splice(0,2,...a);try{localStorage.setItem('heestory-nicks',JSON.stringify(a))}catch{persist=false}
 paint();settings()
}
let reading=null;
function stopReading(){if(reading){speechSynthesis.cancel();reading=null}}
function listen(){
 const el=$('voice');if(reading){stopReading();el.textContent='다시 듣기';return}
 if(!window.speechSynthesis)return;
 const r=new SpeechSynthesisUtterance($('narration').innerText);r.lang='ko-KR';r.rate=.92;
 r.onend=()=>{if(r===reading){reading=null;el.textContent='다시 듣기'}};
 r.onerror=()=>{if(r===reading){reading=null;el.textContent='기기 음성 확인'}};
 reading=r;el.textContent='멈추기';speechSynthesis.speak(r)
}
const cap=['강가에서 토기를 빚는 신석기 사람','곡식과 청동기가 있는 초기 국가의 마을','강을 내려다보는 삼국 시대 산성','배와 도자기가 모이는 신라의 항구','거란 장수와 마주한 고려의 사신','나무판에 불경을 새기는 장인','글자의 원리를 살피는 조선의 궁궐','공납으로 쌀을 거두는 모습','증기선이 들어오는 개항장','거리에 모인 3·1 운동의 사람들','피란민과 역에 들어온 기차','직선제를 요구하며 거리로 나온 시민'];
const frame=(i,cls='')=>'<div role="img" aria-label="'+cap[i]+'" class="painting mural'+Math.floor(i/4)+' '+cls+'" style="background-position:'+(i%2?'99.65':'.35')+'% '+(i%4>1?'99.65':'.35')+'%"></div>';
const tags=['어떤 사정이 있었을까','무슨 일이 일어났을까','무엇이 달라졌을까'];
let page=0,part=0;
function story(id,j=0){
 if(id>=50)return gallery();let m=missions[id],c=chapters[m.ch];page=id;part=j;
 if(s.pos!==id||stage!=='home')begin(id,'home');
 let [pre,verb,path,post]=stories[id],steps=path.split('/'),seen=s.seen[s.player],parts=s.parts[s.player];
 parts[id]=(parts[id]||0)|(1<<j);
 const fresh=parts[id]===7&&!seen[id];if(fresh)seen[id]=true;save();
 let view=frame(c.id),caption=cap[c.id]+' · 시대 상상화';
 if(id<2){view='<img class="objectPic" src="art/'+(id?'comb-pot':'handaxe')+'.webp" alt="'+(id?'빗살무늬 토기':'주먹도끼')+'">';caption=id?'빗살무늬 토기 · 복원 그림':'주먹도끼 · 복원 그림'}
 if(j===1&&id>=2){view='<div class="landPic bg'+Math.floor(c.id/4)+'" style="background-position:'+(c.id%2?100:0)+'% '+(c.id%4>1?100:0)+'%"></div>';caption=c.desc[m.place]+' · 탐험 그림'}
 const missing=steps.findIndex((_,i)=>!(parts[id]&(1<<i)));
 let next=j===2&&missing!==-1?B('part:'+missing,'빠진 장면 보기'):j<2?B('part:'+(j+1),j===0?verb+'  ›':'그 뒤의 이야기  ›'):B('story:'+(id+1),id===49?'도감 펼치기':'다음 이야기  ›');
 let strip=steps.map((t,k)=>B('part:'+k,'<b>'+(k+1)+'</b>'+t,'flowStep '+(j===k?'now':''),'aria-pressed="'+(j===k)+'"')).join('<em>›</em>');
 modal(m.title,`<section class="fold"><div class="picture">${view}<span>${caption}</span></div><div class="narr"><div class="lineHead"><strong>${tags[j]}</strong>${window.speechSynthesis?B('listen','들어 보기','voice','id="voice"'):''}</div><p id="narration">${[pre,m.why,post][j]}</p><div class="flow">${strip}</div>${seen[id]?'<small class="seal">✦ '+names[s.player]+'의 이야기 도장 · '+Object.keys(seen).length+' / 50</small>':'<small class="seal">세 장면을 모두 열면 도장을 받아 · '+steps.filter((_,i)=>parts[id]&(1<<i)).length+' / 3</small>'}<div class="turns">${next}</div></div></section><div class="footNav">${small('case:'+id,'사건 수사')}${id?small('story:'+(id-1),'‹ 이전 이야기'):''}${small('lab:'+c.id,'손으로 체험')}${small('chapter:'+c.id,'시대 목차')}${small('visit:'+id,'미션 도전')}${goin}</div>${j===2?lesson(id):''}`,c.title+'　·　'+m.date+'　·　'+(id+1)+' / 50');
 dlg.classList.add('scene');if(fresh)burst()
}
function spot(i){
 const c=room(),list=c.ids.filter(id=>missions[id].place===i);
 modal(c.nodes[i],frame(c.id,'banner')+'<p>'+c.desc[i]+'</p>'+list.map(id=>sub('story:'+id,missions[id].date+' · '+missions[id].title)).join('')+sub('lab:'+c.id,'체험 공방 · '+labs[c.id][0])+row(small('chapter:'+c.id,'시대 목차'),goin),c.title+' · 그림 지도')
}
function gallery(){
 const h=s.seen[s.player];
 modal('나의 그림 도감','<div class="kids">'+names.map((v,i)=>B('traveler:'+i,art('kid'+i)+v,'tag '+(i===s.player?'selected':''))).join('')+'</div><p>이야기 도장 '+Object.keys(h).length+' / 50 · 체험 공방 '+Object.keys(s.matches[s.player]).length+' / 12</p><div class="shelves">'+chapters.map(c=>B('chapter:'+c.id,frame(c.id)+'<strong>'+c.title+'</strong><small>'+c.ids.filter(i=>h[i]).length+' / '+c.ids.length+'　'+(s.matches[s.player][c.id]?'✦':'')+'</small>','album')).join('')+'</div>'+row(small('rename','별명 변경'),small('exams','한능검'),goin),names[s.player]+' · 기록은 이 브라우저에 저장돼');dlg.classList.add('wide')
}
// Small manipulatives. There is no wrong choice in a workshop.
const labs=[
 ['돌과 그릇을 만져 봐','돌을 떼면|흙을 구우면|농사가 커지면','날카로운 모서리는 가죽을 벗기거나 고기를 자르기 좋아. 이동하며 사냥할 때 손에 쥐는 도구야.|흙을 빚어 구우면 모양이 쉽게 변하지 않는 단단한 그릇이 돼. 음식을 끓이고 저장하는 데 유리해.|반달 돌칼로 곡식 이삭을 따고 남는 곡식을 모아. 청동기 시대에도 농기구는 주로 돌이었어.'],
 ['나라별 축제 달력','부여|동예|삼한','12월에 하늘에 제사를 지내는 영고를 열었어. 여러 가가 사출도를 다스렸지.|10월 무천을 기억해. 다른 읍락의 경계를 침범하면 소나 말로 갚는 책화가 있었어.|씨 뿌린 뒤 5월, 추수 뒤 10월에 제사를 지냈어. 소도에서는 천군이 제사를 맡았지.'],
 ['강을 따라 옮긴 백제의 수도','한성|웅진|사비','한강을 통해 교류하기 편했어. 지금의 서울에 풍납토성과 몽촌토성이 있어.|475년 장수왕의 공격 이후 금강과 산이 감싼 공주로 옮겼지. 무령왕릉이 이곳에 있어.|538년 성왕은 평야가 넓은 부여로 옮기고 국호를 남부여로 바꿨어. 정림사지가 남아 있지.'],
 ['완도의 무역선','당에서 출발|청해진에 정박|일본으로','비단과 도자기, 책을 싣고 동쪽 바다로 가 보자. 계절과 바람을 살피며 이동했어.|여러 항로가 만나는 완도야. 828년 장보고가 청해진을 설치해 해적에 맞섰어.|바닷길로 사람과 물건이 오가면 다른 지방의 기술과 문화도 함께 전해져.'],
 ['거란의 세 차례 침입','1차|2차|3차','993년 서희가 소손녕과 담판했어. 대화로 강동 6주를 확보할 기회를 만들었지.|1010년 침입 때 개경이 함락됐어. 양규는 흥화진 등을 지키고 포로가 된 백성을 구했어.|1018년에 침입한 소배압의 군대가 이듬해 물러갈 때 강감찬이 귀주에서 크게 이겼어.'],
 ['인쇄 공방','판에 새겨|먹을 묻혀|종이에 찍어','목판에 글자를 좌우 반대로 새겨. 한 페이지 전체를 한 판에 새기는 방식이야.|볼록 튀어나온 글자에 먹을 골고루 묻혀. 같은 내용을 여러 장 만들기 좋아.|종이에 옮기면 글자가 바르게 보여. 팔만대장경은 목판이고 직지는 금속 활자로 찍었어.'],
 ['내 손으로 만드는 글자','ㄱ|ㄴ|ㅁ','혀뿌리가 목구멍을 막는 모습을 본떴어. ㅏ와 합치면 가야.|혀끝을 윗잇몸에 붙인 모습을 본떴어. ㅏ와 합치면 나야.|입 모양을 본떴어. ㅏ와 합치면 마야. 서로 다른 소리를 조합해 한 글자를 만들 수 있어.'],
 ['세금이 달라지면','공납|대동법|균역법','집마다 지역 특산물을 바쳤어. 구하기 어려운 물품은 대신 내 주는 사람에게 큰돈을 줘야 하기도 했지.|공납을 토지 면적 기준으로 바꿨어. 땅이 적은 집의 부담은 줄어들 수 있었지. 아래는 면적 비례를 보여 주는 예야.|군역을 대신해 내던 군포를 2필에서 1필로 줄였어. 대동법과는 바꾼 세금의 종류가 달라.'],
 ['항구에 불을 켜 봐','부산|원산|인천','1876년 강화도 조약으로 먼저 열린 항구야. 일본과 가까워 교역의 중심지가 됐어.|1880년 동해안의 원산이 열렸어. 함경도 내륙으로 가는 길목이야.|1883년 제물포가 열렸어. 1899년 제물포와 노량진 사이에 경인선이 개통됐지.'],
 ['독립운동의 길','서울|상하이|충칭','1919년 서울을 비롯한 여러 곳에서 만세 소리가 울렸어. 학생과 시민이 소식을 전했지.|1919년 임시 정부가 세워졌어. 독립운동을 하나로 모으고 외국에 독립을 호소했지.|1940년 충칭에 자리 잡고 한국광복군을 창설했어. 여러 도시를 거친 이동 경로를 간추린 그림이야.'],
 ['1948년 달력 넘기기','5월 10일|7월 17일|8월 15일','국민이 제헌 국회에서 일할 의원을 뽑았어. 대통령을 직접 뽑은 선거와 구별해.|나라의 기본 규칙인 제헌 헌법을 공포했어. 제헌절이 바로 이 날이야.|대한민국 정부 수립을 선포했어. 3년 전 같은 날짜는 광복을 맞은 날이야.'],
 ['투표함까지 가는 길','간선제|6월 항쟁|직선제','1987년 개헌 전에는 대통령 선거인단이 대통령을 선출했어. 중간에 한 단계가 있어.|1987년 6월 시민들은 직접 대통령을 뽑을 수 있도록 헌법을 바꾸라고 요구했어.|헌법을 바꿔 국민이 직접 대통령을 뽑게 됐어. 임기는 5년, 한 번만 맡아.']
];
let labID=-1,visited=0;
const pathLabels={2:['서울','공주','부여'],3:['당','완도','일본'],4:['서희','양규','강감찬'],8:['1876','1880','1883'],9:['만세 운동','임시 정부','광복군'],10:['총선거','제헌 헌법','정부 수립']};
function diagram(k,t){
 if(k===0)return t<2?'<img class="specimen" src="art/'+(t?'comb-pot':'handaxe')+'.webp" alt="도구 복원도">':'<div class="bigIcon">'+loot(1)+'<b>청동 무기와 돌 농기구</b></div>';
 if(k===1)return '<div class="months">'+Array.from({length:12},(_,j)=>'<b class="'+([[12],[10],[5,10]][t].includes(j+1)?'lit':'')+'">'+(j+1)+'월</b>').join('')+'</div>';
 if(k===5)return '<div class="printBlock step'+t+'">山　川</div><span>인쇄 원리 · 모형</span>';
 if(k===6)return '<div class="typeSet">'+['ㄱ','ㄴ','ㅁ'][t]+' <small>＋ ㅏ</small> → <b>'+['가','나','마'][t]+'</b></div>';
 if(k===7)return '<div class="tax">'+[['작은 땅을 가진 집','넓은 땅을 가진 집'],['논 한 칸','논 세 칸'],['이전','이후']][t].map((n,i)=>'<span>'+n+'<b>'+[['특산물','특산물'],['▣','▣ ▣ ▣'],['베 2필','베 1필']][t][i]+'</b></span>').join('')+'</div>';
 if(k===11)return '<div class="vote">'+['국민 → 선거인단 → 대통령','시민의 요구 · 내 손으로 뽑자','국민 → 대통령'][t]+'</div>';
 return '<div class="trackLab"><svg viewBox="0 0 360 75"><path d="M60 42 Q129 74 180 26 T300 42" stroke="#ffdc7a" stroke-width="5" stroke-dasharray="6 6" fill="none"/>'+[0,1,2].map(i=>'<circle cx="'+(60+i*120)+'" cy="'+[42,26,42][i]+'" r="'+(t===i?17:9)+'" stroke="#fff4c1" stroke-width="4" fill="'+(t===i?'#ec6919':'#155b5a')+'"/>').join('')+'</svg>'+pathLabels[k].map((v,i)=>'<b class="'+(i===t?'gold':'')+'">'+v+'</b>').join('')+'</div>'
}
function lab(k,t=0,click=false){
 if(!click){visited=0;labID=k}visited|=1<<t;let [title,labels,text]=labs[k],fresh=visited===7&&!s.matches[s.player][k];
 if(visited===7){s.matches[s.player][k]=1;save()}
 modal(title,'<div class="showcase">'+diagram(k,t)+'</div><div class="labTabs">'+labels.split('|').map((n,i)=>B('toggleLab:'+i,(visited&(1<<i)?'✓ ':'')+n,'small '+(t===i?'ok':''),'aria-pressed="'+(t===i)+'"')).join('')+'</div><p class="note">'+text.split('|')[t]+'</p><p class="muted">'+(visited===7?'✦ 체험 도장이 찍혔어!':'버튼을 누르며 변화를 살펴봐. 정해진 순서는 없어.')+'</p>'+row(small('chapter:'+k,'시대 목차'),small('story:'+(room().id===k?s.pos:chapters[k].ids[0]),'그림 이야기'),small('collections','도감')),nameOf(k)+' · 체험 공방');if(fresh)burst()
}
const cats=['정치','경제','사회','문화','교류','지역'],catNames=['정치·제도','경제·생활','사회·운동','문화·과학','교류·전쟁','지역·유산'];
const idxs=terms.map((_,i)=>i),readMap=()=>s.history[s.player],mastered=()=>s.master[s.player];
let filters={ch:-1,cat:-1,unread:false,q:'',at:0},subset=[],pack=null,repair=null;
function catalog(ch=-1){
 filters={ch,cat:-1,unread:false,q:'',at:0};bookShelf()
}
function bookShelf(){
 let f=filters;
 const opts=(a,v)=>'<option value="-1">전체</option>'+a.map((n,i)=>'<option value="'+i+'" '+(v===i?'selected':'')+'>'+n+'</option>').join('');
 modal('전 범위 탐험',`<div class="actionBar">${small('panorama','학습 지도')}${small('abilities','출제 유형 6가지')}${small('trophy','만점 도장')}</div>
 <div class="filter"><label>시대<select id="ep">${opts(chapters.map(c=>c.title),f.ch)}</select></label><label>주제<select id="cat">${opts(catNames,f.cat)}</select></label></div>
 <input id="findTerm" placeholder="인물, 사건, 지역, 유물 찾기" value="${escapeHTML(f.q)}" aria-label="개념 검색" type="search">
 <div class="filters"><label><input type="checkbox" id="unread" ${f.unread?'checked':''}> 안 읽은 것만</label> ${small('collections','그림 도감')+small('index','전체 보기')}</div><div id="resultsBox"></div>`,names[s.player]+' · 읽음 '+Object.keys(readMap()).length+' / 400　짝맞춤 '+Object.keys(mastered()).length+' / 400');
 dlg.classList.add('wide');
 for(let [k,v] of [['ep','ch'],['cat','cat'],['unread','unread'],['findTerm','q']])$(k).oninput=e=>{f[v]=v==='q'?e.target.value:v==='unread'?e.target.checked:+e.target.value;f.at=0;renderShelf()};renderShelf()
}
function renderShelf(){
 let f=filters,clean=x=>x.toLowerCase().replace(/[\s·.]/g,'');
 subset=idxs.filter(i=>{let [ch,t,k,a]=terms[i];return(f.ch<0||ch===f.ch)&&(f.cat<0||cats[f.cat]===t)&&(!f.unread||!readMap()[i])&&clean(k+a+nameOf(ch)).includes(clean(f.q))});
 let l=subset.length;if(f.at>=l)f.at=Math.max(0,Math.floor((l-1)/10)*10);
 $('resultsBox').innerHTML=l?`<div class="actionBar">${small('learn:'+subset[f.at],'이야기 카드 읽기')}${small('pair','짝맞추기')}</div><p class="muted">${l}개 중 ${f.at+1}~${Math.min(f.at+10,l)}번째</p>`+subset.slice(f.at,f.at+10).map(i=>B('learn:'+i,loot(terms[i][0])+'<span>'+terms[i][2]+'<small>'+nameOf(terms[i][0])+' · '+terms[i][1]+'</small></span><b>'+(mastered()[i]?'★':readMap()[i]?'✓':'›')+'</b>','bookrow')).join('')+row(...(f.at>0?[small('listPage:-10','이전')]:[]),...(f.at+10<l?[small('listPage:10','다음 10개')]:[])):'<p>조건에 맞는 카드가 없어. 전체 보기로 돌아가 봐.</p>'
}
function learn(i){
 const [c,t,title,text]=terms[i],j=subset.indexOf(i),prev=subset[j-1],next=subset[j+1];
 readMap()[i]=1;save();
 modal(title,frame(c,'banner')+'<small class="muted">'+cap[c]+' · 시대 상상화</small><p class="note" id="narration">'+text+'</p>'+row(...(prev!=null?[small('learn:'+prev,'‹ 이전')]:[]),small('returnShelf','목록'),...(next!=null?[small('learn:'+next,'다음 카드 ›')]:[]))+row(small('lab:'+c,'시대 체험'),small('chapter:'+c,'그림 이야기'),small('pair','짝맞추기')),nameOf(c)+' · '+t+'　'+(j+1)+' / '+subset.length)
}
function pairs(){
 let picked=shuffle(subset.filter(i=>!mastered()[i])).concat(shuffle(subset.filter(i=>mastered()[i]))).slice(0,3);
 if(!picked.length)return bookShelf();
 pack={queue:shuffle(picked),picked,answer:-1,streak:0};pairTurn()
}
function pairTurn(){
 const {queue,picked}=pack;
 if(!queue.length){modal('세트 완성!',art('crown','figure')+'<p>'+picked.map(i=>terms[i][2]).join(' · ')+'</p><p>모은 개념 별 '+Object.keys(mastered()).length+' / 400</p>'+row(B('pair','한 판 더'),small('returnShelf','개념 목록')));burst();return}
 let id=queue[0],c=terms[id][0],ids=shuffle([...new Set([...picked,...shuffle(idxs.filter(i=>terms[i][0]===c))])].slice(0,3));pack.answer=id;
 modal('단서의 주인을 찾아라',loot(c,'figure')+'<p class="note">'+terms[id][3]+'</p><div class="opts">'+ids.map(i=>B('pickTerm:'+i,terms[i][2],'opt')).join('')+'</div>'+row(small('returnShelf','그만하고 읽기')),names[s.player]+' · 남은 짝 '+queue.length+' · 연속 '+pack.streak)
}
function pickTerm(i){
 let id=pack.queue.shift(),ok=id===i;pack.answer=-1;beep(ok?1:-1);
 if(ok){pack.streak++;mastered()[id]=1}else{delete mastered()[id];pack.streak=0;pack.queue.push(id)}
 save();modal(ok?'짝을 찾았어!':'두 단서를 비교해 봐','<div class="note"><b>'+terms[id][2]+'</b><p>'+terms[id][3]+'</p></div>'+(ok?'':'<div class="note"><b>'+terms[i][2]+'</b><p>'+terms[i][3]+'</p></div>')+row(B('nextPair',ok?'계속하기':'다시 기억하기'),small('returnShelf','목록')),ok?'★ 개념 별 획득':'틀린 단서는 다시 나타나');if(ok)burst()
}
const abilityText=['단어와 제도를 생활 속 쓰임과 연결해 봐.','사건 전후에 무엇이 바뀌었는지 연표를 따라가.','서로 다른 주장과 그 배경을 구별해.','사료에서 누가, 언제, 어떤 까닭으로 말하는지 찾아.','알아볼 주제를 정하고 어떤 자료나 유적이 도움이 되는지 골라.','여러 단서가 결론을 뒷받침하는지 비교해.'];
function abilities(k=-1){
 modal('한능검 출제 유형',k<0?skills.map((n,i)=>sub('ability:'+i,n+' · '+bank.filter(q=>q.skill===i).length+'문제')).join('')+row(small('index','전 범위'),small('sources','공식 안내')):'<p>'+abilityText[k]+'</p>'+bank.filter(q=>q.skill===k).map(q=>B('recall:'+q.id,'<span>'+nameOf(q.ch)+' · '+(q.id<50?'기본':'심화')+'<small>'+q.stem+'</small></span>','bookrow')).join('')+row(small('abilities','유형 목록')),k<0?'창작 100문항 · 연습용 분류':skills[k])
}
const pdfLink=id=>ext('https://five-talent.com/pdfs/'+id+'.pdf','기출 PDF 열기');
const examKey=p=>p.paper||(p.level?'deep':'basic');
function register(p,r){
 const w=s.player,key=examKey(p),t=s.champ[w][key]??={first:r.score,best:0,times:0};t.best=Math.max(t.best,r.score);t.times++;
 s.mistakes[w][key]=r.miss.slice()
}
function trophy(){
 const w=s.player,c=s.champ[w],ks=Object.keys(c),count=ks.filter(k=>c[k].best===100).length;
 modal('나의 만점 도장',art('crown','figure')+'<p>기출 '+ks.filter(k=>c[k].best===100&&s.book[w][k].paper).length+' / 25 · 창작 '+ks.filter(k=>c[k].best===100&&!s.book[w][k].paper).length+' / 2</p><p class="muted">50문항을 한 시험에서 전부 맞히면 도장을 받아. 오답 구출은 시험 점수를 바꾸지 않아.</p>'+ks.map(k=>B('report:'+k,'<span>'+s.book[w][k].title+'<small>첫 '+c[k].first+'점 · 최고 '+c[k].best+'점 · '+c[k].times+'회 응시</small></span>'+(c[k].best===100?'★':'복습 '+s.mistakes[w][k].length),'bookrow')).join('')+row(small('exams','시험 선택'),small('past','공개 기출')),names[w]+' · '+count+' / 27')
}
function fixStart(){
 const p=last(),miss=s.mistakes[s.player][examKey(p)]||[];
 if(!miss.length){modal('오답 구출 완료',art('tiger','figure')+'<p>실전 점수는 그대로야. 새 시험에서 50문항을 한 번에 맞혀 봐.</p>'+row(B('plan:'+examKey(p),'새 시험 준비'),small('trophy','만점 도장')));burst();return}
 let i=miss[0],ch=idx(p,i);repair={p,i,order:p.paper?null:shuffle(getQ(p,i).choices.map((_,j)=>j))};
 modal('다시 기억해 봐',p.paper?'<p>기출 PDF의 '+(i+1)+'번을 읽고 답을 골라 줘.</p>'+row(pdfLink(p.paper),url?ext(url,'내 PDF'):'')+'<div class="marking">'+Array.from({length:4+p.level},(_,j)=>B('fix:'+j,'①②③④⑤'[j],'opt')).join('')+'</div>':cardQ(getQ(p,i),repair.order).replaceAll('answer:','fix:'),p.title+' · '+(i+1)+'번 · 남은 '+miss.length+'개','last')
}
function fixAnswer(v){
 let {p,i}=repair,ok=v===(p.paper?correct(p,i):0),miss=s.mistakes[s.player][examKey(p)],ch=idx(p,i);
 miss.shift();if(!ok)miss.push(i);
 if(!p.paper)schedule(s.player,getQ(p,i).id,ok);save();beep(ok?1:-1);
 let tip=p.paper?coaches[orig(p).coaching[i]]:null;
 modal(ok?'구출 성공!':'단서를 한 번 더 살펴봐',p.paper?'<div class="note">정답 '+(correct(p,i)+1)+'번 · '+tip[0]+'<p>'+tip[1]+'</p></div>'+ext('https://five-talent.com/quiz/'+p.paper+'/explanation#q'+(i+1),'문항별 해설'):solution(getQ(p,i),v),p.title+' · '+(i+1)+'번','last');
 dlg.insertAdjacentHTML('beforeend',row(B('repair',miss.length?'계속하기':'구출 결과'),small('catalog:'+ch,'시대 개념'),small('last','성적표'))+paperLesson(p,i));if(ok)burst()
}
function extra(cmd,n){
 let i=+n;
 switch(cmd){
 case 'story':story(i);break;case 'part':story(page,i);break;case 'listen':listen();break;
 case 'collections':gallery();break;case 'traveler':setWho(i);gallery();break;
 case 'lab':lab(i);break;case 'toggleLab':lab(labID,i,true);break;
 case 'rename':rename();break;case 'keepnames':saveNames();break;
 case 'panorama':panorama();break;case 'area':catalog(Math.floor(i/6));filters.cat=i%6;bookShelf();break;case 'index':catalog();break;case 'catalog':catalog(i);break;
 case 'listPage':filters.at+=i;renderShelf();dlg.scrollTop=0;break;
 case 'returnShelf':bookShelf();break;case 'learn':learn(i);break;
 case 'pair':pairs();break;case 'pickTerm':pickTerm(i);break;case 'nextPair':pairTurn();break;
 case 'ability':abilities(i);break;case 'abilities':abilities();break;
 case 'trophy':trophy();break;case 'repair':fixStart();break;case 'fix':fixAnswer(i);break;
 default:detect(cmd,i);break;
 case 'report':s.last[s.player]=s.book[s.player][n];results();break;
 }
}

function panorama(){
 const table=chapters.map(c=>'<strong>'+c.title+'</strong>'+cats.map((t,j)=>{
 let ids=idxs.filter(i=>terms[i][0]===c.id&&terms[i][1]===t),n=ids.filter(i=>readMap()[i]).length;
 return B('area:'+(c.id*6+j),n+'/'+ids.length,'cell '+(n===ids.length?'finished':n?'underway':''),'aria-label="'+c.title+' '+catNames[j]+' '+ids.length+'개 중 '+n+'개 읽음"')
 }).join('')).join('');
 modal('학습 지도','<p class="muted">읽은 카드 / 전체 카드　·　칸을 누르면 해당 주제로 이동해.</p><div class="panorama"><b>시대</b>'+cats.map(t=>'<b>'+t+'</b>').join('')+table+'</div>'+row(small('index','개념 찾기'),small('collections','그림 도감'),small('abilities','출제 유형')),names[s.player]+'　·　12시대 × 6주제');dlg.classList.add('wide')
}

if(location.hash==='#baekje')baekje();else{launch();chronicle.routeHash();window.addEventListener?.('hashchange',chronicle.routeHash)}
