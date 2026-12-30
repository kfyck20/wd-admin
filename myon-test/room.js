/* 마이온 TEST 전용 내비게이션. 운영 사이트, 서버, 인증 또는 저장 API에 연결하지 않습니다. */
(()=>{'use strict';
const root=new URL('./',document.currentScript.src).href;
const css=document.createElement('style');css.textContent='#mt-bar{position:sticky;top:0;z-index:2147483647;display:flex;align-items:center;gap:12px;min-height:52px;box-sizing:border-box;padding:4px 16px;background:#132b4d;color:#fff;font:600 15px/1.4 system-ui,sans-serif}#mt-bar span{flex:1}#mt-bar a{display:inline-flex;align-items:center;min-height:44px;color:#fff;font-weight:700}#myon-garden-opening{top:52px!important}';
document.head.append(css);
if(!document.body.hasAttribute('data-room'))document.body.insertAdjacentHTML('afterbegin','<div id="mt-bar"><span>마이온 · TEST</span><a href="'+root+'">테스트실로</a></div>');
})();
