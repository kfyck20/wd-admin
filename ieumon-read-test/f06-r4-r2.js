'use strict';
const $=s=>document.querySelector(s),main=$('#main'),O=window.IEF06R4Owner;
const API='https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/ieumon-f06-intake-test-r4',KEY='sb_publishable_e0XUtaP9NJH1prrqKvf24Q_a_7bA5qR';
const scopes=['demo-a','demo-b'],names={'demo-a':'가상고객 A','demo-b':'가상고객 B'};
const samples=[{type:'image/jpeg',file:'f06-r3-sample-photo.jpg',name:'TEST_가상진료비사진.jpg',size:18412,sha:'2ffb0df7633afa69b3a80bcd4684d2a8daceac751a28cfe259b9cea59addce20'},{type:'application/pdf',file:'f06-sample-receipt.pdf',name:'TEST_가상진료비영수증.pdf',size:1411,sha:'7e3403c290e91ff465006dd30c16c175cec8b2779dd7f636b1ad58dd6f6d9c5a'}];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(t,a,cls='f06-secondary')=>'<button type="button" class="'+cls+'" data-action="'+esc(a)+'">'+esc(t)+'</button>';
const heading=(t,p)=>'<h1 class="f06-h1">'+esc(t)+'</h1><p class="f06-sub">'+esc(p)+'</p>';
const fmt=t=>new Intl.DateTimeFormat('ko-KR',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date(t));
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
let role=new URLSearchParams(location.search).get('staff')==='1'?'staff':'customer',scope='',code='',googleToken='',expires=0,consent=false,data=null,inbox=[],issued={},selected=[],busy=false,notice='',error=false,epoch=0;
let authGeneration=0,authTimer=0,authFedcm=false,practice=false;
const CID='525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com';
const f=new URLSearchParams(location.hash.slice(1));if(scopes.includes(f.get('scope'))&&/^[a-f0-9]{64}$/.test(f.get('code')||'')){role='customer';scope=f.get('scope');code=f.get('code');history.replaceState(null,'',location.pathname+'?customer=1')}
function toast(t){const n=$('#live');n.textContent=t;n.hidden=false;setTimeout(()=>{n.hidden=true},3500)}
function status(){return notice?'<div class="r3-status '+(error?'error':'')+'" role="status">'+esc(notice)+'</div>':''}
function set(t,e=false){notice=t;error=e;paintOni()}
function paintOni(){
 const label=$('#oni-live'),img=$('#oni-pose'),box=label?.closest('.r2-room-message');if(!label||!img)return;
 let pose='hello',text='고객수첩을 열어 주세요.',state='idle';
 if(error){pose='wait';text=notice;state='error'}
 else if(busy){pose=/재조회|조회 중|확인 중/.test(notice)?'find':/저장|접수/.test(notice)?'tidy':'work';text=notice;state='working'}
 else if(role==='staff'&&O.same()){pose='report';text=inbox.some(x=>x.record&&!x.review)?'확인할 접수 자료가 있어요.':'담당자 청구 수신함을 확인해 주세요.';state='ready'}
 else if(data?.review){pose='report';text='담당자 확인이 완료됐어요.';state='done'}
 else if(data?.record){pose='wait';text='접수가 완료됐어요. 담당자 확인을 기다리고 있어요.';state='ready'}
 else if(data){pose='hello';text='가상 사진이나 PDF를 보내 주세요.';state='ready'}
 if(practice&&data?.record&&!busy&&!error){pose='work';text='파일 선택 연습 중 · 서버 전송하지 않아요.';state='ready'}
 if(label.textContent!==text)label.textContent=text;
 if(img.dataset.pose!==pose){img.dataset.pose=pose;img.src='img/oni-pose/'+pose+'.webp';}
 if(box)box.dataset.state=state;
}

