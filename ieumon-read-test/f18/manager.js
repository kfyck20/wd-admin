/* tools/carrier10/build.js가 만든 파일 */
(async()=>{await F18.fetch("/");

'use strict';
const API='/functions/v1/manager-notebook';
const UW=[['ex','예외질환·부담보',['없음','있음']],['load','할증',['없음','있음']],['cap','누적 한도',['문제 없음','확인 필요']],['etc','추가 서류·심사',['없음','필요']]];
const tok=(new URLSearchParams(location.hash.slice(1)).get('t')||'').trim();
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='mnb:'+tok.slice(0,24);let pin='',D=null,tab='wait',cur=null,pick={};
async function call(op,extra={}){const r=await F18.fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({op,token:tok,pin,...extra})});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw Object.assign(new Error(j.message||'연결이 끊겼어요.'),{code:j.code||r.status});return j}
const stop=t=>{$('#cards').hidden=true;$('#m').innerHTML=`<section class="n-panel"><p class="er" style="margin:0">${esc(t)}</p><p style="margin:6px 0 0;color:#52647e">대표님께 새 링크를 받아 주세요.</p></section>`};
function lock(msg){$('#cards').hidden=true;$('#m').innerHTML=`<section class="n-panel"><h2 class="n-detail-head">비밀번호</h2><p style="margin:6px 0 0;color:#52647e">대표님께 받은 숫자 비밀번호를 넣어 주세요.</p><label for="pw">비밀번호</label><input id="pw" type="password" inputmode="numeric" autocomplete="off" maxlength="8"><p class="er" role="alert">${esc(msg||'')}</p><div class="ac"><button class="go" id="pwgo">열기</button></div></section>`;
 $('#pwgo').onclick=async()=>{pin=$('#pw').value.trim();await load()};$('#pw').onkeydown=e=>{if(e.key==='Enter')$('#pwgo').click()};$('#pw').focus()}
async function load(){if(!tok)return stop('링크가 올바르지 않아요.');if(!pin)return lock('');
 try{D=await call('resolve');/* 격리 수첩: PIN은 화면 메모리에만 유지하고 새로고침 시 다시 확인 */$('#hd').textContent=`${D.company} ${D.role==='sub'?'대직 ':''}매니저님 수첩`;draw()}
 catch(e){if(e.code==='PIN'){sessionStorage.removeItem(KEY);return lock('비밀번호가 맞지 않아요.')}if(e.code==='GONE')return stop('이 링크는 끊긴 링크예요.');if(e.code==='LOCK')return stop(e.message);if(e.code==='BAD')return stop(e.message);$('#m').innerHTML=`<p class="msg er">${esc(e.message)}</p>`}}
