"use strict";
/* F31-5 offline Korean intent router. It reads existing TEST records only. */
const F31Oni=(()=>{
const T=typeof F31Effect!=="undefined"?F31Effect:require("./effect-time.js");
const C=typeof F31Compare!=="undefined"?F31Compare:require("./compare-engine.js");
const L=typeof F31Links!=="undefined"?F31Links:require("./links-engine.js");
const W=typeof F31Workflow!=="undefined"?F31Workflow:require("./workflow-engine.js");
const norm=s=>String(s||"").normalize("NFC").toLowerCase().replace(/\s+/g,"");
const won=n=>Number.isSafeInteger(n)?n.toLocaleString("ko-KR")+"원":"미확인";
const label=c=>c.customer+" · "+c.vehicle;
const btn=(text,view,key,extra={})=>({text,view,key,...extra});
const nextMonth=d=>{const t=new Date(d+"T00:00:00Z");t.setUTCDate(1);t.setUTCMonth(t.getUTCMonth()+1);return t.toISOString().slice(0,7)};
const delta=(a,b)=>Math.round((Date.parse(a+"T00:00:00Z")-Date.parse(b+"T00:00:00Z"))/86400000);
function intents(q){
 const s=norm(q);
 // Do not infer a customer's action from a status question. Never execute external actions.
 if(/(비밀번호|인증번호|인증코드|주민등록번호|카드번호|대리로그인|자동로그인|자동인증|고객db|운영본|공용db|권한변경|삭제해|삭제하|외부발송해|자동계약|자동결제|자동청약|결제해|청약해|계약해|가입해|가입시켜|전송해|발송해|보내줘|보내주세요|송금해|정산확정해|저장해|변경해)/.test(s)&&!(/(보낼|발송할|전송할).*(초안|준비|문구)/.test(s)&&!/(자동|결제해|청약해|계약해|가입해|비밀번호|인증번호|삭제해)/.test(s)))return ["blocked"];
 const out=[];
 if(/(만기|갱신)/.test(s)&&!(/(가입상태|가입완료됐|가입완료되었)/.test(s)&&!/고객찾|고객목록|만기고객/.test(s)))out.push("renew");
 if(/(동일조건|같은조건|기존보험.*비교|보장.*비교|비교설계|비교견적|견적비교|보험료비교)/.test(s))out.push("compare");
 if(/(할인|특약|마일리지|블랙박스|커넥티드|안전운전|첨단안전)/.test(s)&&!/(할인전후|할인전후보험료)/.test(s))out.push("discount");
 if(/(카톡|톡준비|고객안내|안내문|안내초안|원클릭|제휴링크|보험다모아|다이렉트링크|보낼톡)/.test(s))out.push("guide");
 if(/(가입상태|가입완료|가입됐|가입됬|가입되었|가입됐는지|가입여부|청약상태|청약.*확인|증권|효력|보장개시|정산|광고비)/.test(s)&&!(/만기고객.*가입완료/.test(s)))out.push("status");
 return out.length?out:["unknown"];
}
function resolve(q,contracts,active,forced){
 if(forced&&contracts.some(c=>c.key===forced))return {key:forced};
 const s=norm(q);
 // Exact contract/vehicle first; a customer may own more than one vehicle.
 const precise=contracts.filter(c=>[c.key,c.id,c.vehicle].some(v=>norm(v)&&s.includes(norm(v))));
 if(precise.length)return precise.length===1?{key:precise[0].key}:{choices:precise};
 const named=contracts.filter(c=>{const letter=String(c.customer).match(/고객\s+([A-Z])$/)?.[1]?.toLowerCase();return s.includes(norm(c.customer))||s.includes(norm(c.customerId))||(letter&&(s.includes("고객"+letter)||s.includes(letter+"고객")));});
 if(named.length)return named.length===1?{key:named[0].key}:{choices:named};
 // Only an unqualified "이 고객" or a command with no explicit customer identifier may use active context.
 const suspicious=/(?:고객|차량)\s*[:：]\s*\S+|[가-힣]{2,4}\s*(?:고객님|님)(?=\s|$)|[가-힣]{2,4}\s+고객\s*(?:의|을|를|비교|가입|할인|안내)/.test(q.replace(/(?:온이야|대표님|가상 고객|이 고객|선택 고객|현재 고객|해당 고객|기존 고객|현재 계약|차량 정보)/g,""));
 if(suspicious||/고객\s*[A-Za-z](?![A-Za-z])|(?:T-C|a10)\d+/i.test(q))return {missing:true};
 if(contracts.some(c=>c.key===active))return {key:active};
 return {choices:contracts};
}
function workflow(c,r,clock){try{const w=W.sanitize(r?.workflow),a=W.assess(c,w,clock),f=W.followup(c,r,clock);return{w,a,f}}catch{return{w:W.blank(),a:null,f:null}}}
function answer(query,ctx,forced){
 const text=String(query||"").trim().slice(0,240),kinds=intents(text),{contracts,records,compareFor,linksFor,active,baseDate,clock=Date.now()}=ctx;
 const result={title:"",sections:[],actions:[],choices:[],context:""};
 const section=(title,lines)=>result.sections.push({title,lines});
 if(kinds[0]==="blocked"){result.title="자동 실행하지 않습니다.";section("안전 제한",["온이는 TEST 조회와 안내 초안만 준비합니다. 계약·청약·결제·로그인·인증·외부발송·저장·권한 변경은 실행하지 않습니다."]);return result;}
 if(kinds[0]==="unknown"){result.title="업무를 선택해 주세요.";section("지원 업무",["이번 달/다음 달 만기 고객, 동일조건 비교, 할인특약 점검, 고객 안내 초안, 가입상태 확인을 말해 주세요."]);return result;}
 const isRenew=kinds.includes("renew"),others=kinds.filter(x=>x!=="renew");
 if(isRenew){
 const s=norm(text),next=/차년도|새증권|갱신후|갱신된/.test(s),period=/다음달|익월/.test(s)?"다음 달":/임박|7일이내|일주일/.test(s)?"만기 임박":/경과|지난|지났/.test(s)?"만기 경과":/미확인|누락/.test(s)?"만기 미확인":/전체|모두|차년도/.test(s)?"전체":"이번 달";
 const explicit=contracts.filter(c=>[c.key,c.id,c.vehicle,c.customer,c.customerId].some(v=>norm(v)&&s.includes(norm(v)))||new RegExp("고객"+(c.customer.match(/고객\s+([A-Z])$/)?.[1]||"∅").toLowerCase()).test(s));
 if(!explicit.length&&resolve(text,contracts,active,forced).missing){result.title="고객을 찾지 못했습니다.";section("고객 확인",["가상 고객명 또는 계약 ID를 확인해 주세요. 다른 고객 자료로 대체하지 않습니다."]);return result;}
 const rows=(explicit.length?explicit:contracts).map(c=>{const r=records[c.key]||{},f=workflow(c,r,clock).f;return {c,r,f,expiry:f?.expiry||T.expiryDate(c.expiry,r.end),source:f?"새 증권":"기존 계약"};}).filter(x=>!next||x.f).filter(x=>{const d=x.expiry,valid=L.dateOK(d);return period==="전체"||period==="이번 달"&&valid&&d.startsWith(baseDate.slice(0,7))||period==="다음 달"&&valid&&d.startsWith(nextMonth(baseDate))||period==="만기 임박"&&valid&&delta(d,baseDate)>=0&&delta(d,baseDate)<=7&&(x.f||x.r.stage!=="가입 완료")||period==="만기 경과"&&valid&&d<baseDate&&(x.f||x.r.stage!=="가입 완료")||period==="만기 미확인"&&!valid;}).sort((a,b)=>(a.expiry||"9999").localeCompare(b.expiry||"9999"));
 result.title=(next?"차년도 ":"")+period+" 만기 "+rows.length+"건";
 section("기준일 "+baseDate+" · 새 증권 확인 건은 새 만기일 기준",rows.length?rows.map(x=>label(x.c)+" · "+(x.expiry||"날짜 미확인")+" · "+x.source+" · "+(x.f?"차년도 연결":x.r.stage||"미확인")+(x.f?.sourceTime==="24:00"?" · 증권 "+x.f.sourceExpiry+" 24:00 → 익일 00:00":x.r.end==="24:00"?" · 원문 "+x.c.expiry+" 24:00 → 익일 00:00":"")):["조건에 맞는 가상 계약이 없습니다."]);
 for(const x of rows)result.actions.push(btn(label(x.c)+" 열기",x.f?"workflow":"renew",x.c.key));
 result.actions.push(btn("만기관리 전체 보기","renew",null,{period:next?"전체":period}));if(!others.length)return result;
 }
 const selected=resolve(text,contracts,active,forced);
 if(selected.missing){result.title="고객을 찾지 못했습니다.";section("고객 확인",["가상 고객명 또는 계약 ID를 확인해 주세요. 다른 고객 자료로 대체하지 않습니다."]);return result;}
 if(selected.choices){result.title="어떤 차량의 계약인가요?";result.choices=selected.choices.map(c=>({key:c.key,text:label(c)+" · "+c.id}));return result;}
 const c=contracts.find(x=>x.key===selected.key),r=records[c.key]||{},wf=workflow(c,r,clock),comp=compareFor(c),links=linksFor(c),q=comp.quotes.find(q=>q.id===(/조건변경|변경견적/.test(norm(text))?"q2":/조건미확인|예상견적/.test(norm(text))?"q3":kinds.includes("compare")?"q1":c.key===active&&ctx.activeQuote?ctx.activeQuote:"q1"))||comp.quotes[0],cr=C.compare(comp.base,q.conditions),p=C.price(c.fee,q,cr);
 result.context=label(c)+" · "+c.id;result.title=result.title?result.title+" · 선택 계약 점검":"선택 계약 업무 준비";
 if(kinds.includes("compare")){
 const ranking=C.ranking(comp.quotes,comp.base);const lines=["기존 보험료 "+won(c.fee),"동일조건 후보 "+q.insurer+" · "+q.kind+" "+won(q.stale?null:q.premium),"조건 "+cr.same+"개 일치 / "+cr.diff+"개 변경 / "+cr.missing+"개 미확인"];
 if(p.comparable)lines.push("동일조건 가상 금액 차이 "+won(Math.abs(p.delta))+(p.delta>0?" 낮음":p.delta<0?" 높음":" 동일"));else lines.push("보장 차이·미확인 또는 재견적 필요로 절감액 확정 불가.");
 for(const x of ranking)lines.push(x.kind+" 동일조건 순위: "+(x.quotes.map(v=>v.insurer+" "+won(v.premium)).join(" / ")||"없음"));
 const altered=comp.quotes.find(v=>v.id==="q2");if(altered){const d=C.compare(comp.base,altered.conditions);lines.push("조건변경 견적 "+won(altered.stale?null:altered.premium)+" · 변경 "+d.diff+"개 · 미확인 "+d.missing+"개 (동일조건 순위 제외 시 이유 확인).");}
 section("기존 보험과 비교설계",lines);result.actions.push(btn("14개 조건 비교 열기","compare",c.key,{quote:q.id}));
 }
 if(kinds.includes("discount")){
 const d=C.discounts(q.discounts);section("할인특약 확인 · "+q.name,d.map(x=>x.label+" · "+x.status+" · "+x.detail));result.actions.push(btn("할인특약 점검 열기","compare",c.key,{quote:q.id,discount:true}));
 }
 if(kinds.includes("guide")){
 let co=L.insurers.find(x=>norm(text).includes(norm(x.name)));if(!co&&wf.w.quote)co=L.insurers.find(x=>x.id===wf.w.insurer);
 if(!co){const ranked=L.ranking(links,"actual","후환급 전 납입액",C.compare(comp.base,comp.base).matched);co=ranked[0]?.co;}
 if(!co)co=L.insurers.find(x=>W.candidate(links[x.id],x.id))||L.insurers[0];
 const row=links[co.id]||L.emptyRow(),same=wf.w.insurer===co.id?wf.w:W.blank(),candidate=W.candidate(row,co.id);
 section("고객 안내 초안 · "+co.name,[...(wf.f&&wf.a?.proofOK&&wf.w.completed?["이미 가입 완료된 계약의 과거 견적 참고 초안입니다. 재가입 안내로 사용하지 마세요. 차년도 만기 "+wf.f.expiry+" "+wf.f.time]:[]),wf.w.quote&&wf.w.insurer===co.id?"저장된 수기 선택 견적을 사용합니다.":candidate?"보험사 실제견적 가상 예시 · 초안 후보일 뿐이며 추천·고객 선택은 미확인.":"실제견적 예시 미확인 · 보험료 확정 금지.",W.message(c,co,row,same,co.url),"제휴 귀속 "+row.partner+" · 일반 공식 링크만 포함. 실제 발송하지 않음."]);
 // Opening different insurer must not reset a saved workflow. Links view prepares the alternate quote.
 const other=wf.w.quote&&wf.w.insurer!==co.id;
 result.actions.push(btn(other?"선택 보험사의 견적 확인":"가입·고객 안내 열기",other?"links":"workflow",c.key,{insurer:co.id}));result.actions.push(btn("외부견적·제휴 확인","links",c.key,{insurer:co.id}));
 }
 if(kinds.includes("status")){
 const {w,a,f}=wf,strict=!!(a?.proofOK&&w.completed&&f),legacy=r.stage==="가입 완료"&&!strict;
 const stage=strict?"가입 완료 (가상 확인)":legacy?"기존 만기관리 완료 표기 · 4차 증빙 재확인":a?.stage||"확인 필요";
 const lines=["가입 상태: "+stage,"고객 선택 "+(a?.customerOK?"확인":"미확인")+" · 본인 청약·결제 "+(a?.prepOK?"확인":"미확인"),"증권·효력 "+(strict?"확인":"미확인")+" · 차년도 "+(f?f.expiry+" "+f.time:"미연결"),"고객 보험료 "+won(w.quote?.premium)+" · 광고비 예정 "+won(w.planned)+" · 실제 정산 "+(a?.paidOK&&strict?won(w.actualAd):"미확정")];
 if(a?.boundary){const n=T.boundaryText(a.boundary.end,a.boundary.start,a.expiry);if(n)lines.push("효력 경계: "+n);}
 if(a?.issues.length)lines.push("남은 확인: "+a.issues.join(" / "));
 section("가입·증권·정산·후속 상태",lines);result.actions.push(btn("가입·정산·후속관리 열기","workflow",c.key));
 }
 return result;
}
return {intents,resolve,answer,delta};
})();
if(typeof module!=="undefined")module.exports=F31Oni;
