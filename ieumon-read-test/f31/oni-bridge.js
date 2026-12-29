"use strict";
/* Stable, read-only F31 TEST contract. Host owns authentication and scope; this is not authorization. */
const F31OniBridge=(()=>{
 const O=typeof F31Oni!=="undefined"?F31Oni:require("./oni-engine.js");
 const T=typeof F31Effect!=="undefined"?F31Effect:require("./effect-time.js");
 const VERSION="f31.oni.read.v1",OPS=["renew","compare","discount","guide","status"];
 const routes={renew:"renew",compare:"compare",links:"links",workflow:"workflow"};
 const fail=(status,message)=>({version:VERSION,mode:"TEST",status,readOnly:true,message,result:null});
 function execute(req,host){
  if(!req||typeof req!=="object"||Array.isArray(req)||Object.keys(req).some(k=>!["version","operation","text","choiceKey"].includes(k))||req.version!==VERSION||req.operation!=="prepare")return fail("INVALID_REQUEST","지원하는 조회/준비 요청 형식이 아닙니다.");
  if(typeof req.text!=="string"||!req.text.trim()||req.text.length>240)return fail("INVALID_REQUEST","요청 문장을 1~240자로 입력하세요.");
  if(!host||host.mode!=="TEST"||!Array.isArray(host.allowedKeys)||!Array.isArray(host.contracts)||!T.validDate(host.baseDate)||!Number.isFinite(host.clock)||!host.records||typeof host.compareFor!=="function"||typeof host.linksFor!=="function")return fail("CONTEXT_REQUIRED","가상 TEST의 승인 범위와 저장 자료가 필요합니다.");
  const scope=new Set(host.allowedKeys),contracts=host.contracts.filter(c=>scope.has(c.key));
  if(contracts.some(c=>!/^T-C\d+\/a\d+$/.test(c.key)||!/^가상 고객 [A-Z]$/.test(c.customer)||c.key!==c.customerId+"/"+c.id)||new Set(contracts.map(c=>c.key)).size!==contracts.length)return fail("CONTEXT_REQUIRED","실제 고객 자료 또는 중복 계약은 이 TEST에서 사용하지 않습니다.");
  if(!contracts.length)return fail("NO_DATA","조회 가능한 가상 계약이 없습니다.");
  const keys=new Set(contracts.map(c=>c.key)),records=Object.fromEntries(contracts.map(c=>[c.key,host.records[c.key]||{}]));
  const scopedFn=fn=>c=>{if(!keys.has(c.key))throw Error("scope");const v=fn(c);if(!v)throw Error("missing");return v;};
  const ctx={contracts,records,compareFor:scopedFn(host.compareFor),linksFor:scopedFn(host.linksFor),active:keys.has(host.active)?host.active:null,activeQuote:host.activeQuote,baseDate:host.baseDate,clock:host.clock};
  const intents=O.intents(req.text);
  try{
   let result=O.answer(req.text,ctx);
   if(req.choiceKey!==undefined){
    if(typeof req.choiceKey!=="string"||!keys.has(req.choiceKey)||!result.choices.some(c=>c.key===req.choiceKey))return fail("INVALID_CHOICE","이번 요청에 표시된 허용 차량만 선택할 수 있습니다.");
    result=O.answer(req.text,ctx,req.choiceKey);
   }
   if(result.choices.some(c=>!keys.has(c.key))||result.actions.some(a=>!routes[a.view]||a.key!==null&&!keys.has(a.key)))return fail("CONTEXT_REQUIRED","화면 이동 범위를 확인할 수 없습니다.");
   const status=intents.includes("blocked")?"BLOCKED":intents.includes("unknown")?"UNSUPPORTED":result.choices.length?"NEEDS_CHOICE":result.title.includes("찾지 못")?"NOT_FOUND":"OK";
   return {version:VERSION,mode:"TEST",status,readOnly:true,intents:intents.filter(i=>OPS.includes(i)),result};
  }catch{return fail("DATA_UNAVAILABLE","저장된 가상 자료를 확인할 수 없습니다. 추정하거나 다른 고객으로 대체하지 않습니다.");}
 }
 return Object.freeze({version:VERSION,execute});
})();
if(typeof module!=="undefined")module.exports=F31OniBridge;