const no=r=>'의뢰 '+String(r.id).slice(-4);
function draw(){const a=D.requests||[],w=a.filter(r=>!r.reply&&!r.closed),d=a.filter(r=>r.reply||r.closed);$('#cards').hidden=false;$('#cw').textContent=w.length+'건';$('#cd').textContent=d.length+'건';
 if(cur){const r=a.find(x=>x.id===cur);if(r)return one(r);cur=null}
 const l=tab==='wait'?w:d;
 $('#m').innerHTML=`<div class="n-tabs" role="tablist"><button role="tab" data-t="wait" aria-selected="${tab==='wait'}">새 의뢰 ${w.length}</button><button role="tab" data-t="done" aria-selected="${tab==='done'}">회신한 의뢰 ${d.length}</button></div>`+
 (l.map(r=>`<button class="n-row" data-id="${esc(r.id)}"><div><b>${esc(no(r))} · ${esc(r.kind)}</b><br><small>${esc(r.date)}${r.who?' · '+esc(r.who):''}</small></div><span class="tg${r.reply?' ok':''}">${r.closed?'종료·보완 이전':r.reply?'회신함':'회신 대기'}</span></button>`).join('')||`<p class="msg">${tab==='wait'?'새 의뢰가 없어요.':'아직 회신한 의뢰가 없어요.'}</p>`)+
 `<p class="n-notice">고객님 이름과 연락처는 이 수첩에 나오지 않아요. 원수사 고객 등록은 대표님이 따로 알려 드려요.</p>`;
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;draw()});document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{cur=b.dataset.id;pick={};draw();scrollTo(0,0)})}
function one(r){if(r.closed&&!r.reply){$('#m').innerHTML='<button class="back" id="bk">‹ 의뢰 목록</button><p>종료되거나 보완된 이전 의뢰입니다.</p>';$('#bk').onclick=()=>{cur=null;draw()};return}const rp=r.reply;
 $('#m').innerHTML=`<button class="back" id="bk">‹ 의뢰 목록</button><section class="n-panel"><h2 class="n-detail-head">${esc(no(r))} · ${esc(r.kind)}</h2><dl><dt>받은 날</dt><dd>${esc(r.date)}</dd><dt>고객</dt><dd>${esc(r.who||'대표님께 여쭤 주세요')}</dd><dt>조건</dt><dd>${esc(r.ask||'적힌 조건이 없어요')}</dd></dl></section>`+
 (rp?`<section class="n-panel"><h3>보낸 회신</h3><dl><dt>제안서</dt><dd>${esc(rp.file)}${rp.attachment?' · PDF 보관 확인':' · 파일명 기록만'}</dd><dt>월 보험료</dt><dd>${esc(rp.fee??'미확인')}${rp.fee===null?'':'원'}</dd>${UW.map(u=>`<dt>${u[1]}</dt><dd class="${rp.uw?.[u[0]]===u[2][0]?'':'wn'}">${esc(rp.uw?.[u[0]]||'-')}</dd>`).join('')}<dt>전할 말</dt><dd>${esc(rp.say)}</dd>${rp.at?`<dt>보낸 날</dt><dd>${esc(rp.at)}</dd>`:''}</dl></section>`:
 `<section class="n-panel"><h3>회신 쓰기</h3><label for="rf">1. 제안서 PDF (가상 테스트 자료만)</label><input id="rf" type="file" accept="application/pdf,.pdf"><label for="rm">2. 월 보험료 (원)</label><input id="rm" inputmode="numeric" maxlength="12"><label>3. 인수사항</label>${UW.map(u=>`<div class="uq" role="group" aria-label="${u[1]}"><span>${u[1]}</span>${u[2].map(o=>`<button data-u="${u[0]}" data-v="${o}" aria-pressed="${pick[u[0]]===o}">${o}</button>`).join('')}</div>`).join('')}<label for="rs">4. 전할 말</label><textarea id="rs" maxlength="300" placeholder="고객님 이름과 주민번호는 적지 말아 주세요."></textarea><p class="er" id="rw" role="alert"></p><div class="ac"><button class="soft" id="cx">취소</button><button class="go" id="sv">회신 보내기</button></div></section>`);
 $('#bk').onclick=()=>{cur=null;draw()};if(rp)return;
 document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{pick[b.dataset.u]=b.dataset.v;document.querySelectorAll(`[data-u="${b.dataset.u}"]`).forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 $('#cx').onclick=()=>{cur=null;draw()};
 $('#sv').onclick=async()=>{const pdf=$('#rf').files[0],file=pdf?.name||'',fee=$('#rm').value.replace(/\D/g,''),say=$('#rs').value.trim(),w=$('#rw');
  if(!pdf||!file.toLowerCase().endsWith('.pdf')||pdf.size<10||pdf.size>3*1024*1024)return w.textContent='3MB 이하 PDF 파일을 선택해 주세요.';if(!+fee)return w.textContent='월 보험료를 숫자로 적어 주세요.';if(UW.some(u=>!pick[u[0]]))return w.textContent='인수사항 네 가지를 모두 골라 주세요.';if(/\d{6}\s*-?\s*[1-8]\d{6}/.test(file+say))return w.textContent='주민번호는 적을 수 없어요.';
  $('#sv').disabled=true;w.textContent='';try{const bytes=new Uint8Array(await pdf.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));await call('reply',{id:r.id,reply:{file,fee:+fee,uw:pick,say,pdf:btoa(binary)}});D=await call('resolve');cur=r.id;draw();$('#m').insertAdjacentHTML('afterbegin','<p class="okm" role="status">회신을 보냈어요. 가상 수신함에서 확인할 수 있어요.</p>')}catch(e){w.textContent=e.message;$('#sv').disabled=false}}}
load();

})();
