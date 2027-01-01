/* F24 / N27 – isolated workflow, no network or customer writes. */
(function (root) {
'use strict';
const trim=(x,n=240)=>String(x??'').trim().slice(0,n);
const types=[['실손',/실손|실비/],['진단비',/진단비|진단금/],['수술비',/수술비|수술급여/],['입원비',/입원비|입원일당|입원급여/],['간병비',/간병|간호간병/]];
const statuses=['준비 중','고객 동의 대기','전송 대기','접수 확인','추가서류','심사 중','지급·부지급 확인'];
const routes={'silson':'실손24 · 고객 최종 전송','direct':'보험사 직접 접수','transfer':'보험사 간 실손 서류 접수대행'};
function candidates(source){
 return (source.contracts||[]).flatMap(c=>{
  const tags=types.filter(([,r])=>r.test(c.coverage||'')).map(([k])=>k);
  return (tags.length?tags:['확인 필요']).map(t=>({contractId:c.id,insurer:c.insurer||'보험사 확인 필요',product:c.product||'상품명 확인 필요',type:t,coverage:c.coverage||'원본 보장정보 없음',status:c.status||'계약상태 확인 필요',term:c.terms||[],source:'계약 '+c.id}));
 });
}
function extract(db,id){
 const own=r=>String(r.customer_id)===String(id), list=(db.wd_partners_customers||[]).filter(r=>String(r.id)===String(id));
 if(list.length!==1)throw Error('고객 원본을 명확하게 확인하지 못했습니다.');
 const links=(db.wd_partners_terms_links||[]).filter(own);
 const catalog=db.wd_partners_terms_catalog||[];
 const contracts=(db.wd_partners_contracts||[]).filter(own).map(r=>{
  const d=r.data||{};
  return {id:trim(r.id,60),insurer:trim(r.insurer??d.insurer,80),product:trim(r.product??d.product,120),status:trim(r.status??d.status,50),coverage:trim(d.cov_summary??r.cov_summary,1200),terms:links.filter(l=>String(l.contract_id)===String(r.id)).map(l=>{const t=catalog.find(x=>String(x.digest)===String(l.digest));return trim(t?.title??t?.name??t?.data?.title??('약관 연결 '+trim(l.digest,16)),100)}),termRefs:links.filter(l=>String(l.contract_id)===String(r.id)&&l.linked===true).map(l=>{const t=catalog.find(x=>String(x.digest)===String(l.digest));if(!t||!t.insurer||String(t.insurer)!==String(r.insurer??d.insurer))return null;return {linked:true,digest:trim(l.digest,100),title:trim(t.title??t.name??t.data?.title??t.product??'연결 약관',150),edition:trim(t.edition,80),fileId:/^[-\w]{10,150}$/.test(t.file_id||'')?t.file_id:''}}).filter(Boolean)};
 });
 const existing=(db.wd_partners_claim_records||[]).filter(own).map(r=>({insurer:trim(r.ins_company??r.data?.ins_company,80),date:trim(r.date??r.data?.date,10),status:trim(r.status,50),type:trim(r.claim_type,60)}));
 return {id:String(id),name:trim(list[0].name??list[0].data?.name,80),contracts,existing};
}
const key=(customer,date,insurer)=>JSON.stringify([String(customer),date,insurer.replace(/\s+/g,'')]);
function newCase(source,date,insurer,items,route,prior=[]){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||isNaN(Date.parse(date)))throw Error('사고·진료일을 정확히 입력하세요.');
 if(new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date)throw Error('유효한 날짜를 입력하세요.');
 if(!items.length||!routes[route]||!insurer||insurer==='보험사 확인 필요')throw Error('보험사, 담보 후보, 접수 경로를 선택하세요.');
 if(items.some(x=>x.insurer!==insurer))throw Error('보험사별로 청구를 준비하세요.');
 if(route!=='direct'&&items.some(x=>x.type!=='실손'))throw Error('실손 경로에는 실손 후보만 선택하세요.');
 const k=key(source.id,date,insurer);
 if(prior.some(c=>c.key===k))throw Error('같은 고객·진료일·보험사 청구가 이미 있습니다. 기존 건을 확인하세요.');
 if((source.existing||[]).some(r=>r.insurer.replace(/\s+/g,'')===insurer.replace(/\s+/g,'')&&(!r.date||r.date===date)))throw Error('기존 청구 기록과 중복 가능성이 있어 새 건 준비를 중단했습니다. 기존 청구실에서 확인하세요.');
 return {id:globalThis.crypto.randomUUID(),key:k,customerId:source.id,date,insurer,items:structuredClone(items),route,status:statuses[0],consent:null,review:false,receipt:null,request:null,result:null,history:[{status:statuses[0],at:new Date().toISOString()}]};
}
function transition(current,action,detail={}){
 const c=structuredClone(current), note=trim(detail.ref,140), fail=m=>{throw Error(m)}, status=c.status;
 const evid=()=>{if(!note||note.length<3)fail('증빙 참조 또는 확인 메모를 입력하세요. 인증번호·의료정보는 입력하지 마세요.')};
 if(action==='review'){
  if(status!==statuses[0])fail('준비 중 상태에서만 검토할 수 있습니다.');
  if(!detail.confirm)fail('설계사가 원본·약관·필요서류를 확인해야 합니다.');
  c.review=true;c.status=statuses[1];
 }else if(action==='consent'){
  if(status!==statuses[1])fail('건별 고객 동의 대기 상태가 아닙니다.');
  if(!detail.confirm)fail('이 청구 건의 동의 및 접수 방식 확인이 필요합니다.');
  evid();c.consent={caseId:c.id,route:c.route,reference:note,at:new Date().toISOString()};c.status=statuses[2];
 }else if(action==='receipt'){
  if(status!==statuses[2]||!c.review||c.consent?.caseId!==c.id||c.consent?.route!==c.route)fail('청구 건별 검토·동의 확인이 필요합니다.');
  if(!detail.confirm)fail('실제 접수 증빙을 확인한 뒤 표시해야 합니다.');
  evid();c.receipt={reference:note,at:new Date().toISOString()};c.status=statuses[3];
 }else if(action==='additional'){
  if(!c.receipt||![statuses[3],statuses[5]].includes(status))fail('접수 후 추가서류 요청 정보가 필요합니다.');
  evid();c.request=note;c.status=statuses[4];
 }else if(action==='reviewing'){
  if(!c.receipt||![statuses[3],statuses[4]].includes(status))fail('접수 확인 후 심사 상태를 표시하세요.');
  if(!detail.confirm)fail('보험사 진행상태 또는 추가서류 전달 증빙을 확인하세요.');
  evid();c.status=statuses[5];
 }else if(action==='result'){
  if(!c.receipt||![statuses[3],statuses[5]].includes(status))fail('접수·심사 확인이 필요합니다.');
  if(!detail.confirm||!['지급','부지급'].includes(detail.result))fail('보험사 확정 결과를 확인하세요.');
  evid();c.result={kind:detail.result,reference:note};c.status=statuses[6];
 }else fail('지원하지 않는 처리입니다.');
 c.history.push({status:c.status,at:new Date().toISOString(),reference:note||undefined});return c;
}
const match=q=>/(보험금|실손|실비|진단비|수술비|입원비|간병비)/.test(q)&&/청구|보험금.*찾|받을.*보험금/.test(q)&&/준비|찾|확인|정리|도와|해.?줘|청구해|청구하/.test(q);
const api={types,statuses,routes,candidates,extract,newCase,transition,match,key};
if(typeof module!=='undefined')module.exports=api;else root.IEF24Core=Object.freeze(api);
})(globalThis);
