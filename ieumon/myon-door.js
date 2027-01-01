/* N33-MYON-01 마이온의 문. 이미 있는 초록색 문과 지점장실에 대표님 전용 입구를 더한다.
   - 대표님 계정을 서버가 확인한 뒤(IELINK.same)에만 문을 만든다. 숨기는 것이 아니라 만들지 않는다
   - 마이온 주소는 고정이고 아무것도 덧붙이지 않는다. 마이온은 자기 로그인과 소유자 확인을 그대로 한다
   - 이음온 화면은 옮기지 않는다(새 창). 두 시스템의 자료와 로그인을 잇지 않는다
   - 퇴근(leave)은 그대로 두고, 홈의 문을 누를 때만 마이온과 퇴근 중에 고르게 한다 */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),L=window.IELINK,HOME='https://myon.wdwave.kr/',NAME='ieumon-to-myon',SHUT='img/myon-door-closed.webp',OPEN='img/myon-door-open.webp';
const PRACTICE=!L; /* 서버 연결이 없는 시안 화면. 모양만 보이고 마이온은 열지 않는다 */
const owner=()=>!document.body.classList.contains('role-fc')&&(PRACTICE||L.same?.()===true);
const css=document.createElement('style');css.textContent=`
/* 두 그림은 같은 크기와 자리에 맞춰져 있다. 열린 그림이 가운데부터 벌어지며 덮는다 */
.my-art{position:relative;display:block;aspect-ratio:490/1200;background:url(${SHUT}) center/100% 100% no-repeat}.my-art::after{content:'';position:absolute;inset:0;background:url(${OPEN}) center/100% 100% no-repeat;clip-path:inset(0 50%);transition:clip-path .7s cubic-bezier(.3,.7,.3,1)}.my-open .my-art::after,.my-door:hover .my-art::after,.my-door:focus-visible .my-art::after{clip-path:inset(0)}
.my-door>.my-art{position:absolute;inset:0}
.my-door{position:absolute;left:3.1%;top:32%;width:7.8%;aspect-ratio:490/1200;z-index:3;border:0!important;padding:0!important;background:none!important;box-shadow:none!important;cursor:pointer;border-radius:40% 40% 0 0/16% 16% 0 0}
.my-door b{position:absolute;left:50%;top:-4%;transform:translateX(-50%);background:#fffdf3;border:2px solid #8a6a3a;border-radius:8px;padding:1px 9px;font-weight:800;font-size:13px;line-height:1.35;color:#1f3a34;white-space:nowrap}
.my-door:hover,.my-door:focus-visible{filter:drop-shadow(0 0 8px #ffe9a0)}
.my-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));box-sizing:border-box;gap:12px;order:0}#turnbox>.my-pair{margin:14px}
.my-pair button{box-sizing:border-box;min-width:0;width:100%;margin:0;display:flex!important;align-items:center;justify-content:flex-start;gap:14px;text-align:left;border-radius:14px;border:1px solid #c9d5e8!important;background:#fff!important;padding:10px 16px;min-height:80px;color:#1e2b45!important;font:inherit;cursor:pointer}
.my-pair .g{background:#f1f8f1!important;border-color:#a9cbb2!important}.my-pair i{flex:none;width:26px}.my-pair svg{flex:none;width:36px;height:36px}
.my-pair b{display:block;font-size:16px;font-weight:800}.my-pair small{display:block;margin-top:3px;font-size:14px;color:#4d5a74;line-height:1.35}
.ie8-boss-grid.my-on>.ie8-boss-mobile-short [data-a=privateRoom],.ie8-boss-grid.my-on>.ie8-boss-extra>[data-a=privateRoom]{display:none!important}
#my-gate{position:fixed;inset:0;margin:auto;height:fit-content;max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;border:0;border-radius:20px;padding:24px;width:min(560px,calc(100vw - 28px));color:#1e2b45;background:#fff;box-shadow:0 18px 60px #0f1f3d55;font:inherit}#my-gate::backdrop{background:#1a2747a6}
#my-gate .t{display:grid;grid-template-columns:110px 1fr;gap:20px;align-items:center}#my-gate .d{position:relative;width:98px;margin:0 auto}#my-gate .d img{position:absolute;right:-14px;bottom:0;width:68px}
#my-gate h2{margin:0 0 8px;font-size:21px}#my-gate p{margin:0;font-size:16px;line-height:1.6}#my-gate ul{margin:8px 0 0;padding-left:18px;font-size:15px;line-height:1.7;color:#44506a}
#my-gate .b{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}#my-gate .b>*{font:inherit;font-size:16px;font-weight:750;min-height:46px;padding:10px 18px;border-radius:12px;border:1px solid #c9d5e8;background:#fff;color:#1e2b45;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}#my-gate .b>.p{background:#1f6b52;border-color:#1f6b52;color:#fff}
@media(max-width:820px){#win .r-boss>.body>.ie8-boss-grid{margin-left:0;margin-right:0}.my-door{display:none}.my-pair{gap:8px}.my-pair button{padding:10px;gap:9px;min-height:84px}.my-pair i{width:24px}.my-pair svg{width:28px;height:28px}.my-pair b{font-size:15px}}
@media(max-width:500px){#my-gate{padding:20px 18px}#my-gate .t{grid-template-columns:74px 1fr;gap:18px}#my-gate .d{width:74px}#my-gate .d img{width:52px;right:-12px}#my-gate h2{font-size:19px}#my-gate .b>*{flex:1 1 auto;justify-content:center}}
@media(prefers-reduced-motion:reduce){.my-art::after{transition:none}}`;document.head.append(css);
let dlg=null,win=null;
const shutGate=()=>{dlg?.close();dlg?.remove();dlg=null};
/* 이미 연 마이온 창이 있으면 새로 고치지 않고 그 창을 앞으로 부른다. 브라우저가 이름을 잊으면 새 창이 하나 더 열린다 */
function openMyon(){
 try{if(win&&!win.closed){win.focus();return 'again'}}catch{}
 const w=window.open('',NAME);if(!w)return 'blocked';win=w;
 let fresh=false;try{fresh=w.location.href==='about:blank'}catch{}
 if(fresh){try{w.opener=null}catch{}w.location.replace(HOME);return 'new'}
 w.focus();return 'again'}