async function customer(op,extra={}){const r=await fetch(API,{method:'POST',headers:{apikey:KEY,'content-type':'application/json','x-f06-access':code,...(googleToken?{'x-f06-google':googleToken}:{})},body:JSON.stringify({op,scope,...extra}),cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(60000)});const j=await r.json().catch(()=>({}));if(!r.ok){if([401,403].includes(r.status)){data=null;code='';googleToken='';expires=0;selected=[];consent=false;practice=false}throw Error(j.error||'서버 응답 확인 ('+r.status+')')}return j}
function linkFor(s,t){return new URL(location.pathname+'?customer=1#scope='+s+'&code='+t,location.origin).href}
function loginStaff(){main.innerHTML=heading('고객수첩 접수 관리','대표님 Google 인증으로 가상 고객 A와 B의 접수 링크를 발급합니다.')+status()+'<section class="f06-card f06-login-card"><h3>대표님 보험 계정</h3><div id="google"></div>'+btn('기존 본진 Google 인증으로 연결','staff-login','f06-primary f06-wide')+'<p class="f06-muted" id="google-status">가상 테스트 전용</p></section>';void O.directButton($('#google'),staffConnect,s=>{$('#google-status').textContent=s});paintOni()}
async function staffConnect(){await O.login();await staffLoad()}
function loginCustomer(){main.innerHTML=heading('고객수첩을 열어 주세요','담당자가 발급한 가상 고객 접수 링크와 등록된 Google 계정이 모두 필요합니다.')+status()+'<section class="f06-card"><label class="r3-field">고객<select id="scope"><option value="demo-a">가상고객 A</option><option value="demo-b">가상고객 B</option></select></label><label class="r3-field">접수코드<input id="code" type="password" autocomplete="off" spellcheck="false" placeholder="발급받은 코드"></label>'+btn('Google 인증 준비','customer-login','f06-primary f06-wide')+'<div id="customer-google" style="margin-top:16px"></div><p class="r3-caption" id="customer-auth-status" role="status" aria-live="polite"></p><div class="r3-actions">'+btn('Google 로그인 방식 변경','customer-mode')+'</div><p class="r3-note">Google 계정 소유 확인 TEST입니다. 통신사 PASS 실명확인과 다릅니다. 실제 개인정보·의료자료 금지.</p></section>';if(scope)$('#scope').value=scope;if(code)$('#code').value=code;paintOni()}
function authMessage(t){const slot=$('#customer-auth-status');if(slot)slot.textContent=t;const label=$('#oni-live');if(label&&!data&&role==='customer')label.textContent=t}
function cancelAuth(){++authGeneration;clearTimeout(authTimer);authTimer=0}
async function googleReady(){
 cancelAuth();const generation=authGeneration,expectedScope=scope,expectedCode=code;
 const current=()=>generation===authGeneration&&scope===expectedScope&&code===expectedCode&&role==='customer'&&!data;
 authMessage('고객 접수코드를 서버에서 확인 중입니다.');
 try{const ch=await customer('challenge');if(!current())return;expires=ch.expires;
 for(let i=0;i<50&&!window.google?.accounts?.id;i++){await new Promise(r=>setTimeout(r,200));if(!current())return}
 if(!window.google?.accounts?.id)throw Error('Google 인증 버튼 준비 실패');
 const g=window.google.accounts.id;
 g.initialize({client_id:CID,nonce:ch.nonce,ux_mode:'popup',auto_select:false,button_auto_select:false,use_fedcm_for_button:authFedcm,callback:async res=>{
 if(!current()||!res?.credential)return;
 clearTimeout(authTimer);authTimer=0;
 authMessage('Google에서 응답을 받았습니다. 이음온 서버에서 계정을 검증 중입니다.');
 googleToken=res.credential;await readCustomer()
 }});
 const slot=$('#customer-google');
 if(slot){slot.replaceChildren();g.renderButton(slot,{type:'standard',theme:'outline',size:'large',text:'signin_with',shape:'pill',width:Math.min(320,slot.clientWidth||280),click_listener:()=>{
 if(!current())return;
 clearTimeout(authTimer);
 authMessage('Google 계정 선택 창이 열립니다. 등록된 계정을 선택하고 이음온 화면으로 돌아와 주세요.');
 authTimer=setTimeout(()=>{if(current())authMessage('아직 Google 인증 응답을 받지 못했습니다. 계정 선택 창이 열려 있는지 확인하거나 로그인 방식을 변경해 다시 시도해 주세요.')},25000)
 }})}
 authMessage((authFedcm?'브라우저 계정 선택 방식':'Google 팝업 방식')+' · 등록된 Google 계정을 선택해 주세요.');
 }catch(e){if(generation!==authGeneration)return;set(e.message,true);loginCustomer();authMessage(e.message);toast(e.message)}
}

