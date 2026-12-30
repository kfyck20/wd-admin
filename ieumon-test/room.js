/* 열릴 때의 첫 화면 모습. 아래에서 주소를 바꾸기 전에 적어 둔다 */
(()=>{const shape=d=>[...d.querySelectorAll('head link,script[src]')].map(e=>e.getAttribute('href')||e.getAttribute('src')).join()+d.querySelector('main').innerHTML.replace(/ open=""/g,'');window.IETR={shape,first:shape(document)}})();
/* 본진에서 넘겨받은 돌아갈 주소를 이음온 전체로 그대로 넘기고, 본진으로 단추에도 쓴다. 같은 사이트의 본진 첫 화면 주소만 받는다 */
(()=>{'use strict';
const full=document.getElementById('full'),home=document.getElementById('home'),target=new URL('../ieumon-read-test/',location.href),q=new URLSearchParams(location.search);
for(const key of ['home','wdhqReturn']){const value=q.get(key);if(!value)continue;try{const u=new URL(value,location.origin);if(u.origin===location.origin&&['/','/index.html','/wd-hq-test.html'].includes(u.pathname)&&!u.username&&!u.password){u.search='';u.hash='';home.href=u.href;if(u.pathname!=='/wd-hq-test.html')target.searchParams.set(key,u.href)}}catch{}}
if(q.get('from')==='wdhq-test-workroom')target.searchParams.set('from','wdhq-test-workroom');
full.href=target.href;
})();
/* 새로 올린 것 반영. 브라우저는 예전 화면을 10분쯤 들고 있을 수 있어서 서버에 바뀌었는지 물어본다(바뀐 것만 다시 받는다).
   1) 첫 화면이 바뀌었으면 스스로 새로 연다  2) 방은 누르는 순간 새 것을 받아 연다  3) 새로고침 단추는 방까지 모두 다시 받는다 */
(()=>{'use strict';
const btn=document.getElementById('fresh'),say=document.getElementById('seen'),KEY='ieumon-test-room:last';
let busy=false;
const get=(u,ms=6000)=>fetch(u,{cache:'no-cache',signal:AbortSignal.timeout(ms)}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()});
/* 화면 하나와, 번호(?v=)가 붙지 않은 그 화면의 js·css까지 */
const page=async(u,ms)=>{const t=await get(u,ms),d=new DOMParser().parseFromString(t,'text/html');await Promise.allSettled([...d.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(s=>!/[?&]v=|^(https?:)?\/\//.test(s)).map(s=>get(new URL(s,u).href,ms)));return t};
const look=async()=>{if(busy||document.hidden)return;busy=true;
 try{const now=window.IETR.shape(new DOMParser().parseFromString(await get(location.href),'text/html'));
  if(now!==window.IETR.first){let last=0;try{last=+sessionStorage.getItem(KEY)||0}catch{}
   /* 서버가 옛것과 새것을 번갈아 줄 때 계속 다시 열리지 않게 30초를 둔다 */
   if(Date.now()-last>30000){try{sessionStorage.setItem(KEY,Date.now())}catch{}say.textContent='새 화면으로 바꾸는 중';location.reload();return}}
  say.textContent=new Date().toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'})+' 확인'}
 catch{say.textContent='인터넷 연결 확인'}finally{busy=false}};
const links=()=>[...document.querySelectorAll('a.btn')];
document.addEventListener('click',async e=>{const a=e.target.closest('a.btn');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(a.dataset.go)return;a.dataset.go=1;a.textContent='여는 중';
 try{await Promise.race([page(a.href,4000),new Promise(r=>setTimeout(r,4000))])}catch{}
 location.assign(a.href);setTimeout(()=>{a.textContent=a.dataset.t;delete a.dataset.go},1500)});
btn.addEventListener('click',async()=>{if(btn.disabled)return;btn.disabled=true;btn.textContent='새로 받는 중';
 await Promise.allSettled([...new Set(links().map(a=>a.href))].map(u=>page(u)));location.reload()});
for(const a of links())a.dataset.t=a.textContent;
addEventListener('pageshow',e=>{for(const a of links())if(a.dataset.go){delete a.dataset.go;a.textContent=a.dataset.t}look()});
document.addEventListener('visibilitychange',look);setInterval(look,60000);
})();
