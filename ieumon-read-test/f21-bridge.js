/* F21-3: customer source read-only; PDF new-version storage only in existing private bucket. */
(() => {
'use strict';
const text=(v,n=180)=>String(v??'').trim().slice(0,n);
const money=v=>{if(typeof v==='number')return Number.isSafeInteger(v)&&v>=0?v:null;const s=String(v??'').trim().replace(/,/g,'').replace(/원$/,'').trim();return /^\d+$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null};
function extract(db,id){
 const key=String(id), own=(r)=>String(r.customer_id)===key;
 const c=(db.wd_partners_customers||[]).filter(r=>String(r.id)===key);if(c.length!==1)throw Error('고객 번호를 정확히 확인해 주세요.');
 const contracts=(db.wd_partners_contracts||[]).filter(own).filter(r=>!/해지|실효|만기|소멸|취소/.test(String(r.status??r.data?.status??''))).map(r=>{
  const d=r.data||{},status=text(r.status??d.status,40),valid=/^(정상|정상유지|정상 유지|유지|계약완료|유효)$/.test(status),fee=valid?money(d.fee):null;
  const row={id:String(r.id),label:[text(r.insurer??d.insurer,60),text(r.product??d.product,100)].filter(Boolean).join(' · ')||'상품명 확인 필요',action:'확인 필요',before:fee,after:null,detail:[status||'계약 상태 확인 필요',text(d.pay_period,25),text(d.ins_period,25),text(d.renewal_type,25)].filter(Boolean).join(' · '),source:'기존 계약 '+text(r.id,32),summary:text(d.cov_summary,240)};row.coverage=window.IEF21Coverage?.contractRows(row,d)||[];return row;
 });
 const requests=(db.wd_partners_design_requests||[]).filter(own).map(r=>({id:String(r.id),label:[text(r.date??r.data?.date,24),text(r.ins_type??r.data?.ins_type,30),text(r.data?.company??r.data?.insurer,60),'회차 '+text(r.id,24)].filter(Boolean).join(' · '),coverage:window.IEF21Coverage?.requestRows(r)||[]}));
 return {name:text(c[0].name??c[0].data?.name,60)||'이름 확인 필요',id:key,contracts,requests,historyCount:(db.wd_partners_coverage_history||[]).filter(own).length};
}
let dialog=null,timer=null;
function close(){clearInterval(timer);timer=null;dialog?._unbind?.();dialog?.remove();dialog=null}
function show(payload,verified){
 close();const d=document.createElement('dialog');dialog=d;d.setAttribute('aria-label','고객 맞춤 제안서');d.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:white;z-index:2147483000;overflow:hidden';
 const header=document.createElement('div');header.style.cssText='height:45px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;background:#f1edf8;color:#432e72;font-weight:600';
 const note=document.createElement('span');note.textContent=payload.mode==='live'?'보험 보호영역 · 원본 읽기 전용 · PDF 보관':'F21 가상자료 통합 검수';header.append(note);
 const b=document.createElement('button');b.type='button';b.textContent='닫기 ×';b.style.cssText='border:0;background:#fff;color:#432e72;border-radius:8px;padding:8px 12px;font:inherit';b.onclick=close;header.append(b);
 const frame=document.createElement('iframe');frame.title='고객 맞춤 제안서';frame.src='f21-proposal-test-v03.html?embedded=1';frame.referrerPolicy='no-referrer';frame.style.cssText='width:100%;height:calc(100% - 45px);border:0;display:block';const unbind=bindStorage(frame,payload,verified);
 d.addEventListener('close',unbind);d._unbind=unbind;
 frame.onload=()=>{if(dialog!==d||!verified()){close();return}frame.contentWindow.postMessage({type:'ie-f21-open',payload},location.origin)};d.append(header,frame);document.body.append(d);d.showModal();d.addEventListener('cancel',e=>{e.preventDefault();close()});timer=setInterval(()=>{if(!verified())close()},1000);
}
function bindStorage(frame,payload,verified){
 let chain=Promise.resolve();
 const fn=e=>{
  const d=e.data;if(e.origin!==location.origin||e.source!==frame.contentWindow||d?.type!=='ie-f21-storage'||typeof d.request!=='string'||!verified()||!payload.cloud)return;
  const scope=payload.mode==='live'?'customer-'+payload.source.id: /^[AB]$/.test(d.customer)?'test-'+d.customer:null;
  if(!scope||!['save','list','get'].includes(d.action))return;
  const answer=(ok,result)=>{if(verified()&&frame.isConnected)frame.contentWindow.postMessage({type:'ie-f21-result',request:d.request,ok,result},location.origin)};
  chain=chain.then(async()=>{if(!verified())throw Error('로그인이 종료되었습니다.');return window.IELINK.f21Storage(scope,d.action,d.value)}).then(v=>answer(true,v),e=>answer(false,e.message||'서버 저장 실패'));
 };
 addEventListener('message',fn);return ()=>removeEventListener('message',fn)
}
const session=()=>!!window.IELINK?.has?.()&&!!window.IELINK?.same?.();
async function open({key,C,H,sheet,shut,toast,advisor,origin,confirmed=false}){
 if(!window.IELINK){if(window.IELIVE){toast('연결을 준비하지 못했습니다. 새로고침해 주세요.');return}show({mode:'sample',origin},()=>true);return}
 if(!session()){toast('보험 계정 로그인 후 이용해 주세요.');return}
 if(!confirmed||!key||!C[key]){
  const keys=Object.keys(C);if(key&&C[key]){keys.splice(keys.indexOf(key),1);keys.unshift(key)}const items=keys.map(k=>'<button data-a="f21yes:'+esc(k)+'" style="min-height:44px">'+esc(C[k].n)+'님</button>').join('');
  sheet('<h2>제안서를 만들 고객 확인</h2><p>고객을 직접 선택해야 원본을 불러옵니다.</p><div class="ft">'+items+'</div><div class="ac"><button data-a="shut">닫기</button></div>');return;
 }
 const id=H.idOf(key);if(!id){toast('고객 번호를 확인해 주세요.');return}
 try{await H.need?.(id);if(!session()||!H.has?.(id))throw Error('가입보험 원본 읽기가 확인되지 않았습니다.');const result=extract(H.db,id);if(!session())throw Error('보험 계정 연결이 종료되었습니다.');shut();show({mode:'live',origin,source:result,advisor,cloud:!!window.IELINK.f21Storage},session)}catch(e){toast(e.message||'자료를 읽을 수 없습니다.')}
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
addEventListener('ielink-out',close);addEventListener('pagehide',close);
window.IEF21=Object.freeze({open,extract,money,close,bindStorage,showSample:(origin,pick)=>window.IELIVE?undefined:show({mode:'sample',origin,pick},()=>true)});
})();
