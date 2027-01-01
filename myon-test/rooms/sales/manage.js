// 관리실: 열쇠장과 분양 장부. 완전 분양이 원칙이라 건넨 뒤에는 WD WAVE가 멈추거나 바꾸거나 들여다보지 않는다. 그래서 받은 곳, 날짜, 판만 적는다.
(()=>{'use strict';const $=(s,r=document)=>r.querySelector(s),KEY='MYON:SALES:BOOK:v1',R='../',T='../../thumbs/now/',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ver: 그 공간 파일을 마지막으로 올린 날(한국 시간). 새로 올리면 여기도 바꾼다 */
const APPS=[
 {k:'grace',t:'은혜의 뜰',img:'grace',many:1,ver:'2026-12-31',live:R+'grace-member/',first:'7여전도회'},
 {k:'church',t:'예수나무교회',img:'church',many:1,ver:'2027-01-01',live:R+'church/'},
 {k:'minju',t:'민주의 집',img:'minju',ver:'2027-01-01',live:R+'merge-review/minju/test73.html#door',next:'노아의 새 그림을 넣고 나서 혼자 열리는 집으로 만들어요.'},
 {k:'mina',t:'민아의 집',img:'mina',ver:'2027-01-01',live:'../../homes/mina/',next:'혼자 열리는 연습본이 있어요. 휴대폰에서 이사를 먼저 해 보세요.'},
 {k:'mill',t:'종훈의 아지트',img:'mill',ver:'2027-01-01',live:R+'merge-review/mill/test73.html#my-door',next:'대표님과 함께 쓰는 기록이 있어서 맨 마지막에 떼요.'}];
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date()),md=d=>{const [y,m,n]=d.split('-').map(Number);return (y!==+day().slice(0,4)?y+'년 ':'')+m+'월 '+n+'일'};
let book={},now=null,opened=null,pic='flower';try{book=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const rows=a=>book[a.k]||(a.many?(a.first?[{id:'first',name:a.first}]:[]):[{id:'own',name:a.t}]);
const save=(a,l)=>{const old=JSON.stringify(book);book[a.k]=l;try{localStorage.setItem(KEY,JSON.stringify(book))}catch{book=JSON.parse(old);toast('이 기기에 적지 못했어요');return false}draw();panel();return true};
let tt;const toast=(t,undo)=>{const b=$('#toast');b.textContent=t;if(undo){const u=document.createElement('button');u.type='button';u.textContent='되돌리기';u.onclick=()=>{b.classList.remove('on');undo()};b.append(u)}b.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>b.classList.remove('on'),6000)};
const act=(a,l,t)=>{const was=structuredClone(rows(a));if(!save(a,l))return;toast(t,()=>save(a,was))};
/* 넘겨주기 순서: 모두 마쳐야 건넸다고 적을 수 있다. 수파베이스는 옮겨도 비밀 열쇠와 비밀번호가 그대로라서 5, 6, 7을 빼면 안 된다 */
const FULL=['받는 분 이름으로 수파베이스, 드라이브, 주소 계정 만들기','견본으로 적은 것을 모두 지우기','앱과 금고를 받는 분 계정으로 옮기기','백업을 한 번 받아 보고, 받는 법 알려 드리기','WD\u00a0WAVE 계정을 수파베이스, 드라이브, 주소에서 모두 빼기','받는 분이 비밀번호와 비밀 열쇠를 새로 바꾸기','WD\u00a0WAVE가 더는 열 수 없는지 함께 확인하기'],
LEARN=['받는 분 이름으로 수파베이스, 드라이브, 주소 계정 만들기','받는 분이 배우면서 직접 만들어 보기','혼자 고치고 백업도 받아 보기','도와 드리려고 넣은 WD\u00a0WAVE 계정이 있으면 모두 빼기','받는 분이 비밀번호와 비밀 열쇠를 새로 바꾸기','WD\u00a0WAVE가 더는 열 수 없는지 함께 확인하기'],
TIE=['고객','아는 분','소개'],WAY=['완전 분양','교육 분양'],hands=(a,r)=>a.many?(r.way?(r.way===WAY[1]?LEARN:FULL):null):FULL;
const old=(a,r)=>r.on&&r.ver<a.ver;
const isRest=r=>r.rest===true,recordUse=(r,rest)=>({...r,rest}),status=r=>r.on?md(r.on)+'에 건넴'+(isRest(r)?' · 쉬는 중(메모)':''):'아직 건네지 않음';
const line=a=>{const l=rows(a),n=l.filter(r=>r.on).length,k=l.filter(r=>r.on&&isRest(r)).length;
 const newer=l.some(r=>old(a,r));if(k)return (a.many?n+'곳에 건넴 · '+k+'곳 쉬는 중(메모)':status(l[0]))+(newer?' · 새 판이 나왔어요':'');
 if(newer)return '새 판이 나왔어요';return a.many?(n?n+'곳에 건넴':'아직 건네지 않음'):status(l[0])};
// 상태 메모만 변경한다. 저장 직전에 최신 장부를 다시 읽고 같은 행의 상태가 바뀐 경우 덮어쓰지 않는다.
const restState=r=>({present:Object.prototype.hasOwnProperty.call(r,'rest'),value:r.rest}),matchesRest=(r,s)=>{const t=restState(r);return t.present===s.present&&t.value===s.value},
 setRest=(r,s)=>{const x={...r};if(s.present)x.rest=s.value;else delete x.rest;return x};
const readLatestBook=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');if(!v||typeof v!=='object'||Array.isArray(v))throw Error('invalid book');book=v;return true}catch{toast('최신 장부를 읽지 못했어요. 다시 확인해 주세요.');return false}};
const applyUseNote=(a,id,expected,next)=>{if(!readLatestBook())return false;const l=rows(a),r=l.find(x=>x.id===id);if(!r?.on||!matchesRest(r,expected)){draw();panel();toast('다른 곳에서 상태가 바뀌었어요. 새 상태를 확인해 주세요.');return false}return save(a,l.map(x=>x.id===id?setRest(x,next):x))};
const useNote=(a,r)=>{const before=restState(r),after=restState(recordUse(r,!isRest(r)));if(!applyUseNote(a,r.id,before,after))return;
 toast('사용 상태만 이 장부에 메모했어요. 앱 접근 권한은 바뀌지 않아요.',()=>{if(applyUseNote(a,r.id,after,before))toast('이 상태 메모만 되돌렸어요.')})};
const KEYI='<svg class="key" viewBox="0 0 40 74" aria-hidden="true"><defs><linearGradient id="br" x2="1"><stop offset="0" stop-color="#a97a3a"/><stop offset=".4" stop-color="#f3dca6"/><stop offset="1" stop-color="#a5742f"/></linearGradient></defs><path d="M20 2v10" stroke="#8d7150" stroke-width="2"/><g fill="none" stroke="url(#br)" stroke-width="4.500"><circle cx="20" cy="22" r="9.500"/><path d="M20 31.500V70M20 58h9M20 67h11"/></g></svg>';
const draw=()=>{const cell=a=>{const on=rows(a).some(r=>r.on);return '<button type="button" class="nook'+(on?' out':'')+'" data-k="'+a.k+'"><img src="'+T+a.img+'.webp?v=1" alt="">'+(on?'':KEYI)+'<span><b>'+a.t+'</b><small>'+line(a)+'</small></span></button>'};
 $('#keys').innerHTML='<h2>분양하는 곳</h2><div class="two">'+APPS.filter(a=>a.many).map(cell).join('')+'</div><h2>주인이 있는 집</h2><div class="three">'+APPS.filter(a=>!a.many).map(cell).join('')+'</div>';
 $('#keys').querySelectorAll('.nook').forEach(b=>b.onclick=()=>{now=b.dataset.k;opened=null;panel(1)})};
const STEP=['7여전도회','두세 공동체','모든 공동체'],step=l=>{const f=l.find(r=>r.id==='first')?.on,n=l.filter(r=>r.id!=='first'&&r.on).length;return !f?0:n<3?1:2};
const shut=()=>{const k=now;now=null;$('#card').hidden=true;document.body.classList.remove('near');$('.nook[data-k="'+k+'"]')?.focus({preventScroll:true})};
const panel=fresh=>{const a=APPS.find(x=>x.k===now),c=$('#card');if(!a)return;const l=rows(a),top=c.scrollTop;
 const pick=(r,k,t,L)=>'<fieldset class="chips"><legend>'+t+'</legend>'+L.map(x=>'<button type="button" data-p="'+k+'" aria-pressed="'+(r[k]===x)+'">'+x+'</button>').join('')+'</fieldset>';
 const hand=(a,r)=>{const H=hands(a,r),n=(r.hand||[]).length;return (a.many?pick(r,'tie','어떤 인연인가요',TIE)+pick(r,'way','어떻게 분양하나요',WAY):'')+(H?'<ol class="hand">'+H.map((h,i)=>'<li><label><input type="checkbox" data-h="'+i+'"'+((r.hand||[]).includes(i)?' checked':'')+'><span>'+h+'</span></label></li>').join('')+'</ol>'+(n===H.length&&(!a.many||r.tie)?'<button class="btn" data-d="give">건넸다고 적기</button>':'<p class="left">'+(n===H.length?'어떤 인연인지 골라 주세요.':'모두 마치면 건넸다고 적을 수 있어요.')+'</p>'):'')};
 const row=r=>'<li data-id="'+r.id+'">'+(a.many?'<b>'+esc(r.name)+'</b>':'')+'<span>'+status(r)+'</span>'+(r.on&&a.many?'<span>'+[r.tie,r.way].filter(Boolean).join(', ')+'</span>':'')+(old(a,r)?'<em>'+md(r.ver)+' 판을 쓰세요. 새 판으로 바꿀지는 받은 분이 고르세요.</em>':'')+'<div class="do">'
  +(!r.on?(opened===r.id?'':'<button data-d="hand">넘겨주기 시작</button>'):(old(a,r)?'<button data-d="ver">새 판을 고르셨다고 적기</button>':''))+(r.on?'<button data-d="use-note">'+(isRest(r)?'다시 쓰는 중으로 메모':'쉬는 중으로 메모')+'</button>':'')+(a.k==='grace'?'<button data-d="see">그 이름으로 열기</button>':'')+(a.many&&r.id!=='first'?'<button data-d="del">빼기</button>':'')+'</div>'+(!r.on&&opened===r.id?hand(a,r):'')+'</li>';
 c.innerHTML='<button class="x" type="button" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2>'+a.t+'</h2><p class="ver">지금 판은 '+md(a.ver)+'에 올린 것이에요. <a href="'+a.live+'">열어 보기</a></p>'
  +(a.first?'<ol class="step" aria-label="분양하는 순서">'+STEP.map((s,i)=>'<li'+(i===step(l)?' class="on" aria-current="step"':'')+'>'+s+'</li>').join('')+'</ol>':'')+(a.next?'<p class="next">'+a.next+'</p>':'')
  +'<ul class="list">'+l.map(row).join('')+'</ul>'
  +(a.many?'<form><label for="nm">'+(a.k==='grace'?'새 공동체 이름':'분양받는 교회나 사역지 이름')+'</label><input id="nm" maxlength="14" autocomplete="off">'+(a.k==='grace'?'<fieldset><legend>첫 그림</legend>'+[['flower','수국'],['garden','정원'],['gate','꽃문']].map(([v,n])=>'<label class="pic"><input type="radio" name="pic" value="'+v+'"'+(v===pic?' checked':'')+'><img src="../grace-member/art/'+v+(v==='flower'?'.jpg':'.webp')+'" alt=""><span>'+n+'</span></label>').join('')+'</fieldset>':'')+'<button class="btn" type="submit">장부에 더하기</button></form>':'');
 c.hidden=false;document.body.classList.add('near');c.scrollTop=fresh?0:top;$('.x',c).onclick=shut;
 c.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const id=b.closest('li[data-id]').dataset.id,r=l.find(x=>x.id===id),d=b.dataset.d,put=o=>l.map(x=>x.id===id?{...x,...o}:x);
  if(d==='hand'){opened=id;panel();return c.querySelector('.chips button,.hand input')?.focus({preventScroll:true})}
  if(d==='use-note'){if(!r.on)return;return useNote(a,r)}
  if(d==='see')return SalesView.open({app:'grace',name:r.name,pic:r.pic,title:r.name});
  if(d==='del')return act(a,l.filter(x=>x.id!==id),esc(r.name)+' 뺐어요');
  if(d==='give')opened=null;act(a,put(d==='give'?{on:day(),ver:a.ver,hand:undefined}:{ver:a.ver}),'적어 두었어요')});
 c.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const id=b.closest('li[data-id]').dataset.id,k=b.dataset.p,v=b.textContent;save(a,rows(a).map(x=>x.id===id?{...x,[k]:v,...(k==='way'&&x.way!==v?{hand:[]}:{})}:x));[...$('#card').querySelectorAll('[data-p="'+k+'"]')].find(y=>y.textContent===v)?.focus({preventScroll:true})});
 c.querySelectorAll('[data-h]').forEach(b=>b.onchange=()=>{const id=b.closest('li[data-id]').dataset.id,h=+b.dataset.h;save(a,rows(a).map(x=>x.id===id?{...x,hand:b.checked?[...(x.hand||[]),h]:(x.hand||[]).filter(y=>y!==h)}:x));$('[data-h="'+h+'"]')?.focus({preventScroll:true})});
 const f=$('form',c);if(f){f.onchange=e=>{if(e.target.name==='pic')pic=e.target.value};f.onsubmit=e=>{e.preventDefault();const i=$('#nm'),n=i.value.replace(/[^\p{L}\p{N} ]/gu,'').trim();if(!n){i.focus();return toast('이름을 적어 주세요')}if(l.some(r=>r.name===n))return toast('이미 장부에 있어요');const r={id:Date.now().toString(36),name:n};if(a.k==='grace')r.pic=pic;act(a,[...l,r],'장부에 더했어요')}}
 if(fresh)$('.x',c).focus({preventScroll:true})};
addEventListener('keydown',e=>{if(e.key==='Escape'&&now&&!$('.view'))shut()});document.addEventListener('click',e=>{if(now&&e.target.isConnected&&!e.target.closest('.card,.nook,.toast,.view'))shut()});
addEventListener('storage',e=>{if(e.key===KEY){try{book=JSON.parse(e.newValue)||{}}catch{book={}}draw();panel()}});draw();
})();
