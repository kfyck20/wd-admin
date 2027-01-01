/* Existing customer and claim guide connection. Actual customer drafts stay in memory. */
(()=>{
'use strict';
let dialog=null,timer=null,next='';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const session=()=>!!window.IELINK?.has?.()&&!!window.IELINK?.same?.();
function close(){clearInterval(timer);dialog?._unbind?.();dialog?.remove();dialog=null}
function show(payload,verified,openGuide){
 close();
 const d=document.createElement('dialog');dialog=d;d.setAttribute('aria-label','온이 보험금 청구 준비');d.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;background:white;z-index:2147483000;overflow:hidden';
 const h=document.createElement('div');h.style.cssText='display:flex;height:46px;padding:0 12px;align-items:center;justify-content:space-between;background:#f2edf8;color:#473269;font-weight:700';
 const label=document.createElement('span');label.textContent=payload.mode==='live'?'보험 보호영역 · 원본 읽기 전용':'F24 · N27 가상 고객 TEST';h.append(label);
 const b=document.createElement('button');b.textContent='닫기 ×';b.style.cssText='border:0;background:white;color:#432e72;border-radius:8px;padding:8px';b.onclick=close;h.append(b);
 const f=document.createElement('iframe');f.title='보험금 청구 준비·진행관리';f.src='f24-claim-test.html?embedded=1&v=20261229-04-R2';f.referrerPolicy='no-referrer';f.style.cssText='height:calc(100% - 46px);width:100%;border:0;display:block';
 const storage=e=>{if(e.origin!==location.origin||e.source!==f.contentWindow||!verified()||dialog!==d||payload.mode!=='sample'||!payload.cloud)return;const m=e.data;if(m?.type!=='ie-f24-storage'||!/^demo-[ab]$/.test(m.scope)||!['read','save'].includes(m.action)||typeof m.request!=='string'||m.request.length>80)return;
  const reply=(result,error)=>{if(dialog===d&&verified())f.contentWindow.postMessage({type:'ie-f24-storage-result',request:m.request,result,error},location.origin)};
  Promise.resolve(window.IELINK.f24Storage(m.scope,m.action,m.value)).then(r=>reply(r),err=>reply(null,err.message||'보험 전용 저장소 연결 실패'))};
 addEventListener('message',storage);
 const onmsg=e=>{if(e.origin!==location.origin||e.source!==f.contentWindow||!verified()||dialog!==d)return;if(e.data?.type==='ie-f24-guide'&&(['hcg','hmb','hcalc','hlk'].includes(e.data.action)||(e.data.action==='claimnew'&&payload.mode==='live'))){close();openGuide?.(e.data.action)}};
 addEventListener('message',onmsg);d._unbind=()=>{removeEventListener('message',onmsg);removeEventListener('message',storage)}
 f.onload=()=>{if(dialog!==d||!verified()){close();return}f.contentWindow.postMessage({type:'ie-f24-open',payload},location.origin)};
 d.append(h,f);document.body.append(d);d.showModal();d.addEventListener('cancel',e=>{e.preventDefault();close()});timer=setInterval(()=>{if(!verified())close()},1000);
}
async function open({key,C,H,sheet,shut,toast,guide,car,query='',confirmed=false,sample=false}){
 if(window.IELIVE&&(sample||!window.IELINK)){if(sample&&window.IEPRACTICE)window.IEPRACTICE('f24');else toast('연결을 준비하지 못했습니다. 새로고침해 주세요.');return}
 if(sample||window.IELINK?.qa||!window.IELINK){const pick=next;next='';/* 다른 방에서 넘어온 가상 건은 서버에 두지 않고 이 브라우저에서만 다룬다 */const cloud=!pick&&session()&&!!window.IELINK.f24Storage;if(window.IELINK?.qa&&!cloud&&!pick){toast('대표님 보험 계정 로그인 후 검수해 주세요.');return}shut();show({mode:'sample',car,cloud,pick},cloud?session:()=>true,guide);return}
 if(!session()){toast('보험 계정에 로그인해 주세요.');return}
 if(!confirmed||!key||!C[key]){
  const keys=Object.keys(C);const named=keys.filter(k=>C[k]?.n&&query.includes(C[k].n));
  const prioritized=named.length?named:key&&C[key]?[key]:keys;
  const items=prioritized.map(k=>'<button type="button" data-a="f24yes:'+esc(k)+'" style="min-height:44px">'+esc(C[k].n)+'님</button>').join('');
  sheet('<h2>온이가 청구 준비할 고객을 확인해요</h2><p>고객을 직접 확인해야 가입보험과 약관 원본을 읽습니다.</p><div class="ft">'+items+'</div><div class="ac"><button data-a="f24sample">'+(window.IELIVE?'연습 화면에서 해 보기 ↗':'가상 고객으로 연습')+'</button><button data-a="shut">닫기</button></div>');return
 }
 const id=H.idOf(key);if(!id){toast('고객 식별번호 확인이 필요합니다.');return}
 try{await H.need?.(id);if(!session()||!H.has?.(id))throw Error('고객 가입보험 원본 조회를 확인하지 못했습니다.');
 const source=window.IEF24Core.extract(H.db,id);if(!session())throw Error('보험 계정 연결이 종료되었습니다.');
 shut();show({mode:'live',source,car},session,a=>guide?.(a,key))}catch(e){toast(e.message||'고객 원본을 확인하지 못했습니다.')}
}
addEventListener('ielink-out',close);addEventListener('pagehide',close);
window.IEF24=Object.freeze({open,close,pick:id=>{next=String(id||'')},match:q=>window.IEF24Core.match(q)});
})();
