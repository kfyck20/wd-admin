/* 휴대폰에 앱으로 설치하기(대표님, 2027-01-02 "이음온 휴대폰에 앱으로 설치하고 쓰려구").
   - 설치 단추는 새 주소의 로그인 화면에만, 아직 설치하지 않은 휴대폰에서만 나온다
   - 설치한 앱에서는 휴대폰의 뒤로 단추가 앱을 바로 닫지 않고, 열린 창을 닫거나 홈으로 간다
   - 고객 자료는 휴대폰에 따로 담아 두지 않는다. 늘 로그인해서 읽는다 */
(()=>{const W=window,D=document,APP=()=>W.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,SITE=location.origin==='https://ieumon.wdwave.kr',PH=W.matchMedia('(pointer: coarse)').matches;
let ev=null,done=false;
/* 휴대폰에서는 로그인 단추 하나만 색을 채운다 */
if(SITE&&PH){const c=D.createElement('style');c.textContent='#ie-direct-google>.fcg{width:100%;min-height:56px;border:0;border-radius:14px;color:#fff;background:linear-gradient(100deg,#34206f,#7b3191);font-size:18px;font-weight:700}#ie-direct-google>.fcg:disabled{opacity:.6}';D.head.append(c)}
W.addEventListener('beforeinstallprompt',e=>{if(SITE&&PH){e.preventDefault();ev=e;put()}});W.addEventListener('appinstalled',()=>{done=true;ev=null;D.querySelector('#ie-inst')?.remove()});
const how=/SamsungBrowser/i.test(navigator.userAgent)?'화면 아래나 위의 메뉴(줄 세 개)를 누르고 "현재 페이지 추가", 이어서 "홈 화면"을 눌러 주세요.':/iPhone|iPad/.test(navigator.userAgent)?'사파리 아래의 공유 단추를 누르고 "홈 화면에 추가"를 눌러 주세요.':'크롬 오른쪽 위의 점 세 개(⋮)를 누르고 "홈 화면에 추가", 이어서 "설치"를 눌러 주세요.';
const put=()=>{if(!SITE||!PH||done||APP())return;const a=D.querySelector('#ie-direct-google');if(!a||D.querySelector('#ie-inst'))return;const d=D.createElement('div');d.id='ie-inst';d.style.cssText='margin:14px 0 0;text-align:center';
 const b=D.createElement('button'),p=D.createElement('p');b.type='button';b.textContent='휴대폰에 앱으로 설치';b.style.cssText='min-height:48px;padding:0 18px;border:0;background:transparent;color:#583c70;font:inherit;font-size:17px;font-weight:700;text-decoration:underline;text-underline-offset:4px';p.setAttribute('role','status');p.style.cssText='margin:10px 0 0;font-size:16px;line-height:1.55;color:#4a4358';p.hidden=true;
 b.onclick=async()=>{if(ev){const e=ev;ev=null;try{await e.prompt();const c=await e.userChoice;if(c?.outcome==='accepted'){done=true;p.textContent='설치하고 있어요. 잠시 뒤 휴대폰 화면의 이음온 그림을 눌러 주세요.';p.hidden=false;b.hidden=true;return}}catch{}return}p.textContent=how;p.hidden=false};
 d.append(b,p);const r=D.querySelector('#rdm');(r||a).after(d)};
const mo=new MutationObserver(()=>put());const start=()=>{put();mo.observe(D.body,{childList:true,subtree:true})};if(SITE&&PH&&!APP())D.body?start():D.addEventListener('DOMContentLoaded',start);
/* ---- 설치한 앱의 뒤로 단추 ---- */
if(!APP())return;
const seen=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height||e.disabled)return false;const x=Math.min(W.innerWidth-2,Math.max(1,r.left+r.width/2)),y=Math.min(W.innerHeight-2,Math.max(1,r.top+r.height/2)),t=D.elementFromPoint(x,y);return !!t&&(e===t||e.contains(t))};
const name=e=>(e.getAttribute('aria-label')||e.textContent).trim(),shutter=()=>[...D.querySelectorAll('button,[role=button]')].filter(e=>/^(닫기|✕|×|X)$|(^| )닫기$/.test(name(e))&&seen(e)).at(-1);
const arm=()=>{if(history.state?.ieapp!==1)history.pushState({ieapp:1},'')};
const back=()=>{const s=shutter();if(s){s.click();return true}const h=[...D.querySelectorAll('nav.bot [data-a=home]')].find(e=>e.getClientRects().length);if(h&&!h.classList.contains('on')){h.click();return true}return false};
W.addEventListener('popstate',()=>{if(history.state?.ieapp===1)return;if(back())arm();else W.IENOTE?.('한 번 더 누르시면 이음온이 닫혀요')});
D.addEventListener('click',arm,true);arm()})();
