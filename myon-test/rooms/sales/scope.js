// 견본의 울타리: 견본에서 적은 것은 견본 이름으로만 잠깐 남고, 나가면 지운다. 가족 집과 마을로는 나가지 않고 분양관으로 돌아온다.
(()=>{'use strict';const P='MYON:SALES:SAMPLE:',wrap=s=>Object.freeze({getItem:k=>s.getItem(P+k),setItem:(k,v)=>s.setItem(P+k,String(v)),removeItem:k=>s.removeItem(P+k),clear:()=>{for(const k of Object.keys(s))if(k.startsWith(P))s.removeItem(k)}});
Object.defineProperty(window,'MYON30Storage',{value:wrap(localStorage)});Object.defineProperty(window,'MYON30Session',{value:wrap(sessionStorage)});
Object.defineProperty(window,'MYON30DB',{value:Object.freeze({open:(n,v)=>indexedDB.open(P+n,v),deleteDatabase:n=>indexedDB.deleteDatabase(P+n)})});
const R='/myon-test/rooms/',HOME=window.top,inside=u=>u.origin===location.origin&&['sales/sample.html','grace/','grace-member/','church/','merge-review/home-art/'].some(p=>u.pathname.startsWith(R+p)),
file=u=>u.origin===location.origin&&u.pathname.startsWith('/myon-test/'),web=u=>u.protocol==='https:'&&['www.youtube.com','hymn.hanoon.app','www.morningcomeland.org'].includes(u.hostname),out=()=>HOME.postMessage('sales:out',location.origin);
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(inside(u)||web(u))return;e.preventDefault();e.stopImmediatePropagation();if(file(u))out()},true);
window.navigation?.addEventListener('navigate',e=>{const u=new URL(e.destination.url);if(e.cancelable&&!e.downloadRequest&&!inside(u)&&!['blob:','data:'].includes(u.protocol)&&!web(u)){e.preventDefault();out()}});
window.open=u=>{if(u){const v=new URL(u,location.href);if(inside(v))location.href=v.href}return null};
const get=window.fetch.bind(window);window.fetch=(i,o={})=>{const u=new URL(i instanceof Request?i.url:i,location.href),m=String(o.method||(i instanceof Request?i.method:'GET')).toUpperCase();return (file(u)||['blob:','data:'].includes(u.protocol))&&['GET','HEAD'].includes(m)?get(i,{...o,credentials:'omit'}):Promise.reject(Error('견본 안의 것만 읽을 수 있어요'))};
})();