function prep(r,staff=false){if(!r)return '';return '<section class="f06-card"><div class="f06-row"><h3>온이의 청구 준비</h3><span class="r3-pill">원문 검토 필요</span></div><p>접수 링크 발급 시 기존 약관 TEST 자료실 조회 · 기존 F24 엔진 사용</p>'+r.terms.map(t=>'<div class="r3-term"><strong>'+esc(t.insurer)+'</strong><p>'+esc(t.product)+' · '+esc(t.edition)+'</p><p class="r3-caption">'+(t.candidates.length?'기존 자료실에서 동일 상품·개정판 '+t.candidates.length+'건 찾음 · 실제 가입계약 연결 미확인':'일치 약관 없음 · 담당자 확인 필요')+'</p>'+(staff?t.candidates.filter(c=>c.fileId).map(c=>'<a class="f06-secondary" href="https://drive.google.com/file/d/'+esc(c.fileId)+'/view" target="_blank" rel="noopener noreferrer">기존 약관 원본 열기</a>').join(''):'')+'</div>').join('')+r.prep.groups.map(g=>'<div class="r3-term"><strong>'+esc(g.insurer)+'</strong>'+g.items.map(i=>'<p>'+esc(i.type)+' · '+esc(i.status)+'</p>').join('')+'<div class="r3-label">필요서류 후보</div><ul>'+g.docs.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="r3-label">청구서 초안</div><p>'+esc(g.draft.customer)+' · '+esc(g.draft.date)+' · 확정 담보 없음</p></div>').join('')+(r.indexed||[]).map(i=>'<div class="r3-term"><strong>'+esc(i.insurer)+' · 약관 원문 근거</strong><p>'+esc(i.status)+'</p>'+(i.rules||[]).map(rule=>'<div class="r3-quote"><strong>PDF '+rule.page+'쪽 · '+esc(rule.article)+'</strong><p>'+esc(rule.summary)+'</p></div>').join('')+'</div>').join('')+'<div class="r3-note">기존 원문에서 추출한 근거 색인입니다. 실제 계약·보험금 확정 및 보험사 전송은 하지 않습니다.</div></section>'}
function filesBox(r,staff=false){return r?.files.map((x,i)=>'<div class="r3-file"><div style="flex:1"><strong>'+esc(x.name)+'</strong><div class="r3-caption">'+x.size+' bytes · SHA-256 검수</div></div>'+(staff?btn('원본 받기','download:'+r.scope+':'+i):'')+'</div>').join('')||''}
function uploadFields(local=false){
 return '<div class="r2-upload-choices"><label class="r2-upload-tile"><span class="r2-upload-icon" aria-hidden="true">📷</span><strong>카메라로 촬영</strong><small>가상 TEST 카드만</small><input type="file" id="camera" accept="image/*" capture="environment" aria-label="카메라로 TEST 카드 촬영"></label><label class="r2-upload-tile"><span class="r2-upload-icon" aria-hidden="true">＋</span><strong>사진·PDF 선택</strong><small>휴대폰에 있는 파일</small><input type="file" id="file" accept="image/*,application/pdf,.pdf" multiple aria-label="가상 사진 또는 PDF 파일 선택"></label></div><details class="r2-samples"><summary>가상 검수 자료 받기·선택</summary><div class="r3-actions"><a class="f06-secondary" href="f06-r3-sample-photo.jpg" download>가상 촬영용 카드 받기</a><a class="f06-secondary" href="f06-sample-receipt.pdf" download>가상 PDF 받기</a></div><div class="r3-buttonrow">'+btn('가상 사진 선택','sample:0')+btn('가상 PDF 선택','sample:1')+'</div></details><div id="selection">'+selected.map(a=>'<div class="r3-file">'+(a.type==='image/jpeg'?'<img class="r3-photo" src="data:image/jpeg;base64,'+a.base64+'" alt="가상 영수증 사진">':'<span class="r2-file-symbol" aria-hidden="true">PDF</span>')+'<div><strong>'+esc(a.name)+'</strong><div class="r3-caption">'+a.size+' bytes · 파일 확인 완료</div></div>'+btn('제거','remove:'+a.type)+'</div>').join('')+'</div><p class="r3-caption">등록된 가상 PDF와 TEST 카드 촬영만 허용합니다. 직접 촬영은 축소·재인코딩됩니다.</p>'+(local?'<p class="r2-local-note">파일 형식·크기 검증만 합니다. 기존 서버 접수는 그대로 보존되며 선택 파일은 전송·저장되지 않습니다.</p>'+btn('파일 선택 연습 종료','practice-end','f06-secondary f06-wide'):'<label class="r3-consent"><input id="syntheticConsent" type="checkbox" '+(consent?'checked':'')+'> 실제 고객·의료정보가 없는 TEST 자료만 접수합니다.</label>'+btn('진료 완료 · 온이에게 접수','submit','f06-primary f06-wide'));
}
function progress(r){
 const steps=[['인증',true],['서류 접수',!!r],['청구 준비',!!r?.prep],['담당자 확인',!!data.review]];
 return '<ol class="r2-progress" aria-label="접수 진행 상태">'+steps.map(([label,done],i)=>'<li class="'+(done?'done':'')+'"><span aria-hidden="true">'+(done?'✓':i+1)+'</span><strong>'+label+'</strong><small>'+(done?'완료':'대기')+'</small></li>').join('')+'</ol>';
}
function customerRender(){
 if(!data){practice=false;loginCustomer();paintOni();return}
 const r=data.record;main.innerHTML=heading(data.name+'님, 안녕하세요','보험이 필요한 순간, 온이가 함께할게요.')+status()+'<section class="r2-journey f06-card"><div class="f06-row"><h3>나의 접수 진행</h3><span class="f06-state">Google 계정 인증 ✓</span></div>'+progress(r)+'<p class="r2-scenario">'+esc(data.scenario)+'</p><div class="r3-steps"><span>서류 접수 '+(r?'✓':'대기')+'</span><span>담당자 확인 '+(data.review?'✓':'대기')+'</span></div><p class="r3-record">'+(r?esc(r.requestId)+' · '+esc(data.review?data.review.status:r.status):'접수 내역 없음')+'</p></section><div class="r3-grid"><div class="r3-stack"><section class="f06-card r2-files"><h3>사진 또는 PDF 보내기</h3>'+(r?filesBox(r)+'<p class="r3-ack">Supabase 저장·재조회 완료</p>'+(!practice?btn('휴대폰 파일 선택 연습 (저장 안 함)','practice-start','f06-secondary f06-wide'):'<div class="r2-practice"><h4>파일 선택 연습 · 서버 전송 없음</h4>'+uploadFields(true)+'</div>'):'<p>진료 완료를 가정하고 TEST 영수증을 선택해 주세요.</p>'+uploadFields(false))+'</section><section class="f06-card"><h3>접수 상태 확인</h3><div class="r3-actions">'+btn('서버 재조회','customer-read')+btn('검수 종료','customer-out')+'</div></section></div><div>'+(r?'<section class="r2-prep-summary f06-card"><div class="f06-row"><h3>온이의 청구 준비</h3><span class="r3-pill">지급판정 보류</span></div><p>기존 약관 자료실과 F24 청구 준비를 연결했어요.</p><div class="r2-prep-stats"><div><strong>'+r.terms.filter(t=>t.candidates.length>0).length+'건</strong><small>상품·개정판 일치</small></div><div><strong>'+(r.indexed||[]).filter(i=>i.rules?.length).length+'건</strong><small>원문 근거 색인</small></div><div><strong>'+r.prep.groups.length+'건</strong><small>서류·초안 후보</small></div></div><details class="r2-prep-details" open><summary>약관 근거 · 필요서류 · 청구서 초안</summary>'+prep(r)+'</details></section>':'<section class="f06-card r2-prep-summary"><h3>온이의 청구 준비</h3><p>서류를 접수하면 기존 약관 자료실과 가상 가입보험 기준으로 준비하고 담당자에게 전달합니다.</p><div class="r2-empty-note">접수 전 · 약관 근거와 필요서류는 접수 후 확인할 수 있어요.</div></section>')+'</div></div>';disable();paintOni()
}
function staffRender(){if(!O.same()){loginStaff();return}main.innerHTML='<div class="r3-staff-header">'+heading('담당자 청구 수신함','Google 계정 확인과 독립 접수코드 · 실제 서버 접수 및 준비 확인')+'<div class="r3-actions">'+btn('서버 재조회','staff-read')+btn('검수 종료','staff-out')+'</div></div>'+status()+'<div class="r3-grid">'+scopes.map(s=>{const item=inbox.find(i=>i.scope===s),r=item?.record,issue=issued[s];return '<div class="r3-stack"><section class="f06-card"><div class="f06-row"><h3>'+names[s]+'</h3><span class="f06-state">'+(r?'접수 '+(item.review?'확인 완료':'도착'):'대기')+'</span></div><div class="r3-buttonrow">'+btn('고객 접수 링크 발급','issue:'+s,'f06-primary')+btn('링크 폐기','revoke:'+s)+'</div>'+(issue?'<p class="r3-caption">만료: '+fmt(issue.expires)+'</p><div class="r3-buttonrow"><a class="f06-secondary" data-customer-link="'+s+'" href="'+esc(linkFor(s,issue.token))+'" target="_blank" rel="noopener noreferrer">고객수첩 열기</a>'+btn('링크 복사','copy:'+s)+'</div>':'')+'</section><section class="f06-card r3-record"><h3>수신 자료</h3>'+(r?'<p>'+esc(r.requestId)+' · '+fmt(r.at)+'</p>'+filesBox(r,true)+(item.review?'<p class="r3-ack">담당자 확인 완료 · '+fmt(item.review.at)+'</p>':btn('담당자 확인 저장','ack:'+s,'f06-primary f06-wide')):'<div class="r3-placeholder">아직 접수 내역이 없습니다.</div>')+'</section>'+(r?prep(r,true):'')+'</div>'}).join('')+'</div>';disable();paintOni()}
function disable(){main.querySelectorAll('button,input,select').forEach(x=>x.disabled=busy)}
function render(){role==='staff'?staffRender():customerRender();paintOni()}
async function run(label,action,success='서버 확인 완료'){if(busy)return;busy=true;set(label);disable();const n=++epoch;try{await action();if(n===epoch)set(success)}catch(e){if(n===epoch){set(e.message||'처리 실패',true);toast(e.message)}}finally{if(n===epoch){busy=false;render()}}}
async function staffLoad(){await run('서버 수신함 확인 중…',async()=>{inbox=(await O.request({op:'staff-list'})).items})}
async function readCustomer(){await run('고객별 서버 조회 중…',async()=>{data=await customer('customer-read')})}
async function addFile(file){
 const isPDF=file.type==='application/pdf'||/\.pdf$/i.test(file.name||'');
 const type=isPDF?'application/pdf':'image/jpeg';
 if(selected.some(a=>a.type===type))throw Error('같은 형식은 하나만 선택하세요.');
 let bytes,isCaptured=false;
 if(isPDF){bytes=new Uint8Array(await file.arrayBuffer());const expected=samples[1];if(bytes.length!==expected.size||await digest(bytes)!==expected.sha)throw Error('등록된 가상 PDF만 허용합니다.')}
 else {
  if(!file.type.startsWith('image/')||file.size>15*1024*1024)throw Error('15MB 이하 TEST 사진을 선택하세요.');
  const raw=new Uint8Array(await file.arrayBuffer()),known=samples[0];if(raw.length===known.size&&await digest(raw)===known.sha)bytes=raw;
  else{const bitmap=await createImageBitmap(file);try{const scale=Math.min(1,900/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);ctx.fillStyle='#9c2332';ctx.font='bold 20px sans-serif';ctx.fillText('TEST / NO PERSONAL DATA',8,Math.min(canvas.height-8,28));let b=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.65));if(!b||b.size>150000) b=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.40));if(!b||b.size>150000)throw Error('가상 촬영 사진 크기 제한');bytes=new Uint8Array(await b.arrayBuffer());isCaptured=true}finally{bitmap.close()}}
 }
 let binary='';for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
 selected.push({type,name:isPDF?samples[1].name:(isCaptured?'TEST_직접촬영.jpg':samples[0].name),size:bytes.length,sha:await digest(bytes),base64:btoa(binary)})
}
async function sample(i){const x=samples[i];if(!x)return;const r=await fetch(x.file,{cache:'no-store'});if(!r.ok)throw Error('가상 샘플 조회 실패');const b=await r.blob();await addFile(new File([b],x.name,{type:x.type}))}
async function download(s,i){const x=inbox.find(v=>v.scope===s)?.record?.files[i];if(!x||!O.same())throw Error('대표 인증 또는 원본 확인');const b=Uint8Array.from(atob(x.base64),v=>v.charCodeAt(0));if(b.byteLength!==x.size||await digest(b)!==x.sha)throw Error('원본 해시 확인 실패');const u=URL.createObjectURL(new Blob([b],{type:x.type})),a=document.createElement('a');a.download=x.name;a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000)}
main.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||busy)return;const [a,s,i]=b.dataset.action.split(':');
 if(a==='staff-login'){void staffConnect().catch(e=>{set(e.message,true);loginStaff()})}
 else if(a==='staff-read')void staffLoad();
 else if(a==='staff-out'){O.leave();issued={};inbox=[];set('검수 종료');loginStaff()}
 else if(a==='issue')void run('고객 인증 발급 중…',async()=>{issued[s]=await O.request({op:'issue',scope:s})});
 else if(a==='revoke')void run('고객 인증 폐기 중…',async()=>{await O.request({op:'revoke',scope:s});delete issued[s]});
 else if(a==='copy'){if(issued[s])void navigator.clipboard.writeText(linkFor(s,issued[s].token)).then(()=>toast('가상 고객 인증 링크 복사 완료')).catch(()=>toast('복사 실패 · 고객수첩 열기 사용'))}
 else if(a==='ack')void run('담당자 확인 저장 중…',async()=>{await O.request({op:'staff-ack',scope:s});inbox=(await O.request({op:'staff-list'})).items});
 else if(a==='download')void download(s,Number(i)).catch(e=>toast(e.message));
 else if(a==='customer-mode'){if(!code||$('#scope')?.value!==scope||$('#code')?.value.trim()!==code){authMessage('고객과 접수코드를 확인한 뒤 Google 인증 준비를 눌러 주세요.');return}authFedcm=!authFedcm;googleToken='';void googleReady()}
 else if(a==='customer-login'){cancelAuth();scope=$('#scope').value;code=$('#code').value.trim();data=null;googleToken='';selected=[];consent=false;void googleReady()}
 else if(a==='customer-read')void readCustomer();
 else if(a==='practice-start'&&data?.record){practice=true;selected=[];consent=false;render()}
 else if(a==='practice-end'){practice=false;selected=[];consent=false;render()}
 else if(a==='customer-out'){cancelAuth();code='';scope='';googleToken='';expires=0;data=null;selected=[];consent=false;practice=false;window.google?.accounts?.id?.disableAutoSelect();set('검수 종료');loginCustomer()}
 else if(a==='sample')void run('샘플 원본 검증 중…',()=>sample(Number(s)),'파일 확인 완료 · 아직 서버 전송하지 않았어요.');
 else if(a==='remove'){selected=selected.filter(x=>x.type!==s);render()}
 else if(a==='submit'&&!practice&&!data?.record)void run('서버 접수 → 약관 조회 → 온이 준비 중…',async()=>{if(!selected.length)throw Error('먼저 가상 사진이나 PDF를 선택하세요.');if(!consent)throw Error('TEST 자료 동의가 필요합니다.');data=await customer('customer-submit',{event:'completed',syntheticConsent:true,files:selected.map(x=>({type:x.type,base64:x.base64}))});selected=[]})
});
function invalidatePendingInput(e){if(role!=='customer'||!['scope','code'].includes(e.target.id))return;cancelAuth();googleToken='';$('#customer-google')?.replaceChildren();authMessage('고객 또는 접수코드가 변경됐습니다. Google 인증 준비를 다시 눌러 주세요.')}
main.addEventListener('input',invalidatePendingInput);
main.addEventListener('change',e=>{if(['scope','code'].includes(e.target.id)){invalidatePendingInput(e);return}if(e.target.id==='syntheticConsent'){consent=e.target.checked;return}if(['file','camera'].includes(e.target.id)&&e.target.files?.length){const files=[...e.target.files];void run('파일 검증 중…',async()=>{for(const f of files)await addFile(f)},'파일 확인 완료 · 아직 서버 전송하지 않았어요.')}});
addEventListener('ielink-out',()=>{if(role==='staff'){issued={};inbox=[];set('대표 인증 종료');loginStaff()}});
addEventListener('hashchange',()=>{const f=new URLSearchParams(location.hash.slice(1)),nextScope=f.get('scope'),nextCode=f.get('code');if(scopes.includes(nextScope)&&/^[a-f0-9]{64}$/.test(nextCode||'')){++epoch;cancelAuth();busy=false;role='customer';scope=nextScope;code=nextCode;googleToken='';expires=0;data=null;selected=[];consent=false;practice=false;issued={};inbox=[];set('새 고객 인증 확인 중');history.replaceState(null,'',location.pathname+'?customer=1');loginCustomer();void googleReady()}});
setInterval(()=>{if(role==='staff'&&main.querySelector('.r3-staff-header')&&!O.same()){issued={};inbox=[];set('대표 인증 종료');loginStaff()}},2000);
if(role==='staff'){if(O.readyHQ())void staffConnect().catch(e=>{set(e.message,true);loginStaff()});else loginStaff()}else {loginCustomer();if(code)void googleReady()}

setInterval(()=>{if(role==='customer'&&googleToken&&expires>0&&Date.now()>expires){code='';googleToken='';data=null;selected=[];consent=false;practice=false;set('접수 인증이 만료됐습니다. 새 링크를 받으세요.',true);loginCustomer()}},2000);
