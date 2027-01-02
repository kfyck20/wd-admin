/* 설계사 본인 화면(fc-live.html)의 말과 메뉴. 고객 자료에는 손대지 않고 화면의 부르는 말만 바꾼다 */
(()=>{'use strict';
const SAY=[[/^지점장 최윤경$/,'지점장'],[/^(\s*)대표님,/,'$1설계사님,'],[/대표님 확인을/g,'설계사님 확인을'],[/대표님이 (직접|보시고|보고|누르)/g,'설계사님이 $1'],[/대표님 Google/g,'본인 Google'],[/최윤경 지점장님?/g,'설계사님'],[/최윤경 대표님?/g,'설계사님'],[/지점장실 오늘 할 일/g,'내 오늘 할 일']];
/* 고객 이름과 적은 글이 들어가는 칸은 건드리지 않는다 */
const fix=n=>{if(n.nodeType===3){let t=n.data;if(t.trim()==='마이온'){n.data='퇴근';return}const a=n.parentElement;if(a?.closest('[data-a=h5profile]')&&/^\s*최/.test(t)){n.data=t.trim()==='최'?'나':t.replace(/^\s*최( 최윤경 지점장)?/,'설계사님');return}if(t.trim()==='지점장실'&&a?.closest('.iehome-nav,#bot,nav[aria-label="다른 방"]')){n.data='내 업무';return}if(!/대표|지점장/.test(t)||n.parentElement?.closest('[contenteditable],.c7t'))return;for(const [a,b] of SAY)t=t.replace(a,b);if(t!==n.data)n.data=t}else if(n.nodeType===1&&!/^(SCRIPT|STYLE|TEXTAREA|IFRAME)$/.test(n.tagName))n.childNodes.forEach(fix)};
/* 업무 화면(#engf) 안에서 열리지 않는 방 단추는 보이지 않게 한다. 온이의 인사는 eng.js의 FCFIX가 고친다 */
const inner=()=>{let d;try{d=document.querySelector('#engf')?.contentDocument}catch{}if(!d?.head||d.querySelector('#fc-in'))return;const s=d.createElement('style');s.id='fc-in';s.textContent='button[aria-label="지점장실 들어가기"]{display:none!important}';d.head.append(s)};
setInterval(inner,700);
/* 사무실 그림: 앞줄 가운데가 본인 자리. 모습은 연습 설계사 화면에서 쓰던 그림 둘 중에 고른다 */
const LOOKS={f:['여자 설계사','img/of_sujin_sit.webp'],m:['남자 설계사','img/of_male_sit.webp?v=2']},LK='ieumon:fc-look-1';
let look='';try{const v=localStorage.getItem(LK);if(LOOKS[v])look=v}catch{}
const all=q=>document.querySelectorAll(q);
function pick(){if(document.querySelector('#fclook'))return;let v=look||'f';const h=document.createElement('div');h.id='fclook';h.innerHTML='<div role="dialog" aria-modal="true" aria-label="내 모습 고르기"><h2>사무실에서 쓸 내 모습을 골라 주세요</h2><p>오른쪽 위 내 이름을 눌러 언제든 바꿀 수 있어요.</p><div class="fl-two">'+Object.entries(LOOKS).map(([k,[n,i]])=>'<button type="button" data-look="'+k+'"><span><img alt="" src="'+i+'"></span>'+n+'</button>').join('')+'</div><button type="button" class="fl-ok"></button></div>';
 const show=()=>{h.querySelectorAll('[data-look]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===v)));h.querySelector('.fl-ok').textContent=LOOKS[v][0]+'로 할게요'};
 h.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.look){v=b.dataset.look;show();return}look=v;try{localStorage.setItem(LK,v)}catch{}all('.fc-me').forEach(i=>i.src=LOOKS[v][1]);h.remove()};show();document.body.append(h);h.querySelector('[aria-pressed=true]').focus()}
const seat=()=>{for(const h of all('.hot[data-a=leave][aria-label^="마이온"]')){h.title='퇴근하기';h.setAttribute('aria-label','퇴근하기')}
 for(const b of all('.lay img.base'))if(!b.parentElement.querySelector('.fc-me')){const L=b.parentElement,o=L.querySelector('.hot[data-a=onirep]');if(o){o.style.left='48.4%';o.style.top='60%'}L.insertAdjacentHTML('beforeend','<img class="fc-me" src="'+LOOKS[look||'f'][1]+'" alt=""><span class="fc-tag">내 자리</span>')}
 for(const b of all('nav.bot [data-a="menu:0"]'))if(b.lastChild.data!=='업무일지'){b.lastChild.data='업무일지';b.className=''}
 for(const b of all('.ie-nav-child[data-a="menu:0"]'))b.remove();
 if(!look&&document.querySelector('.fc-me')&&window.IELINK?.same?.())pick()};
try{LIVE.oniAt(1190,622)}catch{}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-a=h5profile]'))setTimeout(()=>{const g=document.querySelector('#sheet .go[data-a=leave]');if(!g||document.querySelector('#sheet .fc-look'))return;const n=document.createElement('button');n.type='button';n.className='go fc-look';n.style.marginRight='8px';n.textContent='내 모습 바꾸기';n.onclick=()=>{document.querySelector('#sheet [data-a=shut]')?.click();pick()};g.before(n)})},true);
new MutationObserver(l=>{for(const m of l)m.type==='characterData'?fix(m.target):m.addedNodes.forEach(fix);seat()}).observe(document.body,{childList:true,subtree:true,characterData:true});fix(document.body);seat();
const NO=/^(room:boss|privateRoom|hq$|eng:sales|eng:staff|menu:0$|wear$|homeperson$)/;
document.addEventListener('click',e=>{const a=e.target.closest?.('[data-a]')?.dataset.a;if(a==='menu:0'&&e.target.closest('nav.bot')){e.preventDefault();e.stopImmediatePropagation();const b=document.createElement('button');b.hidden=true;b.dataset.a='eng:diary';document.body.append(b);b.click();b.remove();return}if(a&&NO.test(a)){e.preventDefault();e.stopImmediatePropagation()}},true);
})();
