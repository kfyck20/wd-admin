/* 날짜별 보장분석(N03): 4차 이력 원본을 읽어 이전과 현재를 나란히 보여 준다. 계산은 원본이 하고, 여기서는 등록·확정·저장을 하지 않는다 */
"use strict";
(()=>{const $=id=>document.getElementById(id),box=document.createElement("section");box.id="dates";
box.innerHTML='<h2>날짜별 보장분석</h2><p class="muted" id="dSum" role="status"></p><div class="grid"><label>이전 분석<select id="dA"></select></label><label>현재 분석<select id="dB"></select></label></div><div id="dOut"></div>';
$("history").closest("section").before(box);
const won=x=>x==null?"확인 필요":Number(x).toLocaleString("ko-KR")+"원",day=s=>s.replaceAll("-",".");
const gap=(d,ok)=>d==null?"차이 확인 필요":d===0?"같음":(ok?"":"확인된 것만 ")+(d>0?"+":"-")+Math.abs(d).toLocaleString("ko-KR")+"원";
const LAB={state:"계약 상태",paymentState:"납입 상태",renewal:"갱신",kind:"종류",validThrough:"보장 끝",effectiveFrom:"시작"},VAL={active:"유지 중",lapsed:"실효","not-effective":"시작 전",cancelled:"해지",expired:"만기",paying:"납입 중","paid-up":"납입 완료",renewing:"갱신",renewable:"갱신","non-renewing":"비갱신",unknown:"확인 필요"},val=x=>VAL[x]||(x??"확인 필요");
let turn=0,L=null;
const name=v=>day(v.reportDate)+(v.revision>1?" ("+v.revision+"번째 고침)":"")+(v.status==="confirmed"?"":" · 확정 전")+(v.reportDate>L.base?" · 이후 자료":"");
async function load(){const me=++turn,c=$("customer").value;$("dOut").textContent="";const [r,base]=await Promise.all([N04.api("dates?customer="+c),N04.api("context?customer="+c)]);if(me!==turn)return;L=r;L.base=base.base.reportDate;const o=r.versions.map(v=>"<option value=\""+esc(v.id)+"\">"+esc(name(v))+"</option>").join("");$("dA").innerHTML=o;$("dB").innerHTML=o;
 /* 비교에 쓰는 확정 분석을 현재로 둔다. 오늘보다 뒤 날짜는 고르지 않는다 */
 const n=r.versions.length,cur=base.base.baseAnalysisId,at=r.versions.findIndex(v=>v.id===cur),wait=r.versions.filter(v=>v.status!=="confirmed").length;$("dB").value=cur;$("dA").value=(r.versions.slice(at+1).find(v=>v.status==="confirmed")||r.versions[at+1]||r.versions[at]).id;
 $("dSum").textContent="고객 "+c+" 분석 "+n+"건. 지금 쓰는 확정 분석은 "+day(L.base)+"입니다."+(wait?" 확정 전 자료 "+wait+"건은 따로 표시했어요.":"");show()}
async function show(){const me=turn,a=$("dA").value,b=$("dB").value,out=$("dOut");
 const ix=id=>L.versions.findIndex(v=>v.id===id);if(a===b){out.innerHTML='<p class="notice">'+(ix(b)<L.versions.length-1||ix(b)<0?"서로 다른 날짜를 골라 주세요.":"비교할 이전 분석이 아직 없어요.")+'</p>';return}if(ix(a)<ix(b)){out.innerHTML='<p class="notice">이전 분석에는 더 오래된 날짜를 골라 주세요.</p>';return}
 let r;try{r=await N04.api("dates-compare?customer="+$("customer").value+"&a="+encodeURIComponent(a)+"&b="+encodeURIComponent(b))}catch(e){if(me===turn)out.innerHTML='<p class="notice">'+esc(e.message)+"</p>";return}
 if(me!==turn||$("dA").value!==a||$("dB").value!==b)return;const m=r.monthlyPremium,ch=r.contracts.filter(x=>x.presence!=="both"||x.premiumDeltaWon||x.premiumDeltaWon===null||x.changedFields.length);
 out.innerHTML='<div class="dTop"><div><small>'+esc(day(r.previousReportDate))+"</small><b>"+won(m.beforeWon)+'</b></div><div><small>'+esc(day(r.currentReportDate))+"</small><b>"+won(m.afterWon)+'</b></div><div><small>월 보험료 변화</small><b>'+esc(gap(m.deltaWon,true))+"</b></div></div>"+
 '<h3>보장 변화</h3><ul class="dL">'+(r.rows.map(x=>'<li class="'+(x.confirmedDeltaWon>0?"up":x.confirmedDeltaWon<0?"dn":"")+'"><b>'+esc(x.label)+"</b><span>"+won(x.beforeConfirmedWon)+" → "+won(x.afterConfirmedWon)+"</span><em>"+esc(gap(x.confirmedDeltaWon,x.complete))+"</em></li>").join("")||"<li>비교할 담보가 없어요.</li>")+"</ul>"+
 '<h3>계약 변화</h3><ul class="dL">'+(ch.map(x=>{const p=x.presence==="current-only"?"이번 분석에만 있음":x.presence==="previous-only"?"이번 분석에 없음 (해지인지 확인 필요)":[won(x.before.premiumWon)+" → "+won(x.after.premiumWon),...x.changedFields.map(k=>LAB[k]+" "+val(x.before[k])+" → "+val(x.after[k]))].join(", ");return "<li><b>"+esc(x.contractId)+"</b><span>"+esc(p)+"</span></li>"}).join("")||"<li>바뀐 계약이 없어요.</li>")+"</ul>"+
 '<p class="notice">저장된 분석 두 개를 그대로 비교했어요. 한쪽에 없는 계약이나 담보는 0원이나 해지로 보지 않고 확인 필요로 둡니다.'+(r.currentStatus!=="confirmed"||r.previousStatus!=="confirmed"?" 확정 전 자료가 들어 있으니 고객님께 보여 드리기 전에 확인해 주세요.":"")+"</p>"}
const st=document.createElement("style");st.textContent=".dTop{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}.dTop div{border:1px solid #dce4ef;border-radius:10px;padding:10px 12px;min-width:0}.dTop b{font-size:19px;color:#273e66;overflow-wrap:anywhere}.dL{list-style:none;margin:0 0 12px;padding:0}.dL li{display:grid;grid-template-columns:1.1fr 1.4fr minmax(0,1fr);gap:4px 12px;align-items:center;padding:9px 2px;border-bottom:1px solid #e8edf3;overflow-wrap:anywhere}.dL em{font-style:normal;font-weight:700;color:#526477;text-align:right}.dL .up em{color:#1d6b43}.dL .dn em{color:#a12c2c}#dates select{min-height:44px}@media(max-width:600px){.dTop{grid-template-columns:1fr 1fr}.dTop div:last-child{grid-column:1/-1}.dL li{grid-template-columns:minmax(0,1fr) auto}.dL span{grid-column:1/-1;grid-row:2}}";document.head.append(st);
$("customer").addEventListener("change",load);$("dA").onchange=$("dB").onchange=show;load().catch(e=>{$("dSum").textContent=e.message});
globalThis.N04DATES={open(){box.scrollIntoView({block:"start"})}};
})();
