/* 마이온 TEST 전용 내비게이션. 운영 사이트, 서버, 인증 또는 저장 API에 연결하지 않습니다. */
(()=>{'use strict';
const root=new URL('./',document.currentScript.src).href;
const css=document.createElement('style');css.textContent='#mt-bar{position:sticky;top:0;z-index:2147483647;display:flex;align-items:center;gap:12px;min-height:52px;box-sizing:border-box;padding:4px 16px;background:#132b4d;color:#fff;font:600 15px/1.4 system-ui,sans-serif}#mt-bar span{flex:1}#mt-bar a{display:inline-flex;align-items:center;min-height:44px;color:#fff;font-weight:700}#myon-garden-opening{top:52px!important}#mt-say{border:1px solid #c9d5e8;color:#192946;border-radius:15px;padding:20px;width:min(430px,calc(100% - 32px));box-sizing:border-box;font:16px/1.5 system-ui,sans-serif}#mt-say::backdrop{background:#132b4d80}#mt-say button{padding:10px 16px;border:0;border-radius:8px;background:#132b4d;color:#fff;cursor:pointer}';
document.head.append(css);
if(!document.body.hasAttribute('data-room'))document.body.insertAdjacentHTML('afterbegin','<div id="mt-bar"><span>마이온 · 가상 TEST</span><a href="'+root+'">테스트실로</a></div>');
const say=()=>{document.getElementById('mt-say')?.remove();const d=document.createElement('dialog');d.id='mt-say';d.innerHTML='<h2>준비 중</h2><p>이 공간은 가상 TEST 준비 중입니다. 운영 화면이나 데이터베이스에는 연결되지 않아요.</p><button type="button">닫기</button>';d.querySelector('button').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();};
const village=()=>location.assign(new URL('village/',root).href);
addEventListener('myon:village',village);addEventListener('myon:village-all',village);
addEventListener('myon:find-oni',say);addEventListener('myon:oni',say);addEventListener('myon:prepared',say);
// 기존 공개 TEST 사옥의 운영 바로가기 차단. 실제 운영 화면을 열지 않음.
document.addEventListener('click', e=>{const a=e.target.closest('[data-url]');if(a){e.preventDefault();e.stopImmediatePropagation();say();}},true);
})();
