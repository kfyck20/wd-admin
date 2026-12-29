/* 이음온 보장분석 안에서 열렸을 때만 쓴다. 온이 창의 말을 화면 조작으로 옮기고, 실제로 저장된 값이 달라졌을 때만 알린다 */
"use strict";
(()=>{const h=document.getElementById("history"),b=document.createElement("button");b.type="button";b.className="secondary";b.id="wipe";b.textContent="가상 비교 기록 비우기";let sure=0;b.onclick=()=>{if(!sure){sure=1;b.textContent="한 번 더 누르면 비웁니다";setTimeout(()=>{sure=0;b.textContent="가상 비교 기록 비우기"},4000);return}localStorage.removeItem(N04.KEY);location.reload()};h.after(b)})();
(()=>{const P=new URLSearchParams(location.search);if(!P.has("in")||parent===window)return;document.body.classList.add("embed");
 const $=id=>document.getElementById(id),tell=v=>parent.postMessage({type:"room",...v},location.origin),snap=()=>localStorage.getItem(N04.KEY);let last=snap();
 document.addEventListener("click",()=>setTimeout(()=>{const v=snap();if(v!==last){last=v;tell({done:"save",say:"비교를 저장했어요"})}},700),true);
 const until=(f,g,n=60)=>f()?g():n&&setTimeout(()=>until(f,g,n-1),100);
 addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=="room-ask")return;const q=String(e.data.text||""),c=/(?:고객\s*)([ABC])|([ABC])\s*고객/.exec(q),s=$("customer");
  until(()=>!$("run").disabled,()=>{if(c&&s.value!==(c[1]||c[2])){s.value=c[1]||c[2];s.dispatchEvent(new Event("change"))}
   until(()=>!$("run").disabled,()=>{if(/비갱신/.test(q))$("scenario").value="non-renewing";else if(/갱신/.test(q))$("scenario").value="renewing";$("run").click();until(()=>!$("output").classList.contains("hidden"),()=>$("picks").closest("section").scrollIntoView({block:"start"}))})})});
 tell({ready:true})})();
