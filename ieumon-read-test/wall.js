/* 본진(admin.wdwave.kr)에 올리는 판에서만 쓰는 벽. 가장 먼저 실행한다.
   같은 주소를 쓰는 운영본의 로그인, 저장값, 쿠키, 서비스워커에 닿지 않게 한다.
   - localStorage: 이음온 것(ieumon:)만 진짜 자리에 두고 나머지는 열려 있는 동안만 기억한다
   - sessionStorage: 열려 있는 동안만 기억한다
   - indexedDB, BroadcastChannel: 이름 앞에 ieumon-test: 를 붙여 따로 쓴다
   - 쿠키, 서비스워커, 캐시, 공용 일꾼은 쓰지 못한다
   안쪽 틀과 새 창에도 같은 벽을 먼저 세운다. 바깥 서버로 나가는 길은 index.html의 보안 줄이 막는다. */
(function WALL(){
'use strict';
const W=window,D=document;if(W.__ieWall)return;
const NS='ieumon:',NB='ieumon-test:',KIT='<script>('+WALL+')()</scr'+'ipt>';
const fix=(o,k,v)=>Object.defineProperty(o,k,{value:v,configurable:true,writable:false,enumerable:true});
const up=(()=>{for(const w of [W.parent,W.opener])try{if(w&&w!==W&&w.__ieWall)return w.__ieWall}catch{}return null})();
/* 저장 칸: 진짜 저장소와 같은 모양 */
const box=real=>{const m=new Map,mine=k=>real&&k.startsWith(NS),keys=()=>{const a=[...m.keys()];if(real)for(let i=0;i<real.length;i++){const k=real.key(i);if(k.startsWith(NS))a.push(k)}return a};
 const api={getItem(k){k=String(k);return mine(k)?real.getItem(k):m.has(k)?m.get(k):null},setItem(k,v){k=String(k);v=String(v);mine(k)?real.setItem(k,v):m.set(k,v)},removeItem(k){k=String(k);mine(k)?real.removeItem(k):m.delete(k)},clear(){for(const k of keys())api.removeItem(k)},key:i=>keys()[i]??null};
 return new Proxy(api,{get:(t,k)=>k==='length'?keys().length:k in t||typeof k==='symbol'?t[k]:t.getItem(k)??undefined,set:(t,k,v)=>(t.setItem(k,v),true),has:(t,k)=>k in t||t.getItem(k)!==null,deleteProperty:(t,k)=>(t.removeItem(k),true),ownKeys:()=>keys(),getOwnPropertyDescriptor:(t,k)=>{const v=typeof k==='string'?t.getItem(k):null;return v===null?undefined:{value:v,writable:true,enumerable:true,configurable:true}}})};
let ls=up?.ls,ss=up?.ss;
if(!ls){let r=null;try{r=W.localStorage}catch{}ls=box(r);ss=box(null)}
fix(W,'localStorage',ls);fix(W,'sessionStorage',ss);
Object.defineProperty(W,'__ieWall',{value:{ls,ss}});
let db=null;try{db=W.indexedDB}catch{}
if(db)fix(W,'indexedDB',{open:(n,...v)=>db.open(NB+n,...v),deleteDatabase:n=>db.deleteDatabase(NB+n),cmp:(a,b)=>db.cmp(a,b),databases:async()=>(await db.databases()).filter(x=>x.name.startsWith(NB)).map(x=>({...x,name:x.name.slice(NB.length)}))});
const BC=W.BroadcastChannel;if(BC)fix(W,'BroadcastChannel',class extends BC{constructor(n){super(NB+n)}});
Object.defineProperty(W.Document.prototype,'cookie',{get:()=>'',set(){},configurable:false});
for(const k of ['caches','cookieStore','SharedWorker'])if(k in W)try{fix(W,k,undefined)}catch{}
delete W.Navigator.prototype.serviceWorker;delete W.Navigator.prototype.locks;
/* 나를 연 창(본진)과의 끈을 끊는다 */
try{if(W.top===W&&!up&&W.opener)W.opener=null}catch{}
/* 안쪽 틀: 따로 가둔 틀(allow-same-origin 없음)은 원래 저장소에 닿지 못하므로 그대로 둔다 */
const F=W.HTMLIFrameElement.prototype,sd=Object.getOwnPropertyDescriptor(F,'srcdoc'),SA=W.Element.prototype.setAttribute;
const wrap=(f,h)=>{h=String(h);const s=f.getAttribute('sandbox');if(s!==null&&!s.includes('allow-same-origin'))return h;return /<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,x=>x+KIT):/^\s*<!doctype[^>]*>/i.test(h)?h.replace(/^\s*<!doctype[^>]*>/i,x=>x+KIT):KIT+h};
Object.defineProperty(F,'srcdoc',{...sd,set(h){sd.set.call(this,wrap(this,h))}});
W.Element.prototype.setAttribute=function(k,v){return SA.call(this,k,this instanceof W.HTMLIFrameElement&&String(k).toLowerCase()==='srcdoc'?wrap(this,v):v)};
/* 주소 없는 빈 틀: 누가 손대기 전에 벽부터 세운다 */
const put=w=>{try{if(w&&!w.__ieWall&&/^about:(blank|srcdoc)$/.test(w.location.href))w.Function('('+WALL+')()')()}catch{}return w};
/* 승인된 본진 원본 TALK 프레임만 초기 빈 문서에 TEST 저장소를 주입하지 않는다.
   원본 업무센터가 자체 로그인·서버 역할 검사를 하며 TEST와 다른 창의 벽은 그대로다. */
const originalTalk=f=>f.ownerDocument===D&&W.location.origin==='https://admin.wdwave.kr'&&
  f.getAttribute('src')==='/wd-work-center.html?view=talk&from=wdhq&v=shared1'&&
  f.parentElement?.id==='wdhq-talk-panel'&&f.parentElement?.parentElement?.id==='ie6-work-dock'&&
  f.parentElement.parentElement.getAttribute('aria-label')==='업무센터 TALK'&&
  !!W.IELINK?.workTalkIdentity?.();
for(const [k,q] of [['contentWindow',x=>x],['contentDocument',x=>x?.defaultView]]){const g=Object.getOwnPropertyDescriptor(F,k);Object.defineProperty(F,k,{...g,get(){const v=g.get.call(this);if(!originalTalk(this))put(q(v));return v}})}
new W.MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1)for(const f of n.tagName==='IFRAME'?[n]:n.querySelectorAll('iframe'))f.contentWindow}).observe(D,{childList:true,subtree:true});
/* 빈 새 창 */
const wo=W.open;W.open=function(u,...r){const w=wo.call(W,u,...r);try{if(w&&/^(about:blank)?$/.test(String(u||'')))w.Function('('+WALL+')()')()}catch{}return w};
})();
