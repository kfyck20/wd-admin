"use strict";
/* F31-2: exact condition comparison, not an insurer pricing or eligibility engine.
 * All tariff inputs are hypothetical fixtures; no external requests. */
const F31Compare=(()=>{
const fields=[
["model","차량 모델·연식"],["use","차량 용도"],["drivers","운전자 범위"],["age","최저 운전자 연령"],
["bodily1","대인배상Ⅰ"],["bodily2","대인배상Ⅱ"],["property","대물배상"],
["injury","자기신체사고/자동차상해"],["uninsured","무보험차상해"],["ownDamage","자기차량손해"],
["deductible","자기부담금"],["roadside","긴급출동"],["extras","추가특약"],["ev","전기차 전용 보장"]];
const discountTypes=[["blackbox","블랙박스"],["mileage","마일리지"],["connected","커넥티드카"],["safe","안전운전점수"],["adas","첨단안전장치"],["ev","전기차 관련 할인"]];
const unknown=v=>typeof v!=="string"||v.trim()==="";
const norm=v=>unknown(v)?null:v.normalize("NFC").trim().replace(/\s+/g," ");
function compare(a,b){let same=0,diff=0,missing=0;const rows=fields.map(([key,label])=>{const left=norm(a?.[key]),right=norm(b?.[key]),status=left===null||right===null?"확인 필요":left===right?"동일":"조건 다름";if(status==="동일")same++;else if(status==="조건 다름")diff++;else missing++;return{key,label,left,right,status};});return{same,diff,missing,rows,matched:diff===0&&missing===0};}
const moneyValid=n=>typeof n==="number"&&Number.isSafeInteger(n)&&n>0;
function price(oldFee,quote,result){const valid=moneyValid(oldFee)&&moneyValid(quote?.premium)&&!quote?.stale;return{valid,delta:valid?oldFee-quote.premium:null,comparable:valid&&result.matched};}
function discounts(items){return discountTypes.map(([key,label])=>{const x=items?.[key]||{},eligibility=x.eligibility||"미확인",applied=x.applied||"미확인",proof=x.proof||"미확인",timing=x.timing||"미확인";let status="확인 필요",detail="대상 여부 확인 필요";
if(eligibility==="비대상"){status=applied==="적용"?"조건 확인":"해당 없음";detail=applied==="적용"?"비대상인데 적용 표기됨 · 확인 필요":"가상 대상 기준상 비대상";}
else if(eligibility==="대상"){if(applied==="미적용"){status="누락 후보";detail="대상으로 체크했지만 견적에 미적용";}else if(applied==="적용"){if(proof==="확인"&&timing!=="미확인"){status="확인 완료";detail=timing==="후환급"?"후환급 · 지급액 미확정":"선할인 · 가상 견적에 반영";}else {status="확인 필요";detail=proof==="확인"?"선할인/후환급 방식 확인 필요":"증빙 확인 필요";}}else detail="견적 적용 여부 확인 필요";}
return{key,label,eligibility,applied,proof,timing,status,detail};});}
function ranking(quotes,base){return ["실제견적 예시","예상견적 예시"].map(kind=>({kind,quotes:quotes.filter(q=>q.kind===kind&&!q.stale&&moneyValid(q.premium)&&compare(base,q.conditions).matched).slice().sort((a,b)=>a.premium-b.premium)}));}
const template={model:"TEST 승용차 · 2024",use:"개인용",drivers:"부부 한정",age:"만 30세 이상",bodily1:"가입",bodily2:"무한",property:"10억원",injury:"자동차상해 3억/5천만원",uninsured:"5억원",ownDamage:"가입",deductible:"손해액 20% · 20~50만원",roadside:"60km",extras:"법률비용 지원 (가상)",ev:"해당 없음"};
const baselines={
"a101":{...template,model:"TEST 전기차 · 2024",drivers:"본인 한정",ev:"배터리 신품가액 보상 (가상)"},
"a102":{...template,model:"TEST 승용차 B · 2022"},
"a103":{...template,model:"TEST 승용차 C · 2020",age:"만 26세 이상",drivers:"가족 한정"},
"a104":{...template,model:"TEST 업무용 D · 2023",use:"업무용(개인)",drivers:"지정 1인",extras:"없음"},
"a105":{...template,model:"TEST 승용차 E · 2023",drivers:"",age:"",injury:"",deductible:""},
"a106":{...template,model:"TEST 승용차 F · 2025",drivers:"누구나",age:"만 26세 이상"},
"a107":{model:"TEST 승용차 G · 연식 미확인",use:"개인용"}
};
const copy=x=>JSON.parse(JSON.stringify(x));
const fixtureDiscount=(contract,index)=>{
 const ev=contract.id==="a101", all={
 blackbox:{eligibility:"대상",applied:"적용",proof:"확인",timing:"선할인"},
 mileage:{eligibility:"대상",applied:index===0?"미적용":"적용",proof:index===0?"미확인":"확인",timing:"후환급"},
 connected:{eligibility:ev?"대상":"미확인",applied:ev?"미적용":"미확인",proof:"미확인",timing:"선할인"},
 safe:{eligibility:"미확인",applied:"미확인",proof:"미확인",timing:"미확인"},
 adas:{eligibility:"대상",applied:"적용",proof:"미확인",timing:"선할인"},
 ev:{eligibility:ev?"대상":"비대상",applied:ev?"미적용":"미적용",proof:"미확인",timing:ev?"선할인":"미확인"}};
 if(index===2)all.blackbox={eligibility:"대상",applied:"미확인",proof:"미확인",timing:"미확인"};return all;};
const rateFixtures={a101:[830000,765000,810000],a102:[700000,626000,690000],a103:[590000,540000,575000],a104:[650000,600000,635000],a105:[740000,680000,710000],a106:[795000,730000,780000],a107:[null,null,null]};
function initial(contract){const b=copy(baselines[contract.id]||{}),fees=rateFixtures[contract.id]||[null,null,null];const lower={...b,property:"5억원",roadside:"10km"};const uncertain={...b,uninsured:"",deductible:""};return{base:b,quotes:[
{id:"q1",insurer:"가상 보험사 H",name:"동일조건 견적",kind:"실제견적 예시",premium:fees[0],conditions:copy(b),discounts:fixtureDiscount(contract,0),stale:false},
{id:"q2",insurer:"가상 보험사 H",name:"조건변경 견적",kind:"실제견적 예시",premium:fees[1],conditions:lower,discounts:fixtureDiscount(contract,1),stale:false},
{id:"q3",insurer:"가상 보험사 I",name:"조건 미확인 견적",kind:"예상견적 예시",premium:fees[2],conditions:uncertain,discounts:fixtureDiscount(contract,2),stale:false}
]};}
return{fields,discountTypes,compare,price,discounts,ranking,initial,moneyValid,copy};
})();
if(typeof module!=="undefined")module.exports=F31Compare;
