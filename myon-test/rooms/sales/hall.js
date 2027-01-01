// 분양관: 모형을 누르면 다가가고, 그 자리에서 이름을 적어 써 본다.
(()=>{'use strict';const $=s=>document.querySelector(s),card=$('#card'),set=$('.set'),h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',hour12:false}).format(new Date());document.body.classList.toggle('night',h>=19||h<6);
const T={grace:{t:'은혜의 뜰',p:'교회 안의 공동체가 함께 쓰는 앱이에요. 오늘의 말씀, 함께 드리는 기도, 모임과 공지가 한곳에 있어요.'},church:{t:'예수나무교회',p:'목사님과 선교사님이 쓰시는 교회 앱이에요. 문을 열면 말씀을 읽고 기도하는 예배당이 나와요.'}};let now=null;
const close=()=>{if(!now)return;const b=$('.model.'+now);now=null;document.body.classList.remove('near');document.body.removeAttribute('data-near');card.hidden=true;$('.grace .plate').textContent='은혜의 뜰';b.focus({preventScroll:true})};
const open=k=>{now=k;const o=T[k];document.body.classList.add('near');document.body.dataset.near=k;
 card.innerHTML='<button class="x" type="button" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2>'+o.t+'</h2><p>'+o.p+'</p><form>'+(k==='grace'?'<label for="nm">우리 공동체 이름</label><input id="nm" maxlength="14" autocomplete="off" enterkeyhint="go">':'')+'<button class="btn" type="submit">'+(k==='grace'?'우리 이름으로 써 보기':'들어가 보기')+'</button></form><p class="ask">분양과 교육은 초대하신 분과 이야기해 주세요.</p>';card.hidden=false;
 card.querySelector('.x').onclick=close;const i=$('#nm');if(i)i.oninput=()=>{$('.grace .plate').textContent=i.value.trim()||'은혜의 뜰'};
 card.querySelector('form').onsubmit=e=>{e.preventDefault();SalesView.open({app:k,name:i?.value.trim()||'',title:o.t})};
 (matchMedia('(hover:hover)').matches&&i||card.querySelector('.x')).focus({preventScroll:true})};
document.querySelectorAll('.model').forEach(b=>b.onclick=()=>now===b.dataset.k?close():open(b.dataset.k));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('.view'))close()});$('.cam').addEventListener('click',e=>{if(now&&!e.target.closest('.model,.host'))close()});
})();
