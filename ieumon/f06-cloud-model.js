/* Isolated synthetic notebook data contract.
 * F16-R01 reuse: request ID, same-request PDF binary hash + metadata, reject duplicate,
 * persisted revision; same document bytes & request represented in one immutable JSON object.
 * F24 engine is reused as loaded, never copied into this component or amended. */
(function(root){
"use strict";
const FIXTURE="7e3403c290e91ff465006dd30c16c175cec8b2779dd7f636b1ad58dd6f6d9c5a";
const FILE="TEST_가상진료비영수증.pdf";
const SCENARIOS=Object.freeze({
 "demo-a":{polyp:{text:"오늘 건강검진 받고 대장용종을 떼었어요.",facts:["진료비 발생","수술 시행"],date:"2026-12-29",summary:"가상 검수: 검진 중 용종 제거 및 진료비 발생을 가정"}},
 "demo-b":{plan:{text:"오늘 병원에 가요.",facts:[],date:"",summary:"가상 검수: 진료 예정, 진료 사실 및 비용 미확인"},visit:{text:"가상 통원 진료를 마치고 영수증을 받았어요.",facts:["진료비 발생"],date:"2026-12-29",summary:"가상 검수: 통원 진료비 발생 가정"}}
});
const names={"demo-a":"가상고객 A","demo-b":"가상고객 B"};
const reject=msg=>{throw Error(msg)};
const scopeCheck=s=>{if(!Object.hasOwn(names,s))reject("가상고객 A·B 외 자료 차단");return s};
const only=(o,keys)=>!!o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const at=t=>Number.isSafeInteger(t)&&t>1700000000000&&t<2200000000000;
const copy=x=>JSON.parse(JSON.stringify(x));
const requestId=s=>"F06-R2-"+scopeCheck(s);
async function hash(bytes){return [...new Uint8Array(await crypto.subtle.digest("SHA-256",bytes))].map(x=>x.toString(16).padStart(2,"0")).join("")}
const encode=bytes=>btoa(Array.from(new Uint8Array(bytes),c=>String.fromCharCode(c)).join(""));
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function scenario(scope,key){const group=SCENARIOS[scopeCheck(scope)];if(!Object.hasOwn(group,key))reject("제공된 가상 사례만 입력하세요.");const s=group[key];if(!s)reject("제공된 가상 사례만 입력하세요.");return s}
function source(scope){
 const a=scopeCheck(scope)==="demo-a";
 return {id:scope,name:names[scope],existing:[],contracts:[{id:a?"DEMO-A-01":"DEMO-B-01",insurer:a?"가상보험사 A":"가상보험사 B",product:a?"가상 실손·건강보험":"가상 통원 실손보험",coverage:a?"실손의료비 / 수술비":"실손의료비",status:"가상 유지 계약",terms:a?["가상 약관 A · 지급조건 미검증"]:[],termRefs:[]}]}
}
function preparation(scope,r){
 const sc=scenario(scope,r.scenario);
 if(!r.attachment)return null;
 if(!sc.facts.length)return {status:"진료 사실 확인 필요",date:"",summary:sc.summary,groups:[],missing:["실제 진료 완료 여부","진료일·비용·진료비 세부내역서","계약 및 약관 확인"],submitted:false};
 const p=root.IEF24Prep.prepare(source(scope),sc.facts,{date:sc.date,summary:sc.summary},[],{},true);
 return {status:"담당자 검토 대기",date:p.date,summary:p.summary,groups:p.groups.map(g=>({insurer:g.insurer,candidates:g.items.map(i=>({contractId:i.contractId,type:i.type,status:i.status,termRef:i.evidence?.ref||"원문 약관 미확인",why:i.why})),docs:g.docs,draft:g.draft})),missing:["보험계약 및 실제 약관 원문","사고·진료 사실 및 실제 필요서류","고객 건별 동의·설계사 확인"],submitted:false};
}
function create(scope,key,time=Date.now()){
 scenario(scope,key);
 return {requestId:requestId(scope),scope,scenario:key,createdAt:time,updatedAt:time,attachment:null,prep:null,reply:null};
}
function changeScenario(scope,r,key,time=Date.now()){
 scenario(scope,key);if(!r)return create(scope,key,time);
 if(r.scope!==scope)reject("고객 불일치");
 if(r.scenario===key)reject("동일 요청이 이미 접수되었어요.");
 if(scope!=="demo-b"||r.scenario!=="plan"||key!=="visit")reject("기존 검수 요청은 그대로 유지합니다.");
 const n=copy(r);n.scenario=key;n.updatedAt=time;n.reply=null;n.prep=preparation(scope,n);return n
}
async function attach(scope,r,f,time=Date.now()){
 if(!r||r.scope!==scope)reject("먼저 가상 상담을 접수해 주세요.");
 if(r.attachment)reject("이미 첨부한 가상 PDF입니다.");
 if(!f||f.size<10||f.size>16384)reject("제공된 가상 PDF만 첨부할 수 있습니다.");
 const bytes=await f.arrayBuffer(),sha256=await hash(bytes);
 if(sha256!==FIXTURE||new TextDecoder().decode(bytes.slice(0,5))!=="%PDF-")reject("실제 서류 금지: 기존 가상 영수증 PDF만 허용됩니다.");
 const n=copy(r);n.attachment={name:FILE,sha256,size:bytes.byteLength,pages:1,bytesBase64:encode(bytes),at:time};n.updatedAt=time;n.prep=preparation(scope,n);return n;
}
function reply(scope,r,time=Date.now()){
 if(!r||r.scope!==scope||!r.prep||r.prep.status!=="담당자 검토 대기")reject("청구 준비 내용·진료 사실을 먼저 확인하세요.");
 if(r.reply)reject("이미 담당자 검토 안내가 저장되어 있습니다.");
 const n=copy(r);n.reply={kind:"review-required",at:time};n.updatedAt=time;return n
}
async function validate(scope,r){
 scopeCheck(scope);if(!only(r,["requestId","scope","scenario","createdAt","updatedAt","attachment","prep","reply"])||r.requestId!==requestId(scope)||r.scope!==scope||!at(r.createdAt)||!at(r.updatedAt)||r.updatedAt<r.createdAt)reject("가상 접수 레코드 범위 오류");
 scenario(scope,r.scenario);
 if(r.attachment!==null){
 const a=r.attachment;
 if(!only(a,["name","sha256","size","pages","bytesBase64","at"])||a.name!==FILE||a.sha256!==FIXTURE||a.pages!==1||!at(a.at)||a.at<r.createdAt||a.at>r.updatedAt||typeof a.bytesBase64!=="string"||a.bytesBase64.length>22000||!Number.isInteger(a.size)||a.size<10||a.size>16384||!/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(a.bytesBase64))reject("가상 PDF 메타 검증 실패");
 const b=decode(a.bytesBase64);if(b.byteLength!==a.size||await hash(b)!==FIXTURE)reject("PDF 원본 해시 불일치");
 }
 if(JSON.stringify(r.prep)!==JSON.stringify(preparation(scope,r)))reject("기존 F24 준비 엔진 결과와 일치하지 않습니다.");
 if(r.reply!==null&&(!only(r.reply,["kind","at"])||r.reply.kind!=="review-required"||!at(r.reply.at)||r.reply.at<r.createdAt||r.reply.at>r.updatedAt||r.prep?.status!=="담당자 검토 대기"))reject("담당자 안내 기록 오류");
 return copy(r)
}
root.IEF06Model=Object.freeze({FIXTURE,FILE,SCENARIOS,names,source,requestId,scenario,create,changeScenario,attach,reply,validate,decode,hash,preparation});
})(globalThis);
