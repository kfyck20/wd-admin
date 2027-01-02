/* 메가 회의실 그림(약 1MB)은 방을 열 때만 불러온다. 처음 여는 화면이 이 그림을 기다리지 않게 한다 */
(()=>{'use strict';
const BG='img/mega_room_bg_corrected.webp',FILE='mega-office-professional-render-v3.js?v=20261230b';let wait=null;const held=new WeakMap();
const load=()=>wait||=new Promise((y,n)=>{const s=document.createElement('script');s.src=FILE;s.onload=()=>y(window.WDMegaScene);s.onerror=()=>{wait=null;s.remove();n(Error('mega scene'))};document.head.append(s)});
window.WDMegaScene={background:BG,mount(cv,role,wrap=cv?.parentElement){
 if(!cv||!wrap)return null;const old=held.get(cv);if(old&&!old.stopped)return old;
 let real=null,off=false,last=null;const img=wrap.querySelector(':scope > img');if(img)img.src=BG;/* 그림이 오기 전에도 빈 방은 보인다 */
 const st={get stopped(){return real?real.stopped:off},update(...a){last=a;real?.update(...a)},stop(){off=true;real?.stop()}};held.set(cv,st);
 load().then(S=>{if(off)return;if(!cv.isConnected){off=true;return}real=S.mount(cv,role,wrap);if(last)real.update(...last)}).catch(()=>{off=true});/* 못 불러왔으면 다음에 그릴 때 다시 부른다 */
 return st}};
})();
