"use strict";
/* F31-FIELD01 ①②③④⑦ 계산만 한다. 보험사별 할인 기준이나 수수료 조건은 공식 근거가 없어 넣지 않았고, 모르면 확인 필요로 둔다 */
const F31Field=(()=>{
const T=typeof F31Effect!=="undefined"?F31Effect:require("./effect-time.js");
const H=3600000,D=24*H;
/* ① 만기: 끝나는 시각을 알면 시간 단위로, 모르면 날짜까지만 말한다 */
function due(expiry,time,clock,today){
 if(!T.validDate(expiry))return {level:"unknown",order:3,text:"만기일을 몰라요",todo:"증권에서 만기일과 시각을 확인해 주세요."};
 const n=T.normalize(expiry,time);
 if(n){const left=n.ms-clock;
  if(left<=0)return {level:"over",order:0,ms:n.ms,text:"보장이 끝난 시각이 지났어요",todo:"새 보험 시작을 확인하기 전에는 운전하지 않도록 바로 안내해 주세요."};
  if(left<=D){const h=Math.floor(left/H),m=Math.floor(left%H/60000);return {level:"now",order:1,ms:n.ms,text:"만기까지 "+(h?h+"시간 ":"")+m+"분",todo:"새로 비교하기보다 같은 조건으로 먼저 가입을 마치고, 시작 시각을 만기 시각과 맞춰 주세요."}}
 }
 const days=Math.round((Date.parse(n?n.date:expiry)-Date.parse(today))/D),base={ms:n?n.ms:Date.parse(expiry+"T00:00:00+09:00"),days,noTime:!n};
 const tail=n?"":" 끝나는 시각도 증권에서 확인해 주세요.";
 if(days<0)return {...base,level:"over",order:0,text:"만기 "+-days+"일 지남",todo:"새 보험 시작을 확인하기 전에는 운전하지 않도록 바로 안내해 주세요."};
 if(days<=1)return {...base,level:"now",order:1,text:days?"내일 만기":"오늘 만기",todo:"사진과 본인인증을 먼저 준비하고 같은 조건으로 마무리해 주세요."+tail};
 if(days<=7)return {...base,level:"soon",order:2,text:days+"일 남음",todo:"사진 3장을 받고 실제 견적을 맞춰 주세요."+tail};
 if(days<=30)return {...base,level:"plan",order:4,text:days+"일 남음",todo:"고객님께 만기와 준비할 것을 미리 알려 주세요."+tail};
 return {...base,level:"later",order:5,text:days+"일 남음",todo:"아직 여유가 있어요."+tail};
}
/* ② 예상, 실제, 최종 결제를 섞지 않는다 */
const ok=n=>Number.isSafeInteger(n)&&n>0&&n<=999999999;
function flow(est,act,paid){const s=[["예상 견적",est],["실제 견적",act],["최종 결제",paid]].map(([name,q])=>({name,premium:ok(q?.premium)?q.premium:null,date:q?.date||"",condition:q?.condition||"미확인"})),gap=(a,b)=>a.premium!==null&&b.premium!==null?b.premium-a.premium:null;
 const known=act?.condition==="동일조건"&&est?.condition==="동일조건";return {steps:s,estToAct:gap(s[0],s[1]),actToPaid:gap(s[1],s[2]),same:known}}
function sheet(fields,base){const miss=[];const lines=fields.map(([k,l])=>{const v=String(base?.[k]||"").trim();if(!v)miss.push(l);return l+": "+(v||"확인 필요")});return {lines,miss}}
/* ④ 만 나이. 나이 구간은 보험사마다 달라 이 화면이 정하지 않는다 */
function age(birth,on){if(!T.validDate(birth)||!T.validDate(on)||birth>on)return null;const [y,m,d]=birth.split("-").map(Number),[a,b,c]=on.split("-").map(Number);return a-y-(b<m||b===m&&c<d?1:0)}
function ageCheck(birth,limitText,start,end){const m=/만\s*(\d{2})\s*세/.exec(String(limitText||"")),limit=m?+m[1]:null,at=age(birth,start);if(at===null)return {ok:false,text:"가장 어린 운전자의 생년월일과 보험 시작일을 넣어 주세요."};
 const last=age(birth,end),t="시작일에 만 "+at+"세";if(limit===null)return {ok:false,at,text:t+"예요. 지금 연령 조건을 몰라 비교할 수 없어요."};
 if(at<limit)return {ok:false,bad:true,at,text:t+"라서 만 "+limit+"세 조건에 맞지 않아요. 사고 때 보상이 안 될 수 있으니 조건을 낮춰 주세요."};
 return {ok:true,at,text:t+"라서 만 "+limit+"세 조건에 맞아요."+(at>limit?" 더 높은 연령 조건으로 낮아지는지 보험사에서 확인해 보세요.":"")+(last>at?" 보험기간 중에 만 "+last+"세가 되니 연령 조건을 바꿀 수 있는지도 확인해 주세요.":"")}}
/* 이미 빠진 할인과 나중에 돌려받을 수 있는 금액을 나눈다 */
function money(row,paid,etc){const before=row?.mileageBefore,after=row?.mileageAfter,refund=[row?.refund,...(etc||[]).filter(x=>x.timing==="후환급"&&!["빠짐","해당 없음"].includes(x.state)).map(x=>x.max)].filter(ok);return {fixed:ok(paid?.premium)?paid.premium:null,pre:ok(before)&&ok(after)&&after<=before?before-after:null,maxBack:refund.length?refund.reduce((a,b)=>a+b,0):null}}
/* ⑦ 가입 뒤 할 일 */
function after(rec,next,today){const a=rec?.after||{},out=[],add=(k,name,date,done)=>out.push({k,name,date:T.validDate(date)?date:"",done:!!done,late:!done&&T.validDate(date)&&date<today});
 add("cert","가입증명서와 증권 보관",a.certDate,a.cert);add("match","최종 보험료와 보험기간을 증권과 맞춰 보기",a.matchDate,a.match);add("refund","후환급 특약 신청",a.refundDate,a.refund);add("settle","제휴 수수료 정산 확인",a.settleDate,a.settle);
 if(next?.expiry){const t=new Date(Date.parse(next.expiry)-30*D).toISOString().slice(0,10);out.push({k:"next",name:"다음 만기 안내 ("+next.expiry+" 만기)",date:t,done:false,auto:true,late:false})}return out}
function clean(raw){const r=raw&&typeof raw==="object"?raw:{},p=r.paid||{},n=v=>v===""||v==null?null:ok(Number(v))?Number(v):null,day=v=>T.validDate(v)?v:"",s=(v,l=40)=>typeof v==="string"?v.replace(/[\u0000-\u001f]/g," ").slice(0,l):"";
 return {paid:{premium:n(p.premium),date:day(p.date),why:["미확인","조건을 바꿈","할인이 더해짐","할인이 빠짐","날짜가 바뀌어 다시 계산됨"].includes(p.why)?p.why:"미확인"},birth:day(r.birth),start:day(r.start),etc:(Array.isArray(r.etc)?r.etc:[]).slice(0,8).map(x=>({name:s(x?.name),state:["확인 필요","적용됨","빠짐","해당 없음"].includes(x?.state)?x.state:"확인 필요",timing:["미확인","선할인","후환급"].includes(x?.timing)?x.timing:"미확인",max:n(x?.max)})).filter(x=>x.name),
  route:["미확인","제휴 링크로 들어감","일반 링크로 들어감"].includes(r.route)?r.route:"미확인",after:Object.fromEntries(["cert","match","refund","settle"].flatMap(k=>[[k,r.after?.[k]===true],[k+"Date",day(r.after?.[k+"Date"])]]))}}
/* 갱신 한마디 */
const wantsRenew=q=>{const s=String(q||"").replace(/\s+/g,"");return /(갱신|재가입)(해|하자|시작|진행|준비|도와)|이어서(하|해|진행)|(자동차보험|만기).*(처음부터끝까지|쭉)/.test(s)&&!/(목록|찾아|몇건|갱신후|갱신된)/.test(s)};
const wantsPhoto=q=>/(사진|번호판|계기판).*(준비|바꿔|변환|확인|올려|첨부)|jpg|jpeg|webp/i.test(String(q||""));
/* 제휴 주소는 형식 검사만 통과시키고 글자 하나도 바꾸지 않는다 */
const keepURL=(raw,r)=>{const t=String(raw||"").trim();return r?.ok&&!/[\s\u0000-\u001f\\]/.test(t)?{...r,url:t}:r};
return {due,flow,sheet,age,ageCheck,money,after,clean,wantsRenew,wantsPhoto,keepURL,ok};
})();
if(typeof module!=="undefined")module.exports=F31Field;
