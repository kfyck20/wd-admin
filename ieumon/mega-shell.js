/* 메가종합금융 방을 서버 연결 없이 보여 주는 시안용 틀. 탭 세 개와 하는 일은 mega-room-ui-approved.js의 enterMain과 같다.
   나만의 업무실도 시안에서는 가상 저장으로 열린다. */
(()=>{'use strict';
const base=window.WDMegaRoom,$=s=>document.querySelector(s);let host=null,frame=null,legacy=false;
const css=document.createElement('style');css.textContent=`
.r-mega>.body:has(.mega-uni[data-v=role]){display:flex;flex-direction:column;min-height:0;overflow:hidden!important}
.r-mega>.body:has(.mega-uni[data-v=role]) #mega-room-root{display:flex;flex-direction:column;flex:1;min-height:0}
.r-mega>.body:has(.mega-uni[data-v=role]) #mega-room-root+details{display:none}
.mega-uni[data-v=role]{display:flex;flex-direction:column;flex:1;min-height:0}
.mega-uni nav{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}
.mega-uni nav button{font:inherit;font-size:15px;font-weight:650;min-height:42px;padding:7px 15px;border:1px solid var(--u-line);border-radius:10px;background:#fff;color:var(--u-navy);cursor:pointer}
.mega-uni nav button[aria-pressed=true]{background:var(--u-navy);border-color:var(--u-navy);color:#fff}
.mega-uni iframe{display:block;width:100%;flex:1;min-height:420px;border:0;background:var(--u-bg)}.mega-uni [hidden]{display:none!important}
@media(max-width:820px){#win .r-mega>.body:has(.mega-uni[data-v=role]){padding-bottom:0!important}.mega-uni nav{flex-wrap:nowrap}.mega-uni nav button{flex:1;padding:7px 4px;font-size:14px}}`;document.head.append(css);
/* 예전 방은 지점장과 총무 둘만 있던 화면이라 두 분의 기록만 보여 준다 */
const f=MegaFake.for('owner',['owner']),two=x=>['owner','guest'].includes(x),old=async(a,d)=>{const v=await f(a,d);return v.requests?{...v,requests:v.requests.filter(r=>two(r.requester)),messages:v.messages.filter(m=>two(m.sender))}:v};
const show=v=>{host.dataset.v=v;legacy=v==='legacy';host.querySelector('[data-p=role]').style.display=legacy?'none':'contents';const p=host.querySelector('[data-p=legacy]');p.hidden=!legacy;host.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));if(legacy)base.mount(p,old,{main:true});else base.leave()};
function make(){host=document.createElement('section');host.className='mega-uni';host.innerHTML='<nav aria-label="메가종합금융 업무공간"><button type="button" data-v="role">협업실</button><button type="button" data-v="legacy">기존 요청·회신</button><button type="button" data-o>내 온이 열기</button></nav><div data-p="role"><iframe title="메가종합금융 협업실 · 역할별 온이" src="mega-design.html?v=10'+(document.body.classList.contains('role-fc')?(document.body.classList.contains('role-fc')?'&as=fc':'')+'&role=hyungmin':'')+'"></iframe></div><div data-p="legacy" hidden></div>';frame=host.querySelector('iframe');
 host.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v)show(b.dataset.v);else{show('role');frame.contentWindow?.postMessage({type:'mega-qa4-host-oni'},location.origin)}}}
window.WDMegaRoom=Object.freeze({...base,leave(){base.leave()},
 preserveRender(win,html){const old=win.querySelector('.w.r-mega'),root=old?.querySelector('#mega-room-root');if(!host?.isConnected||host.parentElement!==root)return false;const t=document.createElement('template');t.innerHTML=html;const h=t.content.querySelector('.w.r-mega .wb'),o=old.querySelector('.wb');if(!h||!o)return false;o.replaceWith(h);return true},
 scan(){const r=$('#mega-room-root');if(!r){if(host){base.leave();host=frame=null}return}if(host&&host.parentElement===r)return;make();r.append(host);show('role')}});
document.addEventListener('click',e=>{const b=e.target.closest('#dt [data-role]');if(b)frame?.contentWindow?.postMessage({type:'mega-design-role',role:b.dataset.role==='fc'?'hyungmin':'owner'},location.origin)});
/* 나만의 업무실: 창이 열려 있는 동안만 가상 저장을 이어 준다 */
const KEY='ieumon-private-design',rows=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||[]}catch{return []}},wait=()=>new Promise(r=>setTimeout(r,700));
const fake={has:()=>true,privateRoomCall:async(a,d)=>{await wait();const l=rows();if(a==='list')return l;const row={kind:d.kind,body:d.body,updated_at:new Date().toISOString()};sessionStorage.setItem(KEY,JSON.stringify([...l.filter(x=>x.kind!==d.kind),row]));return row}};
document.addEventListener('click',e=>{if(window.IELINK||!e.target.closest('[data-a=privateRoom]'))return;window.IELINK=fake;const t=setInterval(()=>{if(!$('#ie-private-room')){clearInterval(t);if(window.IELINK===fake)delete window.IELINK}},400)},true);
})();
