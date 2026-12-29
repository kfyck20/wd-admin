/* 상담실과 데이터실(대표님 2026-12-25). 상담실에는 오늘 상담할 고객님, 상담 시작과 기록, 온이, 데이터실 문만 앞에 둔다.
   고객 자료는 모두 데이터실의 서랍 일곱 개에 있다. 저장하는 곳은 새로 만들지 않고 이미 있던 기록, 보험, 자료를 그대로 쓴다.
   고른 고객님(view.who)과 적던 글(S.dm)은 두 방을 오가도 그대로 남는다. */
const DRF=({AP,$,esc,S,C,X,view,g,fold,logs,turns,calls,lead,peek,toast,render,go,shut,sheet,find,rows,head,quickAdd,calm,met,at})=>{
const show=()=>at()?render():go('cust');
/* 서랍: [이름, 표지, 곁글, 안에서 하는 일]. 이름은 원래 쓰던 탭 이름이라 다른 화면에서 오는 길이 그대로 이어진다 */
const DW=[['기본','기본 · 가족'],['기록','상담기록'],['보험','보험 · 분석'],['설계','설계 · 제안'],['계약','계약 · 수납'],['청구','보험금청구'],['자료','고객자료']];
const cnt=id=>{const x=g(id),q=S().rq.filter(r=>r.who===id),back=q.filter(r=>r.st===2).length,td=logs(id).filter(l=>l[4]?.nx&&!l[4].ok).length;return {기본:x.fam.length?`가족 ${x.fam.length+1}명`:'연락처, 주소',기록:`${logs(id).length}건`,보험:`${x.ins.length}건`,설계:back?`회신 ${back}건 옴`:`의뢰 ${q.length}건`,계약:td?`남은 일 ${td}건`:'가입 후 관리',청구:id==='s'&&S().claim<2?'할 일 1건':`${x.cl.length+(id==='s'?1:0)}건`,자료:`${x.mat.length+x.ins.filter(i=>i.pd).length+x.ins.filter(i=>i.tm).length}건`}};
/* 서랍마다 그 안에서 하는 일. 예전에 고객 화면 여기저기에 있던 단추를 한 번씩만 놓는다 */
const JOB={기본:[],
 기록:[['상담 진행판','cucw:'],['통화 글 넣기','htx:'],['상담 하이패스','eng:pass.'],['고객수첩','eng:nb.'],['영업계획','cusa:']],
 보험:[['최신 보장분석 찾기','cvf:'],['보장분석','cuba:'],['보장분석 이력','eng:hist.'],['날짜별 비교','cvh:'],['건강 이력','cuhe:'],['보장관리 안내서','cugg:']],
 설계:[['설계안 모으기','cupl:'],['인수심사 기록','cuuw:'],['최종 제안','cupr:']],
 계약:[['청약·계약 확인','cunc:'],['수납관리','eng:payc.'],['후속관리','cufo:'],['가입 후 안내','cugd:']],
 청구:[['청구 화면 열기','eng:claim.'],['청구 길잡이','eng:cguide.']],
 자료:[['가입 후 서류 안내 만들기','eng:docs.']]};
const jobs=(id,t)=>JOB[t].length?`<div class="djb" role="group" aria-label="이 서랍에서 하는 일">${JOB[t].map(x=>`<button class="soft" data-a="${x[1]}${id}">${x[0]}</button>`).join('')}</div>`:'';
const cab=id=>{const n=cnt(id),hot=v=>/옴|할 일|남은 일/.test(v);return `<div class="cab${view.co===0?' f':''}" role="group" aria-label="${esc(C[id].n)}님 서랍 일곱 개">${DW.map(([k,t],i)=>`<button class="dw7${view.tab===k?' on':''}" data-a="tab:${k}" aria-pressed="${view.tab===k}"><i>${i+1}</i><b>${t}</b><small class="${hot(n[k])?'h':''}">${n[k]}</small></button>`).join('')}${view.co===0?'<button class="dwm" data-a="cabo" aria-expanded="false">다른 서랍</button>':''}</div>`};
/* 온이에게 하는 말 한 줄. 고객님 이름이면 자료를 바로 열고, 다른 말이면 온이 안내로 넘긴다 */
const flat=s=>String(s).replace(/[\s.,!?~]/g,'');
const WD=[['기본','기본정보|기본|가족관계|가족|주소|연락처|전화번호'],['기록','상담기록|기록|상담내용|지난상담'],['보험','가입보험|보험내역|보험|증권|약관'],['설계','설계안|설계|제안서|제안|회신'],['계약','계약|수납|후속관리|후속'],['청구','보험금청구|청구'],['자료','고객자료|자료실|서류|파일']],WX=WD.map(x=>x[1]).join('|');
/* 딱 떨어지지 않는 물음: 이름이 있으면 보험사 안내로 넘기지 않고 그 고객님 서랍을 연다. 만들거나 고치는 일은 기능 안내로 넘긴다(null) */
const DO=/(작성|만들|만드|계산|분석|점검|등록|추가|수정|고치|바꾸|비교|요청|의뢰|보내|접수|문구|안내|인쇄|출력|지워|삭제|저장|적어|남겨|기록해|어딨|어디)/;
const LW=[['기본',/전화|연락처|번호|주소|생일|생년|나이|몇살|직업|가족|배우자|자녀/],['청구',/청구|보험금/],['설계',/설계|제안|회신|의뢰/],['계약',/수납|납입|미납|출금|계약일/],['보험',/보험|증권|보장|담보|가입/],['기록',/얘기|이야기|상담|통화|말씀|지난번|저번|언제만|언제연락|약속/],['자료',/서류|파일|자료/]];
const loose=r=>{if(DO.test(r))return null;const t=LW.find(x=>x[1].test(r))?.[0];return t||(/(얼마|언제|뭐|무엇|무슨|어때|어떻|알려|궁금|있어|있나|인가|였지|했지|했더라|이야|지)$/.test(r)?'':null)};
const say=q=>{const f=flat(q).replace(/^(온이야|온이|온아|나온아|저기)/,''),m=[];if(!f)return false;
 for(const id of Object.keys(C)){const n=flat(C[id].n);for(const w of n.length>2?[n,n.slice(1)]:[n])if(w.length>1&&f.startsWith(w)){m.push([id,w]);break}}
 if(!m.length){/* 이름 없이 물으셔도 지금 모신 고객님이 계시면 그분 기록을 연다 */const id=/^(지난번|저번|전에|마지막)/.test(f)&&/(얘기|이야기|상담|통화|말씀|뭐라)/.test(f)&&!DO.test(f)?view.who&&C[view.who]?view.who:at()?now():null:null;if(!id)return false;open(id,'기록');return true}const L=Math.max(...m.map(x=>x[1].length)),hit=m.filter(x=>x[1].length===L),r=f.slice(L);
 const k=new RegExp(`^(고객)?(님)?(의|꺼|것|거|에|을|를)?(${WX})?(자료|서랍|화면|캐비닛|캐비넷|정보|꺼|것|거)?(전부|모두|다|좀)?(을|를|은|는)?(꺼내|보여|열어|찾아|불러|띄워|보자|볼래|줘봐|줘|열기|보기|조회)?(줘|주세요|줄래|봐|해줘|해|요)*$`).exec(r),lo=k?null:loose(r);if(!k&&lo==null)return false;
 const tab=k?WD.find(x=>new RegExp(`^(${x[1]})$`).test(k[4]||''))?.[0]:lo;
 if(hit.length>1)same(hit.map(x=>x[0]),tab);else open(hit[0][0],tab);return true};
const born=s=>s?s.replace(/-0?(\d+)-0?(\d+)$/,'년 $1월 $2일'):'생년월일 모름';
/* 이름이 같은 분이 있으면 짐작하지 않고 여쭙는다 */
const same=(a,tab)=>sheet(`<h2>같은 이름이 ${a.length}분 계십니다</h2><p>어느 고객님 자료를 열까요?</p><div class="ft one">${a.map(id=>`<button style="border-style:solid" data-a="dro:${id}.${tab||''}"><b>${esc(C[id].n)}님</b><br><small>${born(g(id).birth)}, ${C[id].p?'전화 끝 '+esc(C[id].p.slice(-4)):'전화번호 없음'}, ${esc(C[id].job||'')}</small></button>`).join('')}</div><div class="ac"><button data-a="shut">닫기</button></div>`);
const open=(id,tab)=>{shut();document.body.classList.contains('engo')&&X.engx();if(view.br!==id)view.br=null;view.dr=1;view.iq=view.lc=view.iv=null;view.who=id;view.tab=tab||(id==='b'?'설계':id==='s'?'청구':'기록');view.co=tab?0:1;view.q='';go('cust');toast(`${esc(C[id].n)}님 자료를 꺼냈습니다.`)};
const askBar=(t,ph,v='')=>`<div class="ask1"><img src="img/oni.webp" alt=""><label for="ra">${t}</label><div class="of"><input id="ra" type="text" enterkeyhint="search" maxlength="80" autocomplete="off" placeholder="${ph}" value="${esc(v)}"><button class="go" data-a="rask">열기</button></div></div>`;
/* 오늘 챙길 고객님: 이미 있는 할 일 목록에서만 고른다 */
const today=()=>{const a=[...new Set(turns().map(x=>x[2]))].filter(k=>C[k]);if(view.who&&C[view.who]&&!a.includes(view.who))a.unshift(view.who);return a};
const now=()=>view.who&&C[view.who]?view.who:today()[0]||null;
const dm=id=>(S().dm??={})[id]??={t:'',h:'만남'};
const last=id=>{const l=logs(id).find(l=>l[3]&&l[0]==='고객님');return l?`<p class="lst"><small>${esc(l[2])} ${esc(l[1])}</small>${esc(l[3].split('\n')[0].slice(0,90))}</p>`:'<p class="lst"><small>지난 상담</small>아직 남긴 기록이 없습니다.</p>'};
const rec=id=>{const d=dm(id);return `<div class="rec" data-w="${id}"><div class="ch" role="group" aria-label="어떻게 상담하셨습니까">${['만남','통화','카톡'].map(m=>`<button data-a="crh:${m}" aria-pressed="${d.h===m}">${m}</button>`).join('')}</div><textarea id="cn" data-dm="${id}" rows="4" maxlength="2000" aria-label="${esc(C[id].n)}님 상담 내용" placeholder="고객님이 하신 말씀과 정하신 것을 적어 주세요.">${esc(d.t)}</textarea>${AP(id,d.ap)}<div class="rb"><button class="go" data-a="crs:${id}">기록 저장</button><button data-a="cuwk:${id}">다음 할 일까지 적기</button></div><div class="djb"><button class="soft" data-a="cucw:${id}">상담 진행판</button><button class="soft" data-a="htx:${id}">통화 글 넣기</button></div></div>`};
/* 최종6-2: 기존 저장, 진행판, 자료실, 상담도구의 연결만 배치한다. */
const shortcuts=id=>{
 const k=id||'', tools=[
 ['고객수첩','book',k?'eng:nb.'+k:'custlist'],['보장분석','shield',k?'pcnav:anal':'custlist'],['제작·출력','prt',k?'pcnav:make':'custlist'],['자동차','car','eng:auto'],
 ['보험금 청구','claim',k?'eng:claim.'+k:'custlist'],['수납관리','won',k?'eng:payc.'+k:'custlist'],['상담기록','diary',k?'dro:'+k+'.기록':'custlist'],['상담 도구','all','oroom:cust']];
 return `<div class="box ie6-cust-tools"><h2>이 고객님 일</h2><div class="ie6-cust-grid">${tools.map(([n,i,a])=>`<button data-a="${a}"><img src="img/naon-nav/${i}.svg" alt=""><span>${n}</span></button>`).join('')}</div>${fold(id)}</div>`};
const room=(art='')=>{const id=view.who&&C[view.who]?view.who:null,a=today(),on=id&&view.on===id;
 const scheduled=(calls?.()||[]).filter(c=>c.d===new Date(Date.now()+9*3600000).toISOString().slice(0,10)&&C[c.k]&&/상담|만남|방문|약속/.test(c.t||''));
 const appts=[...(S().appt&&C.b?[{k:'b',h:'14:00',t:'상담 약속'}]:[]),...scheduled];

 const names=a.map(k=>`<button data-a="crw:${k}" aria-pressed="${k===id}">${esc(C[k].n)}님 ${k==='b'&&S().appt?'14:00':''}</button>`).join('');
 const records=id?logs(id).filter(l=>l[0]==='고객님'&&l[3]):[];
 const stages=id?g(id).cw:null,hasStage=stages&&(stages.ok?.some(Boolean)||Object.values(stages.v||{}).some(Boolean));
 const recordList=id?`<div class="box ie6-history"><h2>${esc(C[id].n)}님과 나눈 이야기 <button class="soft" data-a="dro:${id}.기록">모두 ›</button></h2>${records.length?records.slice(0,4).map(l=>`<div class="ie6-history-row"><div><b>${esc(l[3].split('\n')[0].slice(0,105))}</b><small>${esc(l[2])} · ${esc(l[1])}</small></div><button class="soft" data-a="dro:${id}.기록">열기</button></div>`).join(''):'<p>아직 남긴 상담 기록이 없습니다.</p>'}</div>`:'';
 const summary=id? `<dl class="ie6-person-summary"><dt>고객</dt><dd>${esc(C[id].n)}님 <span class="ie6-cust-type">${esc(g(id).type||'고객')}</span></dd><dt>오늘 약속</dt><dd>${esc(appts.find(c=>c.k===id)?.h||appts.find(c=>c.k===id)?.t||'기록 없음')}</dd><dt>가입 보험</dt><dd><button class="tx" data-a="dro:${id}.보험">${g(id).ins.length}건 ›</button></dd><dt>지난 상담</dt><dd>${records.length?esc(records[0][2]+' '+records[0][1]):'기록 없음'}</dd><dt>기다리는 회신</dt><dd>${S().rq.filter(r=>r.who===id&&r.st===1).length}건</dd></dl>`:'<p class="ie6-no-customer">오늘 챙길 고객을 선택하거나 고객관리에서 찾으세요.</p>';
 const insurance=id?`<div class="box ie6-ins-summary"><h2>가입보험 <span class="pill">${g(id).ins.length}건</span><button class="soft" data-a="dro:${id}.보험">전체 보기 ›</button></h2>${g(id).ins.length?g(id).ins.slice(0,4).map(i=>`<div class="ie6-ins-row"><div><b>${esc(i.pr||'상품명 확인 필요')}</b><small>${esc(i.co||'보험사 확인 필요')}</small></div><span>${i.fee!=null&&i.fee!==''&&Number.isFinite(Number(i.fee))?Number(i.fee).toLocaleString('ko-KR')+'원':'보험료 미기록'}</span></div>`).join(''):'<p>등록된 보험이 없습니다.</p>'}</div>`:'';
 return `<div class="ie6-cust-layout ie6-dense"><div class="ie6-cust-top">${art}<div class="box ie6-today-side"><h2>지금 상담 고객 <button class="soft" data-a="custlist">${id?'고객 바꾸기':'고객 찾기'} ›</button></h2>${summary}<div class="ie6-cust-today"><b>오늘 챙길 고객</b><div class="ch cw">${names}<button data-a="custlist">고객관리 ›</button></div></div></div></div><div class="ie6-cust-lower"><div class="ie6-cust-main">
 ${shortcuts(id)}
 ${id?`<div class="box cu1"><h2>${X._face(id)}<span>${esc(C[id].n)} 고객님 상담 기록</span>${lead(id)}</h2>${hasStage?`<div class="ie6-stage"><b>상담 단계</b><button data-a="cucw:${id}">진행판 ${(stages.ok||[]).filter(Boolean).length}/9 ›</button></div>`:''}
 ${rec(id)}<div class="rb ie6-cust-secondary"><button data-a="br:${id}">상담 전 브리핑</button><button data-a="dro:${id}.">자료 꺼내기</button></div></div>`:'<div class="box"><h2>상담할 고객을 선택해 주세요</h2><button data-a="custlist" class="go">고객 찾기</button></div>'}
 ${askBar('고객님 자료 찾기','이름 또는 필요한 자료')}
 </div><div class="ie6-cust-right">${id?`<div class="box ie6-next-box"><h2>다음 할 일</h2><div class="ctx">${peek(id)}</div></div>${recordList}${insurance}`:'<div class="box"><h2>상담 기록 · 가입보험</h2><p>고객을 선택하면 해당 고객의 기록과 가입보험이 표시됩니다.</p></div>'}</div></div></div>`};

const IX=['ㄱㄴ','ㄷㄹ','ㅁㅂ','ㅅㅇ','ㅈㅊ','ㅋㅌㅍㅎ'],cho=s=>{const k=s.charCodeAt(0)-44032;return k>=0&&k<11172?'ㄱㄱㄴㄷㄷㄹㅁㅂㅂㅅㅅㅇㅈㅈㅊㅋㅌㅍㅎ'[k/588|0]:''};
/* 고객님이 많아도 버벅이지 않게 처음에는 마흔 분까지만 그린다 */
const MAX=40,cut=a=>{const x=view.ix&&!view.q?a.filter(([k])=>view.ix.includes(cho(C[k].n)||'?')):a;return view.mr?x:x.slice(0,MAX)},left=a=>{const x=view.ix&&!view.q?a.filter(([k])=>view.ix.includes(cho(C[k].n)||'?')):a;return view.mr?0:Math.max(0,x.length-MAX)};
const list=()=>{const n=Object.keys(C).length;return `<div class="two dr ie6-cust-list"><div><div class="ask1 fnd"><img src="img/oni.webp" alt=""><label for="find">어느 고객님을 찾으세요?</label><div class="of"><input id="find" type="search" enterkeyhint="search" placeholder="이름·초성·끝번호" value="${esc(view.q)}" autocomplete="off"><button class="go" data-a="drf">찾기</button></div></div>
 <div class="box cabl"><h2>고객님 ${n}명${quickAdd}</h2>${head()}${n>0?`<div class="ch cw cut ix" role="group" aria-label="이름 첫소리">${['',...IX].map(x=>`<button data-a="drx:${x}" aria-pressed="${(view.ix||'')===x}">${x?x.length>2?x[0]+'~'+x.at(-1):x:'모두'}</button>`).join('')}</div>`:''}<div id="list">${rows()}</div></div></div><div>${shortcuts(view.who)}<button class="bks" data-a="room:lib"><span><b>자료실 책장</b><small>화법, 약관, 보내는 글, 업무도구</small></span><i>열기 ›</i></button></div></div>`};
Object.assign(X,{
 dr(){view.dr=1;view.q='';if(view.who&&!C[view.who])view.who=null;if(view.who&&!view.tab)view.tab='기록';shut();show();$('.body').scrollTop=0;$('#back')?.focus({preventScroll:true})},
 cr(){view.dr=0;shut();show();$('.body').scrollTop=0;$('#back')?.focus({preventScroll:true})},
 dro(a){const [id,t]=a.split('.');open(id,t)},
 crw(id){view.br=null;view.iq=view.lc=view.iv=null;view.who=id;if(view.on&&view.on!==id)view.on=S().dm?.[id]?.t?id:null;view.dr=0;show()},
 cron(id){view.br=null;view.who=id;view.on=id;view.dr=0;show();const e=$('#cn');e?.focus({preventScroll:true});e?.closest('.rec').scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})},
 crh(m){const id=$('#cn')?.dataset.dm;if(!id)return;dm(id).h=m;document.querySelectorAll('[data-a^="crh:"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='crh:'+m))},
 crs(id){const d=dm(id);if(!d.t.trim())return $('#cn')?.focus();met(id,d.h,d.t.trim())},
 rask(){const q=$('#ra').value.trim();if(!q)return $('#ra').focus();if(!HUB.say(q))X.hask(q)},
 drf(){const q=view.q.trim();if(!q)return $('#find').focus();if(say(q))return;const h=find(q);if(h.length===1)open(h[0][0],/\s/.test(q)?h[0][1]:'');else if(h.length>1&&new Set(h.map(x=>C[x[0]].n)).size===1)same(h.map(x=>x[0]));else if(!h.length)X.hask(q);else $('#list .row button:last-child')?.focus()},
 drx(x){view.ix=x;view.mr=0;render()},drm(){view.mr=1;$('#list').innerHTML=rows()}});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;if(e.target.id==='ra'){e.preventDefault();X.rask()}else if(e.target.id==='find'){e.preventDefault();X.drf()}});
/* 적는 대로 고객님별로 따로 담는다. 전체 번호는 담기 전에 가린다. 화면의 칸은 nofull.js가 살핀다 */
document.addEventListener('input',e=>{const id=e.target.dataset?.dm;if(!id||e.isComposing)return;dm(id).t=NOFULL.clean(e.target.value)});
document.addEventListener('change',e=>{const id=e.target.dataset?.ap;if(id)dm(id).ap=e.target.checked?1:0});
document.addEventListener('compositionend',e=>{const id=e.target.dataset?.dm;if(id)dm(id).t=NOFULL.clean(e.target.value)});
return {room,list,cab,jobs,say,open,dm,cut,left,now}};
