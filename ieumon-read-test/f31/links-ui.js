"use strict";
(()=>{
const L=F31Links,E=F31Compare,P=$("links-panel"),R=$("renew-panel"),C=$("compare-panel"),SKEY="wdwave-ieumon-f31-links-test-v1";
let contractKey=sample[0].key,insurerId="samsung",basis="후환급 전 납입액",records={},saveMsg="",editDirty=false,prepared="";
const esc=escape,fmt=n=>n==null?"미입력":money(n),choices=(arr,val)=>arr.map(v=>'<option '+(v===val?"selected":"")+'>'+esc(v)+'</option>').join("");
const current=()=>sample.find(c=>c.key===contractKey)||sample[0],complete=()=>E.compare(E.initial(current()).base,E.initial(current()).base).matched;
const currentRows=()=>records[contractKey]??(records[contractKey]=L.fixture(current()));
const currentCo=()=>L.insurers.find(c=>c.id===insurerId)||L.insurers[0];
const currentRow=()=>currentRows()[insurerId]||L.emptyRow();
try{const x=JSON.parse(localStorage.getItem(SKEY)||"null");if(x?.version===1&&x.records)for(const c of sample){const raw=x.records[c.key];if(!raw)continue;const rows=L.fixture(c),ok=E.compare(E.initial(c).base,E.initial(c).base).matched;for(const co of L.insurers)if(raw[co.id]){try{rows[co.id]=L.normalizeRow(raw[co.id],ok)}catch{}}records[c.key]=rows;}}catch{saveMsg="저장값 읽기 실패 — 가상 기본자료 표시";}
const link=(url,label,attrs="")=>'<a class="ln-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" '+attrs+'>'+esc(label)+'</a>';
const status=(v)=>'<span class="ln-status '+(v==="동일조건"?"ln-match":v==="조건 다름"?"ln-diff":"")+'">'+esc(v)+'</span>';
function discardOK(){return !editDirty||window.confirm("저장하지 않은 가상 견적 수정이 있습니다. 버릴까요?");}
function clearTemporary(){prepared="";const el=$("ln-private-url");if(el)el.value="";const ck=$("ln-owner");if(ck)ck.checked=false;const act=$("ln-link-action");if(act)act.replaceChildren();const msg=$("ln-link-msg");if(msg)msg.textContent="임시 링크 삭제 · 제휴 귀속 미확인";}
function showLinks(){if(dirty&&!leave())return;if(dirty){dirty=false;renderDetail();}const incoming=!C.hidden&&$("cmp-customer")?$("cmp-customer").value:sel;if(P.hidden&&sample.some(x=>x.key===incoming))contractKey=incoming;R.hidden=true;C.hidden=true;P.hidden=false;["mode-renew","mode-compare"].forEach(id=>$(id).setAttribute("aria-pressed","false"));$("mode-links").setAttribute("aria-pressed","true");draw();P.scrollIntoView({block:"start",behavior:"instant"});}
$("mode-links").addEventListener("click",()=>{if(P.hidden)showLinks()});
$("mode-workflow").addEventListener("click",e=>{if(P.hidden)return;if(!discardOK()){e.stopImmediatePropagation();e.preventDefault();return;}editDirty=false;clearTemporary();},true);
for(const id of ["mode-renew","mode-compare","go-compare"]){$(id).addEventListener("click",e=>{if(!P.hidden&&editDirty&&!discardOK()){e.stopImmediatePropagation();e.preventDefault();}else if(!P.hidden){editDirty=false;clearTemporary();}},true);$(id).addEventListener("click",()=>{if(!R.hidden||!C.hidden){P.hidden=true;clearTemporary();$("mode-links").setAttribute("aria-pressed","false");}});}
function quotePanel(kind,q){const title=kind==="estimate"?"보험다모아 예상견적 (가상)":"보험사 실제견적 (가상 입력)";return '<fieldset><legend>'+title+'</legend><div class="ln-fields"><label>보험료 (원)<input type="number" min="1" max="999999999" step="1" inputmode="numeric" name="'+kind+'Premium" value="'+esc(q.premium??"")+'" placeholder="가상 금액"></label><label>확인일<input type="date" name="'+kind+'Date" value="'+esc(q.date)+'"></label><label>보장조건 확인<select name="'+kind+'Condition">'+choices(L.conditions,q.condition)+'</select></label><label>보험료 기준<select name="'+kind+'Basis">'+choices(["미확인","선할인 전","선할인 후","후환급 전 납입액"],q.basis)+'</select></label></div><p class="ln-sub">'+(kind==="estimate"?"보험다모아에서 고객 본인 조회 후 결과를 직접 대조하는 항목입니다.":"보험사 공식 견적서의 금액·조건을 확인한 후 입력하는 항목입니다. 가입 완료와는 다릅니다.")+'</p></fieldset>';}
function ranking(kind){const x=L.ranking(currentRows(),kind,basis,complete());return '<div class="ln-rank"><strong>'+(kind==="estimate"?"예상견적":"실제견적 예시")+' · 동일조건 순위</strong>'+ (x.length?x.map((a,i)=>'<div>'+(i+1)+'. '+esc(a.co.name)+' · 가상 '+fmt(a.premium)+' <span class="ln-label">'+esc(a.date)+'</span></div>').join(""):'<div>비교 가능한 가상 견적 없음</div>')+'</div>';}
function card(co){const r=currentRows()[co.id]||L.emptyRow();return '<article class="ln-row '+(co.id===insurerId?"ln-selected":"")+'"><div class="ln-company">'+esc(co.name)+'<div class="ln-label">'+esc(r.partner)+'</div></div><div><small>예상 (가상)</small><strong>'+fmt(r.estimate.premium)+'</strong><div>'+status(r.estimate.condition)+'</div></div><div><small>실제 (가상 입력)</small><strong>'+fmt(r.actual.premium)+'</strong><div>'+status(r.actual.condition)+'</div></div><div class="ln-actions">'+link(co.url,"일반 공식 링크",'data-general="'+co.id+'"')+'<button type="button" data-edit="'+co.id+'">견적·제휴 확인</button></div></article>';}
function draw(){
const c=current(),r=currentRow(),co=currentCo();clearTemporary();
const estimates=Object.values(currentRows()).filter(x=>x.estimate.premium!=null).length,actuals=Object.values(currentRows()).filter(x=>x.actual.premium!=null).length,checked=Object.values(currentRows()).filter(x=>x.partner!=="미확인").length;
P.innerHTML='<div class="f31-oni"><div class="f31-oni-mark" aria-hidden="true">온</div><div><b>대표님, 예상견적 '+estimates+'건 · 실제견적 예시 '+actuals+'건 · 제휴 확인 예시 '+checked+'건입니다.</b><p>실제 링크 이동과 가상 견적 연습을 분리했습니다. 고객 정보 입력 없이 안전하게 확인하세요.</p></div></div>'+
'<div class="ln-portal-grid"><section class="f31-card ln-portal"><h2>보험다모아</h2><p class="ln-sub">보험사별 비교 보험료를 고객 본인이 확인하는 외부 공식 경로입니다. 최종 금액은 보험사에서 다시 확인합니다.</p>'+link(L.portals.damoa,"보험다모아 자동차보험 비교",'id="ln-damoa"')+link(L.portals.damoaHome,"보험다모아 홈 (대체 경로)",'id="ln-damoa-home"')+'</section><section class="f31-card ln-portal"><h2>원클릭 다이렉트</h2><p class="ln-sub">설계사 전용 외부 플랫폼. 직접 로그인하여 해당 보험사의 제휴 여부와 본인 귀속 링크를 확인합니다.</p>'+link(L.portals.oneclick,"원클릭 다이렉트 공식 사이트",'id="ln-oneclick"')+'<p class="ln-alert">제휴 여부 및 실제 광고비 귀속은 로그인 후 별도 확인. 자동 인증·청약·결제 없음.</p></section></div>'+
'<section class="f31-card ln-contract"><label>비교할 가상 계약<select id="ln-contract">'+sample.map(a=>'<option value="'+esc(a.key)+'" '+(a.key===contractKey?"selected":"")+'>'+esc(a.customer+" · "+a.vehicle)+'</option>').join("")+'</select></label><div><b>기존 연 보험료 '+fmt(c.fee)+'</b><p class="ln-sub">계약 '+esc(c.id)+' · 기존 보장조건 '+(complete()?"14개 입력됨":"미확인 항목 있음 · 동일조건 순위 제외")+'</p></div></section>'+
'<div class="ln-grid"><section class="f31-card"><div class="ln-quotehead"><div><h2>보험사별 견적 비교</h2><p class="ln-sub">보험사 공식 사이트와 연결합니다. 아래 금액·조건·제휴 상태는 모두 TEST 가상 예시 또는 직접 입력값입니다.</p></div><label>순위 비교 기준<select id="ln-basis">'+choices(["후환급 전 납입액","선할인 전","선할인 후"],basis)+'</select></label></div><div class="ln-ranks">'+ranking("estimate")+ranking("actual")+'</div><p class="ln-alert">동일조건·같은 할인 기준·확인일 있는 견적만 종류별 순위에 포함합니다. 더 싼 조건변경 견적이나 후환급 예상액은 순위를 바꾸지 않습니다.</p><div class="ln-table">'+L.insurers.map(card).join("")+'</div><p class="ln-sub" style="margin-top:10px">현재 공식 링크 6개 · 전체 보험사 목록 아님 · 일반 링크는 설계사 제휴 귀속을 보장하지 않습니다.</p></section>'+
'<section class="f31-card" id="ln-edit-panel"><h2 id="ln-edit-head">'+esc(co.name)+' 견적 및 제휴</h2><form class="ln-editor" id="ln-form">'+quotePanel("estimate",r.estimate)+quotePanel("actual",r.actual)+'<fieldset><legend>마일리지 · 가상 비교</legend><div class="ln-fields"><label>선할인 전 (원)<input name="mileageBefore" type="number" min="1" max="999999999" inputmode="numeric" value="'+esc(r.mileageBefore??"")+'" placeholder="미확인"></label><label>선할인 후 (원)<input name="mileageAfter" type="number" min="1" max="999999999" inputmode="numeric" value="'+esc(r.mileageAfter??"")+'" placeholder="미확인"></label><label>예상 후환급액 (원)<input name="refund" type="number" min="1" max="999999999" inputmode="numeric" value="'+esc(r.refund??"")+'" placeholder="미확인"></label></div><p class="ln-quote-summary">선할인 차이 '+(r.mileageBefore!=null&&r.mileageAfter!=null?money(r.mileageBefore-r.mileageAfter):"미확인")+' · 후환급 '+fmt(r.refund)+' (지급 미확정)</p></fieldset><label>제휴 여부 확인 상태 (가상)<select name="partner">'+choices(L.partners,r.partner)+'</select></label><div class="ln-btns"><button class="f31-primary" type="submit">TEST 견적 저장</button><button id="ln-cancel" type="button">수정 취소</button></div><div class="ln-proof" role="status" id="ln-save-msg">'+esc(saveMsg||"가상 금액 및 제휴 확인 상태만 브라우저에 저장")+'</div></form>'+
'<div class="ln-sep ln-secret"><h2>본인 귀속 링크 확인</h2><p class="ln-sub">원클릭에서 보험사·본인 귀속을 직접 확인한 주소만 사용하세요. 자동 판정이나 실제 발송은 하지 않습니다. 주소는 화면 메모리에만 있고 저장·새로고침·고객전환 시 지워집니다.</p><label>직접 확인한 링크 (임시)<input id="ln-private-url" type="password" autocomplete="off" spellcheck="false" placeholder="https://…"></label><label class="ln-check"><input type="checkbox" id="ln-owner"> 원클릭에서 선택 보험사와 본인 귀속을 직접 확인함</label><div class="ln-btns"><button id="ln-check-link" type="button">링크 구분 확인</button><button id="ln-clear-link" type="button">임시 링크 지우기</button></div><div id="ln-link-msg" class="ln-proof" role="status">제휴 귀속 미확인 · 일반 링크와 별도</div><div id="ln-link-action" class="ln-btns"></div></div></section></div>';
editDirty=false;
}
function getQuote(f,kind){return {premium:f.get(kind+"Premium"),date:f.get(kind+"Date"),condition:f.get(kind+"Condition"),basis:f.get(kind+"Basis")};}
P.addEventListener("input",e=>{if(e.target.closest("#ln-form"))editDirty=true;if(e.target.id==="ln-private-url"||e.target.id==="ln-owner"){prepared="";$("ln-link-action").replaceChildren();$("ln-link-msg").textContent="직접 확인 상태 변경 · 다시 구분 확인";}});
P.addEventListener("change",e=>{
if(e.target.id==="ln-contract"){if(!discardOK()){e.target.value=contractKey;return;}contractKey=e.target.value;saveMsg="";insurerId="samsung";draw();}
if(e.target.id==="ln-basis"){basis=e.target.value;const nodes=P.querySelectorAll(".ln-rank");if(nodes.length===2){nodes[0].outerHTML=ranking("estimate");nodes[1].outerHTML=ranking("actual");}}
});
P.addEventListener("submit",e=>{
if(e.target.id!=="ln-form")return;e.preventDefault();
const f=new FormData(e.target);
try{const normalized=L.normalizeRow({estimate:getQuote(f,"estimate"),actual:getQuote(f,"actual"),mileageBefore:f.get("mileageBefore"),mileageAfter:f.get("mileageAfter"),refund:f.get("refund"),partner:f.get("partner")},complete());
const next={...records,[contractKey]:{...currentRows(),[insurerId]:normalized}};
localStorage.setItem(SKEY,JSON.stringify({version:1,records:next}));const saved=JSON.parse(localStorage.getItem(SKEY));
if(JSON.stringify(saved.records)!==JSON.stringify(next))throw Error("저장 재조회 불일치");
records=next;saveMsg="TEST 견적 저장·재조회 완료";draw();
}catch(err){$("ln-save-msg").textContent=err.message||"저장 실패";$("ln-save-msg").style.color="#a73735";}
});
P.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
if(b.dataset.edit){if(!discardOK())return;insurerId=b.dataset.edit;saveMsg="";draw();$("ln-edit-panel").scrollIntoView({block:"start",behavior:"instant"});}
if(b.id==="ln-cancel"){if(!discardOK())return;saveMsg="수정 취소";draw();}
if(b.id==="ln-clear-link"){clearTemporary();$("ln-link-action").replaceChildren();$("ln-link-msg").textContent="임시 링크 삭제 · 제휴 귀속 미확인";}
if(b.id==="ln-check-link"){
const check=L.linkCheck($("ln-private-url").value,insurerId),msg=$("ln-link-msg"),action=$("ln-link-action");
prepared="";action.replaceChildren();if(!check.ok){msg.textContent=check.reason;return;}
if(!$("ln-owner").checked){msg.textContent="링크 형식만 확인됨 · 본인 귀속 미확인으로 고객용 링크 준비 불가";return;}
prepared=check.url;msg.textContent="설계사 수기 확인 · 자동 귀속 검증 아님 · 임시 링크 준비";
const a=document.createElement("a");a.href=prepared;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer";a.className="ln-link";a.textContent="확인한 제휴 링크 열기";
const copy=document.createElement("button");copy.type="button";copy.id="ln-copy-link";copy.textContent="임시 링크 복사";action.append(a,copy);}
if(b.id==="ln-copy-link"&&prepared&&$("ln-owner").checked){try{await navigator.clipboard.writeText(prepared);$("ln-link-msg").textContent="임시 링크 복사 완료 · 외부 발송하지 않았습니다.";}catch{$("ln-link-msg").textContent="복사 권한 없음 · 원클릭에서 직접 복사해 주세요.";}}
});
(window.F31OniViews ||= {}).links={dirty:()=>editDirty,key:()=>contractKey,focus:(k,id)=>{if(sample.some(c=>c.key===k)){contractKey=k;insurerId=L.insurers.some(c=>c.id===id)?id:"samsung";saveMsg="";draw();}}};
window.addEventListener("beforeunload",e=>{if(editDirty){e.preventDefault();e.returnValue="";}});
})();
