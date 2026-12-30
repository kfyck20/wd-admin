/* TEST 목록만 확인. 방 내부·운영본·DB·로그인은 건드리지 않는다. */
(()=>{'use strict';
const button=document.getElementById('refresh-now');
const status=document.getElementById('refresh-status');
const current=document.querySelector('meta[name="myon-test-release"]')?.content;
const releaseUrl=new URL('index.html',location.href);
let busy=false, navigating=false;
function refresh(){
 if(navigating)return;
 navigating=true;
 const url=new URL(location.href);
 url.searchParams.set('_refresh',String(Date.now()));
 location.replace(url.href);
}
async function check(){
 if(busy||navigating||document.visibilityState!=='visible'||!current)return;
 busy=true;
 try{
  const url=new URL(releaseUrl.href);
  url.searchParams.set('_check',String(Date.now()));
  const response=await fetch(url.href,{cache:'no-store',credentials:'omit',redirect:'error'});
  if(!response.ok)throw new Error('not ready');
  const text=await response.text();
  // 게시판의 명시적 버전만 확인. 받아 온 HTML을 실행하지 않는다.
  const match=text.match(/<meta\s+name="myon-test-release"\s+content="([A-Za-z0-9_-]+)"\s*\/?\s*>/i);
  if(!match)throw new Error('missing version');
  if(match[1]>current){status.textContent='새 게시본이 있어요. 화면을 바꾸는 중…';refresh();return;}
  status.textContent=match[1]===current?'자동 확인 중 · 최신 화면':'게시 반영 대기 · 다시 확인할게요';
 }catch(e){status.textContent='자동 확인 대기 · 다시 확인할게요';}
 finally{busy=false;}
}
button.addEventListener('click',refresh);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void check();});
window.addEventListener('focus',()=>void check());
window.addEventListener('pageshow',e=>{if(e.persisted)void check();});
setInterval(check,20000);
void check();
})();