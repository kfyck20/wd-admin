/* 전문방이 만든 화면을 이미 있는 방에 잇는다. 기존 화면(원본)이 먼저 열리고, 위 단추로 오간다.
   F31 자동차보험(f31/), N04 보장분석 설계 비교(n04/), F18 보험사 협업실(f18/). 가상 고객만 다루고 저장은 이 브라우저의 TEST 자리뿐이다. 이음온 고객 자료를 넘기지 않는다 */
(()=>{'use strict';
const $=s=>document.querySelector(s),NOSAVE=/적어|등록|할\s*일|추가|기록|메모|일정|예약|알려\s*드|요청|부탁|보내/,NAMED=q=>/[가-힣]{2,4}(이)?\s*(고객님|님)(?!들)/.test(q.replace(/가상\s*고객\s*[A-Z]?/g,''));
const ROOMS=[
 {id:'f18',title:'설계의뢰서',go:'eng:design',src:'f18/index.html',old:'설계 의뢰',name:'회신·설계서·비교 (가상 고객)',mine:q=>/가입\s*설계서|설계서\s*(PDF|피디에프)/i.test(q)&&/읽|추출|대조|판독|비교|조합/.test(q)||/회신.*조합|필수\s*가입|연계\s*조건|가상.*(회신|매니저|협업)/.test(q)},
 {id:'f31',title:'자동차보험 만기와 견적',go:'eng:auto',src:'f31/index.html',old:'만기 목록',name:'비교·할인·가입 (가상 고객)',mine:q=>/자동차\s*보험|할인\s*특약|다이렉트\s*견적/.test(q)&&/만기|비교|동일\s*조건|할인|가입\s*(상태|됐|완료)|원클릭|견적/.test(q)},
 {id:'n04',title:'보장분석',go:'eng:anal',src:'n04/index.html',old:'보장분석',name:'보험사 설계 비교 (가상 고객)',mine:q=>/(보험사|설계|보장).*(조합|비교)|리모델링.*비교/.test(q)&&!/자동차/.test(q)}];
let host=null,cur=null,ready=false,ask='',want='',picked={};
const css=document.createElement('style');css.textContent='#rtab{display:flex;gap:8px;flex:none;padding:10px 20px;background:#fff;border-bottom:1px solid #dce1ec}#rtab button{font:inherit;font-size:15px;font-weight:650;min-height:44px;padding:6px 16px;border:1px solid #dce1ec!important;border-radius:10px;background:#fff!important;color:#1f3769!important;cursor:pointer}#rtab button[aria-pressed=true]{background:#1f3769!important;border-color:#1f3769!important;color:#fff!important}#rbox{flex:1;min-height:0;width:100%;border:0;background:#f4f6fa}#eng.rnew>#engf,#eng.rnew>#engw,#eng:not(.rnew)>#rbox{display:none!important}#eng.rnew .ep{visibility:hidden}@media(max-width:820px){#rtab{padding:8px 12px}#rtab button{flex:1 1 auto;padding:6px 8px}}';document.head.append(css);
const send=()=>{if(ready&&ask){host.contentWindow.postMessage({type:'room-ask',text:ask},location.origin);ask=''}};
const show=on=>{const e=$('#eng');if(!e||!cur)return;picked[cur.id]=on;if(on&&(!host?.isConnected||host.dataset.r!==cur.id)){host?.remove();ready=false;host=document.createElement('iframe');host.id='rbox';host.dataset.r=cur.id;host.title=cur.name;host.src=cur.src+'?in='+(document.body.classList.contains('role-fc')?'fc':'owner');e.append(host)}e.classList.toggle('rnew',on);for(const b of document.querySelectorAll('#rtab button'))b.setAttribute('aria-pressed',String((b.dataset.v==='new')===on));if(on)send()};
const scan=()=>{const t=$('#engt'),n=t?.querySelector('b')?.textContent,r=ROOMS.find(r=>r.title===n);if(!r){if(cur){cur=null;$('#eng')?.classList.remove('rnew');$('#rtab')?.remove()}return}
 if(cur!==r||!$('#rtab')){$('#rtab')?.remove();cur=r;const b=document.createElement('nav');b.id='rtab';b.setAttribute('aria-label',n+' 화면 고르기');b.innerHTML='<button type="button" data-v="old">'+r.old+'</button><button type="button" data-v="new">'+r.name+'</button>';b.onclick=e=>{const x=e.target.closest('button');if(x)show(x.dataset.v==='new')};t.closest('header').after(b);show(want===r.id||!!picked[r.id]);if(want===r.id)want=''}
 else if(want===r.id){want='';show(true)}};
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==host?.contentWindow||e.data?.type!=='room')return;if(e.data.ready){ready=true;send()}});
/* 온이 창: 위 두 화면이 답할 말만 이리로 온다. 적어 달라, 할 일로 해 달라는 말과 이음온 고객 이름이 든 말은 기존 온이가 그대로 한다 */
const old=HUB.say;HUB.say=q=>{const r=!NOSAVE.test(q)&&!NAMED(q)&&ROOMS.find(r=>r.mine(q));if(!r)return old(q);ask=q;if(cur===r&&$('#eng')?.offsetHeight){show(true);return true}want=r.id;const b=document.createElement('button');b.dataset.a=r.go;b.hidden=true;document.body.append(b);b.click();b.remove();return true};
})();
