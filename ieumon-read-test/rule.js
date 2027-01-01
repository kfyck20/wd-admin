/* 온이 업무 규칙(26차). 온이는 아래 목록에 있는 일만 한다. 목록에 없으면 하지 않는다.
   찾기와 열기는 바로, 적기는 바뀌는 내용을 보여 드리고 대표님이 누르신 뒤에만, 만들기는 초안까지만.
   보내기, 지우기, 결제, 권한 바꾸기는 목록에 없다. 외부 AI를 부르지 않는다. 상태 이름은 하라 H-12와 맞춘다. */
const RULE=({$,esc,S,C,X,g,logs,win,copy,dbox,who,toast,side,refresh})=>{
const DO={plan:['find','오늘 할 일 찾기'],work:['find','밀린 일, 회신, 청구, 만기, 빠진 것 찾기'],cov:['find','드라이브에서 최신 보장분석 찾기'],sum:['find','고객님 한 분 정리, 오늘 한 일 정리'],late:['write','약속 마치기와 미루기'],tel:['open','연락처 열기'],appt:['write','약속 적기'],todo:['write','할 일 적기'],memo:['write','상담기록 적기'],call:['write','통화 글 남기기'],msg:['draft','문구 초안 만들기'],design:['draft','설계 의뢰서 초안 만들기']};
const ST={SEARCHING:'찾는 중',AWAITING_APPROVAL:'대표님 확인을 기다립니다',SAVING:'저장하는 중',VERIFYING_READBACK:'다시 읽어 확인하는 중',COMPLETED:'저장하고 확인했습니다',FAILED:'저장하지 못했습니다'};
/* 한 일의 흐름. 확인은 보여 드린 내용에만 붙고, 한 번 쓰면 없어진다. 내용이 바뀌면 다시 확인받는다 */
const job=(id,w)=>{const d=DO[id];if(!d)throw Error('온이 목록에 없는 일입니다');let st='IDLE',ok=null;const e={t:new Date,n:d[1],c:d[0],w:w||null,st},to=s=>{e.st=st=s;const b=$('#ost');if(b){b.dataset.st=s;b.textContent=ST[s]||''}return s};
 return {e,get st(){return st},wait(){ok=null;to('AWAITING_APPROVAL')},approve(sig){if(st!=='AWAITING_APPROVAL')return 0;ok=sig;return 1},
  /* save는 저장, read는 저장한 곳에서 다시 읽은 값. 다시 읽은 것이 확인하신 것과 같을 때만 마침으로 적는다 */
  write(sig,save,read){if(d[0]!=='write'||ok==null||ok!==sig){to('FAILED');return 0}ok=null;to('SAVING');let r=0;try{save();to('VERIFYING_READBACK');r=read()===sig}catch{r=0}to(r?'COMPLETED':'FAILED');keep(e);return r},
  done(){if(d[0]==='write')return 0;to('COMPLETED');keep(e);return 1},drop(){ok=null;to('FAILED')}}};
/* 온이가 한 일. 무엇을 했는지만 남기고 고객님 말씀은 적지 않는다. 이 탭에만 있다 */
const keep=e=>{const a=S().ono??=[];a.unshift(e);a.length>30&&a.pop()};
const nm=w=>esc(C[w].n)+'님',cl=t=>NOFULL.clean(String(t||'')).trim(),WD='일월화수목금토',kd=s=>{const d=new Date(s+'T12:00');return `${d.getMonth()+1}월 ${d.getDate()}일(${WD[d.getDay()]})`},md=()=>{const d=new Date;return `${d.getMonth()+1}/${d.getDate()}`};
/* 시간 말. 오전인지 오후인지 말씀하지 않으셨으면 짐작하지 않는다 */
const tmOf=t=>{const m=/(오전|오후|아침|저녁|밤|낮)?\s*(\d{1,2})\s*시(?!간)\s*(반|\d{1,2}\s*분)?/.exec(t)||/(오전|오후)?\s*(\d{1,2}):([0-5]\d)(?!:?\d)/.exec(t);if(!m||+m[2]>24)return '';const n=m[3]?m[3]==='반'?' 30분':` ${+m[3].replace(/\D/g,'')}분`:'';return `${m[1]?m[1]+' ':''}${+m[2]}시${n===' 0분'?'':n}`};
let P=null,last=null,CV=null;
/* 적기: 무엇이 어디에 들어가는지 먼저 보여 드린다 */
const sig=v=>JSON.stringify([v.w,v.k,v.t,v.nx,v.nd,v.nt]);
const form=()=>{const v=P.v,q=i=>$('#'+i)?.value??'';return {w:v.w,k:v.k,t:cl(q('ru_t')),nx:v.k==='memo'?'':cl(q('ru_nx')),nd:q('ru_nd'),nt:v.k==='memo'?'':cl(q('ru_nt'))}};
const see=()=>{const v=form(),e=$('#rusee');if(e)e.innerHTML=v.w?`<small>누르시면 이렇게 들어갑니다</small><p><b>${nm(v.w)} 상담기록</b>${v.t?' '+esc(v.t):''}</p>${v.k==='memo'?'':`<p><b>${v.k==='appt'?'다음 약속':'다음 할 일'}</b> ${esc(v.nx||'아직 적지 않음')}, ${v.nd?kd(v.nd):'날짜 미정'}${v.nt?' '+esc(v.nt):''}</p>`}`:'<p>어느 고객님인지 먼저 골라 주세요.</p>'};
const ask=(k,w,v={})=>{P={v:{k,w,...v},j:job(k,w)};P.j.wait();draw()};
const draw=()=>{const v=P.v,ks=Object.keys(C);win({appt:'약속 적기',todo:'할 일 적기',memo:'상담기록 적기'}[v.k],v.w?nm(v.w):'고객님을 골라 주세요',`<p class="ost" id="ost" role="status" data-st="${P.j.st}">${ST[P.j.st]||''}</p>
 <label for="ru_w">고객님</label><select id="ru_w"><option value="">골라 주세요</option>${ks.map(k=>`<option value="${k}"${k===v.w?' selected':''}>${nm(k)}</option>`).join('')}</select>
 ${v.k==='memo'?`<label for="ru_t">상담 내용</label><textarea id="ru_t" rows="4" maxlength="1000">${esc(v.t||'')}</textarea>`:`<label for="ru_nx">${v.k==='appt'?'무슨 약속':'할 일'}</label><input id="ru_nx" maxlength="120" value="${esc(v.nx||'')}"><label for="ru_nd_y">날짜</label>${dbox('ru_nd',v.nd||'')}<label for="ru_nt">시간</label><input id="ru_nt" maxlength="20" placeholder="예: 오후 3시" value="${esc(v.nt||'')}"><label for="ru_t">덧붙일 말</label><input id="ru_t" maxlength="300" value="${esc(v.t||'')}">`}
 <div class="rusee" id="rusee"></div><p class="er" id="ruer" role="alert"></p><div class="ac"><button data-a="shut">그만두기</button><button class="go" data-a="rusave">확인하고 저장</button></div>`);see()};
document.addEventListener('input',e=>{if(/^ru_/.test(e.target.id)||e.target.closest?.('[data-dw="ru_nd"]')){see();if($('#ruer'))$('#ruer').textContent=''}});
document.addEventListener('change',e=>{if(!P)return;if(e.target.id==='ru_w'){const v=form();P.v={...P.v,...v,w:e.target.value||null};P.j=job(P.v.k,P.v.w);P.j.wait();draw()}else if(e.target.closest?.('[data-dw="ru_nd"]')||e.target.id==='ru_nd')setTimeout(see,0)});
/* 만들기: 초안까지만. 고객님 병력이나 기록 내용은 넣지 않는다 */
const HI=w=>`안녕하세요, ${C[w].n}님.`,MS={안부:w=>`${HI(w)} 요즘 어떻게 지내세요? 별일 없으신지 안부 여쭙습니다. 보험이나 병원 일로 궁금하신 점이 생기면 편하게 말씀해 주세요.`,
 약속:w=>{const l=logs(w).find(l=>l[4]?.nx&&!l[4].ok&&l[4].nd);return `${HI(w)} ${l?`${kd(l[4].nd)}${l[4].nt?' '+l[4].nt:''}에 뵙기로 한 약속`:'다음 약속'} 확인차 연락드립니다. ${l?'그 시간이 괜찮으신지':'편하신 날과 시간을'} 알려 주세요.`},
 서류:w=>`${HI(w)} 필요하신 서류를 안내해 드리려고 합니다. 준비되시면 사진으로 먼저 보내 주셔도 됩니다. 어려우신 점은 말씀해 주세요.`,
 '다시 연락':w=>`${HI(w)} 지난번에 연락드렸는데 통화가 어려우셔서 글 남깁니다. 편하신 시간을 알려 주시면 그때 다시 연락드리겠습니다.`};
const msg=(w,k)=>{const j=job('msg',w);j.done();win('문구 초안',nm(w),`<div class="ch cw">${Object.keys(MS).map(x=>`<button data-a="rumsg:${w}.${x}" aria-pressed="${x===k}">${x}</button>`).join('')}</div><textarea id="rumt" rows="7" maxlength="600" aria-label="문구 초안">${esc(MS[k](w))}</textarea><p class="mt">초안입니다. 아직 아무에게도 보내지 않았습니다.</p><div class="ac"><button data-a="shut">닫기</button><button class="go" data-a="rucopy">글 복사</button></div>`)};
const plan=()=>{if(X.wk){job('plan').done();return X.wk('now')}const a=side().care();job('plan').done();win('오늘 할 일',a.length?`${a.length}건을 찾았습니다`:'',`${a.slice(0,8).map((x,i)=>`<button class="brr${i?'':' fst'}" data-a="${x[4]}"><small>${esc(x[2])}${i?'':' · 먼저 하실 일'}</small><p>${x[5]?nm(x[5])+' ':''}${esc(x[3])}</p></button>`).join('')||`<p class="aw">${window.IELINK?HUB.live0?.noT():'지금 급하게 하실 일이 없습니다.'}</p>`}${window.IELINK?HUB.live0?.lackB()||'':''}<p class="mt">상담기록의 다음 할 일, 보낸 의뢰와 회신, 오늘 약속에서 찾았습니다.</p>`)};
const no=(t,b)=>{win('온이가 하지 않는 일','대표님이 직접 하십니다',`<p class="aw">${t}</p><div class="ac">${b.map(x=>`<button${x[2]?' class="go"':''} data-a="${x[1]}">${x[0]}</button>`).join('')}</div>`)};
const flat=t=>t.replace(/\s+/g,' ').trim(),IMP=/(줘|주세요|주라|줄래|버려|놔|둬|하자|시켜)\s*[.!?]?$/;
/* 말씀을 읽는다. 목록에 있는 일이면 true, 아니면 원래 하던 찾기로 넘긴다 */
const say=q0=>{let q=flat(String(q0||'')).replace(/^(온이야|온이|나온아)[,\s]*/,'');if(!q||q.length>300)return false;{const m=/^(.*?)((?:할\s*일|약속|기록|메모)\S*\s*\S*(?:줘|주세요))\s*[:：,]\s*(.+)$/.exec(q);if(m)q=`${m[1]}${m[3]} ${m[2]}`}
 const hit=Object.keys(C).filter(k=>C[k].n&&q.includes(C[k].n)),one=[...new Set(hit)],w=one.length===1?one[0]:one.length?null:who()||null,W=w&&C[w]?w:null,at=f=>W?(f(W),true):pickw(q);
 {const v=CV?.say(q),f=v?.past?'cvh':'cvf';if(v){if(v.all)X.cvall();else if(v.length===1)X[f](v[0]);else if(v.length)X._same?.(v,f);else if(who())X[f](who());else pickw(q);return true}}
 if(IMP.test(q)&&!/(알려|보여|찾아|열어|꺼내)\s*\S*$/.test(q)){
  if(/(보내|발송|전송|부쳐)\s*(해\s*)?(줘|주세요|주라|줄래|버려|놔)\s*[.!?]?$/.test(q)&&!/(적어|기록|메모|할\s*일)/.test(q)){no('온이는 고객님께 직접 보내지 않습니다. 문구를 만들어 드리면 대표님이 보시고 보내 주세요.',[['닫기','shut'],...(W?[['문구 초안 만들기','rumsg:'+W+'.안부',1]]:[])]);return true}
  if(/(지워|삭제|없애|날려)\s*(해\s*)?(줘|주세요|주라|줄래|버려|놔)?\s*[.!?]?$/.test(q)){no('온이는 지우지 않습니다. 지울 것이 있으면 그 자리를 열어 드리니 대표님이 보고 지워 주세요.',[['닫기','shut'],...(W?[['고객 자료 열기',`dro:${W}.기록`,1]]:[])]);return true}
  if(/(결제|이체|송금|출금|납부|환불)\s*(처리\s*)?(해|시켜)\s*(줘|주세요|줄래)/.test(q)){no('온이는 돈이 오가는 일을 하지 않습니다.',[['닫기','shut'],['수납관리 열기','eng:pay',1]]);return true}
  if(/(권한|비밀번호|로그인|계정)\S*\s*.*(바꿔|바꾸|변경|풀어|넣어|열어)/.test(q)){no('온이는 권한과 비밀번호를 바꾸지 않습니다.',[['닫기','shut']]);return true}
  if(/(설계|의뢰서|요청서)/.test(q)&&/(써|작성|만들)/.test(q)&&!/(약속|할\s*일)/.test(q))return at(k=>{job('design',k).done();X.design(k==='b'?undefined:k)});
  if(/(안부|문자|카톡|문구|메시지)/.test(q)&&/(써|작성|만들|적어)/.test(q)&&!/(할\s*일|약속\s*(잡|적))/.test(q))return at(k=>msg(k,/약속/.test(q)?'약속':/서류/.test(q)?'서류':/다시\s*연락|부재/.test(q)?'다시 연락':'안부'));
  const A=/(약속|일정|미팅|예약).{0,8}(잡|넣|적|등록|추가|기록)/.test(q),B=/할\s*일.{0,30}(적|넣|등록|추가|기록|만들)/.test(q),M=/(기록|메모|적어|남겨)/.test(q);
  if(A||B||M&&W&&hit.length){const d=side().when(q),nt=tmOf(q);let t=q.replace(/\s*(이라고|라고|을|를|으로|로|에|좀)?\s*((상담)?기록|메모|저장|등록|추가)?(해|에)?\s*(적어|남겨|넣어|잡아|만들어|해)?\s*(줘|주세요|줄래|둬|놔|두자|하자)\s*[.!?]?$/,'').trim();for(const k of hit)t=t.replace(new RegExp(C[k].n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*(고객)?님?(의|께|에게|한테|이랑|하고|과|와)?\\s*'),'');
   if(A||B){let x=t;if(d)x=x.replace(d[1],'');x=x.replace(/(오전|오후|아침|저녁|밤|낮)?\s*\d{1,2}\s*시(?!간)\s*(반|\d{1,2}\s*분)?|\d{1,2}:\d\d/,'').replace(/(약속|일정|미팅|예약|할\s*일)(을|를|에|로|은|:|：)?/g,'').replace(/(^|\s)(에|에는|까지|쯤|로|으로)(?=\s|$)/g,' ').replace(/\s*(잡아?|넣어?|적어?|만들어?|추가|등록)\s*$/,'').replace(/^[\s,:]+|[\s,:]+$/g,'').replace(/\s{2,}/g,' ');
    if(A)x=/^(통화|전화)(하는|할)?$/.test(x)?'전화하기':/^(만남|방문|만나는|만날|방문하는|뵙는)$/.test(x)?'만나기':x||(/전화|통화/.test(q)?'전화하기':/방문|만나/.test(q)?'만나기':'상담하기');ask(A?'appt':'todo',W,{nx:x,nd:d?.[0]||'',nt})}
   else ask('memo',W,{t:t.replace(/^(오늘|방금)\s*/,'')||''});return true}}
 if(/(뭐|무엇|무얼|어떤\s*거|어떤\s*일)\s*부터|(뭐|무엇|무슨\s*일).{0,6}(해야|할까|하지|하면\s*돼|먼저)|먼저\s*(할|해야)|할\s*일\s*(뭐|알려|보여|있)/.test(q)&&!hit.length){plan();return true}
 if(/^(그분|이분|그\s*고객님?|이\s*고객님?|지금\s*고객님?)(의|은|는)?\s*.*(전화|연락처|번호|주소|생일)/.test(q)){if(!W){pickw(q);return true}job('tel',W).done();X.dro(W+'.기본');return true}
 return false};
/* 누구인지 모르면 짐작하지 않고 여쭙는다. 고르시면 하시던 말씀을 이어 한다 */
let held='';const pickw=q=>{held=q;win('어느 고객님입니까?','온이가 짐작하지 않고 여쭙습니다',`<div class="ops">${Object.keys(C).map(k=>`<button data-a="ruw:${k}"><b>${nm(k)}</b></button>`).join('')}</div>`);return true};
const CT={find:['바로 합니다','찾기'],open:['바로 합니다','열기'],write:['보여 드리고, 누르셔야 저장합니다','적기'],draft:['초안까지만 만듭니다','만들기']};
const ruleBody=()=>{const a=S().ono||[];return `${Object.keys(CT).map(c=>`<div class="orl"><b>${CT[c][1]}</b><p>${Object.values(DO).filter(d=>d[0]===c).map(d=>d[1]).join(', ')}</p><span>${CT[c][0]}</span></div>`).join('')}<div class="orl no"><b>하지 않음</b><p>고객님께 보내기, 지우기, 결제, 권한 바꾸기</p><span>대표님이 직접 하십니다</span></div><h3>온이가 한 일</h3>${a.slice(0,10).map(e=>`<p class="oll">${String(e.t.getHours()).padStart(2,'0')}:${String(e.t.getMinutes()).padStart(2,'0')} ${e.w&&C[e.w]?nm(e.w)+' ':''}${e.n}<span data-st="${e.st}">${e.st==='COMPLETED'?'마침':'하지 못함'}</span></p>`).join('')||'<p class="mt">아직 없습니다.</p>'}<p class="mt">이 창을 새로고침하면 지워집니다. 외부 AI에 보내는 글은 없습니다.</p>`};
return {cov:v=>CV=v,say,job,tmOf,ST,ruleBody,todo:(w,v)=>ask('todo',w,v),X:{
 rusave(){if(!P)return;const v=form(),er=t=>{$('#ruer').textContent=t};if(!v.w||!C[v.w])return er('어느 고객님인지 골라 주세요.');if(v.k==='memo'&&!v.t)return er('상담 내용을 적어 주세요.');if(v.k!=='memo'&&!v.nx)return er(v.k==='appt'?'무슨 약속인지 적어 주세요.':'할 일을 적어 주세요.');if(v.k==='appt'&&!v.nd)return er('약속 날짜를 끝까지 적어 주세요.');
  const s=sig(v),j=P.j;if(j.st==='FAILED')j.wait();if(!j.approve(s))return;let l;const t=v.t||(v.k==='appt'?'약속을 잡음':v.k==='todo'?'할 일을 적음':'');
  const ok=j.write(s,()=>side().put(()=>{l=['고객님','기타',md(),t,{k:'기타',st:v.nx?'진행 중':'완료',nx:v.nx,nd:v.nx?v.nd:'',nt:v.nx?v.nt:'',ok:false}];logs(v.w).unshift(l)}),()=>{const r=logs(v.w).find(x=>x===l||x[3]===t&&x[4]?.nx===v.nx);return r?sig({w:v.w,k:v.k,t:v.t?r[3]:'',nx:r[4].nx,nd:v.nx?r[4].nd:v.nd,nt:r[4].nt||''}):''});
  /* 다르게 저장됐으면 그 줄을 도로 뺀다. 반쯤 들어간 것을 남기지 않는다 */if(!ok&&l)try{side().put(()=>{const a=logs(v.w),i=a.indexOf(l);if(i>=0)a.splice(i,1)})}catch{}
  if(!ok)return er('저장하지 못했습니다. 적으신 내용은 그대로 두었습니다. 다시 눌러 주세요.');
  const w=v.w;P=null;last={w,l};win('저장했습니다',nm(w),`<p class="ost" data-st="COMPLETED" role="status">${ST.COMPLETED}</p><div class="rusee"><p><b>상담기록</b> ${esc(l[3])}</p>${l[4].nx?`<p><b>${v.k==='appt'?'다음 약속':'다음 할 일'}</b> ${esc(l[4].nx)}, ${l[4].nd?kd(l[4].nd):'날짜 미정'}${l[4].nt?' '+esc(l[4].nt):''}</p>`:''}</div><div class="ac"><button data-a="ruundo">되돌리기</button><button class="go" data-a="shut">확인</button></div>`)},
 ruundo(){if(!last)return;const {w,l}=last,r=side().put(()=>{const a=logs(w),i=a.indexOf(l);if(i<0)return 0;a.splice(i,1);return 1});last=null;X.shut();toast(r?'되돌렸습니다.':'그 뒤에 내용이 바뀌어 되돌리지 못했습니다.')},
 rumsg(a){const [w,k]=a.split('.');if(C[w]&&MS[k])msg(w,k)},rucopy(){copy($('#rumt').value)},
 ruw(k){const q=held;held='';if(!C[k]||!q)return;X.shut();const c=q.replace(/^(그분|이분|그\s*고객님?|이\s*고객님?|지금\s*고객님?)/,'').trim();if(/^(의|은|는)?\s*.*(전화|연락처|번호|주소|생일)/.test(c)&&!IMP.test(c))return X.dro(k+'.기본');say(`${C[k].n}님 ${c}`)},
 orule(){win('온이가 하는 일','이 목록에 있는 일만 합니다',ruleBody())}}}};
