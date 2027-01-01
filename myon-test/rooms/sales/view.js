// 견본 창: 분양관과 관리실이 함께 쓴다. 나가면 견본에서 적은 것을 지운다.
(()=>{'use strict';const P='MYON:SALES:SAMPLE:',el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const wipe=async()=>{for(const s of [localStorage,sessionStorage])for(const k of Object.keys(s))if(k.startsWith(P))s.removeItem(k);try{for(const d of await indexedDB.databases())if(d.name?.startsWith(P))indexedDB.deleteDatabase(d.name)}catch{}};
let box,from;const shut=()=>{if(!box)return;box.remove();box=null;wipe();from?.focus?.({preventScroll:true})};
addEventListener('message',e=>{if(e.origin===location.origin&&(e.data==='sales:out'||/^myon:(return_village|exit)$/.test(e.data?.type)))shut()});
addEventListener('pagehide',()=>{if(box)wipe()});
window.SalesView={wipe,open:async({app,name='',pic='flower',title})=>{from=document.activeElement;await wipe();sessionStorage.setItem('MYON:SALES:NAME',JSON.stringify({name,pic}));
 box=el('dialog','view '+app);const bar=el('div','view-bar'),t=el('b'),x=el('button','btn line','나가기'),f=el('iframe');t.textContent=title+' 견본';bar.append(t,el('span','','여기서 적은 것은 나가면 지워져요'),x);x.type='button';x.onclick=shut;f.title=title+' 견본';f.src='sample.html?app='+app;box.append(bar,f);box.addEventListener('cancel',e=>{e.preventDefault();shut()});document.body.append(box);box.showModal();
 /* 울타리를 못 쓰는 브라우저에서 다른 곳으로 나가면 바로 닫는다 */
 f.onload=()=>{try{if(!/\/rooms\/(sales\/sample\.html|church\/|grace-member\/|grace\/)/.test(f.contentWindow.location.pathname))shut()}catch{shut()}}}};wipe()})();
