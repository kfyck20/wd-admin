/* 이음온 보장분석 안에서 열렸을 때만 쓴다. 온이 창의 말을 화면 조작으로 옮기고, 실제로 저장된 값이 달라졌을 때만 알린다 */
"use strict";
(()=>{const h=document.getElementById("history"),b=document.createElement("button");b.type="button";b.className="secondary";b.id="wipe";b.textContent="가상 비교 기록 비우기";let sure=0;b.onclick=()=>{if(!sure){sure=1;b.textContent="한 번 더 누르면 비웁니다";setTimeout(()=>{sure=0;b.textContent="가상 비교 기록 비우기"},4000);return}localStorage.removeItem(N04.KEY);location.reload()};h.after(b)})();
/* 고른 비교안은 제안서로, 확정 분석의 가입 내역은 보험금 청구와 고객수첩으로 넘긴다. 저장된 기록을 원본 엔진에서 다시 읽어 넘기고, 여기서 다시 계산하지 않는다 */
(()=>{const $=id=>document.getElementById(id),box=document.createElement("section"),IN=new URLSearchParams(location.search).has("in")&&parent!==window;box.id="next";box.innerHTML='<h2>7. 다음 방으로 넘기기</h2><p class="notice">가상 자료만 이 브라우저에 넘깁니다. 고객 발송과 계약은 하지 않습니다.</p><button type="button" id="toF21">고른 비교안을 제안서로</button> <button type="button" class="secondary" id="toF24">확정 분석을 보험금 청구로</button><p id="nextMsg" role="status"></p>';
 $("output").after(box);const say=t=>$("nextMsg").textContent=t;
 const go=(room,id)=>{if(IN)parent.postMessage({type:"room",open:room,pick:id},location.origin);else window.open("../"+(room==="f21"?"f21-proposal-test-v03.html":"f24-claim-test.html")+"?pick="+encodeURIComponent(id),"_blank","noopener")};
 const base=async()=>(await N04.api("context?customer="+$("customer").value)).base;
 $("toF21").onclick=async()=>{try{if(!result)throw Error("먼저 비교를 실행해 주세요.");if(!$("review").checked)throw Error("6번의 원문·약관·예산 확인에 표시해 주세요.");const b=await base(),r=await N04.api("run?customer="+b.customerId+"&id="+encodeURIComponent(result.id)),d=IEHANDOFF.fromN04(b,r,$("plan").value);IEHANDOFF.put("policy",IEHANDOFF.policy(b));const id=IEHANDOFF.put("proposal",d);say("제안서로 넘겼어요. "+(d.pending?"확인할 것이 남아 발송은 잠겨 있어요.":"7장으로 볼 수 있어요."));go("f21",id)}catch(e){say(e.message)}};
 $("toF24").onclick=async()=>{try{const id=IEHANDOFF.put("policy",IEHANDOFF.policy(await base()));say("가입 내역을 청구실로 넘겼어요. 지급 여부는 정하지 않았어요.");go("f24",id)}catch(e){say(e.message)}};
 $("customer").addEventListener("change",()=>say(""))})();
(()=>{const P=new URLSearchParams(location.search);if(!P.has("in")||parent===window)return;document.body.classList.add("embed");
 const $=id=>document.getElementById(id),tell=v=>parent.postMessage({type:"room",...v},location.origin),snap=()=>localStorage.getItem(N04.KEY);let last=snap();
 document.addEventListener("click",()=>setTimeout(()=>{const v=snap();if(v!==last){last=v;tell({done:"save",say:"비교를 저장했어요"})}},700),true);
 const until=(f,g,n=60)=>f()?g():n&&setTimeout(()=>until(f,g,n-1),100);
 addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==parent||e.data?.type!=="room-ask")return;const q=String(e.data.text||""),when=/날짜별|지난\s*분석|이전\s*분석|예전\s*분석/.test(q),c=/(?:고객\s*)([ABC])|([ABC])\s*고객/.exec(q),s=$("customer");
  until(()=>!$("run").disabled,()=>{if(c&&s.value!==(c[1]||c[2])){s.value=c[1]||c[2];s.dispatchEvent(new Event("change"))}
   if(when){N04DATES.open();tell({done:"ask"});return}
   until(()=>!$("run").disabled,()=>{if(/비갱신/.test(q))$("scenario").value="non-renewing";else if(/갱신/.test(q))$("scenario").value="renewing";$("run").click();until(()=>!$("output").classList.contains("hidden"),()=>$("picks").closest("section").scrollIntoView({block:"start"}))})})});
 tell({ready:true})})();