function gate(home){
 if(!owner())return;shutGate();const working=home&&!$('#app [data-a=again]');
 dlg=document.createElement('dialog');dlg.id='my-gate';dlg.setAttribute('aria-labelledby','my-gate-t');
 dlg.innerHTML=`<div class="t"><div class="d" aria-hidden="true"><i class="my-art"></i><img src="img/oni-pose/hello.webp" alt=""></div><div role="status"><h2 id="my-gate-t">${home?'어디로 가실까요?':'마이온으로 다녀오실까요?'}</h2><p>하던 일은 이 창에 그대로 둡니다.</p><ul><li>마이온은 새 창으로 열려요</li><li>마이온에서도 본인 로그인을 확인해요</li><li>고객 자료는 함께 가지 않아요</li></ul></div></div><div class="b"><button type="button" class="p" data-m="go">마이온으로 가기</button>${working?'<button type="button" data-m="leave">오늘 업무 마치기</button>':''}<button type="button" data-m="stay">그대로 있기</button></div>`;
 dlg.addEventListener('close',()=>{dlg?.remove();dlg=null});
 dlg.addEventListener('click',e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(e.target===dlg||m==='stay')return shutGate();if(m==='leave'){shutGate();const b=document.createElement('button');b.dataset.a='leave';b.hidden=true;document.body.append(b);b.click();b.remove();return}if(m==='go')go()});
 document.body.append(dlg);dlg.showModal();const d=dlg;setTimeout(()=>{if(d.dataset.result!=='blocked')d.classList.add('my-open')},350)}
/* Esc는 안내 창만 닫는다. 뒤의 방 화면까지 닫히지 않게 한다 */
addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg){e.preventDefault();e.stopImmediatePropagation();shutGate()}},true);
function go(){
 if(!owner())return shutGate();
 const r=PRACTICE?'practice':openMyon(),say={new:['마이온을 새 창으로 열었어요','다녀오신 뒤 이 창으로 돌아오시면 하던 일이 그대로 있어요.'],again:['열어 두신 마이온 창으로 갑니다','창이 앞으로 나오지 않으면 브라우저의 창 목록에서 마이온을 골라 주세요.'],blocked:['브라우저가 새 창을 막았어요','아래 단추로 다시 열어 주세요. 이 화면은 그대로 있어요.'],practice:['연습 화면이에요','여기서는 모양만 보여 드리고 마이온을 열지 않아요.']}[r];
 dlg.classList.toggle('my-open',r!=='blocked');dlg.dataset.result=r;$('[role=status]',dlg).innerHTML=`<h2 id="my-gate-t">${say[0]}</h2><p>${say[1]}</p>`;
 $('.b',dlg).innerHTML=(r==='blocked'?`<a class="p" href="${HOME}" target="_blank" rel="noopener">마이온 다시 열기</a>`:'')+'<button type="button" data-m="stay">닫기</button>'}
