(()=>{
'use strict';
const $=id=>document.getElementById(id), day=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
const prefix='myon.joy.trial.', fmt=n=>Number(n).toLocaleString('ko-KR'), won=n=>fmt(n)+'원';
function read(k,def){try{return JSON.parse(window.MYON30Storage.getItem(k))??def}catch{return def}}
function store(k,v){try{const data=JSON.stringify(v);window.MYON30Storage.setItem(k,data);return window.MYON30Storage.getItem(k)===data}catch{return false}}
const error='저장하지 못했어요. 이 브라우저의 저장 설정을 확인해 주세요.';
function row(tag,txt){const n=document.createElement(tag);n.textContent=txt;return n}
function time(){const n=new Date(),zone={timeZone:'Asia/Seoul'};
 $('date').textContent=n.toLocaleDateString('ko-KR',{...zone,month:'long',day:'numeric',weekday:'short'});
 $('now').textContent=n.toLocaleTimeString('en-GB',{...zone,hour:'2-digit',minute:'2-digit'});
}
const key=()=>prefix+'shift.'+day();
function render(){
 time();
 const d=day(),shift=read(key(),{}),on=shift.state==='on',off=shift.state==='off';
 const h=(new Date().getUTCHours()+9)%24;
 document.body.classList.toggle('working',on);
 for(const img of document.querySelectorAll('img[data-entrance]')){
   if(!img.dataset.day)img.dataset.day=img.getAttribute('src');
   const target=(off||h>=18||h<6)?img.dataset.night:img.dataset.day;
   if(img.dataset.target===target)continue;
   img.dataset.target=target;
   const next=new Image();
   next.onload=()=>{if(img.dataset.target===target&&next.naturalWidth)img.src=target};
   next.src=target;
 }
 $('hello').textContent=off?'종훈님, 수고 많으셨어요.':on?'종훈님, 잠깐 쉬어 가세요.':'종훈의 하루';
 $('greeting').textContent=off?'무사히 돌아오셔서 기뻐요. 이제 푹 쉬세요.':on?'운행 기록은 안전한 곳에 멈춘 뒤 남겨 주세요.' :'오늘 단가부터 볼까요?';
 $('shift-state').textContent=off?'오늘 퇴근 완료':on?'오늘 근무 중':'오늘의 일과';
 $('action').href=on?'#report':'#start';$('action').textContent=on?'운행 성적표':off?'다시 출근':'출근 준비';
 const db=read('myon.rider32.trial.v1',{}),r=db.days?.[d]||{},a=(r.a||0)+(r.aplus?r.ap||0:0),b=(r.b||0)+(r.bplus?r.bp||0:0);
 const cost=(r.fuel||0)+(r.extra||0)+Object.values(db.bike||{}).filter(x=>x.date===d).reduce((v,x)=>v+x.cost,0);
 const count=(r.ac||0)+(r.bc||0),mins=(r.hours||0)*60+(r.minutes||0),net=a+b-cost;
 $('summary').textContent=$('closing-total').textContent=count+'건 · 순수익 '+won(net);
 $('targets').textContent=[shift.amount?'수입 '+won(a+b)+' / '+won(shift.amount):'',shift.count?count+' / '+shift.count+'건':'',shift.hours?mins+' / '+shift.hours*60+'분':''].filter(Boolean).join(' · ')||'오늘 저장한 운행 기록 기준이에요.';
 $('totals').replaceChildren();
 for(const [name,value] of [['배민',won(a)],['쿠팡이츠',won(b)],['유류비 · 기타 · 정비비',won(cost)],['순수익',won(net)],['운행 시간',mins+'분'],['배달 건수',count+'건'],['시간당 순수익',mins?won(Math.round(net*60/mins)):'—'],['건당 순수익',count?won(Math.round(net/count)):'—']]){
 const line=row('div','');line.append(row('dt',name),row('dd',value));$('totals').append(line)}
 const form=$('start');for(const f of ['amount','count','hours'])form.elements[f].value=shift[f]||'';
 form.querySelector('button').textContent=on?'목표 수정하기':'출근하기';
}
$('start').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 if(!store(key(),{state:'on',amount:Number(f.get('amount')),hours:Number(f.get('hours')),count:Number(f.get('count'))})){ $('start-status').textContent=error;return}
 location.hash='inside'};
$('finish').onclick=()=>{if(!store(key(),{...read(key(),{}),state:'off'})){$('joy-close-status').textContent=error;return}location.hash='village'};
const rooms={
 agenda:['오늘의 일정','일정과 시간','일정 추가'],
 kitchen:['주방 · 장보기','식사 계획이나 살 물건','목록에 추가'],
 budget:['나의 살림','내역','장부에 저장'],
 rest:['수면과 컨디션','수면 시간과 몸 상태','기록하기'],
 safety:['안전과 컨디션','오늘의 날씨와 몸 상태, 쉬어 갈 시간','확인 기록 남기기']
};
for(const page of document.querySelectorAll('[data-log]')){
 const id=page.dataset.page,[title,prompt,action]=rooms[id],budget=id==='budget',work=id==='safety';
 page.innerHTML='<a class="secondary" href="'+(work?'#inside':'#shared-home')+'">'+(work?'일터로':'집으로')+'</a><div class="panel"><h2>'+title+'</h2><p>가상 기록만 입력해 주세요. 이 브라우저에만 저장돼요.</p><form class="c37-form"><label>날짜<input name="date" required type="date"></label>'+(budget?'<label>구분<select name="kind"><option>지출</option><option>수입</option><option>저축</option></select></label><label>금액 (원)<input name="amount" type="number" min="1" max="999999999" required></label>':'')+'<label>'+prompt+'<input name="note" required maxlength="150"></label><button class="primary">'+action+'</button></form><p role="status"></p><ul class="joy-list"></ul></div>';
 const form=page.querySelector('form'),list=page.querySelector('ul'),status=page.querySelector('[role=status]'),k=prefix+id;
 form.elements.date.value=day();
 function save(rows){if(!store(k,rows)){status.textContent=error;return false}status.textContent='이 브라우저에 저장했어요.';draw();return true}
 function draw(){list.replaceChildren();const rows=read(k,[]);if(!rows.length)list.append(row('li','아직 기록이 없어요.'));
 for(const r of rows.sort((a,b)=>b.date.localeCompare(a.date))){
 const li=row('li',''),line=row('div','');line.className='logrow';line.append(row('span',r.note+(budget?' · '+r.kind+' '+won(r.amount):'')));
 if(['kitchen','agenda'].includes(id)){const toggle=row('button',r.done?'완료 취소':'완료');toggle.onclick=()=>save(read(k,[]).map(x=>x.id===r.id?{...x,done:!x.done}:x));line.append(toggle);if(r.done)line.firstChild.style.textDecoration='line-through'}
 li.append(row('small',r.date),line);list.append(li)}}
 form.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(form));if(!v.note.trim())return;
 if(save([{...v,id:crypto.randomUUID()},...read(k,[])])){form.reset();form.elements.date.value=day()}};
 draw();
}
addEventListener('pageshow',render);addEventListener('hashchange',render);setInterval(time,30000);render();
})();
