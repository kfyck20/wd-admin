"use strict";
(()=>{
const B=F31OniBridge,C=F31Compare,L=F31Links,views=window.F31OniViews,root=$("oni-box"),out=$("oni-result");
let last="",actions=[],choices=[];
const visible=()=>!$("workflow-panel").hidden?"workflow":!$("links-panel").hidden?"links":!$("compare-panel").hidden?"compare":"renew";
const active=()=>visible()==="renew"?sel:views[visible()].key();
function context(){const c=sample.find(v=>v.key===active());$("oni-context").textContent=c?"현재 선택: "+c.customer+" · "+c.vehicle+" · "+c.id:"현재 선택 계약 없음 · 고객명 또는 계약 ID를 말씀해 주세요.";}
function compareFor(c){
 try{const s=JSON.parse(localStorage.getItem("wdwave-ieumon-f31-compare-test-v1")||"null");const x=s?.version===1?s.records?.[c.key]:null;if(x?.base&&Array.isArray(x.quotes)&&x.quotes.length===3&&x.quotes.every(q=>q?.conditions&&q.discounts&&["q1","q2","q3"].includes(q.id)))return x;}catch{}return C.initial(c);
}
function linksFor(c){const rows=L.fixture(c);try{const s=JSON.parse(localStorage.getItem("wdwave-ieumon-f31-links-test-v1")||"null"),r=s?.version===1?s.records?.[c.key]:null;if(r)for(const co of L.insurers)if(r[co.id]){try{rows[co.id]=L.normalizeRow(r[co.id],C.compare(compareFor(c).base,compareFor(c).base).matched)}catch{rows[co.id]=L.emptyRow()}}}catch{}return rows;}
function unsaved(){return dirty||Object.values(views).some(v=>v.dirty())}
function run(text,key){last=text.trim();if(!last)return;let r;try{const response=B.execute({version:B.version,operation:"prepare",text:last,...(key?{choiceKey:key}:{})},{mode:"TEST",allowedKeys:sample.map(c=>c.key),contracts:sample,records:data,compareFor,linksFor,active:active(),activeQuote:visible()==="compare"?views.compare.quote():null,baseDate:now,clock:Date.now()});r=response.result;if(!r)throw Error(response.message);}catch{r={title:"저장된 자료 확인이 필요합니다.",sections:[{title:"조회 오류",lines:["기존 업무화면에서 자료를 재확인해 주세요. 값을 임의로 보완하지 않았습니다."]}],actions:[],choices:[],context:""}}
actions=r.actions;choices=r.choices;
out.innerHTML='<h3>'+escape(r.title)+'</h3>'+(r.context?'<p class="oni-context">'+escape(r.context)+'</p>':'')+(unsaved()?'<p class="f31-note">미저장 변경사항은 답변에 포함되지 않습니다. 먼저 기존 업무화면에서 저장해 주세요.</p>':'')+'<div class="oni-sections">'+r.sections.map(s=>'<section class="oni-section"><h4>'+escape(s.title)+'</h4><ul>'+s.lines.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ul></section>').join("")+'</div><div class="oni-actions">'+choices.map((a,i)=>'<button type="button" data-oni-choice="'+i+'">'+escape(a.text)+'</button>').join("")+actions.map((a,i)=>'<button type="button" data-oni-action="'+i+'">'+escape(a.text)+'</button>').join("")+'</div>';
out.hidden=false;$("oni-nav-status").textContent="저장된 가상 TEST 자료 조회 · 변경·발송 없음";out.focus({preventScroll:true});}
function go(a){
 if(unsaved()){$("oni-nav-status").textContent="미저장 변경사항이 있습니다. 기존 업무화면에서 저장하거나 수정 취소한 뒤 다시 요청해 주세요.";return;}
 const mode=$("mode-"+a.view);if(!mode)return;mode.click();
 if(visible()!==a.view){$("oni-nav-status").textContent="화면 이동을 완료하지 못했습니다.";return;}
 if(a.view==="renew"){
  period=a.key?"전체":a.period||"전체";state="전체";$("f31-search").value="";if(a.key)sel=a.key;render();$("renew-panel").scrollIntoView({block:"start",behavior:"instant"});
 }else{views[a.view].focus(a.key,a.quote||a.insurer,a.discount);if(!a.discount)$({compare:"compare-panel",links:"links-panel",workflow:"workflow-panel"}[a.view]).scrollIntoView({block:"start",behavior:"instant"});}
 context();$("oni-nav-status").textContent="기존 업무화면으로 이동 · 자료 변경 없음";
}
$("oni-form").addEventListener("submit",e=>{e.preventDefault();run($("oni-query").value)});
root.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.request){$("oni-query").value=b.dataset.request;run(b.dataset.request);}if(b.hasAttribute("data-oni-choice")){const a=choices[Number(b.dataset.oniChoice)];if(a)run(last,a.key);}if(b.hasAttribute("data-oni-action")){const a=actions[Number(b.dataset.oniAction)];if(a)go(a);}if(b.id==="oni-toggle"){const closed=!$("oni-body").hidden;$("oni-body").hidden=closed;b.textContent=closed?"펼치기":"접기";b.setAttribute("aria-expanded",String(!closed));}});
document.addEventListener("f31-renew-render",context);document.addEventListener("click",context);document.addEventListener("change",context);context();
})();
