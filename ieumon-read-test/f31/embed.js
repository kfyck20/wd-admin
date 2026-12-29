/* 이음온 자동차보험 방 안에서 열렸을 때만 쓴다. 온이 창의 질문을 기존 온이 화면(oni-ui.js)에 그대로 넣고, 결과만 알려 준다 */
"use strict";
(()=>{const P=new URLSearchParams(location.search);if(!P.has("in")||parent===window)return;document.body.classList.add("embed");
 const tell=v=>parent.postMessage({type:"f31",...v},location.origin);
 /* 설계사 화면에서는 부르는 말만 바꾼다 */
 if(P.get("in")==="fc"){const fix=()=>{const w=document.createTreeWalker(document.getElementById("f31"),4);while(w.nextNode())if(/^\s*대표님,/.test(w.currentNode.data))w.currentNode.data=w.currentNode.data.replace("대표님,","설계사님,")};fix();new MutationObserver(fix).observe(document.getElementById("f31"),{childList:true,subtree:true})}
 addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=="f31-ask")return;const q=document.getElementById("oni-query"),b=document.getElementById("oni-toggle");if(document.getElementById("oni-body").hidden)b.click();q.value=String(e.data.text||"").slice(0,240);document.getElementById("oni-form").requestSubmit();document.getElementById("oni-box").scrollIntoView({block:"start"});tell({done:"ask"})});
 /* 실제로 저장된 값이 달라졌을 때만 저장을 알린다 */
 const snap=()=>Object.keys(localStorage).filter(k=>k.startsWith("wdwave-ieumon-f31")).sort().map(k=>localStorage.getItem(k)).join("|");let last=snap();
 for(const t of ["click","submit"])document.addEventListener(t,()=>setTimeout(()=>{const v=snap();if(v!==last){last=v;tell({done:"save"})}},60),true);
 tell({ready:true})})();