window.IEMYON=Object.freeze({mine:owner,go(){if(!owner())return;gate(false);go()}});/* 나만의 방 뒷길에서 바로 다녀오기 */
function paint(){
 const on=owner(),g=$('#win .ie8-boss-grid');
 /* 유리방 '나만의 방'(room/my.js)이 있으면 문과 작업장은 그 안에 있다. 그 파일이 잘못되면 예전 카드 두 개를 보인다 */
 try{if(window.IEROOM?.my?.paint(on)){if(!on&&dlg)shutGate();return}}catch(e){console.error(e)}
 if(!on){document.querySelectorAll('.my-door,.my-pair').forEach(x=>x.remove());g?.classList.remove('my-on');if(dlg)shutGate();return}
 if(!g||$('.my-pair',g))return;
 g.classList.add('my-on');
 $('.ie8-boss-art',g)?.insertAdjacentHTML('beforeend','<button type="button" class="my-door" data-my="gate" aria-label="마이온의 문"><i class="my-art" aria-hidden="true"></i><b>마이온</b></button>');
 const pair='<div class="my-pair"><button type="button" data-a="privateRoom"><svg viewBox="0 0 24 24" fill="none" stroke="#24407a" stroke-width="1.7" aria-hidden="true"><rect x="3" y="11" width="18" height="3" rx="1"/><path d="M5 14v6M19 14v6M8 11V6h8v5M10 8.5h4"/></svg><span><b>나만의 작업장</b><small>계획, 메모, 자료</small></span></button><button type="button" class="g" data-my="gate"><i class="my-art" aria-hidden="true"></i><span><b>마이온의 문</b><small>해안마을로 다녀오기</small></span></button></div>',t=$('#turnbox',g);
 if(innerWidth>820&&t)t.insertAdjacentHTML('afterbegin',pair);else (t||g.firstElementChild).insertAdjacentHTML(t?'beforebegin':'afterend',pair)}
document.addEventListener('click',e=>{
 if(e.target.closest?.('[data-my=gate]')){e.preventDefault();e.stopImmediatePropagation();gate(false);return}
 const h=e.target.closest?.('.hot[data-a=leave]');if(h&&owner()){e.preventDefault();e.stopImmediatePropagation();gate(true)}},true);
new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});
addEventListener('ielink-out',()=>setTimeout(paint));setInterval(()=>{if($('.my-pair,.my-enter,.my-room')&&!owner()||dlg&&!owner())paint()},5000);
/* 온이에게 “마이온 가자”라고 말해도 같은 안내 창이 열린다. 다른 말은 기존 온이가 그대로 받는다 */
if(typeof HUB!=='undefined'&&HUB.say){const old=HUB.say;HUB.say=q=>{if(owner()&&/^\s*(온이야[, ]*)?마이온(의|에|으로|을|에게)?\s*(문|마을)?(을|으로)?\s*(가자|갈래|가줘|가 줘|열어|열어줘|열어 줘|이동|이동해 줘|다녀올게)[.!~ ]*$/.test(q)){gate(false);return true}return old(q)}}
/* 돌아오는 안내 창(N33-MYON-02)이 물으면 “여기 있음”만 답한다. 대표님 확인이 된 창만 답하고, 창 목록에서 찾기 쉽게 제목을 잠깐 바꾼다 */
if(!PRACTICE)try{const back=new BroadcastChannel('myon-back'),MARK='여기예요 이음온';let old='';
 const calm=()=>{if(document.title===MARK)document.title=old};
 back.onmessage=e=>{if(e.data!=='ask'||!owner())return;back.postMessage('here');if(document.visibilityState==='visible'&&document.hasFocus())return;if(document.title!==MARK){old=document.title;document.title=MARK}};
 addEventListener('focus',calm);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')calm()})}catch{}
paint();
window.MyonDoor=Object.freeze({gate:()=>gate(false)});
})();
