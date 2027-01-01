// 따로 떼어 낸 집의 울타리: 이 집 폴더 안만 열고, 밖으로는 마을 문 하나와 테라스에서 보이는 세 집(live.js 의 HOMES)만 둔다. 기록은 이 집 이름으로만 저장한다.
(()=>{'use strict';const prefix='MYON:HOUSE:'+document.currentScript.dataset.house.toUpperCase()+':',VILLAGE='https://admin.wdwave.kr/myon-test/village/',home=new URL('.',document.currentScript.src);
window.MYON_PREFIX=prefix;
const wrap=s=>Object.freeze({getItem:k=>s.getItem(prefix+k),setItem:(k,v)=>s.setItem(prefix+k,String(v)),removeItem:k=>s.removeItem(prefix+k),clear:()=>{for(const k of Object.keys(s))if(k.startsWith(prefix))s.removeItem(k)}});
Object.defineProperty(window,'MYON30Storage',{value:wrap(localStorage)});Object.defineProperty(window,'MYON30Session',{value:wrap(sessionStorage)});
Object.defineProperty(window,'MYON30DB',{value:Object.freeze({open:(n,v)=>indexedDB.open(prefix+n,v),deleteDatabase:n=>indexedDB.deleteDatabase(prefix+n)})});
const inside=u=>u.origin===home.origin&&u.pathname.startsWith(home.pathname),safe=u=>inside(u)||u.href.split('#')[0]===VILLAGE;
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.hasAttribute('download'))return;if(!safe(new URL(a.href,location.href))){e.preventDefault();e.stopImmediatePropagation()}},true);
window.open=u=>{if(u){const v=new URL(u,location.href);if(safe(v))location.href=v.href}return null};
const get=window.fetch.bind(window);window.fetch=(i,o={})=>{const u=new URL(i instanceof Request?i.url:i,location.href),m=String(o.method||(i instanceof Request?i.method:'GET')).toUpperCase();return (inside(u)||['blob:','data:'].includes(u.protocol))&&['GET','HEAD'].includes(m)?get(i,{...o,credentials:'omit'}):Promise.reject(Error('이 집 안의 것만 읽을 수 있어요'))};
})();
