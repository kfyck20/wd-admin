/* 협업실 화면을 다섯 단계로 나눠 보여 주고(숨길 뿐 지우지 않는다), 준비된 가상 가입설계서를 고르게 하고, 온이 창과 잇는다 */
"use strict";
(async()=>{await F18.fetch("/");const $=s=>document.querySelector(s),S=[...document.querySelectorAll("main>section")];
 const at=q=>{const e=$(q).closest("main>section");if(!e)throw Error(q);return e},STEP=[["의뢰",["#oniR09","#customSave","#batch"]],["회신",["#taskReload","#link","#refresh"]],["설계서 읽기",["#extractStart","#r10Enroll"]],["비교·조합",["#cmpLoad"]],["상담실 인계",["#handoffReload"]]].map(([n,a])=>[n,a.map(at)]);
 const nav=document.createElement("nav");nav.id="steps";nav.setAttribute("aria-label","협업 단계");nav.innerHTML=STEP.map(([n],i)=>'<button type="button" data-i="'+i+'">'+(i+1)+". "+n+"</button>").join("");
 const go=i=>{for(const s of S)s.classList.toggle("off",!STEP[i][1].includes(s));nav.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));scrollTo(0,0)};nav.onclick=e=>{const b=e.target.closest("button");if(b)go(+b.dataset.i)};
 /* 어느 단계에도 안 넣은 칸이 있으면 빠뜨리지 않고 첫 단계에 보인다 */
 for(const s of S)if(!STEP.some(x=>x[1].includes(s)))STEP[0][1].push(s);
 $("main").prepend(nav);go(0);
 /* 준비된 가상 가입설계서 */
 const get=async n=>new File([await(await fetch("pdf/"+n)).arrayBuffer()],n,{type:"application/pdf"}),l=document.createElement("label");l.textContent="준비된 가상 가입설계서";const sel=document.createElement("select");sel.id="sample";sel.innerHTML='<option value="">고르면 아래 PDF 칸에 들어갑니다</option>'+F18.samples.map(x=>'<option value="'+x.file+'">'+x.label+"</option>").join("");l.append(sel);$("#manualFile").closest("label").before(l);
 sel.onchange=async()=>{if(!sel.value)return;const d=new DataTransfer;d.items.add(await get(sel.value));$("#manualFile").files=d.files};
 const key=F18.key("owner"),api=async(p,d)=>{const r=await F18.fetch(p,{method:d?"POST":"GET",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:d&&JSON.stringify(d)}),j=await r.json();if(!r.ok)throw Error(j.message||j.error);return j};
 const b64=async f=>{const a=new Uint8Array(await f.arrayBuffer());let s="";for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
 const box=document.createElement("section");box.className="n-panel";box.id="prep";box.innerHTML='<h2>가상 자료로 해 보기</h2><p class="n-notice">가상 고객 A의 의뢰 한 건과 세 회사 회신을 넣어 둡니다. 원문 대조와 승인은 직접 하셔야 비교에 들어갑니다. 기록은 이 브라우저에만 남습니다.</p><div class="ac"><button type="button" class="go" id="fill">가상 의뢰와 회신 넣기</button><button type="button" class="soft" id="wipe">가상 기록 비우기</button></div><p id="prepMsg" role="status"></p>';nav.after(box);STEP[0][1].push(box);S.push(box);
 $("#fill").onclick=async()=>{$("#fill").disabled=true;try{const id="NAON-"+crypto.randomUUID().slice(0,8),r=await api("/custom",{caseKey:id,customerId:1001,scenario:"30년납 90세만기 비갱신형",insurers:["가상보험 A","가상보험 B","가상보험 C"],targets:{암진단비:30000000,뇌혈관진단비:10000000,질병수술비:300000},budget:20000,dueDate:"2026-12-30",underwriting:"심사 확인 필요",intent:"가상 보장 보완 비교",consent:true,reviewed:true});
  for(const c of "ABC"){const f=await get("R05-"+c+".pdf");await api("/manual",{key:"o"+r.id+"|가상보험 "+c,customerId:1001,file:f.name,pdf:await b64(f),fee:null,confirmed:true})}$("#taskReload").click();$("#cmpScenario").value="30년납 90세만기 비갱신형";$("#prepMsg").textContent="의뢰 "+r.id+"번과 회신 3건을 넣었어요. 3단계 설계서 읽기로 가세요."}catch(e){$("#prepMsg").textContent=e.message}$("#fill").disabled=false};
 let sure=0;$("#wipe").onclick=()=>{const b=$("#wipe");if(!sure){sure=1;b.textContent="한 번 더 누르면 비웁니다";setTimeout(()=>{sure=0;b.textContent="가상 기록 비우기"},4000);return}F18.wipe();location.reload()};
 /* 이음온 안에서 열렸을 때 */
 const P=new URLSearchParams(location.search);if(!P.has("in")||parent===window)return;document.body.classList.add("embed");
 const tell=v=>parent.postMessage({type:"room",...v},location.origin);let last=F18.snap();document.addEventListener("click",()=>setTimeout(()=>{const v=F18.snap();if(v!==last){last=v;tell({done:"save",say:"협업 기록을 저장했어요"})}},900),true);
 addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=="room-ask")return;const q=String(e.data.text||"");
  if(/필수\s*가입|연계\s*조건/.test(q)){go(2);$("#r10Enroll").click();at("#r10Enroll").scrollIntoView()}else if(/읽|추출|대조|판독/.test(q)){go(2);$("#extractRefresh").click()}else if(/인계/.test(q)){go(4);$("#handoffReload").click()}else if(/비교|조합/.test(q)){go(3);if(/비갱신/.test(q)||!/갱신/.test(q))$("#cmpScenario").value="30년납 90세만기 비갱신형";$("#cmpLoad").click();$("#optCases").click()}else go(1)});
 tell({ready:true})})();
