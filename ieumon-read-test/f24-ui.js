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
const candidateList=()=>F.candidates(source);
function renderSource(){selected.clear();chosen=null;$('source').textContent=source.name+' · 가입보험 '+source.contracts.length+'건 · 기존 청구기록 '+(source.existing||[]).length+'건 · '+(mode==='sample'?'가상 원본':'기존 원본 읽기 전용');
 const list=candidateList();$('candidates').innerHTML=list.length?list.map((x,i)=>'<div class="tile"><label><input type="checkbox" data-item="'+i+'"><div><strong>'+esc(x.type)+'</strong><span class="small"> · '+esc(x.insurer)+'</span><p>'+esc(x.product)+'</p><div class="small">근거: '+esc(x.source)+' · '+esc(x.status)+'<br>보장 기록: '+esc(x.coverage)+'<br>약관: '+esc(x.term.length?x.term.join(', '):'연결 확인 필요')+'</div></div></label></div>').join(''):'<div class="notice warn">등록된 보험 원본이 없습니다. 후보나 지급액을 만들지 않습니다.</div>';
 const insurers=[...new Set(list.map(x=>x.insurer))];$('insurer').innerHTML='<option value="">보험사 선택</option>'+insurers.map(n=>'<option>'+esc(n)+'</option>').join('');$('date').value='';renderRoutes();renderClaims()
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
 if(busy)return;try{const list=candidateList(),items=[...selected].map(i=>list[i]).filter(Boolean);const c=F.newCase(source,$('date').value,$('insurer').value,items,document.querySelector('input[name=route]:checked')?.value,cases);
 await save([...cases,c]);chosen=c.id;renderClaims();feedback(cloud?'Supabase 가상 청구 저장·재조회 완료.':mode==='sample'?'가상 청구 준비 건 저장 완료.':'원본 변경 없이 청구 준비 초안을 만들었습니다. 창 닫으면 초안이 사라집니다.')}
 catch(e){feedback(e.message,true)}
}
$('candidates').addEventListener('change',e=>{if(e.target.matches('[data-item]')){const i=+e.target.dataset.item;if(e.target.checked){selected.add(i);if(!$('insurer').value)$('insurer').value=candidateList()[i].insurer}else selected.delete(i);updateOfficial()}});
$('routes').addEventListener('change',updateOfficial);$('insurer').addEventListener('change',updateOfficial);$('create').onclick=create;
$('customer').onchange=()=>{if(mode!=='sample'||busy)return;source=DEMO[$('customer').value];if(cloud){cases=[];revision=null}renderSource();feedback('');if(cloud)void sync()};
$('prepare').onclick=()=>{if(busy)return;const q=$('command').value.trim();if(!F.match(q))return feedback('예: 가상 고객 A 보험금 청구 준비해 줘',true);if(mode==='sample'){const found=Object.values(DEMO).filter(c=>q.includes(c.name));if(found.length!==1)return feedback('가상 고객 A 또는 B를 명확하게 지정하세요.',true);source=found[0];$('customer').value=source.id;if(cloud){cases=[];revision=null}renderSource();if(cloud)void sync();feedback('온이가 '+source.name+'의 가상 가입보험에서 담보 후보를 찾았어요. 실제 지급조건은 약관 확인이 필요합니다.')}else feedback('선택한 고객의 가입보험 후보를 표시했습니다.')};
$('claims').addEventListener('change',e=>{if(!e.target.matches('[data-action]'))return;const article=e.target.closest('[data-case]'),c=own().find(x=>x.id===article.dataset.case);const a=(actions[c.status]||[]).find(x=>x[0]===e.target.value);article.querySelector('[data-check-text]').textContent=a[2];article.querySelector('[data-confirm]').checked=false;article.querySelector('[data-result-wrap]').classList.toggle('hidden',a[0]!=='result')});
$('claims').addEventListener('click',async e=>{if(busy)return;const article=e.target.closest('[data-case]');if(!article)return;const c=own().find(x=>x.id===article.dataset.case);if(!c)return;if(e.target.matches('[data-draft]')){chosen=c.id;renderDraft();return}if(!e.target.matches('[data-next]'))return;try{const next=F.transition(c,article.querySelector('[data-action]').value,{ref:article.querySelector('[data-ref]').value,confirm:article.querySelector('[data-confirm]').checked,result:article.querySelector('[data-result]').value});await save(cases.map(x=>x.id===c.id?next:x));chosen=c.id;renderClaims();feedback('상태 기록 완료: '+next.status+(cloud?' (Supabase 저장·재조회)':mode==='sample'?' (가상 TEST)':' (현재 창에서만 유지)'))}catch(err){feedback(err.message,true)}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').textContent);feedback('안내문 복사 완료. 수신자를 확인한 뒤 직접 보내세요.')}catch{feedback('자동 복사를 사용할 수 없습니다. 안내문을 직접 선택해 복사하세요.',true)}};
$('originalGuides').addEventListener('click',e=>{if(e.target.dataset.guide&&embedded)parent.postMessage({type:'ie-f24-guide',action:e.target.dataset.guide},location.origin)});
window.addEventListener('message',e=>{if(!embedded||e.origin!==location.origin||e.source!==parent||e.data?.type!=='ie-f24-open')return;const p=e.data.payload;if(p?.mode==='live'&&p.source){source=p.source;mode='live';cases=[];$('formGuide').classList.remove('hidden');$('customerWrap').classList.add('hidden');$('liveName').classList.remove('hidden');$('liveName').textContent=source.name+'님';$('commandWrap').classList.add('hidden');$('customerMode').textContent='원본 읽기';$('modeNote').textContent='고객 가입보험 원본 읽기 · 현재 창에서 청구 준비';$('storeNote').textContent='실제 고객 초안은 이 창에서만 유지합니다. 고객 DB 저장·실제 접수·외부발송 없음.'}else if(p?.mode==='sample'){mode='sample';source=DEMO['demo-a'];cloud=p.cloud===true;cases=cloud?[]:read();if(cloud){$('cloudbar').classList.remove('hidden');$('modeNote').textContent='가상 고객 TEST · 보험 전용 Supabase 비공개 버전 저장';$('storeNote').textContent='가상 고객 A·B만 분리 보관합니다. 실제 고객자료·접수·발송 없음. 증빙 메모는 가상 또는 TEST로 시작하세요.'}}car=Array.isArray(p.car)?p.car:[];$('originalGuides').classList.remove('hidden');renderSource();if(cloud)void sync()});
if(embedded){$('create').disabled=true;$('modeNote').textContent='보험 계정에서 자료 연결 대기';window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='ie-f24-open'&&!busy)$('create').disabled=false});}
cases=read();renderSource();
})();
