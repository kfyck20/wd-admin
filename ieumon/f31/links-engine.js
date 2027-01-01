"use strict";
/* F31-3: Public outbound navigation only. No external fetch, form submission,
   authentication or customer data. Premium examples are fictional. */
const F31Links=(()=>{
const portals={damoa:"https://www.e-insmarket.or.kr/aimt/aimtRealIntro.knia",damoaHome:"https://www.e-insmarket.or.kr/",oneclick:"https://1click.direct/"};
const insurers=[
{id:"samsung",name:"삼성화재",url:"https://direct.samsungfire.com/"},
{id:"db",name:"DB손해보험",url:"https://www.directdb.co.kr/at/prd/atarc/step1/formStepPreView.do"},
{id:"hyundai",name:"현대해상",url:"https://direct.hi.co.kr/service.do?m=8c94703cc5"},
{id:"kb",name:"KB손해보험",url:"https://direct.kbinsure.co.kr/home/app/views/ws/car/individual/DS03_CAR_INDV_IS001M_static.html"},
{id:"meritz",name:"메리츠화재",url:"https://store.meritzfire.com/DAP1607MB000006/southeaster.do"},
{id:"axa",name:"AXA손해보험",url:"https://www.axa.co.kr/cms/product/car/cyms020101/cyms0201011/CMKPDM01M01_CMS001.html"}
];
const conditions=["미확인","동일조건","조건 다름"];
const partners=["미확인","제휴 확인(가상)","비제휴 확인(가상)"];
const MAX=999999999;
function amount(value){if(value===null||value===undefined||String(value).trim()==="")return null;const s=String(value);if(!/^\d+$/.test(s))throw Error("보험료는 원 단위 숫자로 입력해 주세요.");const n=Number(s);if(!Number.isSafeInteger(n)||n<=0||n>MAX)throw Error("보험료는 1원 이상 999,999,999원 이하로 입력해 주세요.");return n;}
function dateOK(s){return typeof s==="string"&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s+"T00:00:00Z"))&&new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;}
const emptyQuote=()=>({premium:null,date:"",condition:"미확인",basis:"미확인"});
const emptyRow=()=>({estimate:emptyQuote(),actual:emptyQuote(),mileageBefore:null,mileageAfter:null,refund:null,partner:"미확인"});
function normalizeQuote(q){
const premium=amount(q.premium),date=q.date||"",condition=conditions.includes(q.condition)?q.condition:"미확인",basis=["미확인","선할인 전","선할인 후","후환급 전 납입액"].includes(q.basis)?q.basis:"미확인";
if(premium!==null&&!dateOK(date))throw Error("입력 금액에는 확인일을 지정해 주세요.");
return{premium,date:premium===null?"":date,condition:premium===null?"미확인":condition,basis:premium===null?"미확인":basis};
}
function normalizeRow(raw,baselineComplete){
const estimate=normalizeQuote(raw.estimate),actual=normalizeQuote(raw.actual);
if(!baselineComplete&&(estimate.condition==="동일조건"||actual.condition==="동일조건"))throw Error("기존 14개 조건이 미확인이라 동일조건 확정이 불가합니다.");
const mileageBefore=amount(raw.mileageBefore),mileageAfter=amount(raw.mileageAfter),refund=amount(raw.refund);
if(mileageAfter!==null&&(mileageBefore===null||mileageAfter>mileageBefore))throw Error("선할인 후 보험료는 선할인 전 금액 이하이며 두 금액 모두 필요합니다.");
if(refund!==null&&(actual.premium===null||refund>actual.premium))throw Error("후환급 예상액은 실제견적 예시 납입액 이하로 입력하세요.");
if(mileageAfter!==null&&actual.premium!==null&&actual.basis==="선할인 후"&&mileageAfter!==actual.premium)throw Error("선할인 후 금액과 실제견적 예시 금액이 다릅니다.");
return{estimate,actual,mileageBefore,mileageAfter,refund,partner:partners.includes(raw.partner)?raw.partner:"미확인"};
}
function ranking(rows,kind,basis,baselineComplete){
if(!baselineComplete||basis==="미확인")return [];
return insurers.map(co=>({co,...rows[co.id]?.[kind]})).filter(x=>x.premium!=null&&x.condition==="동일조건"&&x.basis===basis&&dateOK(x.date)).sort((a,b)=>a.premium-b.premium||a.co.name.localeCompare(b.co.name,"ko"));
}
function fixture(contract){
const rows=Object.fromEntries(insurers.map(i=>[i.id,emptyRow()]));
if(contract.id==="a101"){
const quote=(premium,condition="동일조건",basis="후환급 전 납입액")=>({premium,date:"2026-12-29",condition,basis});
rows.samsung={...emptyRow(),estimate:quote(865000),actual:quote(850000),refund:65000};
rows.db={...emptyRow(),estimate:quote(826000),actual:quote(810000),refund:55000};
rows.hyundai={...emptyRow(),estimate:quote(795000,"조건 다름"),actual:quote(780000,"조건 다름")};
rows.kb={...emptyRow(),estimate:quote(842000,"미확인")};
}
return rows;
}
/* URL entered by the user is not a credential and must never be persisted. 
   Syntax check only, never an ownership or partnership verification. Allow only 
   the listed insurer host or 1click.direct, without credentials or auth fragments. */
function linkCheck(raw,id){
if(typeof raw!=="string"||!raw.trim()||raw.length>1800)return {ok:false,reason:"직접 확인한 링크를 넣어 주세요."};
try{const u=new URL(raw.trim()),co=insurers.find(x=>x.id===id);
const host=co?new URL(co.url).hostname:"";
if(u.protocol!=="https:"||u.username||u.password||u.port||u.hash||!(u.hostname===host||u.hostname==="1click.direct"||u.hostname==="www.1click.direct"))return{ok:false,reason:"선택 보험사 또는 원클릭의 HTTPS 주소만 허용합니다."};
if(/\/((?:login|logout|signup|auth|certification|reset|password)(?:\/|$))/i.test(u.pathname)||[...u.searchParams.keys()].some(k=>/(?:password|passwd|otp|session|token|secret|access_key|authorization|authcode|cert|resident|jumin|phone|mobile|customer|name|email|vehicle|car_number)/i.test(k)))return{ok:false,reason:"인증·개인정보가 포함된 주소는 사용할 수 없습니다."};
if(u.href===co?.url||u.href===portals.oneclick||u.pathname==="/")return{ok:false,reason:"일반 주소는 귀속 링크로 분류할 수 없습니다."};
return{ok:true,url:u.href};
}catch{return{ok:false,reason:"올바른 HTTPS 주소를 넣어 주세요."};}
}
return{portals,insurers,conditions,partners,emptyRow,normalizeRow,ranking,fixture,linkCheck,amount,dateOK};
})();
if(typeof module!=="undefined")module.exports=F31Links;
