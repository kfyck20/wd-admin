/* 로그인하는 실제 화면(index.html)에서만 싣는다. 가상 고객 연습은 이 화면 안에서 열지 않고, 새 창의 연습 화면으로 보낸다.
   주소에는 방 이름만 붙인다. 고객 이름이나 로그인 정보는 넘기지 않는다 */
(()=>{'use strict';
const $=s=>document.querySelector(s),R={'설계의뢰서':['f18','회신·설계서·비교 연습'],'자동차보험 만기와 견적':['f31','비교·할인·가입 연습'],'보장분석':['n04','설계 비교·날짜별 분석 연습'],'고객자료 제작실':['n05','보험수첩·증권 책자 연습']};
window.IEPRACTICE=id=>{if(!/^(f18|f31|n04|n05|f24)$/.test(id))return;window.open('design-test.html?room='+id,'_blank','noopener')};
const css=document.createElement('style');css.textContent='#ptab{flex:none;padding:8px 20px;background:#fff;border-bottom:1px solid #dce1ec;display:flex;gap:12px;align-items:center;color:#53617a;font-size:14px}#ptab button{font:inherit;font-size:15px;font-weight:650;min-height:44px;padding:6px 16px;border:1px solid #dce1ec;border-radius:10px;background:#f3f6fc;color:#1f3769;cursor:pointer}@media(max-width:820px){#ptab{padding:8px 12px}#ptab span{display:none}#ptab button{flex:1}}';document.head.append(css);
let cur='';const scan=()=>{const t=$('#engt'),n=t?.querySelector('b')?.textContent,r=R[n];if(!r){if(cur){cur='';$('#ptab')?.remove()}return}if(cur===n&&$('#ptab'))return;$('#ptab')?.remove();cur=n;const b=document.createElement('div');b.id='ptab';b.innerHTML='<button type="button">'+r[1]+' ↗</button><span>가상 고객만 나오는 연습 화면이 새 창으로 열립니다. 이 화면의 고객 자료는 넘어가지 않습니다.</span>';b.firstChild.onclick=()=>window.IEPRACTICE(r[0]);t.closest('header').after(b)};
/* 옛 업무 화면 안에 있던 가상 회신 검수, 샘플 고객 보기 단추는 실제 화면에서만 감춘다. 지우지 않으며 연습 화면에는 그대로 있다 */
const HIDE='#wd30FixtureReceipt,#four-quick,#wd-trial,.ld-sample{display:none!important}',/* 보장분석 원본은 격리된 칸(sandbox)이라 밖에서 만질 수 없다. 넣는 글 끝에 감추는 규칙만 덧붙인다 */
hook=d=>{const w=d.defaultView,P=w?.HTMLIFrameElement?.prototype;if(!P||w.__ieHide)return;w.__ieHide=true;const D=w.Object.getOwnPropertyDescriptor(P,'srcdoc'),add=v=>/wd-trial/.test(v)&&!/ie-live-hide/.test(v)?v+'<style id="ie-live-hide">'+HIDE+'</style>':v;Object.defineProperty(P,'srcdoc',{configurable:true,enumerable:true,get(){return D.get.call(this)},set(v){D.set.call(this,add(String(v)))}});const A=P.setAttribute;P.setAttribute=function(n,v){return A.call(this,n,String(n).toLowerCase()==='srcdoc'?add(String(v)):v)}},
into=d=>{if(!d?.head)return;hook(d);if(!d.getElementById('ie-live-hide')){const s=d.createElement('style');s.id='ie-live-hide';s.textContent=HIDE;d.head.append(s)}for(const f of d.querySelectorAll('iframe')){/* 준비보다 먼저 채워진 칸은 감추는 규칙을 붙여 한 번만 다시 채운다 */const v=f.getAttribute('srcdoc');if(v&&/wd-trial/.test(v)&&!/ie-live-hide/.test(v)&&!f.__ieRe){f.__ieRe=1;f.srcdoc=v}try{into(f.contentDocument)}catch{}}};
setInterval(()=>{if(document.hidden||!document.body.classList.contains('engo'))return;try{into($('#engf')?.contentDocument)}catch{}},400);
/* 느린 기기에서 보장분석 칸이 감추는 준비보다 먼저 열려도 새지 않게, 업무 화면이 새로 만들어지면 준비될 때까지 화면마다 확인한다 */
let quick=0;const soon=()=>{const f=$('#engf'),w=f?.contentWindow;if(!document.body.classList.contains('engo')||!f)return quick=0;try{into(f.contentDocument)}catch{}if(++quick<1200&&!(w?.__ieHide&&f.contentDocument?.readyState==='complete'))requestAnimationFrame(soon);else quick=0};
new MutationObserver(()=>{if(!quick&&$('#engf')&&!$('#engf').contentWindow?.__ieHide){quick=1;soon()}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
document.addEventListener('load',e=>{if(e.target?.id==='engf')try{into(e.target.contentDocument)}catch{}},true);
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
})();
