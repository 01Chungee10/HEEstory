'use strict';
// 한 사건 = 현장 1곳 + 현장 단원의 기록 1개 + 다른 네 단원의 기록 각 1개.
// 보기가 놓인 순서나 재시도는 사건 번호에 영향을 주지 않는다.
const trails=(()=>{
 const limit=500_000_000_000;
 const groups=chapters.map(c=>terms.flatMap((r,i)=>r[0]===c.id?[i]:[]));
 const blocks=groups.map((_,main)=>{
  const ranges=[];
  let span=0;
  // 단원 번호가 엄격하게 증가하는 4개 단원만 열거해 순서 중복을 제거한다.
  function extend(ids,from,count){
   if(ids.length===4){
    ranges.push({start:span,ids});span+=count;return
   }
   for(let ch=from;ch<groups.length;ch++)if(ch!==main)extend([...ids,ch],ch+1,count*groups[ch].length)
  }
  extend([],0,1);
  return {span,ranges,size:span*groups[main].length}
 });
 // 모든 범위의 누적 길이와 번호는 Number로 정확히 표현된다. 중간의 곱셈만 BigInt를 쓴다.
 const scale=(n,to,from)=>Number(BigInt(n)*BigInt(to)/BigInt(from));
 const capacity=inquiries.reduce((s,r)=>s+blocks[r.ch].size,0);
 if(capacity<limit)throw Error('사건 구성 범위가 부족합니다.');
 let sum=0;
 const ranges=inquiries.map(({ch})=>{
  const left=scale(sum,limit,capacity);
  sum+=blocks[ch].size;
  const right=scale(sum,limit,capacity);
  return {left,right,width:right-left}
 });
 // 인접한 번호를 여러 현장에 흩어 놓는다. step²은 limit의 배수라 두 식은 서로 역이다.
 const step=12_500_000_000n;
 const mix=(x,sign)=>Number(BigInt(x)*(BigInt(limit)+1n+BigInt(sign)*step)%BigInt(limit));
 function decode(id){
  if(!Number.isSafeInteger(id)||id<1||id>limit)return null;
  const slot=mix(id-1,1);
  const unit=ranges.findIndex(r=>slot<r.right);
  const {left,width}=ranges[unit],{ch}=inquiries[unit],block=blocks[ch];
  let raw=scale(slot-left,block.size,width);
  const anchor=groups[ch][Math.floor(raw/block.span)];
  raw%=block.span;
  let range=block.ranges[0];
  for(const entry of block.ranges){if(entry.start>raw)break;range=entry}
  let rest=raw-range.start;
  const cards=range.ids.map(e=>{
   const a=groups[e],card=a[rest%a.length];rest=Math.floor(rest/a.length);return card
  });
  return {id,unit,anchor,cards:[anchor,...cards].sort((a,b)=>a-b)}
 }
 function pick(unit,anchor=-1,sample=Math.random()){
  const range=ranges[unit],ch=inquiries[unit].ch;
  let lo=0,hi=range.width;
  if(anchor!==-1){
   const i=groups[ch].indexOf(anchor),n=groups[ch].length;
   if(i===-1)throw Error('단원 불일치');
   lo=Math.ceil(range.width*i/n);hi=Math.ceil(range.width*(i+1)/n)
  }
  return 1+mix(range.left+lo+Math.floor(sample*(hi-lo)),-1)
 }
 function parse(value){
  const raw=String(value).trim();
  return /^(?:\d{1,12}|\d{1,3}(?:,\d{3}){1,3})$/.test(raw)?decode(+raw.replaceAll(',','')):null
 }
 const day=86400000;
 // 정답을 보고 고친 결과는 다음날 회상 점수에 포함하지 않는다.
 function observe(book,key,clean,form,now){
  const item=book[key]??={tries:0,first:clean,step:0,due:0,delayRight:0,delayTotal:0};
  const ready=item.due<=now;
  if(ready&&item.tries&&now-item.last>=day){
   item.delayTotal++;if(clean)item.delayRight++;
  }
  item.tries++;item.last=now;item.form=form;
  if(!clean){item.step=0;item.due=now}
  else if(ready){
   item.step=Math.min(item.step+1,4);
   item.due=now+[0,1,3,7,21][item.step]*day
  }else item.due=Math.max(item.due,now+day);
  return item
 }
 function due(book,now){
  return Object.keys(book).filter(k=>book[k].due<=now).sort((a,b)=>book[a].due-book[b].due)
 }
 function summary(book){
  const all=Object.values(book);
  const total=f=>all.reduce((s,v)=>s+Number(v[f]),0);
  return {count:all.length,first:total('first'),delayed:total('delayTotal'),right:total('delayRight'),solid:all.filter(v=>v.step>=3).length}
 }
 return {limit,capacity,groups,ranges,blocks,decode,parse,pick,observe,due,summary}
})();
