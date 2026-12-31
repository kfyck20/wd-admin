'use strict';
(()=>{
const $=x=>document.getElementById(x), KEY='WD:MYON:N2:TEST:v1', owners=['노아1','노아2','하라1','하라2','나온'],
domains=Object.freeze(["공통 지능", "대표님 이해", "업무 수행", "보험 전문", "경영·사업", "생활·가족·관계", "건강", "신앙", "교육", "창의·브랜딩", "기술 연구", "안전·검수"]);
// Keep v1 data unchanged; new grouping is display-only. Unknown old composite topics do not get silently counted.
// The predefined TEST fixtures retain exact stored field values and versions, including reviewers.
const legacyDomains=['공통 AI·실행','기억·자연어','자료·검색','보험 전문','회사·업무','개인·가족·신앙','기술·보안','교육·사업'];
const unclassified='기존 분류 미확정';
const safeLegacy=Object.freeze({'공통 AI·실행':'공통 지능','회사·업무':'업무 수행'});
const fixtureDomain=Object.freeze({'TEST-003':'대표님 이해','TEST-004':'대표님 이해','TEST-005':'공통 지능','TEST-006':'기술 연구','TEST-008':'교육','TEST-010':'생활·가족·관계'});
const goals=Object.freeze({}); // 12-field targets not supplied; no invented collection percentages.
const allFields=['work','domain','id','url','version','date','checked','owner','target','collection','source','review','reviewer','evidence','test','application','next','state','saved','scope'];
const states={collection:['수집','미수집'],source:['검증완료','미검증','오류'],review:['대기','진행','PASS','FAIL'],test:['미실행','PASS','FAIL'],application:['미적용','승인대기','적용완료'],state:['대기','진행중','검수중','오류','완료','승인대기'],scope:['공통','전문']};
const initial=()=>({schema:1,records:[],lastSync:null,saved:null,online:true,draft:null,releases:[],active:null});
function validState(x){return x&&x.schema===1&&Array.isArray(x.records)&&Array.isArray(x.releases)}
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));return validState(x)?x:initial()}catch{return initial()}}
let state=load();
const mockDate='2026-12-31T09:00:00+09:00';
function make(id,owner,domain,overrides={}){return {work:'N2-TEST-'+id,domain,id:'TEST-'+id,url:'https://example.invalid/oni/'+id,version:1,date:'2026-12-31',checked:mockDate,owner,target:'온이 공통',collection:'수집',source:'검증완료',review:'PASS',reviewer:owners[(owners.indexOf(owner)+1)%4],evidence:'가상 근거 TEST-'+id,test:'PASS',application:'승인대기',next:'가상 승인 대기',state:'승인대기',saved:mockDate,scope:'공통',...overrides}}
const fixtures=[
make('001','노아1',legacyDomains[0],{application:'적용완료',state:'완료',next:'가상 재검수 확인'}),
make('002','노아1',legacyDomains[0],{source:'미검증',review:'대기',reviewer:'',test:'미실행',application:'미적용',state:'진행중',next:'출처 대조'}),
make('003','노아2',legacyDomains[1]),make('004','노아2',legacyDomains[1],{review:'FAIL',test:'미실행',application:'미적용',state:'오류',next:'문맥 실패 교정'}),
make('005','하라1',legacyDomains[2],{review:'진행',test:'미실행',application:'미적용',state:'검수중',next:'독립 검수 마무리'}),
make('006','하라1',legacyDomains[6]),
make('007','하라2',legacyDomains[3],{scope:'전문',target:'이음온',application:'미적용',next:'전문영역 담당 검토'}),
make('008','하라2',legacyDomains[7],{test:'FAIL',application:'미적용',state:'오류',next:'가상 실전 시험 재검수'}),
make('009','노아2',legacyDomains[4],{collection:'미수집',source:'미검증',review:'대기',reviewer:'',test:'미실행',application:'미적용',state:'대기',next:'자료 수집 대기'}),
make('010','하라1',legacyDomains[5],{scope:'전문',target:'개인 온이',review:'대기',reviewer:'',test:'미실행',application:'미적용',state:'대기',next:'개인 보호영역 검토'})];
function validate(r){
 if(!r||typeof r!=='object'||Object.keys(r).length!==allFields.length||!Object.keys(r).every(k=>allFields.includes(k)))throw Error('허용되지 않는 필드 또는 필수 필드 누락');
 for(const k of allFields){if(k==='version'){if(!Number.isInteger(r[k])||r[k]<1)throw Error('버전 오류')}else if(typeof r[k]!=='string'||r[k].length>240)throw Error('필드 형식 오류: '+k)}
 if(!/^TEST-[A-Z0-9-]{1,44}$/.test(r.id)||!/^N2-TEST-[A-Z0-9-]+$/.test(r.work)||!/^https:\/\/example\.invalid\/oni\/[A-Z0-9-]+$/.test(r.url))throw Error('가상 자료 ID와 가상 URL만 허용');
 if(!owners.includes(r.owner)||!domains.includes(r.domain)&&!legacyDomains.includes(r.domain)||!['온이 공통','이음온','개인 온이','본진','업무센터','교회 온이'].includes(r.target))throw Error('분류 또는 담당 오류');
 for(const [k,v] of Object.entries(states))if(!v.includes(r[k]))throw Error('상태 오류: '+k);
 if(!/^202\d-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.saved))||!Number.isFinite(Date.parse(r.checked)))throw Error('날짜 오류');
 if(r.scope==='공통'&&r.target!=='온이 공통')throw Error('공통 지식 대상 오류');
 if(r.source==='검증완료'&&r.collection!=='수집')throw Error('수집 이전 출처검증 금지');
 if(['PASS','FAIL'].includes(r.review)&&(!owners.includes(r.reviewer)||r.reviewer===r.owner||r.source!=='검증완료'||!r.evidence.trim()))throw Error('독립검수 요건 미충족');
 if(r.review==='진행'&&r.source!=='검증완료')throw Error('미검증 자료 검수 진행 금지');
 if(r.test!=='미실행'&&r.review!=='PASS')throw Error('독립검수 이전 시험 금지');
 if(r.application==='적용완료'&&(r.test!=='PASS'||r.review!=='PASS'||r.source!=='검증완료'))throw Error('적용 근거 부족');
 return {...r}
}
function normalized(r){return JSON.stringify(allFields.map(k=>r[k]))}
function imported(current,batch){
 if(!Array.isArray(batch)||batch.length>500)throw Error('자료 목록 형식 또는 500개 한도 확인');
 const map=new Map(current.map(r=>[r.id,r]));
 for(const raw of batch){const r=validate(raw),prev=map.get(r.id);
 if(prev){if(prev.owner!==r.owner||prev.url!==r.url||prev.scope!==r.scope||prev.domain!==r.domain)throw Error('자료 ID 충돌 또는 작성자 변경');
 if(r.version<prev.version)continue;
 if(r.version===prev.version){if(normalized(prev)!==normalized(r))throw Error('같은 버전 내용 충돌');continue}
 if(Date.parse(r.saved)<Date.parse(prev.saved))throw Error('신규 버전 저장시각 역전');
 }map.set(r.id,r)}
 return [...map.values()]
}
function commit(next,what){try{next.saved=new Date().toISOString();const raw=JSON.stringify(next);localStorage.setItem(KEY,raw);if(localStorage.getItem(KEY)!==raw)throw Error('재조회 불일치');state=next;render();message(what);return true}catch(e){message('저장 실패: '+e.message,true);return false}}
function message(t,bad=false){$('msg').textContent=t;$('msg').classList.toggle('warn',bad)}
const copy=()=>structuredClone(state);
function refresh(batch){if(!state.online){message('가상 연결 중단 · 마지막 저장본 유지',true);return false}try{const n=copy();n.records=imported(n.records,batch);n.lastSync=new Date().toISOString();return commit(n,'가상 결과를 저장하고 재조회했어요.')}catch(e){message('가져오기 중단: '+e.message,true);return false}}
function classify(r){
 if(domains.includes(r.domain))return r.domain;
 if(safeLegacy[r.domain])return safeLegacy[r.domain];
 const original=fixtures.find(f=>f.id===r.id&&f.domain===r.domain&&normalized(f)===normalized(r));
 return original&&fixtureDomain[original.id]||unclassified;
}
function count(rs,fn){return rs.filter(fn).length}
function metrics(rs,domain){const collected=rs.filter(r=>r.collection==='수집'),verified=collected.filter(r=>r.source==='검증완료'),reviewed=verified.filter(r=>['PASS','FAIL'].includes(r.review)),run=rs.filter(r=>r.test!=='미실행');return [[ '수집',collected.length,goals[domain]??null],['출처 검증',verified.length,collected.length],['독립검수 완료',reviewed.length,verified.length],['실전 통과',count(run,r=>r.test==='PASS'),run.length],['적용 완료',count(collected,r=>r.application==='적용완료'),collected.length]]}
function el(tag,txt,cl){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cl)n.className=cl;return n}
function fmt(t){return t?new Date(t).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):'없음'}
function card(title){const n=el('article',undefined,'card');n.append(el('h3',title));return n}
function metricRow(label,n,d){const wrap=el('div');const row=el('div',undefined,'metric');row.append(el('span',label),el('strong',d==null? n+'건 · 목표 미확정': d===0?n+'/0 · —':n+'/'+d+' · '+Math.round(n/d*100)+'%'));wrap.append(row);if(d>0){const bar=el('div',undefined,'bar'),i=el('i');i.style.width=Math.min(100,100*n/d)+'%';bar.append(i);wrap.append(bar)}return wrap}
function render(){const metricsBox=$('metrics');metricsBox.replaceChildren();for(const domain of [...domains,...(state.records.some(r=>classify(r)===unclassified)?[unclassified]:[])]){const rs=state.records.filter(r=>classify(r)===domain),c=card(domain);for(const m of metrics(rs,domain))c.append(metricRow(...m));const issues=rs.filter(r=>r.state==='오류');if(issues.length)c.append(el('p','오류 '+issues.length+'건 · '+issues[0].next,'muted warn'));metricsBox.append(c)}
 $('authors').replaceChildren();for(const owner of owners){const rs=state.records.filter(r=>r.owner===owner),c=card(owner);c.append(el('p',rs.length+'건 · 가상 기록'),el('p','마지막 작성: '+fmt(rs.map(r=>r.saved).sort().at(-1)),'muted'),el('p',rs.map(r=>r.state).join(' · ')||'미수신','small'));$('authors').append(c)}
 $('status').textContent=(state.online?'가상 연결 정상':'가상 연결 중단')+' · 마지막 조회 '+fmt(state.lastSync)+' · 마지막 저장 '+fmt(state.saved);
 $('network').textContent=state.online?'가상 연결 끊기':'가상 연결 복구';$('sync').disabled=!state.online;$('load').disabled=!state.online;$('file').disabled=!state.online;
 renderRecords();renderVersions();renderFeatures()
}
function renderRecords(){let q=$('query').value.trim().toLowerCase(),f=$('filter').value;const items=state.records.filter(r=>(!f||classify(r)===f)&&[r.work,r.id,r.domain,classify(r),r.owner,r.next].some(x=>x.toLowerCase().includes(q)));$('results').replaceChildren();for(const r of items){const c=card(classify(r)+' · '+r.id);c.append(el('span',r.state,r.state==='오류'?'tag bad':'tag'));const d=el('details',undefined,'detail');d.append(el('summary','기록·검수 근거 보기'));const dl=el('dl');for(const [k,v] of [['작업번호',r.work],['저장된 분야(원본)',r.domain],['원본 URL',r.url],['버전',r.version],['자료날짜',r.date],['확인일',fmt(r.checked)],['담당자',r.owner],['적용 대상',r.target],['보호영역',r.scope],['수집 상태',r.collection],['출처 검증',r.source],['독립검수',r.review+' / '+(r.reviewer||'미지정')],['검수 근거',r.evidence],['실전 시험',r.test],['적용 상태',r.application],['마지막 저장',fmt(r.saved)],['다음 행동',r.next]])dl.append(el('dt',k),el('dd',String(v)));d.append(dl);c.append(d,el('p',r.owner+' · '+r.next,'muted'));$('results').append(c)}if(!items.length)$('results').append(el('p','해당하는 가상 기록이 없어요.','muted'))}
function eligible(r){return r.scope==='공통'&&r.target==='온이 공통'&&r.collection==='수집'&&r.source==='검증완료'&&r.review==='PASS'&&r.test==='PASS'}
function renderVersions(){const c=$('versions');c.replaceChildren(el('h3',state.active?'현재 가상 버전: '+state.active:'현재 가상 버전 없음'),el('p',state.draft?'가상 승인 대기: '+state.draft.id+' · '+state.draft.items.length+'개':'승인 대기안 없음','muted'));if(state.draft)c.append(el('p',state.draft.items.map(x=>x.id+' v'+x.version).join(', ')));for(const r of [...state.releases].reverse())c.append(el('p',r.id+' · '+r.items.length+'개 · '+fmt(r.time)+(r.id===state.active?' · 활성':''),'small'));$('approve').disabled=!state.draft;$('rollback').disabled=state.releases.findIndex(r=>r.id===state.active)<1}
function renderFeatures(){let q=$('fq').value.trim().toLowerCase();$('features').replaceChildren();const results=new Map((window.N2_REGRESSION||[]).map(x=>[x.id,x]));for(const r of window.N2_FEATURES.filter(r=>(r.id+' '+r.name).toLowerCase().includes(q))){const tr=el('tr'),x=results.get(r.id);for(const v of [r.id,r.name,r.prior,x?.pc||'미검수',x?.mobile||'미검수',x?.small||'미검수'])tr.append(el('td',v));$('features').append(tr)}}
function stage(){const n=copy(),items=n.records.filter(eligible).map(r=>({id:r.id,version:r.version}));if(!items.length)return message('배포할 수 있는 가상 공통지식이 없어요.',true);n.draft={id:'SIM-v'+(n.releases.length+1),items};commit(n,'승인 전에는 적용하지 않아요.')}
function approve(){if(!state.draft)return message('가상 승인할 배포안이 없어요',true);const n=copy();if(!n.draft.items.every(x=>n.records.some(r=>r.id===x.id&&r.version===x.version&&eligible(r))))return message('검수나 원본 버전 변경 · 배포안 다시 만들기',true);n.releases.push({...n.draft,time:new Date().toISOString()});n.active=n.draft.id;n.draft=null;commit(n,'가상 버전만 활성화했습니다. 실제 배포 없음.')}
function rollback(){const n=copy(),i=n.releases.findIndex(r=>r.id===n.active);if(i<1)return message('이전 가상 버전이 없어요.',true);n.active=n.releases[i-1].id;commit(n,'이전 가상 버전으로 복구했습니다.')}
$('load').onclick=()=>refresh(fixtures);$('sync').onclick=()=>refresh([]);$('network').onclick=()=>{const n=copy();n.online=!n.online;commit(n,n.online?'가상 연결 복구 · 수동 재조회 가능':'가상 연결 중단 · 마지막 자료 유지')};
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>2000000)throw Error('파일 크기 제한');refresh(JSON.parse(await f.text()))}catch(err){message('가져오기 실패: '+err.message,true)}finally{e.target.value=''}};
$('stage').onclick=stage;$('approve').onclick=approve;$('rollback').onclick=rollback;$('query').oninput=renderRecords;$('filter').onchange=renderRecords;$('fq').oninput=renderFeatures;
for(const d of [...domains,unclassified])$('filter').append(new Option(d,d));
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>{for(const t of document.querySelectorAll('[data-tab]')){t.setAttribute('aria-selected',String(t===b));$(t.dataset.tab).hidden=t!==b}};
window.addEventListener('storage',e=>{if(e.key===KEY){state=load();render();message('같은 브라우저의 새 저장본을 읽었어요.')}});
render();
window.N2_TEST=Object.freeze({fixtures:()=>structuredClone(fixtures),validate,imported,metrics,eligible,classify,domains,storageKey:KEY});
})();
