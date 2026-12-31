/* 고객상담실과 고객관리 화면. 이 방의 모습은 이 파일과 room/cust.css에서만 고친다.
   로그인, 고객 자료, 저장, 할 일, 온이는 함께 쓰는 것이라 여기 두지 않고 app.js와 dr.js에서 받아 쓴다 */
(window.IEROOM=window.IEROOM||{}).cust=({shared,esc,C,view,pcIcon,find,nxOf,rqRow,job,JB,line})=>{
/* 위쪽 방 그림과 그 위 단추 */
const art=()=>`<div class="lou cr3011 ie6-cust-art"><div class="lp"><img src="img/customer-room-final6.png" width="1800" height="640" alt="고객상담실"><div class="ie6-cust-art-tools"><button data-a="${view.who&&C[view.who]?'cron:'+view.who:'custlist'}">${pcIcon('eng:design')}새 상담</button><button data-a="${view.who&&C[view.who]?'dro:'+view.who+'.기록':'custlist'}">${pcIcon('eng:diary')}상담기록</button><button data-a="${view.who&&C[view.who]?'br:'+view.who:'custlist'}">${pcIcon('oall')}브리핑</button></div><button class="ie6-customer-door" data-a="custlist">고객관리</button><button class="ie5-together" data-a="tg">고객과 함께 보기</button></div><button class="o3" data-a="oni" aria-label="온이에게 문의"></button></div>`;
/* 상담 기록 적는 칸 */
const rec=id=>{const {DR}=shared(),{dm,AP}=DR,d=dm(id);return `<div class="rec" data-w="${id}"><div class="ch" role="group" aria-label="어떻게 상담하셨습니까">${['만남','통화','카톡'].map(m=>`<button data-a="crh:${m}" aria-pressed="${d.h===m}">${m}</button>`).join('')}</div><textarea id="cn" data-dm="${id}" rows="4" maxlength="2000" aria-label="${esc(C[id].n)}님 상담 내용" placeholder="고객님이 하신 말씀과 정하신 것을 적어 주세요.">${esc(d.t)}</textarea>${AP(id,d.ap)}<div class="rb"><button class="go" data-a="crs:${id}">기록 저장</button><button data-a="cuwk:${id}">다음 할 일까지 적기</button></div><div class="djb"><button class="soft" data-a="cucw:${id}">상담 진행판</button><button class="soft" data-a="htx:${id}">통화 글 넣기</button></div></div>`};
/* 최종6-2: 기존 저장, 진행판, 자료실, 상담도구의 연결만 배치한다. */
const shortcuts=id=>{
 const {fold}=shared().DR,k=id||'', tools=[
 ['고객수첩','book',k?'eng:nb.'+k:'custlist'],['보장분석','shield',k?'pcnav:anal':'custlist'],['제작·출력','prt',k?'pcnav:make':'custlist'],['자동차','car','eng:auto'],
 ['보험금 청구','claim',k?'eng:claim.'+k:'custlist'],['수납관리','won',k?'eng:payc.'+k:'custlist'],['상담기록','diary',k?'dro:'+k+'.기록':'custlist'],['상담 도구','all','oroom:cust']];
 return `<div class="box ie6-cust-tools"><h2>이 고객님 일</h2><div class="ie6-cust-grid">${tools.map(([n,i,a])=>`<button data-a="${a}"><img src="img/naon-nav/${i}.svg" alt=""><span>${n}</span></button>`).join('')}</div>${fold(id)}</div>`};
/* 상담실 첫 화면 */
function front(art=''){const {S:s0,DR,X}=shared(),{today,calls,logs,g,lead,peek,askBar}=DR,S=()=>s0,id=view.who&&C[view.who]?view.who:null,a=today(),on=id&&view.on===id;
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
 </div><div class="ie6-cust-right">${id?`<div class="box ie6-next-box"><h2>다음 할 일</h2><div class="ctx">${peek(id)}</div></div>${recordList}${insurance}`:'<div class="box"><h2>상담 기록 · 가입보험</h2><p>고객을 선택하면 해당 고객의 기록과 가입보험이 표시됩니다.</p></div>'}</div></div></div>`}
/* 고객관리: 고객님 목록(대표님, 2026-12-31). 처음에는 찾기와 오늘 챙길 고객만, 검색하면 그 고객만, 전체 명단은 단추 뒤에.
   PC와 휴대폰이 같은 내용을 쓰고, 놓는 자리는 phone.css가 정한다 */
const prow=(k,t)=>{const {S,CUX}=shared(),c=C[k],x=CUX.g(k),q=view.q,n=String(c.now()||''),plain=/^(기록을 남겼습니다|첫 상담 기록을 남겨 주세요)$/.test(n),d=(String(c.p||'').match(/(\d{4})\s*$/)||[])[1],s=[k==='b'&&S.appt?'오늘 2시 상담 약속':'',plain?'':n].filter(Boolean).join(' · ')||[d?'끝번호 '+d:'',x.ins.length?`보험 ${x.ins.length}건`:'보험 없음'].filter(Boolean).join(' · '),open=q&&t!=='기록'?`cust:${k}:${t}`:`dro:${k}.`,ty=String(x.type||'고객').replace(/고객$/,'')||'고객';
 return `<div class="pcl-i"><div class="pcl-r"><button class="pcl-n" data-a="${open}"><b>${esc(c.n)}</b><i class="${ty==='가망'?'g':''}">${esc(ty)}</i><small>${s}</small></button><button class="pcl-t" data-a="cron:${k}" aria-label="${esc(c.n)}님 상담 시작">상담</button><button class="pcl-m" data-a="plmore:${k}" aria-expanded="false" aria-label="${esc(c.n)}님 자료 열기와 수정">⋯</button></div><div class="pcl-x" hidden><button data-a="${open}">${q&&t!=='기록'?t+' 열기':'자료 열기'}</button><button data-a="cue:${k}">기본정보 수정</button></div></div>`};
const pbox=a=>a.length?`<div class="pcl-c">${a.map(([k,t])=>prow(k,t)).join('')}</div>`:'';
function rows(){const {DR,CUX}=shared(),n=Object.keys(C).length,more=m=>m?`<button class="pcl-l" data-a="drm"><span>${m}분 더 보기</span></button>`:'',back='<button class="pcl-l pcl-b" data-a="plhome:0"><span>처음으로</span><small>찾기 화면 ›</small></button>';
 if(view.q.trim()){const a=find(view.q);return `<h4>찾은 고객 ${a.length}명</h4>${a.length?pbox(DR.cut(a))+more(DR.left(a)):'<p class="pcl-0">찾는 고객님이 없습니다. 이름을 다시 확인하시거나 고객 추가를 눌러 주세요.</p><button class="pcl-l" data-a="cuadd"><span>＋ 고객 추가</span></button>'}${back}`}
 if(view.al){const a=Object.keys(C).filter(CUX.show).map(k=>[k,'기록']),hid=!!view.cm||!/^(|전체|가망고객|계약고객)$/.test(view.ct||'');
  return `<div class="pcl-h${hid?' m':''}">${DR.head().replace(/>([^<>]+?)고객 (\d)/g,'>$1 $2')}<button class="pcl-hm" data-a="plkind" aria-expanded="${hid}">${hid?'접기':'더보기'}</button></div><details class="pcl-ix"><summary>첫소리로 보기 <b>${view.ix?(view.ix.length>2?view.ix[0]+'~'+view.ix.at(-1):view.ix):'모두'}</b></summary><div role="group" aria-label="이름 첫소리">${['',...DR.IX].map(x=>`<button data-a="drx:${x}" aria-pressed="${(view.ix||'')===x}">${x?x.length>2?x[0]+'~'+x.at(-1):x:'모두'}</button>`).join('')}</div></details>${a.length?pbox(DR.cut(a))||'<p class="pcl-0">여기에 맞는 고객님이 없습니다.</p>':'<p class="pcl-0">여기에 맞는 고객님이 없습니다.</p>'}${more(DR.left(a))}${back}`}
 const td=DR.today(),s=view.td?td:td.slice(0,5);
 return `${td.length?`<h4>오늘 챙길 고객 ${td.length}명</h4>${pbox(s.map(k=>[k,'']))}${td.length>s.length?`<button class="pcl-l" data-a="pltoday"><span>${td.length-s.length}명 더 보기</span></button>`:''}`:''}<button class="pcl-l" data-a="plhome:1"><span>전체 명단 보기</span><small>${n}명 ›</small></button>`}
const list=()=>`<div class="pcl"><div class="pcl-s"><label for="find"><img src="img/oni.webp" alt="">어느 고객님을 찾으세요?</label><div class="pcl-f"><input id="find" type="search" enterkeyhint="search" placeholder="이름, 초성, 끝번호" value="${esc(view.q)}" autocomplete="off"><button data-a="drf">찾기</button></div><div class="pcl-a"><button data-a="cuadd">＋ 고객 추가</button><button data-a="eng:bulk">보장분석 넣기</button></div></div><div id="list">${rows()}</div><div class="pcl-side"><details class="pcl-d"${innerWidth>820?' open':''}><summary><span>업무 도구와 자료실</span></summary>${shortcuts(view.who)}<button class="bks" data-a="room:lib"><span><b>자료실 책장</b><small>화법, 약관, 보내는 글, 업무도구</small></span><i>열기 ›</i></button></details></div></div>`;
/* 이음줄(대표님, 2026-12-31): 고객 한 분의 상담, 보장분석, 설계 요청, 가입, 수납, 청구를 한 줄로 보이고 멈춘 곳과 다음 단추 하나만 색을 채운다.
   이미 있는 기록만 읽는다. 새로 저장하는 것은 없고, 기록이 없으면 했다고 적지 않는다 */
const LN=[['기록','상담','people'],['보험','보장분석','shield'],['설계','설계 요청','pen'],['계약','가입','book'],['계약','수납','won'],['청구','청구','claim']];
const LCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const pad=n=>String(n).padStart(2,'0'),TDY=()=>{const d=new Date;return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
/* 'M.D'로만 적힌 연습 기록은 오늘보다 뒤면 지난해로 본다 */
const dayOf=v=>{v=String(v||'');if(/^\d{4}-\d\d-\d\d/.test(v))return v.slice(0,10);const m=/^(\d{1,2})\.(\d{1,2})$/.exec(v);if(!m)return '';const t=TDY(),d=`${t.slice(0,4)}-${pad(m[1])}-${pad(m[2])}`;return d>t?(+t.slice(0,4)-1)+d.slice(4):d};
const dOut=d=>d?(d.slice(0,4)===TDY().slice(0,4)?'':d.slice(2,4)+'.')+(+d.slice(5,7))+'.'+(+d.slice(8,10)):'';
const events=id=>{const {S,DR,CUX,hist}=shared(),x=CUX.g(id),e=[];
 for(const l of DR.logs(id))if(l[3])e.push({d:dayOf(l.day||l[2]),k:l[0]==='고객님'?l[1]||'상담':l[0],t:l[3].split('\n')[0],n:0,c:l[0]==='고객님'});
 for(const h of hist(id))e.push({d:h.d,k:'보장분석',t:`보장분석 등록, 계약 ${h.snapshot.contracts.length}건`,n:1});
 for(const r of S.rq.filter(r=>r.who===id))e.push({d:dayOf(r.at),k:'설계 요청',t:`${r.co} ${r.job||''}`.trim()+(r.st===1?', 회신 기다림':r.st===2?', 회신 도착':''),n:2});
 for(const q of x.cl)e.push({d:dayOf(q.d),k:'청구',t:`${q.t||'보험금 청구'}, ${q.st||'진행 중'}`,n:5});
 return e.sort((a,b)=>b.d.localeCompare(a.d))};
const lineOf=id=>{const {S,CUX}=shared(),x=CUX.g(id),ev=events(id),last=n=>ev.find(e=>e.n===n&&(n||e.c)),rq=S.rq.filter(r=>r.who===id),wait=rq.filter(r=>r.st===1),back=rq.filter(r=>r.st===2),nw=x.ins.filter(i=>i.nw),op=x.cl.filter(q=>q.st!=='지급 완료'),st=[],set=(i,on,s)=>st[i]={on:!!on,s:s||''};
 const joined=nw.length||/계약|VIP/.test(x.type);
 set(0,last(0),last(0)&&dOut(last(0).d));set(1,last(1),last(1)&&dOut(last(1).d));set(2,rq.length&&!wait.length&&!back.length,last(2)&&dOut(last(2).d));
 set(3,joined,nw.length?dOut(nw.map(i=>String(i.s||'').slice(0,10)).filter(s=>/^\d{4}-/.test(s)).sort().at(-1)):joined?'계약고객':'');
 const hid=!!window.IELINK?.one;set(4,x.pay.length,x.pay.length?'등록함':hid&&joined?'확인 필요':'');set(5,x.cl.length&&!op.length,x.cl.length?op.length?`진행 ${op.length}건`:'지급 완료':'필요할 때');
 const A=[['상담 기록을 남길 차례예요','상담하기','cron:'+id],['보장분석을 넣을 차례예요','보장분석 PDF 넣기','eng:bulk.'+id],['설계 요청을 보낼 차례예요','설계 요청하기','design:'+id],['가입한 보험을 적을 차례예요','보험 등록하기','cuin:'+id],['보험료 내시는 계좌나 카드를 확인할 차례예요','수납관리 열기','eng:payc.'+id]];
 /* 서버에서 읽지 못한 것은 없는 것이 아니다. 그 자리는 차례로 삼지 않고 읽지 못했다고 적는다 */
 const H=window.IEHUB,lost=t=>!!H?.lost?.(t),bad=[lost('wd_partners_communications'),lost('wd_partners_coverage_history'),lost('wd_partners_design_requests'),lost('wd_partners_contracts'),false,lost('wd_partners_claim_records')];bad.forEach((b,i)=>{if(b&&!st[i].on)st[i].s='읽지 못함'});
 let at=back.length||wait.length?2:op.length?5:[0,1,...(nw.length?[]:[2]),3,4].find(i=>!st[i].on&&!bad[i])??-1,a=at<0||at===5?null:A[at];
 if(back.length)a=['설계 회신이 왔어요','회신 확인하기','rqv:'+back[0].id];else if(wait.length)a=['보험사 회신을 기다리고 있어요','협업실에서 보기','room:ins'];else if(at===5)a=['보험금 청구가 진행 중이에요','청구 화면 열기','eng:claim.'+id];else if(!a)a=['지금 멈춘 일이 없어요','상담하기','cron:'+id];
 const w=ev.find(e=>e.d),n=w?Math.round((Date.parse(TDY())-Date.parse(w.d))/864e5):0,D=w?`${+w.d.slice(5,7)}월 ${+w.d.slice(8,10)}일`:'';
 let why=bad.some(Boolean)?'일부 자료를 읽지 못했습니다. 새로고침한 뒤 다시 확인해 주세요.':!w?'아직 남긴 기록이 없습니다.':n<1?`오늘 ${esc(w.k)} 기록을 남겼습니다.`:`${w.d.slice(0,4)===TDY().slice(0,4)?'':w.d.slice(0,4)+'년 '}${D} ${esc(w.k)} 뒤 ${n}일 동안 다음 기록이 없습니다.`;
 /* 연락 보류, 남은 후속 일, 연습 고객의 정해진 다음 일은 원래 있던 판단을 그대로 앞세운다 */
 const nx=nxOf(id),own=/^[bs]$/.test(id),todo=!!x.hold||/^후속관리/.test(nx[1]);
 if(own||todo){if(nx[1]||own)a=[nx[0].replace(/\.$/,''),nx[1]||'상담하기',nx[2]||'cron:'+id];if(id==='b')at=S.design<3?2:3;if(id==='s')at=S.claim<2?5:at;if(own)why=''}
 return {st,at,a,why,ev}};
/* 로그인 화면은 고객을 연 뒤에 그분 자료를 읽는다. 다 읽기 전에는 없다고 적지 않는다 */
const wait=id=>{const H=window.IEHUB;try{return !!H?.has&&!H.has(H.idOf(id))}catch{return false}};
const lineBox=id=>{if(wait(id))return `<section class="zs"><div class="zw"><img src="img/oni.webp" alt=""><div><b>이 고객님 자료를 읽고 있어요</b><p>잠시만 기다려 주세요.</p></div></div></section>`;const {st,at,a,why}=lineOf(id);return `<section class="zs${view.ov?'':' m'}" aria-label="${esc(C[id].n)}님 이음줄"><ol class="zl">${LN.map(([t,n],i)=>{const s=st[i],c=i===at?'now':s.on?'ok':'no',l=i===at?s.s&&!/^\d/.test(s.s)&&s.s!=='필요할 때'&&s.s!=='계약고객'?s.s:'지금 여기':s.s;return `<li class="z${c}"><button data-a="tab:${t}" aria-label="${n}, ${c==='now'?'지금 할 일':c==='ok'?'마침 '+l:l||'아직'}"${i===at?' aria-current="step"':''}><i>${c==='ok'?LCK:c==='now'?`<img src="img/naon-nav/w-${LN[i][2]}.svg" alt="">`:''}</i><b>${n}</b><small>${l||'&nbsp;'}</small></button></li>`}).join('')}</ol><div class="zw"><img src="img/oni.webp" alt=""><div><b>${a[0]}</b>${why?`<p>${why}</p>`:''}</div><button class="go" data-a="${a[2]}">${a[1]}</button></div></section>`};
/* 처음 여는 모습: 지난 이야기, 이 고객님, 더 필요할 때. 서랍 일곱 개와 도구는 모두 여기서 열린다 */
const over=id=>{const {S,DR,CUX}=shared(),x=CUX.g(id),n=DR.cnt(id),ev=lineOf(id).ev,t=TDY(),c=DR.calls().find(q=>q.k===id&&q.d>=t),ap=id==='b'&&S.appt?'오늘 2시':c?dOut(c.d)+(c.h?' '+esc(c.h):''):'',fm=CUX.famBar(id),li=(k,v,a,q)=>`<button data-a="${a}"><span>${k}</span><b${q?' class="q"':''}>${v} ›</b></button>`,tl=(k,a)=>`<button data-a="${a}">${k}</button>`;
 return `<div class="zg"><section class="zc zh1"><h3>지난 이야기 <button data-a="tab:기록">모두 보기 ›</button></h3>${ev.length?ev.slice(0,4).map(e=>`<div class="zt"><time>${dOut(e.d)}</time><em>${esc(e.k)}</em><span>${esc(e.t.slice(0,90))}</span></div>`).join(''):'<p class="z0">아직 남긴 이야기가 없습니다.</p>'}</section>
 <section class="zc zi"><h3>이 고객님</h3>${li('가입보험',x.ins.length+'건','tab:보험',!x.ins.length)}${li('가족',x.fam.length?x.fam.length+1+'명':'없음','tab:기본',!x.fam.length)}${li('다음 약속',ap||'없음','cufo:'+id,!ap)}${li('고객자료',n.자료,'tab:자료',!parseInt(n.자료))}${fm}</section>
 <section class="zc zm"><h3>더 필요할 때</h3><div>${tl('상담 기록하기','cron:'+id)}${tl('상담 전 브리핑','br:'+id)}${tl('고객수첩','eng:nb.'+id)}${tl('제작·출력','pcnav:make')}${tl('자동차보험','eng:auto')}${tl('상담 하이패스','eng:pass.'+id)}</div><h4>서랍 열기</h4><div class="zd">${DR.DW.map(([k,l])=>`<button data-a="tab:${k}">${l}</button>`).join('')}</div></section></div>`};
/* 고객관리: 한 분의 자료와 서랍 일곱 개 */
const cab=id=>{const {cnt,DW}=shared().DR,n=cnt(id),hot=v=>/옴|할 일|남은 일/.test(v);return `<div class="cab${view.co===0?' f':''}" role="group" aria-label="${esc(C[id].n)}님 서랍 일곱 개">${DW.map(([k,t],i)=>`<button class="dw7${view.tab===k?' on':''}" data-a="tab:${k}" aria-pressed="${view.tab===k}"><i>${i+1}</i><b>${t}</b><small class="${hot(n[k])?'h':''}">${n[k]}</small></button>`).join('')}${view.co===0?'<button class="dwm" data-a="cabo" aria-expanded="false">다른 서랍</button>':''}</div>`};
function detail(id){const {S,DR,CUX,BR}=shared();
  const c=C[id],ks=Object.keys(C),o=ks[(ks.indexOf(id)+1)%ks.length],pv0=ks[(ks.indexOf(id)+ks.length-1)%ks.length],nw=id!=='b'&&id!=='s',names=['동의','분석','설계','제안','선택','계약'];let h=`<div class="zh"><h2 class="cn"><button data-a="custlist">‹ 목록</button> ${BR.face(id)}<span style="font-size:24px">${c.n}</span> 고객님 <span class="pill kc">${CUX.g(id).type}</span>${id==='b'&&S.appt?'<span class="pill f">오늘 2시</span>':''}<span class="pn"><button data-a="drn:${pv0}" aria-label="이전 고객님">‹<span> 이전</span></button><small>${ks.indexOf(id)+1} / ${ks.length}</small><button data-a="drn:${o}" aria-label="다음 고객님"><span>다음 </span>›</button></span></h2>`
  +'</div>'+lineBox(id);if(view.ov&&wait(id))return `<div class="two one"><div class="zp">${h}</div></div>`;if(view.ov)return `<div class="two one"><div class="zp">${h}${over(id)}</div></div>`;
  h+=`<div class="zk"><button data-a="cuov">‹ 한눈에 보기</button><span><button data-a="cron:${id}">상담하기</button><button data-a="br:${id}">상담 전 브리핑</button></span></div>`+CUX.famBar(id);
  h+=cab(id);
  const P={'고객님':'','매니저님':'b','총무님':'g'};
  h+='<div class="dcon" id="dcon">'+{기록:()=>`<div class="box"><h2>고객업무기록 <button class="soft" style="margin-left:auto" data-a="note:${id}">＋ 기록</button></h2>${CUX.logs(id,P)}</div>`,
   설계:()=>{const a=S.rq.filter(r=>r.who===id).slice().reverse(),b=id==='b',n=a.filter(r=>r.st===2&&r.job===JB.can).length;return `<div class="box"><h2>설계 요청과 회신</h2>${b?`<div class="st">${names.map((n,i)=>`<div class="${i<c.at()?'d':i===c.at()?'n':''}"><i>${i<c.at()?'✓':i+1}</i>${n}</div>`).join('')}</div>`:''}${b&&S.design===0?job('아직 보내지 않았습니다','보험사를 고르고 글을 확인합니다. 여러 곳에 한 번에 보낼 수 있습니다.','<button class="go" data-a="design">설계 요청하기</button>'):''}${a.map(r=>rqRow(r,1)).join('')}${b&&S.design?`<div class="bt" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${n?`<button class="go" data-a="compare">회신 ${n>1?n+'건 ':''}나란히 비교</button>`:''}<button data-a="design">다른 보험사에도 요청하기</button></div>`:b?'':`<button data-a="design:${id}">설계 요청하기</button>`}${b?job('총무님께 기존 계약 서류 확인',['필요하면 요청해 두세요.','총무님이 확인하고 계세요.','확인을 마쳤습니다.'][S.mega],S.mega?'<button class="soft" data-a="room:mega">대전팀에서 보기</button>':'<button data-a="megaask">요청하기</button>'):''}</div>`},
   계약:()=>CUX.con(id),보험:()=>CUX.ins(id),자료:()=>CUX.mat(id),
   청구:()=>(id==='s'?`<div class="box"><h2>보험금 청구</h2>${job('실손 통원 1건',C.s.now(),S.claim<2?`<button class="go" data-a="claim">${S.claim?'접수하기':'영수증 받음'}</button>${S.claim?'':'<button data-a="phrase:0">문구 복사</button>'}`:'<span class="pill g">접수 마침</span>')}</div>`:'')+CUX.cl(id),
   기본:()=>CUX.base(id)}[view.tab]().replace(/<\/div>$/,()=>DR.jobs(id,view.tab)+'</div>')+'</div>';
  return `<div class="two one"><div class="zp">${h}</div></div>`}
const page=pic=>!view.dr?front(pic):view.who?detail(view.who):list();
/* 업무 화면 위쪽의 고객 이름 줄이 읽는 한마디(tidy.js). 아직 읽지 못한 것은 말하지 않는다 */
window.IEROOM.note=id=>{if(wait(id))return '';const {S,DR,CUX}=shared(),t=TDY(),lost=window.IEHUB?.lost?.('wd_partners_contracts'),c=DR.calls().find(q=>q.k===id&&q.d>=t),ap=id==='b'&&S.appt?'오늘 2시':c?md(c.d)+(c.h?' '+c.h:''):'';return [lost?'':`계약 ${CUX.g(id).ins.length}건`,ap&&'다음 약속 '+ap].filter(Boolean).join(', ')};
const md=d=>`${+d.slice(5,7)}월 ${+d.slice(8,10)}일`;
return {art,page,rows}};
