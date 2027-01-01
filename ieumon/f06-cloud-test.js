"use strict";
const $=s=>document.querySelector(s),main=$("#f06-main"),M=window.IEF06Model,C=window.IEF06Cloud;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z"/>',chat:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',claim:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9h6M9 13h6m-6 4h4"/>',shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>'};
const icon=n=>'<span class="f06-icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[n]+'</svg></span>';
document.querySelectorAll("[data-page]").forEach(b=>{const n=b.dataset.page;b.innerHTML=icon(n)+esc(b.textContent)});
const btn=(label,act,cls="f06-secondary")=>'<button type="button" class="'+cls+'" data-action="'+act+'">'+label+'</button>';
const h=(title,sub)=>'<h1 class="f06-h1">'+esc(title)+'</h1><p class="f06-sub">'+esc(sub)+'</p>';
const datefmt=t=>new Intl.DateTimeFormat("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Seoul"}).format(new Date(t));
let scope="demo-a",page="home",staff=false,state=null,loading=false,epoch=0,tt=null;
function toast(s){const t=$("#f06-live");t.textContent=s;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{t.hidden=true},4200)}
function setStatus(s){$("#f06-server-state").textContent=s}
function blockInputs(b){$("#f06-customer").disabled=b;$("#f06-role").disabled=b;$("#f06-reload").disabled=b;document.querySelectorAll("#f06-secure [data-action], #f06-secure [data-page],#f06-file").forEach(x=>x.disabled=b)}
function setPage(p){if(loading)return;staff=false;page=p;render();window.scrollTo({top:0,behavior:"instant"})}
const record=()=>state?.record;
function currentStatus(r){return !r?"접수 전":r.reply?"담당자 안내 완료":r.prep?r.prep.status:r.attachment?"서류 수신":"서류 접수 대기"}
function summaryCard(r){return '<div class="f06-card"><div class="f06-row"><span class="f06-state">'+esc(currentStatus(r))+'</span>'+(r?'<span class="f06-muted">'+datefmt(r.updatedAt)+'</span>':"")+'</div><h3>'+esc(r?M.scenario(scope,r.scenario).text:"진행 중인 청구 검토 요청이 없어요")+'</h3><p>'+ (r?"첨부 "+(r.attachment?1:0)+"건 · "+esc(r.requestId):"가상 사례를 선택해 온이에게 알려주세요.")+'</p>'+btn("청구 진행 확인 "+icon("arrow"),"go-claim","f06-secondary f06-wide")+'</div>'}
function home(){return h(M.names[scope]+"님, 안녕하세요","보험이 필요한 순간, 온이가 함께할게요.")+'<div class="f06-homegrid"><div><section class="f06-hero"><div class="f06-kicker">'+icon("chat")+' 온이에게 이야기해 보세요</div><h2>오늘 병원에 가시나요?<br>궁금한 보험이 있나요?</h2><p>가상 사례로 고객수첩에서 서류를 접수하고<br>온이의 청구 준비 흐름을 확인해 보세요.</p>'+btn("온이에게 말하기 "+icon("arrow"),"go-chat","f06-light f06-wide")+'</section><div class="f06-actions"><button class="f06-action" data-action="go-claim"><span class="f06-ico-bg">'+icon("claim")+'</span><strong>보험금 청구</strong><small>청구 준비 · 진행 확인</small></button><button class="f06-action" data-action="go-claim"><span class="f06-ico-bg f06-purple">'+icon("upload")+'</span><strong>서류 보내기</strong><small>비공개 서버 가상 PDF 접수</small></button><button class="f06-action" data-action="go-insurance"><span class="f06-ico-bg f06-green">'+icon("shield")+'</span><strong>내 보험</strong><small>가상 가입보험 확인</small></button><button class="f06-action" data-action="go-chat"><span class="f06-ico-bg">'+icon("chat")+'</span><strong>온이와 대화</strong><small>가상 상담 · 담당자 안내</small></button></div></div><section><h2>나의 청구 진행 상황</h2>'+summaryCard(record())+'<div class="f06-card"><h3>가상 고객 전용</h3><p>대표님 보험 계정의 기존 비공개 저장소에서 A·B 기록을 재조회합니다. 실제 고객 인증이나 외부 청구는 연결하지 않았습니다.</p></div></section></div>'}
function chat(){const r=record(),sc=r?M.scenario(scope,r.scenario):null;const buttons=Object.entries(M.SCENARIOS[scope]).map(([key,s])=>btn(esc(s.text),"scenario:"+key,"f06-secondary f06-wide")).join("");
return h("온이톡","개인정보 보호를 위해 제공된 가상 문장만 보낼 수 있습니다.")+'<div class="f06-chat-layout"><div><div class="f06-thread"><div class="f06-msg f06-bot"><span class="f06-who">온이 · 가상 안내</span>오늘 어떤 도움이 필요하세요? 아래 가상 사례를 선택해 주세요.</div>'+(r?'<div class="f06-msg f06-user"><span class="f06-who">나 · '+datefmt(r.createdAt)+'</span>'+esc(sc.text)+'</div><div class="f06-msg f06-bot"><span class="f06-who">온이 · F24 준비 안내</span>'+esc(sc.facts.length?"진료 사실을 가정한 검수 요청을 기록했어요. 가상 영수증을 보내면 기존 F24 엔진으로 필요한 서류와 검토 후보를 준비해요.":"진료 예정으로 기록했어요. 진료가 끝난 뒤 진료 사실과 서류를 확인해야 해요.")+'</div>':'')+(r?.reply?'<div class="f06-msg f06-bot"><span class="f06-who">담당자 · 가상 안내</span>가상 자료를 확인했습니다. 실제 보험금 지급 여부는 가입 계약·약관·서류를 확인한 후 판단합니다.</div>':'')+'</div><div class="f06-stack">'+buttons+'</div><div class="f06-note">가상 문장 선택은 실제 의료정보 저장을 방지합니다.</div></div><div>'+summaryCard(r)+'</div></div>'}
function attachmentBox(r){return '<div class="f06-card f06-filebox"><h3>서류 보내기</h3><p>기존 R1 가상 PDF만 허용합니다. 실제 자료는 입력하지 마세요.</p>'+(r?.attachment?'<div class="f06-file"><div><strong>'+esc(r.attachment.name)+'</strong><div class="f06-muted">'+r.attachment.size+' bytes · '+r.attachment.pages+'쪽 · 원본 SHA-256 일치</div></div>'+btn("원본 받기","download")+'</div><div class="f06-note">샘플 PDF 바이트와 요청 ID가 같은 비공개 서버 버전에 저장되었어요.</div>'+btn("중복 첨부 확인","sample","f06-secondary f06-wide"):'<div class="f06-stack">'+btn("가상 영수증 PDF 첨부","sample","f06-primary f06-wide")+'<label for="f06-file" class="f06-muted">가상 영수증 파일 직접 선택</label><input id="f06-file" type="file" accept="application/pdf,.pdf" aria-label="가상 PDF 파일 선택"></div>')+'</div>'}
function prepBox(r){const p=r?.prep;if(!p)return '<div class="f06-card"><h3>온이의 청구 준비</h3><p>가상 영수증 접수 후 기존 F24 엔진이 검토 후보와 필요 서류 초안을 생성합니다.</p></div>';
return '<div class="f06-card f06-prep-summary"><div class="f06-row"><h3>온이의 청구 준비</h3><span class="f06-state">'+esc(p.status)+'</span></div><p>'+esc(p.summary)+'</p><div class="f06-muted">진료일: '+esc(p.date||"미확인")+' · 기존 F24 엔진 재사용</div>'+p.groups.map(g=>'<div class="f06-preprow"><strong>'+esc(g.insurer)+'</strong>'+g.candidates.map(c=>'<div class="f06-preprow"><strong>'+esc(c.type)+'</strong><div class="f06-prep-label">'+esc(c.status)+'</div><div class="f06-muted">'+esc(c.termRef)+'</div></div>').join("")+'<h3>필요 서류 안내 후보</h3><ul>'+g.docs.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><h3>청구서 초안</h3><p>'+esc(g.draft.customer)+' · '+esc(g.draft.date)+'</p><p>'+esc(g.draft.coverage.length?g.draft.coverage.join(" / "):"확정 담보 없음")+'</p></div>').join("")+'<h3>남은 확인</h3><ul>'+p.missing.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><div class="f06-note">가상 초안입니다. 실제 보험금 확정·동의·서명·보험사 전송은 하지 않았습니다.</div></div>'}
function claim(){const r=record();return h("보험금 청구","서류 수신에서 청구 준비까지 확인하세요.")+'<div class="f06-claimgrid"><div class="f06-stack">'+summaryCard(r)+(r?attachmentBox(r):'<div class="f06-card"><h3>가상 상담을 먼저 선택하세요</h3>'+btn("온이톡 열기","go-chat","f06-primary f06-wide")+'</div>')+'<div class="f06-card"><h3>직접 실손 청구</h3><p>실손24에서 본인이 대상 요건과 접수 조건을 확인하세요. 이 TEST에서는 실제 청구하지 않습니다.</p><a class="f06-secondary f06-wide" href="https://www.silson24.or.kr/claim/web/main" target="_blank" rel="noopener noreferrer">실손24 열기 '+icon("arrow")+'</a></div></div><div>'+prepBox(r)+'</div></div>'}
function inbox(){const r=record();return h("담당자 청구 수신함",M.names[scope]+" · 현재 서버 재조회된 가상자료만 표시합니다.")+'<div class="f06-claimgrid"><div class="f06-stack">'+summaryCard(r)+(r?attachmentBox(r):"")+(r?.prep?.status==="담당자 검토 대기"&&!r.reply?'<div class="f06-card"><h3>담당자 검토 안내</h3><p>실제 지급 판정이 아니라 가상 검토 안내를 고객수첩에 남깁니다.</p>'+btn("가상 검토 안내 저장","reply","f06-primary f06-wide")+'</div>':r?.reply?'<div class="f06-card"><span class="f06-state">안내 저장·재조회 완료</span><p>'+datefmt(r.reply.at)+'</p></div>':"")+'</div><div>'+prepBox(r)+'</div></div>'}
function insurance(){return h("내 보험","가상 가입계약만 확인합니다.")+'<div class="f06-claimgrid">'+M.source(scope).contracts.map(c=>'<div class="f06-card f06-policy"><span class="f06-muted">'+esc(c.insurer)+'</span><h3>'+esc(c.product)+'</h3><p>'+esc(c.coverage)+'</p><details><summary>가입 상세보기</summary><p>'+esc(c.id)+'</p><p>실제 증권·약관 연결 전</p></details></div>').join("")+'<div class="f06-card"><h3>기존 보험수첩 보존</h3><p>실제 고객의 보험수첩·증권·약관·명함은 운영본에서 변경하지 않았습니다.</p></div></div>'}
function render(){
 if(!C.same())return lock("보험 계정 인증이 종료되었습니다.");
 if(!state){main.innerHTML='<div class="f06-card"><h3>서버 기록 확인 중</h3><p>고객 자료를 불러오지 못한 경우 서버 재조회를 누르세요.</p></div>';return}
 main.innerHTML=staff?inbox():({home,chat,claim,insurance}[page]||home)();
 $("#f06-role").textContent=staff?"고객 화면":"담당자 수신함";
 document.querySelectorAll("[data-page]").forEach(b=>b.setAttribute("aria-current",!staff&&b.dataset.page===page?"page":"false"));
 if(state.revision)setStatus("서버 재조회 ✓ · 버전 "+state.revision.slice(0,13)+" · "+state.versions+"개");
 else setStatus("서버 재조회 ✓ · 접수 기록 없음");
 blockInputs(loading)
}
function lock(msg){++epoch;state=null;loading=false;main.replaceChildren();$("#f06-secure").hidden=true;$("#f06-login").hidden=false;$("#f06-login-status").textContent=msg||"대표님 Google 계정으로 인증해 주세요.";void C.directButton($("#f06-google"),connect,s=>$("#f06-login-status").textContent=s)}
async function load(){
 if(!C.same())return lock("대표님 인증을 확인해 주세요.");
 const token=++epoch,s=scope;loading=true;state=null;setStatus("서버 조회 중…");blockInputs(true);main.innerHTML='<div class="f06-card"><p role="status">가상 고객 서버 기록을 조회하고 있어요.</p></div>';
 try{const data=await C.read(s);if(epoch!==token||scope!==s)return;state=data;loading=false;render();toast("서버 재조회 완료")}
 catch(e){if(epoch!==token)return;loading=false;state=null;blockInputs(false);setStatus("서버 재조회 실패 · "+e.message);main.innerHTML='<div class="f06-card"><h3>서버 기록 조회 실패</h3><p>'+esc(e.message)+'</p></div>'}
}
async function connect(){const t=$("#f06-login-status");t.textContent="기존 보험 계정 권한을 확인하고 있습니다.";try{await C.login();$("#f06-login").hidden=true;$("#f06-secure").hidden=false;await load()}catch(e){t.textContent=e.message;throw e}}
async function mutate(make){
 if(loading||!state||!C.same())return;
 const s=scope,token=++epoch,old=state;loading=true;blockInputs(true);setStatus("비공개 서버 저장 중…");
 try{const next=await make(old.record);const result=await C.save(s,{expected:old.revision,record:next});if(epoch!==token||scope!==s)return;state=result;loading=false;render();toast("Supabase 저장 · 해시 재조회 완료")}
 catch(e){if(epoch!==token)return;loading=false;state=old;render();setStatus("저장되지 않았거나 재확인 필요 · "+e.message);toast(e.message)}
}
async function fileUpload(f){if(!record())return toast("먼저 온이톡에서 가상 상담을 접수하세요.");await mutate(r=>M.attach(scope,r,f))}
async function sample(){if(loading||!record())return;const current=scope;try{const res=await fetch("f06-sample-receipt.pdf",{cache:"no-store"});if(!res.ok)throw Error("가상 PDF 불러오기 실패");const blob=await res.blob();if(current!==scope)return;await fileUpload(new File([blob],M.FILE,{type:"application/pdf"}))}catch(e){toast(e.message)}}
async function download(){const r=record();if(!r?.attachment||!C.same())return;const b=M.decode(r.attachment.bytesBase64);if(await M.hash(b)!==M.FIXTURE)return toast("원본 해시 불일치");const u=URL.createObjectURL(new Blob([b],{type:"application/pdf"})),a=document.createElement("a");a.href=u;a.download=M.FILE;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);toast("서버 재조회한 가상 PDF 원본 다운로드")}
$("#f06-hq").onclick=()=>void connect().catch(()=>{});
$("#f06-role").onclick=()=>{if(!loading){staff=!staff;render();window.scrollTo(0,0)}};
$("#f06-reload").onclick=()=>void load();
$("#f06-logout").onclick=()=>{C.leave();lock("검수를 종료했습니다. 기존 운영 로그인은 변경하지 않습니다.")};
$("#f06-customer").onchange=e=>{scope=e.target.value;staff=false;page="home";void load()};
document.querySelector(".f06-nav").onclick=e=>{const b=e.target.closest("[data-page]");if(b)setPage(b.dataset.page)};
main.onclick=e=>{const b=e.target.closest("[data-action]");if(!b||loading)return;const a=b.dataset.action;
 if(a.startsWith("go-"))setPage(a.slice(3));else if(a.startsWith("scenario:"))void mutate(r=>M.changeScenario(scope,r,a.slice(9)));else if(a==="sample")void sample();else if(a==="reply")void mutate(r=>M.reply(scope,r));else if(a==="download")void download()
};
main.onchange=e=>{if(e.target.id==="f06-file"&&e.target.files?.[0])void fileUpload(e.target.files[0])};
addEventListener("ielink-out",()=>lock("인증 만료 · 대표님 로그인 후 다시 확인해 주세요."));
setInterval(()=>{if(!$("#f06-secure").hidden&&!C.same())lock("인증 만료 · 대표님 로그인 후 다시 확인해 주세요.")},1500);
if(C.readyHQ())void connect().catch(()=>lock("기존 인증 확인 실패 · 대표님 Google 계정으로 다시 인증해 주세요."));
else lock("대표님 Google 계정으로 인증해 주세요.");
