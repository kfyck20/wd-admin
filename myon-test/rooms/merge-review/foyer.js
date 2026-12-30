(()=>{
 'use strict';
 const $=id=>document.getElementById(id), panel=$('fy-panel'), msg=$('fy-status');
 const key='myon-test29-foyer-v1',titles={bag:'외출 준비 · 가방걸이',shoes:'신발장 · 오늘 갈 곳',mirror:'현관 거울',return:'가방을 내려놓는 시간'};
 const intro={bag:'가방에 넣은 물건은 하나씩 표시해 보세요.',shoes:'어디에 들를까요? 시간 순서대로 적어 둘게요.',mirror:'문을 나서기 전, 나에게 한마디 건네 보세요.',return:'다녀오셨어요. 가방을 걸고 잠깐 숨을 돌려요.'};
 let days={},mode='bag',offset=0,today='',stamp='',blocked=false;
 function day(delta=0){return new Date(Date.now()+9*3600000+delta*86400000).toISOString().slice(0,10)}
 function dateLabel(k){return new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'short',timeZone:'Asia/Seoul'}).format(new Date(k+'T12:00:00+09:00'))}
 const time=()=>new Intl.DateTimeFormat('ko-KR',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Seoul'}).format(new Date());
 try{days=JSON.parse(window.MYON30Storage.getItem(key)||'{}');if(!days||typeof days!=='object'||Array.isArray(days))throw Error()}catch{blocked=true;days={}}
 const fresh=()=>({items:[],stops:[],mirror:'',night:'',left:'',back:''});
 function record(k){return days[k]??(days[k]=fresh())}
 const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;return n};
 const btn=(t,fn,cls)=>{const b=el('button',t,cls);b.type='button';b.onclick=fn;return b};
 const link=(t,page,cls)=>{const a=el('a',t,cls);a.href='#foyer/'+page;return a};
 function field(parent,label,id,placeholder,max=60,tag='input'){
  const l=el('label',label,'fy-label'),i=el(tag);l.htmlFor=i.id=id;i.placeholder=placeholder;i.maxLength=max;if(tag==='textarea')i.rows=3;parent.append(l,i);return i
 }
 function save(text,paint=true){
  if(!blocked)try{window.MYON30Storage.setItem(key,JSON.stringify(days))}catch{blocked=true}
  if(paint)draw();
  msg.textContent=blocked?'저장이 제한되어 이 화면을 닫으면 기록이 사라져요.':text;
  if($('fy-past').open)historyView();
 }
 function checklist(d,places){
  const list=places?d.stops:d.items;
  if(!places){
   const sch=el('div',null,'fy-schedule');
   const todo=d.stops.filter(x=>!x.done);
   sch.append(link(todo.length?'갈 곳  ·  '+todo.map(x=>[x.at,x.title].filter(Boolean).join(' ')).join('  /  '):d.stops.length?'갈 곳을 모두 다녀왔어요':'신발장에 갈 곳 적기','shoes'));panel.append(sch);
  }
  const form=el('form'),line=el('div',null,'fy-form');
  const name=places?'갈 곳':'챙길 물건';
  const label=el('label',name,'fy-label'),input=el('input');label.htmlFor=input.id='fy-new';
  input.maxLength=60;input.placeholder=places?'예) 도서관':'예) 우산, 물병';input.autocomplete='off';input.required=true;
  let at;
  if(places){at=field(form,'시간 (선택)','fy-time','');at.type='time'}
  const add=el('button','추가','fy-green');add.type='submit';
  line.append(input,add);form.append(label,line);panel.append(form);
  form.onsubmit=e=>{
   e.preventDefault();const v=input.value.trim();if(!v){input.focus();return}
   const values=places?[v]:v.split(/[,，]/).map(x=>x.trim()).filter(Boolean);
   const before=list.length;
   for(const title of values){const clock=at?.value||'';if(!list.some(x=>x.title===title&&(x.at||'')===clock))list.push({title,at:clock,done:false})}
   if(places)list.sort((a,b)=>(a.at||'99').localeCompare(b.at||'99'));
   save(list.length>before?name+' 목록에 추가했어요.':'이미 목록에 있어요.');
  };
  const counter=el('p',null,'fy-sub');
  function count(){counter.textContent=list.length?(places?'다녀온 곳 ':'챙긴 물건 ')+list.filter(x=>x.done).length+' / '+list.length:(places?'시간을 비워도 괜찮아요.':'여러 개는 쉼표로 나눠 적어도 돼요.')}
  count();panel.append(counter);
  for(const x of list){
   const r=el('div',null,'fy-item'),l=el('label'),c=el('input');c.type='checkbox';c.checked=x.done;
   c.onchange=()=>{x.done=c.checked;count();save('',false)};
   l.append(c,el('span',[x.at,x.title].filter(Boolean).join(' ')));
   const del=btn('삭제',()=>{list.splice(list.indexOf(x),1);save('목록에서 뺐어요.')});del.setAttribute('aria-label',x.title+' 삭제');r.append(l,del);panel.append(r);
  }
  if(places){panel.append(link('가방 챙기러 가기','bag','fy-wide'));return}
  if(!offset){
   if(d.left&&!d.back)panel.append(link(d.left+' 외출 · 다녀왔어요','return','fy-green fy-wide'));
   else panel.append(btn('가방 들고 나가기',()=>{
    const leave=()=>{
     if(d.back){(d.earlier??(d.earlier=[])).push({left:d.left,back:d.back,night:d.night});d.night=''}
     d.left=time();d.back='';save('외출 시각을 남겼어요.');location.hash='door'};
    if(list.some(x=>!x.done)){
     const box=el('div',null,'fy-paper');box.append(el('p','아직 표시하지 않은 물건이 있어요. '+list.filter(x=>!x.done).map(x=>x.title).join(', ')),btn('그대로 나가기',leave),btn('더 챙기기',draw));panel.append(box);box.scrollIntoView({block:'nearest'});box.previousElementSibling.hidden=true;
    }else leave();
   },'fy-green fy-wide'));
  }
 }
 function mirror(d){
  const form=el('form'),i=field(form,'나에게 한마디','fy-word','오늘은 내 속도로 걸어가자.',160,'textarea');
  i.value=d.mirror;const b=el('button','거울에 남기기','fy-green fy-wide');b.type='submit';form.append(b);
  form.onsubmit=e=>{e.preventDefault();d.mirror=i.value.trim();save(d.mirror?'오늘의 한마디를 남겼어요.':'한마디를 지웠어요.')};
  panel.append(form);
 }
 function evening(d){
  const form=el('form'),i=field(form,'오늘 있었던 일과 마음','fy-night','오늘 기억하고 싶은 순간은 무엇인가요?',600,'textarea');
  i.value=d.night;
  const k=day(1),next=days[k]?.items.find(x=>x.origin===stamp);
  const tomorrow=field(form,'내일 챙길 것','fy-tomorrow','내일 가방걸이에 남겨 둘 한 가지');tomorrow.value=next?.title||'';
  const b=el('button',d.back?'귀가 기록 수정':'가방 내려놓기','fy-green fy-wide');b.type='submit';form.append(b);
  form.onsubmit=e=>{
   e.preventDefault();if(stamp!==day()){msg.textContent='날짜가 바뀌었어요. 오늘을 다시 눌러 주세요.';return}
   const t=tomorrow.value.trim(),items=record(k).items;
   if(next&&t!==next.title&&items.includes(next))items.splice(items.indexOf(next),1);
   if(t&&!items.some(x=>x.title===t))items.push({title:t,done:false,origin:stamp});
   d.night=i.value.trim();d.back=d.back||time();
   save(t?'내일 가방걸이에 챙길 것을 남겼어요.':'오늘의 귀가를 기록했어요.');
  };
  if(d.back){
   const paper=el('div',null,'fy-paper');paper.append(el('strong',d.back+'  ·  귀가'),el('p','오늘도 수고했어요. 남은 일은 내일의 나에게 맡기고, 이제 집에서 쉬어요.'));
   const rest=el('a','우리 거실로');rest.href='#living';paper.append(rest,btn('내일 가방 보기',()=>{offset=1;location.hash='foyer/bag'}));panel.append(paper);
  }
  panel.append(form);
 }
 function historyView(){
  const past=$('fy-days');past.replaceChildren();
  for(const k of Object.keys(days).filter(k=>k<=day()).sort().reverse()){
   const d=days[k],lines=[];for(const past of d.earlier||[]){lines.push([past.left&&'외출 '+past.left,'귀가 '+past.back,past.night].filter(Boolean).join(' · '))}
   if(d.left)lines.push('외출 '+d.left);if(d.back)lines.push('귀가 '+d.back);
   if(d.stops.length)lines.push('갈 곳 · '+d.stops.map(x=>(x.done?'✓ ':'')+[x.at,x.title].filter(Boolean).join(' ')).join(', '));
   if(d.items.length)lines.push('가방 · '+d.items.map(x=>(x.done?'✓ ':'')+x.title).join(', '));
   if(d.mirror)lines.push('거울 · '+d.mirror);if(d.night)lines.push('마음 · '+d.night);
   if(lines.length){const r=el('div',null,'fy-paper');r.append(el('strong',k),el('p',lines.join('\n')));past.append(r)}
  }
  if(!past.children.length)past.append(el('p','오늘의 첫 기록을 기다려요.'));
 }
 window.addEventListener('storage',e=>{
  if(e.key!==key||blocked)return;
  try{days=JSON.parse(e.newValue||'{}');if(!$('foyer-tools').hidden){draw();if($('fy-past').open)historyView()}}catch{blocked=true}
 });
 function draw(){
  today=day();stamp=day(offset);const d=record(stamp);
  panel.replaceChildren();msg.textContent=blocked?'브라우저 저장이 제한되어 있어요.':'';
  $('fy-date').textContent=dateLabel(stamp);
  for(const b of document.querySelectorAll('[data-day]')){b.setAttribute('aria-pressed',String(+b.dataset.day===offset));b.disabled=mode==='return'&&b.dataset.day==='1'}
  document.querySelectorAll('[data-pin]').forEach(a=>a.setAttribute('aria-current',a.dataset.pin===mode?'page':'false'));
  $('house-title').textContent=mode==='shoes'&&offset?'신발장 · 내일 갈 곳':titles[mode];
  $('house-greeting').textContent=d.mirror&&mode!=='return'?'“'+d.mirror+'”':intro[mode];
  if(mode==='bag'||mode==='shoes')checklist(d,mode==='shoes');else if(mode==='mirror')mirror(d);else evening(d);
 }
 $('fy-past').ontoggle=historyView;
 document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{offset=+b.dataset.day;draw()});
 window.MyonFoyer={today(){return record(day())},quick(kind){const d=record(day());if(kind==='out'){if(d.back){(d.earlier??(d.earlier=[])).push({left:d.left,back:d.back,night:d.night});d.night=''}d.left=time();d.back=''}else if(d.left&&!d.back)d.back=time();save('',false)},isOut(){const d=days[day()];return !!(d?.left&&!d.back)},render(route){
  const sub=route.split('/')[1];mode=Object.hasOwn(titles,sub)?sub:'bag';if(!sub||mode==='return'||day()!==today)offset=0;
  $('fy-past').open=false;draw();
 }};
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#foyer'))offset=0});
})();
