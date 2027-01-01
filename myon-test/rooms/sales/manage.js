// 관리실: 열쇠장과 나눔 장부. 보내기와 멈추기는 서버가 있어야 하므로 여기서는 대표님이 하신 일을 적어 두기만 한다.
(()=>{'use strict';const $=(s,r=document)=>r.querySelector(s),KEY='MYON:SALES:BOOK:v1',R='../',T='../../thumbs/now/',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ver: 그 공간 파일을 마지막으로 올린 날(한국 시간). 새로 올리면 여기도 바꾼다 */
const APPS=[
 {k:'grace',t:'은혜의 뜰',img:'grace',many:1,ver:'2026-12-31',live:R+'grace-member/',first:'7여전도회'},
 {k:'church',t:'예수나무교회',img:'church',many:1,ver:'2027-01-01',live:R+'church/'},
 {k:'minju',t:'민주의 집',img:'minju',ver:'2027-01-01',live:R+'merge-review/minju/test73.html#door',next:'노아의 새 그림을 넣고 나서 혼자 열리는 집으로 만들어요.'},
 {k:'mina',t:'민아의 집',img:'mina',ver:'2027-01-01',live:'../../homes/mina/',next:'혼자 열리는 연습본이 있어요. 휴대폰에서 이사를 먼저 해 보세요.'},
 {k:'mill',t:'종훈의 아지트',img:'mill',ver:'2027-01-01',live:R+'merge-review/mill/test73.html#my-door',next:'대표님과 함께 쓰는 기록이 있어서 맨 마지막에 떼요.'}];
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date()),md=d=>{const [y,m,n]=d.split('-').map(Number);return (y!==+day().slice(0,4)?y+'년 ':'')+m+'월 '+n+'일'};
let book={},now=null,pic='flower';try{book=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const rows=a=>book[a.k]||(a.many?(a.first?[{id:'first',name:a.first}]:[]):[{id:'own',name:a.t}]);
const save=(a,l)=>{const old=JSON.stringify(book);book[a.k]=l;try{localStorage.setItem(KEY,JSON.stringify(book))}catch{book=JSON.parse(old);toast('이 기기에 적지 못했어요');return}draw();panel()};
let tt;const toast=(t,undo)=>{const b=$('#toast');b.textContent=t;if(undo){const u=document.createElement('button');u.type='button';u.textContent='되돌리기';u.onclick=()=>{b.classList.remove('on');undo()};b.append(u)}b.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>b.classList.remove('on'),6000)};
const act=(a,l,t)=>{const was=structuredClone(rows(a));save(a,l);toast(t,()=>save(a,was))};
const old=(a,r)=>r.on&&r.ver<a.ver;
const line=a=>{const l=rows(a),n=l.filter(r=>r.on&&!r.rest).length;if(l.some(r=>!r.rest&&old(a,r)))return '새 판이 나왔어요';return a.many?(n?n+'곳이 쓰는 중':'아직 건네지 않음'):(l[0].on?(l[0].rest?'쉬는 중':md(l[0].on)+'에 건넴'):'아직 건네지 않음')};
const KEYI='<svg class="key" viewBox="0 0 40 74" aria-hidden="true"><defs><linearGradient id="br" x2="1"><stop offset="0" stop-color="#a97a3a"/><stop offset=".4" stop-color="#f3dca6"/><stop offset="1" stop-color="#a5742f"/></linearGradient></defs><path d="M20 2v10" stroke="#8d7150" stroke-width="2"/><g fill="none" stroke="url(#br)" stroke-width="4.500"><circle cx="20" cy="22" r="9.500"/><path d="M20 31.500V70M20 58h9M20 67h11"/></g></svg>';
const draw=()=>{const cell=a=>{const on=rows(a).some(r=>r.on&&!r.rest);return '<button type="button" class="nook'+(on?' out':'')+'" data-k="'+a.k+'"><img src="'+T+a.img+'.webp?v=1" alt="">'+(on?'':KEYI)+'<span><b>'+a.t+'</b><small>'+line(a)+'</small></span></button>'};
 $('#keys').innerHTML='<h2>나눠 주는 곳</h2><div class="two">'+APPS.filter(a=>a.many).map(cell).join('')+'</div><h2>주인이 있는 집</h2><div class="three">'+APPS.filter(a=>!a.many).map(cell).join('')+'</div>';
 $('#keys').querySelectorAll('.nook').forEach(b=>b.onclick=()=>{now=b.dataset.k;panel(1)})};
const STEP=['7여전도회','두세 공동체','모든 공동체'],step=l=>{const f=l.find(r=>r.id==='first')?.on,n=l.filter(r=>r.id!=='first'&&r.on).length;return !f?0:n<3?1:2};
const shut=()=>{const k=now;now=null;$('#card').hidden=true;document.body.classList.remove('near');$('.nook[data-k="'+k+'"]')?.focus({preventScroll:true})};
const panel=fresh=>{const a=APPS.find(x=>x.k===now),c=$('#card');if(!a)return;const l=rows(a),top=c.scrollTop;
 const row=r=>'<li data-id="'+r.id+'">'+(a.many?'<b>'+esc(r.name)+'</b>':'')+'<span>'+(r.on?md(r.on)+'에 건넴'+(r.rest?', 쉬는 중':''):'아직 건네지 않음')+'</span>'+(old(a,r)&&!r.rest?'<em>그때는 '+md(r.ver)+' 판이었어요</em>':'')+'<div class="do">'
  +(!r.on?'<button data-d="give">건넸다고 적기</button>':(old(a,r)&&!r.rest?'<button data-d="ver">새 판도 보냈다고 적기</button>':'')+'<button data-d="rest">'+(r.rest?'다시 쓰는 중으로 적기':'쉬는 중으로 적기')+'</button>')+(a.k==='grace'?'<button data-d="see">그 이름으로 열기</button>':'')+(a.many&&r.id!=='first'?'<button data-d="del">빼기</button>':'')+'</div></li>';
 c.innerHTML='<button class="x" type="button" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2>'+a.t+'</h2><p class="ver">지금 판은 '+md(a.ver)+'에 올린 것이에요. <a href="'+a.live+'">열어 보기</a></p>'
  +(a.first?'<ol class="step" aria-label="나눠 주는 순서">'+STEP.map((s,i)=>'<li'+(i===step(l)?' class="on" aria-current="step"':'')+'>'+s+'</li>').join('')+'</ol>':'')+(a.next?'<p class="next">'+a.next+'</p>':'')
  +'<ul class="list">'+l.map(row).join('')+'</ul>'
  +(a.many?'<form><label for="nm">'+(a.k==='grace'?'새 공동체 이름':'나눠 줄 곳')+'</label><input id="nm" maxlength="14" autocomplete="off">'+(a.k==='grace'?'<fieldset><legend>첫 그림</legend>'+[['flower','수국'],['garden','정원'],['gate','꽃문']].map(([v,n])=>'<label class="pic"><input type="radio" name="pic" value="'+v+'"'+(v===pic?' checked':'')+'><img src="../grace-member/art/'+v+(v==='flower'?'.jpg':'.webp')+'" alt=""><span>'+n+'</span></label>').join('')+'</fieldset>':'')+'<button class="btn" type="submit">장부에 더하기</button></form>':'');
 c.hidden=false;document.body.classList.add('near');c.scrollTop=fresh?0:top;$('.x',c).onclick=shut;
 c.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const id=b.closest('li').dataset.id,r=l.find(x=>x.id===id),d=b.dataset.d,put=o=>l.map(x=>x.id===id?{...x,...o}:x);
  if(d==='see')return SalesView.open({app:'grace',name:r.name,pic:r.pic,title:r.name});
  if(d==='del')return act(a,l.filter(x=>x.id!==id),esc(r.name)+' 뺐어요');
  act(a,put(d==='give'?{on:day(),ver:a.ver,rest:false}:d==='ver'?{ver:a.ver}:{rest:!r.rest}),'적어 두었어요')});
 const f=$('form',c);if(f){f.onchange=e=>{if(e.target.name==='pic')pic=e.target.value};f.onsubmit=e=>{e.preventDefault();const i=$('#nm'),n=i.value.replace(/[^\p{L}\p{N} ]/gu,'').trim();if(!n){i.focus();return toast('이름을 적어 주세요')}if(l.some(r=>r.name===n))return toast('이미 장부에 있어요');const r={id:Date.now().toString(36),name:n};if(a.k==='grace')r.pic=pic;act(a,[...l,r],'장부에 더했어요')}}
 if(fresh)$('.x',c).focus({preventScroll:true})};
addEventListener('keydown',e=>{if(e.key==='Escape'&&now&&!$('.view'))shut()});document.addEventListener('click',e=>{if(now&&e.target.isConnected&&!e.target.closest('.card,.nook,.toast,.view'))shut()});
addEventListener('storage',e=>{if(e.key===KEY){try{book=JSON.parse(e.newValue)||{}}catch{book={}}draw();panel()}});draw();
})();
