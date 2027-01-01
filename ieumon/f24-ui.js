(()=>{
'use strict';
const F=window.IEF24Core,$=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K='ieumon:f24:synthetic:v1';
const DEMO={
 'demo-a':{id:'demo-a',name:'가상 고객 A',existing:[],contracts:[
 {id:'DEMO-A-01',insurer:'가상 손해보험 A',product:'가상 실손 및 수술 담보',coverage:'실손의료비 / 수술비',status:'가상 유지 계약',terms:['가상 약관 A · 지급조건 미검증']},
 {id:'DEMO-A-02',insurer:'가상 생명보험 B',product:'가상 종합 담보',coverage:'진단비 / 입원일당 / 간병비',status:'가상 유지 계약',terms:[]}]},
 'demo-b':{id:'demo-b',name:'가상 고객 B',existing:[],contracts:[{id:'DEMO-B-01',insurer:'가상 손해보험 C',product:'가상 수술 담보',coverage:'수술비',status:'가상 유지 계약',terms:[]}]}
};
/* 보장분석의 확정 가입 내역과 고객수첩의 청구 요청을 넘겨받는다(가상). 약관이 이어진 것과 지급 조건이 확인된 것은 다르므로 후보는 '원문 확인 필요'로 남는다 */
const HO=window.IEHANDOFF,pickId=new Map;
function takeIn(){const sel=$('customer');sel.querySelector('optgroup')?.remove();if(!HO)return;const a=[...HO.list('ask').map(x=>[x,HO.claimSource(x.body,x.body.ask)]),...HO.list('policy').map(x=>[x,HO.claimSource(x.body)])];if(!a.length)return;const g=document.createElement('optgroup');g.label='다른 방에서 넘겨받은 고객';for(const [x,s] of a){DEMO[s.id]=s;pickId.set(x.id,s.id);g.append(new Option(s.label+(s.ask?' · '+s.ask.subject.slice(0,20):''),s.id))}sel.append(g)}
function dropIn(){$('customer').querySelector('optgroup')?.remove();for(const k of pickId.values())delete DEMO[k];pickId.clear()}
let cloud=false,revision=null,busy=false,requests=new Map();
let mode='sample',source=DEMO['demo-a'],car=[],cases=[],chosen=null,selected=new Set(),embedded=window.parent!==window;
const descriptions={silson:'실손24 공식 사이트 · 매 청구 건별 위임 확인 · 고객 본인 최종 전송. 인증 대행 없음.',direct:'보험사 공식 앱·홈페이지·팩스·우편 등. 필요서류와 대리청구 가능 여부는 해당 보험사 안내에서 직접 확인.',transfer:'보험사 간 실손 서류 접수대행 후보 · 해당 보험사 적용 여부와 대상 보험사, 건별 동의를 확인. 설계사 대리접수와 다릅니다.'};
function read(){if(mode!=='sample')return[];try{const a=JSON.parse(localStorage.getItem(K)||'[]');return Array.isArray(a)?a.filter(c=>Object.hasOwn(DEMO,c.customerId)):[]}catch{return[]}}
function rpc(action,value){return new Promise((resolve,reject)=>{const request=crypto.randomUUID(),timeout=setTimeout(()=>{requests.delete(request);reject(Error('서버 응답이 늦습니다. 먼저 서버 재조회해 주세요.'))},80000);requests.set(request,{resolve,reject,timeout});parent.postMessage({type:'ie-f24-storage',scope:source.id,request,action,value},location.origin)})}
function lock(v){busy=v;$('create').disabled=v;$('customer').disabled=v;$('prepare').disabled=v;$('cloudReload').disabled=v;document.querySelectorAll('[data-next]').forEach(b=>b.disabled=v)}
async function sync(){if(!cloud||busy)return;lock(true);$('cloudstatus').textContent='보험 전용 서버에서 고객별 가상 기록을 읽는 중…';try{const r=await rpc('read');revision=r.revision;cases=r.cases;renderClaims();$('cloudstatus').textContent='서버 재조회 완료 · '+cases.length+'건'+(revision?' · 버전 '+revision.slice(0,13):' · 신규 고객');feedback('서버 재조회 완료.')}catch(e){revision=null;cases=[];renderClaims();$('cloudstatus').textContent='조회 실패 · 재조회 필요';feedback(e.message,true)}finally{lock(false)}}
async function save(next){if(cloud){if(busy)throw Error('서버 작업을 마친 뒤 진행하세요.');lock(true);$('cloudstatus').textContent='비공개 저장 및 동일 버전 재조회 중…';try{const r=await rpc('save',{expected:revision,cases:next.filter(c=>c.customerId===source.id)});revision=r.revision;cases=r.cases;$('cloudstatus').textContent='Supabase 저장·동일 버전 재조회 완료 · '+cases.length+'건 · '+revision.slice(0,13)}catch(e){$('cloudstatus').textContent='저장 확인 실패 · 재조회 필요';throw e}finally{lock(false)}return}
 if(mode==='sample'){try{localStorage.setItem(K,JSON.stringify(next));if(localStorage.getItem(K)!==JSON.stringify(next))throw Error()}catch{throw Error('가상 자료 저장에 실패했습니다. 브라우저 저장 권한을 확인하세요.')}}cases=next}
window.addEventListener('message',e=>{if(!cloud||!embedded||e.origin!==location.origin||e.source!==parent||e.data?.type!=='ie-f24-storage-result')return;const p=requests.get(e.data.request);if(!p)return;clearTimeout(p.timeout);requests.delete(e.data.request);e.data.error?p.reject(Error(e.data.error)):p.resolve(e.data.result)});
$('cloudReload').onclick=sync;
function feedback(text,error=false){$('feedback').textContent=text;$('feedback').classList.toggle('error',error);$('feedback').classList.toggle('success',!error&&!!text)}
const own=()=>cases.filter(c=>c.customerId===source.id);

const P=window.IEF24Prep;
let generated=null;
const eventList=()=>[...$('prepEvents').querySelectorAll('input:checked')].map(e=>e.value);
function clearPrep(){generated=null;$('prepResult').replaceChildren();$('prepStatus').textContent='자료를 선택하면 온이가 준비할게요.'}
function initPrep(){
 clearPrep();
 window.IEF2404?.bind(source.from?'handoff':mode,source,eventList);
 $('prepEvents').innerHTML=Object.values(P.kinds).map(v=>'<label class="check"><input type="checkbox" value="'+esc(v)+'" '+(mode==='sample'&&!source.from&&['진료비 발생','수술 시행'].includes(v)?'checked':'')+'>'+esc(v)+'</label>').join('');
 $('prepDate').value=mode==='sample'&&!source.from?'2026-12-29':'';
 $('prepSummary').value=source.ask?source.ask.subject:source.from?'':mode==='sample'?'가상 고객의 진료비 및 수술 기록 검토 (연습 전용)':'';
 const list=candidateList();
 $('prepTerms').innerHTML=source.from?'<p class="prep-note">'+esc(source.from)+'의 확정 분석 '+esc(source.analysis)+'에서 받은 가입 내역입니다. 약관이 연결된 계약도 지급조건 조항은 아직 대조하지 않아 판단을 보류합니다.'+(source.ask?' 고객수첩 요청, 첨부 '+esc(source.ask.files)+'건.':'')+'</p>':mode==='sample'?'<p class="prep-note">가상 약관 A는 연습용 원문과 조항을 제공하고, 약관이 없는 계약은 판단을 보류합니다.</p>':list.length?'<details><summary>연결 약관 원문 근거 확인</summary><p class="prep-note">원문 조항을 열어 판본·담보·보장조건 대조 후 발췌를 입력하세요. 제목만으로는 자동 판정하지 않습니다. 창 종료 시 발췌가 사라집니다.</p>'+list.map((r,i)=>{
 const c=source.contracts.find(c=>c.id===r.contractId), refs=c?.termRefs||[];
 return '<div class="prep-source" data-term-index="'+i+'"><strong>'+esc(r.insurer+' · '+r.type)+'</strong><p class="prep-note">'+esc(r.product)+'</p>'+(refs.length?'<div class="field"><label>연결 약관</label><select data-term-digest><option value="">선택</option>'+refs.map(t=>'<option value="'+esc(t.digest)+'">'+esc(t.title+(t.edition?' · '+t.edition:''))+'</option>').join('')+'</select></div>'+refs.filter(t=>t.fileId).map(t=>'<p class="prep-note"><a href="https://drive.google.com/file/d/'+esc(t.fileId)+'/view" target="_blank" rel="noopener noreferrer">기존 비공개 약관 원문 열기</a> · '+esc(t.title)+'</p>').join('')+'<div class="field"><label>조항·페이지</label><input data-term-ref maxlength="180" placeholder="조항 / 페이지 / 판본"></div><div class="field"><label>지급조건 원문 발췌</label><textarea data-term-quote maxlength="2000"></textarea></div><div class="field"><label>면책·감액·기간·추가 조건</label><textarea data-term-limit maxlength="700"></textarea></div><label class="check"><input type="checkbox" data-term-ok>연결된 원문과 담보·판본·사고 유형을 직접 대조했습니다.</label>':'<p class="prep-note">일치하는 연결 약관 원문 확인 필요</p>')+'</div>';
 }).join('')+'</details>':'';
}
function prepEdits(){
 const list=candidateList(),out={};
 $('prepTerms').querySelectorAll('[data-term-index]').forEach(el=>{
  const item=list[+el.dataset.termIndex],val=q=>el.querySelector(q)?.value?.trim()||'';
  if(!item||!el.querySelector('[data-term-ok]')?.checked)return;
  const ref=val('[data-term-ref]'),quote=val('[data-term-quote]'),limit=val('[data-term-limit]');
  if(!ref||!quote||!limit)return;
  out[item.contractId+'|'+item.type]={digest:val('[data-term-digest]'),ref,quote,limit,event:P.kinds[item.type],verified:true};
 });return out;
}
function draftText(g){
 const d=g.draft;
 return (d.sample?'[가상 TEST · 실제 제출 금지]\n':'[보험금 청구서 작성용 초안 · 미제출]\n')+'보험사: '+d.insurer+'\n고객: '+d.customer+'\n진료·사고일: '+d.date+'\n청구 내용: '+d.summary+'\n가입상품: '+[...new Set(d.policy)].join(' / ')+'\n검토 후보: '+(d.coverage.join(', ')||'원문 확인 필요')+'\n추가 확인 담보: '+(d.unverified.join(', ')||'없음')+'\n\n준비서류 후보\n'+g.docs.map(x=>'• '+x).join('\n')+'\n\n원본·추가확인\n'+d.unknown.map(x=>'• '+x).join('\n')+'\n\n보험사 양식 확인·청구인 서명 후 별도 접수. 지급액과 지급 여부는 확정하지 않습니다.';
}
function runPrep(){
 if(busy)return;
 const date=$('prepDate').value,events=eventList(),summary=$('prepSummary').value.trim();
 if(!date||!events.length||!summary){clearPrep();$('prepStatus').textContent='진료일·진료 사실·청구 내용을 모두 확인해 주세요.';return}
 generated=P.prepare(source,events,{date,summary},car,prepEdits(),mode==='sample');
 const g=generated;
 $('prepStatus').textContent='온이가 검토했어요. 청구 검토 후보 '+g.rows.filter(r=>r.status==='청구 검토 후보').length+'건 · 보험사별 준비 초안 '+g.groups.length+'건 · 지급 확정 아님';
 const safeurl=u=>/^https:\/\//i.test(u||'');
 $('prepResult').innerHTML='<h3>약관 대조 결과</h3>'+g.rows.map(r=>'<article class="prep-card"><div class="prep-badge">'+esc(r.status)+'</div><h3>'+esc(r.insurer)+' · '+esc(r.type)+'</h3><p class="small">'+esc(r.why)+'</p>'+(r.evidence?'<div class="quote"><strong>'+esc(r.evidence.ref)+'</strong><br>'+esc(r.evidence.quote)+'<br><span class="small">추가 확인: '+esc(r.evidence.limit)+'</span></div>':'')+'</article>').join('')+'<h3 style="margin-top:17px">보험사별로 준비한 서류와 청구서 초안</h3>'+(g.groups.length?g.groups.map((c,i)=>'<article class="prep-card"><h3>'+esc(c.insurer)+'</h3><p class="small">검토 후보 '+c.confirmed.length+'건 · 확인 필요 '+(c.items.length-c.confirmed.length)+'건</p><ul>'+c.docs.map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul><p class="prep-note">기존 청구 길잡이 기준의 준비 후보입니다. 보험사별 최신 안내·대리청구 조건은 확인해야 합니다.</p>'+(c.official&&safeurl(c.official.url)?'<p class="prep-note"><a target="_blank" rel="noopener noreferrer" href="'+esc(c.official.url)+'">공식 필요서류·접수 안내</a> · '+esc(c.official.note)+'</p>':'<p class="prep-note">'+(mode==='sample'?'가상 보험사: 실제 보험사 서류·양식은 아래에서 연습용으로 확인하세요.':'보험사별 공식 안내 경로 확인 필요')+'</p>')+'<details open><summary>청구서 작성용 초안</summary><div class="draft" data-prep-draft="'+i+'">'+esc(draftText(c))+'</div><div class="buttons"><button data-prep-copy="'+i+'">초안 복사</button><button data-prep-print="'+i+'">초안 인쇄·PDF</button>'+(mode==='live'&&embedded?'<button data-prep-form="'+i+'">기존 보험사 청구서 열기</button>':'')+'</div></details></article>').join(''):'<p class="notice warn">선택된 진료 사실과 맞는 담보명이 없습니다. 누락된 계약·담보 및 약관을 확인하세요.</p>')+(mode==='sample'?'<div class="prep-card"><h3>실제 보험사 공식 서류 안내 (가상 고객과 무관)</h3>'+Object.entries(P.refs).map(([n,r])=>'<p class="prep-note"><a href="'+esc(r.url)+'" rel="noopener noreferrer" target="_blank">'+esc(n)+' 공식 서류 안내</a> · '+esc(r.note)+'</p>').join('')+'</div>':'');
}
$('prepRun').onclick=runPrep;
$('oniPrep').addEventListener('input',e=>{if(!e.target.closest('#prepResult'))clearPrep()});
$('oniPrep').addEventListener('change',e=>{if(!e.target.closest('#prepResult'))clearPrep()});
$('prepResult').addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||!generated)return;
 const i=Number(b.dataset.prepCopy??b.dataset.prepPrint??b.dataset.prepForm),g=generated.groups[i];if(!g)return;
 if(b.hasAttribute('data-prep-copy')){try{await navigator.clipboard.writeText(draftText(g));$('prepStatus').textContent='작성용 초안을 복사했어요. 수신·제출은 하지 않았습니다.'}catch{$('prepStatus').textContent='복사를 사용할 수 없습니다. 초안 글을 직접 선택하세요.'}}
 if(b.hasAttribute('data-prep-print')){$('prepPrint').textContent=draftText(g);window.print();$('prepPrint').textContent=''}
 if(b.hasAttribute('data-prep-form')&&mode==='live'&&embedded){if(confirm('작성용 초안은 아직 저장되지 않습니다. 기존 보험사 서식에서 내용을 확인·입력해 주세요. 실제 접수하지 않습니다.'))parent.postMessage({type:'ie-f24-guide',action:'claimnew'},location.origin)}
});

const candidateList=()=>F.candidates(source);
function renderSource(){selected.clear();chosen=null;$('source').textContent=(source.label||source.name)+' · 가입보험 '+source.contracts.length+'건 · 기존 청구기록 '+(source.existing||[]).length+'건 · '+(mode==='sample'?'가상 원본':'기존 원본 읽기 전용');
 const list=candidateList();$('candidates').innerHTML=list.length?list.map((x,i)=>'<div class="tile"><label><input type="checkbox" data-item="'+i+'"><div><strong>'+esc(x.type)+'</strong><span class="small"> · '+esc(x.insurer)+'</span><p>'+esc(x.product)+'</p><div class="small">근거: '+esc(x.source)+' · '+esc(x.status)+'<br>보장 기록: '+esc(x.coverage)+'<br>약관: '+esc(x.term.length?x.term.join(', '):'연결 확인 필요')+'</div></div></label></div>').join(''):'<div class="notice warn">등록된 보험 원본이 없습니다. 후보나 지급액을 만들지 않습니다.</div>';
 const insurers=[...new Set(list.map(x=>x.insurer))];$('insurer').innerHTML='<option value="">보험사 선택</option>'+insurers.map(n=>'<option>'+esc(n)+'</option>').join('');$('date').value='';renderRoutes();renderClaims();initPrep()
}
function renderRoutes(){
 const selectedRoute=document.querySelector('input[name=route]:checked')?.value||'direct';
 $('routes').innerHTML=Object.entries(F.routes).map(([k,v])=>'<label class="route"><input type="radio" name="route" value="'+k+'" '+(k===selectedRoute?'checked':'')+'><div><strong>'+esc(v)+'</strong><p class="small">'+esc(descriptions[k])+'</p></div></label>').join('');
 updateOfficial();
}
function updateOfficial(){const r=document.querySelector('input[name=route]:checked')?.value||'direct',ins=$('insurer').value,official=car.find(a=>a.name===ins);
 let h='<b>준비할 서류 확인</b><br>청구서·동의서, 진료 관련 증빙은 사고와 약관 및 해당 보험사 원본 안내에 따라 확인합니다. 필요서류와 지급조건이 확인되지 않으면 단정하지 않습니다.';
 if(r==='silson')h+='<br><a href="https://www.silson24.or.kr/" rel="noopener noreferrer" target="_blank">실손24 공식 사이트 열기</a>';
 else if(official){const href=official.claim||official.homepage;if(/^https:\/\//i.test(href||''))h+='<br><a href="'+esc(href)+'" rel="noopener noreferrer" target="_blank">'+esc(ins)+' 공식 안내'+(official.claim?'':' (홈페이지에서 청구 안내 확인)')+'</a>';if(official.phone)h+='<br>기존 보험사 안내 고객센터: '+esc(official.phone)}
 else h+='<br>실제 보험사 안내는 기존 청구실·매뉴얼로 확인합니다.';
 $('official').innerHTML=h;
}
const actions={
 '준비 중':[['review','원본·서류 검토 완료','가입보험과 약관, 보험사별 필요서류 확인']],
 '고객 동의 대기':[['consent','건별 동의 확인','이 청구 건의 위임·동의와 본인 최종 전송 또는 공식 접수 방식 확인']],
 '전송 대기':[['receipt','접수 증빙 확인','실제 접수증·보험사 접수 확인(가상 TEST는 가상 증빙)']],
 '접수 확인':[['additional','추가서류 요청','보험사 요청 내용 확인'],['reviewing','심사 중','보험사 진행 증빙 확인'],['result','지급·부지급 확인','보험사 확정 결과 확인']],
 '추가서류':[['reviewing','심사 중','추가서류 전달 및 보험사 심사 확인']],
 '심사 중':[['additional','추가서류 요청','보험사 요청 내용 확인'],['result','지급·부지급 확인','보험사 확정 결과 확인']]
};
function renderClaims(){
 const list=own();$('count').textContent=list.length+'건';if(!list.length){$('claims').innerHTML='<p class="notice">아직 준비된 청구 건이 없어요. 보험사와 담보 후보를 선택해 주세요.</p>';renderDraft();return}
 $('claims').innerHTML=list.map(c=>{
 const options=actions[c.status]||[];
 return '<article class="claim" data-case="'+esc(c.id)+'"><h3>'+esc(c.insurer)+' · '+esc(c.date)+'</h3><p class="small">'+esc(c.items.map(i=>i.type).join(' · '))+' / '+esc(F.routes[c.route])+'</p><div class="step">'+F.statuses.map(s=>'<span class="status '+(s===c.status?'active':'')+'">'+s+'</span>').join('')+'</div>'+
 (c.result?'<p class="notice success">확정 결과(기록): '+esc(c.result.kind)+' · '+esc(c.result.reference)+'</p>':'')+
 (options.length?'<div class="field"><label>다음 처리</label><select data-action>'+options.map(([k,l])=>'<option value="'+k+'">'+l+'</option>').join('')+'</select></div><div class="field"><label>증빙 참조 또는 확인 메모</label><input data-ref maxlength="140" placeholder="'+(mode==='sample'?'가상 증빙 번호':'증빙 참조만 · 의료정보·인증번호 금지')+'"></div><div class="field hidden" data-result-wrap><label>확정 결과</label><select data-result><option value="">선택</option><option>지급</option><option>부지급</option></select></div><label class="check"><input type="checkbox" data-confirm><span data-check-text>'+esc(options[0][2])+'</span></label><div class="buttons"><button class="primary" data-next>확인 후 상태 기록</button><button data-draft>고객 안내 초안</button></div>':'<button data-draft>고객 안내 초안</button>')+
 '<details><summary>기록 이력 '+c.history.length+'건</summary>'+c.history.map(h=>'<p class="small">'+esc(h.status)+' · '+esc(h.at.slice(0,16).replace('T',' '))+(h.reference?' · '+esc(h.reference):'')+'</p>').join('')+'</details></article>'
 }).join('');
 if(!list.some(c=>c.id===chosen))chosen=list[0].id;renderDraft()
}
function renderDraft(){
 const c=own().find(x=>x.id===chosen);$('copy').disabled=!c;
 $('draft').textContent=c?source.name+'님, '+c.insurer+' 보험금 청구를 '+c.status+' 단계로 확인하고 있어요. '+(c.status==='준비 중'?'가입보험과 약관을 검토한 뒤 필요한 서류를 안내드릴게요.':c.status==='고객 동의 대기'?'이번 청구에 필요한 동의 및 접수 방식 확인을 부탁드립니다.':c.status==='전송 대기'?'공식 접수 후 접수 확인을 부탁드립니다.':c.status==='추가서류'?'보험사에서 추가서류 확인을 요청했습니다. 필요한 서류를 확인해 다시 안내드릴게요.':c.status==='지급·부지급 확인'?'보험사의 확정 결과를 확인하여 안내드리겠습니다.':'보험사 진행상황을 확인하고 추가 안내드릴게요.')+' 지급 여부와 금액은 보험사 심사 결과에 따릅니다.':'청구 준비 건을 선택하면 안내 초안이 표시됩니다.';
}
async function create(){
 if(busy)return;try{const list=candidateList(),items=[...selected].map(i=>list[i]).filter(Boolean);const c=F.newCase(source,$('date').value,$('insurer').value,items,document.querySelector('input[name=route]:checked')?.value,cases);if(source.ask)c.ask=source.ask.id;
 await save([...cases,c]);chosen=c.id;renderClaims();feedback(cloud?'Supabase 가상 청구 저장·재조회 완료.':mode==='sample'?'가상 청구 준비 건 저장 완료.':'원본 변경 없이 청구 준비 초안을 만들었습니다. 창 닫으면 초안이 사라집니다.')}
 catch(e){feedback(e.message,true)}
}
$('candidates').addEventListener('change',e=>{if(e.target.matches('[data-item]')){const i=+e.target.dataset.item;if(e.target.checked){selected.add(i);if(!$('insurer').value)$('insurer').value=candidateList()[i].insurer}else selected.delete(i);updateOfficial()}});
$('routes').addEventListener('change',updateOfficial);$('insurer').addEventListener('change',updateOfficial);$('create').onclick=create;
$('customer').onchange=()=>{if(mode!=='sample'||busy)return;source=DEMO[$('customer').value];if(cloud){cases=[];revision=null}renderSource();feedback('');if(cloud)void sync()};
$('prepare').onclick=()=>{if(busy)return;const q=$('command').value.trim();if(!F.match(q))return feedback('예: 가상 고객 A 보험금 청구 준비해 줘',true);if(mode==='sample'){const hit=Object.values(DEMO).filter(c=>q.includes(c.label||c.name)),long=hit.sort((a,b)=>(b.label||b.name).length-(a.label||a.name).length)[0],found=hit.filter(c=>c===long||!(long.label||long.name).includes(c.label||c.name)||c.label===long.label);if(found.length!==1)return feedback('가상 고객 A 또는 B를 명확하게 지정하세요.',true);source=found[0];$('customer').value=source.id;if(cloud){cases=[];revision=null}renderSource();if(cloud)void sync().then(()=>runPrep());else runPrep();feedback('온이가 '+source.name+'의 가상 가입보험에서 담보 후보를 찾았어요. 실제 지급조건은 약관 확인이 필요합니다.')}else feedback('선택한 고객의 가입보험 후보를 표시했습니다.')};
$('claims').addEventListener('change',e=>{if(!e.target.matches('[data-action]'))return;const article=e.target.closest('[data-case]'),c=own().find(x=>x.id===article.dataset.case);const a=(actions[c.status]||[]).find(x=>x[0]===e.target.value);article.querySelector('[data-check-text]').textContent=a[2];article.querySelector('[data-confirm]').checked=false;article.querySelector('[data-result-wrap]').classList.toggle('hidden',a[0]!=='result')});
$('claims').addEventListener('click',async e=>{if(busy)return;const article=e.target.closest('[data-case]');if(!article)return;const c=own().find(x=>x.id===article.dataset.case);if(!c)return;if(e.target.matches('[data-draft]')){chosen=c.id;renderDraft();return}if(!e.target.matches('[data-next]'))return;try{const next=F.transition(c,article.querySelector('[data-action]').value,{ref:article.querySelector('[data-ref]').value,confirm:article.querySelector('[data-confirm]').checked,result:article.querySelector('[data-result]').value});await save(cases.map(x=>x.id===c.id?next:x));chosen=c.id;renderClaims();feedback('상태 기록 완료: '+next.status+(cloud?' (Supabase 저장·재조회)':mode==='sample'?' (가상 TEST)':' (현재 창에서만 유지)'))}catch(err){feedback(err.message,true)}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').textContent);feedback('안내문 복사 완료. 수신자를 확인한 뒤 직접 보내세요.')}catch{feedback('자동 복사를 사용할 수 없습니다. 안내문을 직접 선택해 복사하세요.',true)}};
$('originalGuides').addEventListener('click',e=>{if(e.target.dataset.guide&&embedded)parent.postMessage({type:'ie-f24-guide',action:e.target.dataset.guide},location.origin)});
window.addEventListener('message',e=>{if(!embedded||e.origin!==location.origin||e.source!==parent||e.data?.type!=='ie-f24-open')return;const p=e.data.payload;if(p?.mode==='live'&&p.source){source=p.source;mode='live';cases=[];$('formGuide').classList.remove('hidden');$('customerWrap').classList.add('hidden');$('liveName').classList.remove('hidden');$('liveName').textContent=source.name+'님';$('commandWrap').classList.add('hidden');$('customerMode').textContent='원본 읽기';$('modeNote').textContent='고객 가입보험 원본 읽기 · 현재 창에서 청구 준비';$('storeNote').textContent='실제 고객 초안은 이 창에서만 유지합니다. 고객 DB 저장·실제 접수·외부발송 없음.'}else if(p?.mode==='sample'){mode='sample';source=DEMO['demo-a'];cloud=p.cloud===true;if(cloud)dropIn();else if(DEMO[pickId.get(p.pick)]){source=DEMO[pickId.get(p.pick)];$('customer').value=source.id}cases=cloud?[]:read();if(!cloud)$('modeNote').textContent='가상 고객 TEST · 이 브라우저에만 저장';if(cloud){$('cloudbar').classList.remove('hidden');$('modeNote').textContent='가상 고객 TEST · 보험 전용 Supabase 비공개 버전 저장';$('storeNote').textContent='가상 고객 A·B만 분리 보관합니다. 실제 고객자료·접수·발송 없음. 증빙 메모는 가상 또는 TEST로 시작하세요.'}}car=Array.isArray(p.car)?p.car:[];$('originalGuides').classList.remove('hidden');renderSource();if(cloud)void sync()});
if(embedded){$('create').disabled=true;$('modeNote').textContent='보험 계정에서 자료 연결 대기';window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='ie-f24-open'&&!busy)$('create').disabled=false});}
window.addEventListener("ie-f2404-ready",()=>window.IEF2404?.bind(source.from?'handoff':mode,source,eventList));
takeIn();if(!embedded){const k=pickId.get(new URLSearchParams(location.search).get('pick'));if(k){source=DEMO[k];$('customer').value=k}}
cases=read();renderSource();
})();
