"use strict";
/* F31-4: deterministic TEST workflow. No outbound API, no real customer data. */
const F31Workflow=(()=>{
const T=typeof F31Effect!=="undefined"?F31Effect:require("./effect-time.js");
const L=typeof F31Links!=="undefined"?F31Links:require("./links-engine.js");
const fields=["customerReviewed","conditionsReviewed","customerDecision","selfApplication","selfPayment","policyReceived","policyMatched","effectConfirmed","partnerVerified","payoutTerms","statementChecked","receiptChecked"];
const dates=["oldEnd","startDate","startTime","expiryDate","expiryTime","paidDate"];
const statuses=["미확인","일반 다이렉트","제휴 링크(가상 확인)"];
const blank=()=>({...Object.fromEntries(fields.map(k=>[k,false])),...Object.fromEntries(dates.map(k=>[k,""])),insurer:"samsung",quote:null,linkType:"미확인",planned:null,actualAd:null,completed:false});
const dateOK=T.validDate,timeOK=T.validTime,ms=T.ms;
function amt(v){if(v==null||String(v).trim()==="")return null;if(!/^\d+$/.test(String(v))||!Number.isSafeInteger(Number(v))||Number(v)>999999999)throw Error("광고비는 0~999,999,999원 정수로 입력하세요.");return Number(v);}
function candidate(row,id){
const a=row?.actual,co=L.insurers.find(i=>i.id===id);
if(!co||!a||!Number.isSafeInteger(a.premium)||a.premium<=0||a.premium>999999999||!dateOK(a.date)||!["동일조건","조건 다름"].includes(a.condition)||!["선할인 전","선할인 후","후환급 전 납입액"].includes(a.basis))return null;
return {insurer:id,premium:a.premium,date:a.date,condition:a.condition,basis:a.basis,refund:Number.isSafeInteger(row.refund)&&row.refund>=0&&row.refund<=a.premium?row.refund:null};
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function choose(w,id,q){if(!q||q.insurer!==id)throw Error("확인일·조건·보험료 기준이 있는 실제견적 예시만 선택할 수 있습니다.");if(w.quote&&same(w.quote,q))return {...w,insurer:id};return {...blank(),insurer:id,quote:{...q}};}
function sanitize(raw){
const b=blank();if(!raw||typeof raw!=="object")return b;
for(const k of fields)b[k]=raw[k]===true;
for(const k of dates)b[k]=typeof raw[k]==="string"?raw[k]:"";
b.insurer=L.insurers.some(c=>c.id===raw.insurer)?raw.insurer:"samsung";
if(raw.quote&&raw.quote.insurer===b.insurer)b.quote=candidate({actual:raw.quote,refund:raw.quote.refund},b.insurer);
b.linkType=statuses.includes(raw.linkType)?raw.linkType:"미확인";
b.planned=amt(raw.planned);b.actualAd=amt(raw.actualAd);b.completed=raw.completed===true;return b;
}
function assess(c,w,clock=Date.now()){
const q=w.quote,quoteOK=!!q&&q.insurer===w.insurer&&!!candidate({actual:q,refund:q.refund},w.insurer);
const customerOK=quoteOK&&w.customerReviewed&&w.conditionsReviewed&&w.customerDecision;
const prepOK=customerOK&&w.selfApplication&&w.selfPayment;
const boundary=T.continuity(c.expiry,w.oldEnd,w.startDate,w.startTime),old=boundary.end?.ms??NaN,start=boundary.start?.ms??NaN,expiry=T.normalize(w.expiryDate,w.expiryTime),end=expiry?.ms??NaN;
const timeOK2=boundary.ok;
const termOK=Number.isFinite(start)&&Number.isFinite(end)&&end>start;
const effective=Number.isFinite(start)&&start<=clock;
const proofOK=prepOK&&w.policyReceived&&w.policyMatched&&w.effectConfirmed&&timeOK2&&termOK&&effective;
const eligible=w.linkType==="제휴 링크(가상 확인)"&&w.partnerVerified&&w.payoutTerms;
const paidDate=ms(w.paidDate,"00:00");
const paidOK=proofOK&&eligible&&w.statementChecked&&w.receiptChecked&&w.actualAd!==null&&Number.isFinite(paidDate)&&paidDate<=clock&&paidDate>=ms(boundary.start?.date,"00:00");
const issues=[];
if(!quoteOK)issues.push("실제견적 선택·수기 확인");
if(!customerOK)issues.push("고객 조건·선택 최종 확인");
if(!prepOK)issues.push("본인 청약·결제 사실 확인");
if(!timeOK2)issues.push(!Number.isFinite(old)||!Number.isFinite(start)?"기존 종료·새 개시 시각 확인":start>old?"효력 공백 — 가입 완료 불가":"중복 기간 — 종료·개시 재확인");
if(!termOK)issues.push("증권의 새 만기일·시각 확인");
if(!effective)issues.push("보장 개시 전 또는 유효기간 미확인");
if(!w.policyReceived||!w.policyMatched||!w.effectConfirmed)issues.push("증권 수신·내용·효력 확인");
if(w.actualAd!==null&&!paidOK)issues.push("실제 광고비 확정 보류 — 귀속·지급조건·명세·입금 증빙 확인");
return {quoteOK,customerOK,prepOK,proofOK,eligible,paidOK,issues,boundary,expiry,stage:proofOK?"가입 완료":prepOK?"증권·효력 확인 대기":customerOK?"본인 청약 준비":quoteOK?"고객 최종 확인 대기":"견적 확인 대기"};
}
function persist(c,r,raw,clock=Date.now()){
const w=sanitize(raw);
for(const k of ["oldEnd","startTime","expiryTime"])if(w[k]&&!timeOK(w[k]))throw Error("시각 입력 확인: HH:MM 또는 24:00만 허용합니다.");
for(const k of ["startDate","expiryDate","paidDate"])if(w[k]&&!dateOK(w[k]))throw Error("날짜 입력 확인: 실제 달력 날짜를 입력하세요.");
const a=assess(c,w,clock),was=r.workflow?.completed===true;
if(w.actualAd!==null&&!a.paidOK)throw Error("실제 광고비는 가입 완료·제휴 귀속·지급조건·정산명세·입금 확인 및 유효한 정산일이 모두 필요합니다. 미확정 금액은 예정액에 기록하세요.");
const next={...r,workflow:{...w,completed:a.proofOK}};
if(a.proofOK)Object.assign(next,{stage:"가입 완료",end:w.oldEnd,newDate:w.startDate,newTime:w.startTime,policy:true,confirmed:true});
else if(was)Object.assign(next,{stage:"설계 완료",policy:false,confirmed:false});
else if(r.stage!=="가입 완료"&&a.quoteOK)next.stage="설계 완료";
return next;
}
function followup(c,r,clock=Date.now()){
let w;try{w=sanitize(r?.workflow)}catch{return null;}
const a=assess(c,w,clock),end=T.normalize(c.expiry,r?.end),begin=T.normalize(r?.newDate,r?.newTime);
if(!w.completed||r.stage!=="가입 완료"||!r.policy||!r.confirmed||!a.proofOK||!end||!begin||end.ms!==a.boundary.end.ms||begin.ms!==a.boundary.start.ms||!a.expiry)return null;
return {key:c.key,customer:c.customer,vehicle:c.vehicle,insurer:w.insurer,expiry:a.expiry.date,time:a.expiry.time,premium:w.quote.premium,sourceExpiry:w.expiryDate,sourceTime:w.expiryTime};
}
function message(c,co,row,w,url){
const q=w.quote&&w.quote.insurer===co.id?w.quote:null,a=q||candidate(row,co.id),estimate=row?.estimate?.premium;
const fmt=n=>n.toLocaleString("ko-KR")+"원";
let s="[가상 TEST · 발송 금지]\n"+c.customer+"님, 자동차보험 만기가 "+(c.expiry||"확인 필요")+"입니다. "+co.name+" 비교 결과를 안내드립니다.\n";
if(Number.isSafeInteger(estimate)&&estimate>0)s+="보험다모아 예상 보험료 "+fmt(estimate)+" (가상·확정 아님, "+(row.estimate.date||"확인일 미확인")+" · "+row.estimate.condition+" · "+row.estimate.basis+")\n";
if(a)s+="보험사 실제견적 예시 "+fmt(a.premium)+" · "+a.condition+" · "+a.basis+" ("+a.date+" 확인"+(q?", 수기 선택":" 대기")+").\n";
else s+="보험사 실제견적 예시 미확인 — 최종 보험료는 확인 후 안내드립니다.\n";
if(a&&a.refund!=null)s+="마일리지 예상 후환급 "+fmt(a.refund)+" (확정·차감 아님).\n";
s+="보장과 할인조건을 함께 확인하시고, 가입 여부는 고객님이 결정하시면 됩니다. 청약·결제는 고객님 본인이 진행해 주세요. 증권 수신 후 보장 개시를 다시 확인하겠습니다.";
if(url)s+="\n"+url;
return s;
}
return {blank,fields,dates,statuses,sanitize,candidate,same,choose,assess,persist,followup,message,amt,ms};
})();
if(typeof module!=="undefined")module.exports=F31Workflow;
