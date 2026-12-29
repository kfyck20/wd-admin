"use strict";
/* F31-FIELD01 ⑥ 중단 후 이어가기. 저장을 누르지 않은 입력과 멈춘 자리를 이 브라우저에 남긴다. 제휴 링크 원문은 남기지 않는다. 다른 기기로 이어 주는 서버 저장은 없다 */
(()=>{
const V=window.F31OniViews,W=F31Workflow,C=F31Compare,L=F31Links,BOX=$("resume-box"),DK="f31-draft-v1",LK="f31-last-v1",esc=escape;
const VIEWS={renew:["만기관리","renew-panel"],compare:["비교설계","compare-panel"],links:["외부 견적","links-panel"],workflow:["가입·정산","workflow-panel"],photo:["사진 준비","photo-panel"]};
const get=k=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v&&typeof v==="object"?v:{}}catch{return {}}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const view=()=>F31PhotoView.on()?"photo":["workflow","links","compare"].find(v=>!$(v+"-panel").hidden)||"renew";
const keyOf=v=>v==="photo"?F31PhotoView.key():v==="renew"?sel:V[v].key(),isDirty=v=>v==="photo"?false:v==="renew"?dirty:V[v].dirty();
window.F31Now={key:()=>keyOf(view())};
const sub=v=>v==="links"?$("ln-edit-panel")?.parentElement&&document.querySelector(".ln-selected [data-edit]")?.dataset.edit||"":v==="compare"?V.compare.quote():"";
const id=v=>v+"|"+keyOf(v)+"|"+sub(v);
const FIELDS={renew:["#editor input,#editor select,#editor textarea",e=>"#"+e.id],links:["#ln-form [name]",e=>'#ln-form [name="'+e.name+'"]'],workflow:["#workflow-panel [data-wf]",e=>'#workflow-panel [data-wf="'+e.dataset.wf+'"]'],
 compare:["#compare-panel [data-condition],#compare-panel [data-dkey],#cmp-kind,#cmp-premium",e=>e.id?"#"+e.id:e.dataset.condition?'#compare-panel [data-condition="'+e.dataset.condition+'"]':'#compare-panel [data-dkey="'+e.dataset.dkey+'"][data-dfield="'+e.dataset.dfield+'"]']};
const val=e=>e.type==="checkbox"?e.checked:e.value;
const collect=v=>{const o={};for(const e of document.querySelectorAll(FIELDS[v][0]))o[FIELDS[v][1](e)]=val(e);if(v==="workflow"){o.insurer=$("wf-insurer").value;o.chosen=!!document.querySelector("#workflow-panel .wf-confirmed")}return o};
let was={},note="",restoring=false,touched=false;
const stamp=()=>new Date().toISOString(),when=t=>new Intl.DateTimeFormat("ko-KR",{timeZone:"Asia/Seoul",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(t)),dayOf=t=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul"}).format(new Date(t));
function sync(){if(restoring)return;const v=view(),i=id(v),d=get(DK);let ch=false;
 for(const x of Object.keys(VIEWS)){if(x==="photo"||$(VIEWS[x][1]).hidden&&x!==v)continue;const ix=id(x);if(isDirty(x)&&(x!=="renew"||$("editor"))){const f=collect(x);if(JSON.stringify(d[ix]?.f)!==JSON.stringify(f)){d[ix]={at:stamp(),f};ch=true}was[x]=ix}else if(was[x]){delete d[was[x]];delete was[x];ch=true}}
 for(const x of Object.keys(was))if(x!==v&&$(VIEWS[x][1]).hidden){delete d[was[x]];delete was[x];ch=true}/* 버리기를 고른 것 */
 if(ch&&!set(DK,d))note="이 브라우저에 임시로 남기지 못했어요. 저장을 눌러 주세요.";
 if(touched&&keyOf(v))set(LK,{v,k:keyOf(v),s:sub(v),at:stamp()});draw()}
/* 단계는 저장된 기록에서만 계산한다 */
function steps(k){const c=sample.find(x=>x.key===k),t=todayKST();let cmp=null,rows=L.fixture(c),w=W.blank();
 try{cmp=get("wdwave-ieumon-f31-compare-test-v1").records?.[k]||null}catch{}cmp=cmp?.base?cmp:C.initial(c);const full=C.compare(cmp.base,cmp.base).matched;
 try{const r=get("wdwave-ieumon-f31-links-test-v1").records?.[k];if(r)for(const o of L.insurers)if(r[o.id])try{rows[o.id]=L.normalizeRow(r[o.id],full)}catch{}}catch{}
 try{w=W.sanitize(data[k].workflow)}catch{}const a=W.assess(c,w),act=Object.values(rows).filter(r=>r.actual.premium!=null),disc=C.discounts((cmp.quotes.find(q=>q.id==="q1")||cmp.quotes[0]).discounts),left=disc.filter(x=>!["확인 완료","해당 없음"].includes(x.status)),ph=F31PhotoView.ready(k),old=act.length&&!act.some(r=>r.actual.date===t);
 return [["renew","만기일과 끝나는 시각",validDate(c.expiry)&&(timeValid(data[k].end)||timeValid(w.oldEnd)),!validDate(c.expiry)?"만기일 확인 필요":"끝나는 시각 확인 필요"],["compare","기존 보험 조건 14가지",full,"비어 있는 조건이 있어요"],["links","예상 견적",Object.values(rows).some(r=>r.estimate.premium!=null),"보험다모아에서 조회"],["links","보험사 실제 견적",act.length>0,"조건을 맞춰 실제 견적 받기",old?"오늘 견적이 아니에요. 다시 계산해 주세요":""],["compare","할인특약",!left.length,left.length?left.slice(0,2).map(x=>x.label).join(", ")+(left.length>2?" 외 "+(left.length-2)+"개":"")+" 확인":""],["photo","사진 3장",ph===3,"사진 "+ph+"/3장"],["workflow","고객 최종 확인",a.customerOK,"조건과 보험료 확인"],["workflow","고객 본인 청약과 결제",a.prepOK,"고객님이 직접 하세요"],["workflow","증권과 보장 시작",a.proofOK,"시각과 효력 확인"]]}
function draw(){const v=view(),k=keyOf(v)||sample[0].key,c=sample.find(x=>x.key===k),s=steps(k),n=s.filter(x=>x[2]).length,next=s.find(x=>!x[2]),warn=s.filter(x=>x[2]&&x[4]&&n<s.length).map(x=>x[4]),d=get(DK),last=get(LK),mine=!isDirty(v)&&d[id(v)],away=!touched&&last.k&&VIEWS[last.v]&&sample.some(x=>x.key===last.k);
 const lc=away&&sample.find(x=>x.key===last.k),ld=away&&d[last.v+"|"+last.k+"|"+last.s],newDay=away&&dayOf(last.at)!==todayKST();
 const html=(away?'<div class="rs-go"><div><b>지난번에 '+esc(lc.customer+" · "+VIEWS[last.v][0])+'에서 멈췄어요</b><p>'+esc(when(last.at))+(ld?' · 저장하지 않은 내용도 남아 있어요':'')+(newDay?' · 날짜가 바뀌어 보험료와 본인인증은 다시 확인해야 해요':'')+'</p></div><button type="button" class="f31-primary" data-rs="go">이어서 하기</button></div>':"")+
 (!away&&mine?'<div class="rs-go"><div><b>저장하지 않은 내용이 남아 있어요</b><p>'+esc(when(mine.at))+'에 적던 내용이에요.</p></div><button type="button" class="f31-primary" data-rs="back">되살리기</button><button type="button" data-rs="drop">지우기</button></div>':"")+
 '<details '+(open?"open":"")+'><summary><b>'+esc(c.customer)+' · '+n+'/'+s.length+'단계</b> <span>'+(next?"다음: "+esc(next[1])+" ("+esc(next[3])+")":"모두 끝났어요")+'</span></summary><ol>'+s.map((x,i)=>'<li class="'+(x[2]?"rs-done":x===next?"rs-next":"")+'"><button type="button" data-step="'+i+'"><b>'+esc(x[1])+'</b><small>'+(x[2]?(x[4]?esc(x[4]):"확인됨"):esc(x[3]))+'</small></button></li>').join("")+'</ol></details>'+warn.map(t=>'<p class="rs-warn">'+esc(t)+'</p>').join("")+(note?'<p class="rs-note" role="status">'+esc(note)+'</p>':"");
 if(BOX._h!==html){const f=document.activeElement?.dataset?.step;BOX.innerHTML=BOX._h=html;if(f!==undefined&&BOX.contains(document.activeElement)===false)BOX.querySelector('[data-step="'+f+'"]')?.focus({preventScroll:true})}}
window.F31Resume={steps,go:(v,k)=>{touched=true;return goTo(v,k)}};
let open=false;BOX.addEventListener("toggle",e=>{open=e.target.open},true);
function goTo(v,k,s){if(v==="photo"){F31PhotoView.open(k);return true}$("mode-"+v).click();if(F31PhotoView.on()||view()!==v)return false;if(keyOf(v)===k&&(!s||sub(v)===s))return true;if(isDirty(v))return false;if(v==="renew"){period="전체";state="전체";$("f31-search").value="";sel=k;render()}else V[v].focus(k,s||undefined);return keyOf(v)===k}
function restore(v){const x=get(DK)[id(v)];if(!x)return 0;restoring=true;let n=0;const put=(sl,x,ev)=>{const e=document.querySelector(sl);if(!e||val(e)===x)return;if(e.type==="checkbox")e.checked=x;else e.value=x;n++;e.dispatchEvent(new Event(ev,{bubbles:true}))};
 try{const f={...x.f};if(v==="workflow"){if($("wf-insurer").value!==f.insurer){$("wf-insurer").value=f.insurer;$("wf-insurer").dispatchEvent(new Event("change",{bubbles:true}));n++}if(f.chosen&&!document.querySelector("#workflow-panel .wf-confirmed")&&!$("wf-choose").disabled){$("wf-choose").click();n++}delete f.insurer;delete f.chosen}
  const list=Object.entries(f).sort((a,b)=>(a[0]==="#cmp-premium")-(b[0]==="#cmp-premium"));for(const [s,y] of list)put(s,y,v==="compare"?"change":"input")}finally{restoring=false}was[v]=id(v);return n}
BOX.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const v0=view();
 if(b.dataset.step!==undefined){const k=keyOf(v0)||sample[0].key,s=steps(k)[+b.dataset.step];touched=true;note=goTo(s[0],k)?"":"저장하지 않은 내용이 있어 그대로 두었어요.";if(!note)$(VIEWS[s[0]][1]).scrollIntoView({block:"start",behavior:"instant"})}
 if(b.dataset.rs==="go"){const l=get(LK);touched=true;if(goTo(l.v,l.k,l.s)){const n=l.v==="photo"?0:restore(l.v);note=n?"적던 내용을 되살렸어요. 확인하고 저장을 눌러 주세요.":"멈춘 자리로 왔어요."}else note="그 자리를 열지 못했어요."}
 if(b.dataset.rs==="back"){touched=true;note=restore(v0)?"적던 내용을 되살렸어요. 확인하고 저장을 눌러 주세요.":"되살릴 내용이 없어요."}
 if(b.dataset.rs==="drop"){const d=get(DK);delete d[id(v0)];set(DK,d);note="지웠어요."}
 sync()});
const later=e=>{if(BOX.contains(e.target))return;if(e.isTrusted!==false&&(e.type!=="click"||e.target.closest?.("button,select,input,a,label")))touched=true;if(touched&&!restoring&&e.type!=="click")note="";setTimeout(sync,40)};
for(const t of ["input","change","click","submit"])$("f31").addEventListener(t,later,true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)sync()});addEventListener("pagehide",sync);
draw();
})();
