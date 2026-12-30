/* 마이온 테스트실 공용: 위쪽 TEST 띠와 안내창. 저장, 로그인, 서버 연결을 하지 않는다 */
(()=>{'use strict';
const VILLAGE='https://myon-village-test26.bushy-moth-4321.chatgpt.site/v30/',room=new URL('./',document.currentScript.src).href;
const css=document.createElement('style');css.textContent=`
#mt-bar{position:sticky;top:0;z-index:2147483647;display:flex;align-items:center;gap:12px;box-sizing:border-box;min-height:52px;padding:4px 16px;background:#1f3a34;color:#fff;font:600 15px/1.4 Pretendard,"Noto Sans KR",system-ui,sans-serif;word-break:keep-all}
#mt-bar a{display:inline-flex;align-items:center;min-height:44px;color:#ffe9a0;font-weight:700;white-space:nowrap}#mt-bar span{flex:1}
#myon-garden-opening{top:52px!important}
#mt-say{margin:auto;box-sizing:border-box;width:min(460px,calc(100vw - 32px));border:0;border-radius:20px;padding:24px;color:#192946;font:16px/1.6 Pretendard,"Noto Sans KR",system-ui,sans-serif;word-break:keep-all}#mt-say::backdrop{background:#1a2747a6}
#mt-say h2{margin:0 0 8px;font-size:20px}#mt-say p{margin:0}#mt-say div{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
#mt-say div>*{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border:1px solid #c9d5e8;border-radius:12px;background:#fff;color:#192946;font-family:inherit;font-weight:700;font-size:16px;line-height:1.4;text-decoration:none;cursor:pointer}#mt-say .p{background:#1f6b52;border-color:#1f6b52;color:#fff}`;
document.head.append(css);
if(!document.body.hasAttribute('data-room'))document.body.insertAdjacentHTML('afterbegin',`<div id="mt-bar"><span>TEST 화면이에요</span><a href="${room}">테스트실로</a></div>`);
function say(title,text,open){document.getElementById('mt-say')?.remove();const d=document.createElement('dialog');d.id='mt-say';d.setAttribute('aria-labelledby','mt-say-t');
d.innerHTML=`<h2 id="mt-say-t">${title}</h2><p>${text}</p><div>${open?`<a class="p" href="${VILLAGE}" target="_blank" rel="noopener noreferrer">마을 시험본 열기</a>`:''}<button type="button">닫기</button></div>`;
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button,a'))d.close()});d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()}
const village=()=>say('마을은 로그인한 뒤에 보여요','가족 공간이라 이곳에는 올리지 않았어요. 시험본을 새 창으로 열고 대표님 로그인을 확인해요.',true);
addEventListener('myon:village',village);addEventListener('myon:village-all',village);
addEventListener('myon:find-oni',()=>say('온이 찾기는 아직 이어지지 않았어요','테스트실에서는 단추의 자리와 모양만 확인해요.'));
addEventListener('myon:oni',()=>say('온이 대화는 아직 이어지지 않았어요','테스트실에서는 단추의 자리와 모양만 확인해요.'));
})();
