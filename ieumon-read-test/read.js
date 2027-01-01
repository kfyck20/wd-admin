/* 읽기만 하는 연결판. IELINK(web/link.js)가 있을 때만 쓴다. 연습판에서는 아무 일도 하지 않는다.
   실제 자료는 이 탭의 기억에만 두고, 새로고침이나 퇴근이면 사라진다. 적거나 고치면 저장하지 않고 원래대로 되돌린 뒤 알린다. */
const READ=({$,esc,dbox,CUX,S,C,X,EG,view,fresh,render,toast,win,shut,cn,dock,render0})=>{
const L=window.IELINK,WR=!!L?.save,FU=!!L?.save?.row,SAY=FU?'이 일은 아직 준비하고 있습니다. 적으신 것은 저장되지 않았습니다.':WR?'이 일은 여기서 저장하지 않습니다. 설계사허브에서 해 주세요.':'읽기만 하는 연결이라 저장하지 않았습니다. 고치거나 적는 일은 설계사허브에서 해 주세요.',H=window.IEHUB;
const kst=(n=0)=>new Date(Date.now()+324e5+n*864e5).toISOString().slice(0,10),NM={wd_partners_customers:'고객',wd_partners_contracts:'계약',wd_partners_communications:'상담기록',wd_partners_claim_records:'청구',wd_partners_design_requests:'설계의뢰',wd_partners_todos:'할 일',wd_partners_quickmemo:'보험 메모',wd_partners_managers:'보험사 담당자',wd_partners_preferences:'내 설정',wd_partners_home_flow:'업무 흐름',wd_partners_coverage_history:'보장분석 이력',wd_partners_terms_links:'약관 연결',wd_partners_terms_catalog:'약관 목록',wd_test_sales_months:'월 영업계획',wd_partners_consultations:'상담 진행',wd_ieumon_records:'이음온 기록'};
let WK7=[],SV=null,PN=null,rows=null,nums=null,memo2='',G={},at='',busy=0,gen=0,miss=[],odd=0,od={},path=[],fold=null,all={},got=new Set,ing={},mem=0,soon1=0,wrote=0,old1=0,ov=[];
const PH='(고객을 열면 내용이 보입니다)',CL='wd_partners_customers',CO='wd_partners_communications',QM='wd_partners_quickmemo',TD='wd_partners_todos';
HUB.evs=()=>G.e?.items||null;/* 이미 읽어 온 약관 목록과 계약에 이은 약관(room/terms.js) */H.terms=()=>({docs:rows?.wd_partners_terms_catalog||[],links:rows?.wd_partners_terms_links||[],in:!!rows,miss:miss.filter(t=>/terms/.test(t))});HUB.goog=()=>G;HUB.gpull=()=>pull();
const clear=()=>{HUB.more?.forget();window.IEROOM?.secv?.clear();SV?.clear();gen++;nums=null;memo2='';got=new Set;ing={};mem=0;soon1=0;rows=null;G={};path=[];fold=null;miss=[];odd=0;all={};at='';old1=0;ov=[]};
/* 첫 읽기에는 상담 글의 머리만 온다. 본문 자리에는 비었다는 말 대신, 열면 보인다고 적어 둔다 */
const cnt=o=>{od=o&&typeof o==='object'?o:{};return typeof o==='number'?o:Object.values(od).reduce((a,n)=>a+(+n||0),0)};/* 첫 읽기에서 이미 센 칸은 고객을 열 때 다시 세지 않는다 */
const thin=R=>{if(L.one)for(const r of R[CO]){const f=v=>typeof v==='string'?v.trimEnd()+(v?'\n\n':'')+PH:v;r.content=f(r.content);if(r.data)r.data.content=f(r.data.content)}return R};
const over=e=>{if(e.code!=='OUT')return false;out1('들어오신 지 30분이 지나 자료를 모두 치웠습니다. 다시 들어와 주세요.');return true};
/* 여신 고객 한 분의 자세한 자료. 한 번 읽은 분은 다시 읽지 않는다 */
async function need(id){id=+id;if(!L.one||!rows||!id||got.has(id)||!rows[CL].some(r=>r.id===id))return false;const me=gen;
 return ing[id]??=(async()=>{try{const r=await L.one(id);if(me!==gen)return false;for(const t in r.rows)rows[t]=rows[t].filter(x=>(t===CL?x.id:x.customer_id)!==id).concat(r.rows[t]);for(const k in r.odd)if(!(k in od))odd+=+r.odd[k]||0;got.add(id);EG.put(r.rows,id);return true}catch(e){if(me===gen&&!over(e))toast('이 고객의 자세한 자료를 읽지 못했습니다. 고객을 다시 눌러 주세요. '+e.message);return false}finally{if(me===gen)delete ing[id]}})()}
const want=()=>{const k=view.who;if(!L.one||!rows||!k||!C[k])return;const id=H.idOf(k);if(got.has(+id)||ing[id])return;need(id).then(v=>{if(v&&view.who===k)render()})};
async function memo1(){if(!L.memo||!rows||mem>1)return;if(mem)return ing.m;mem=1;const me=gen;return ing.m=(async()=>{try{const r=await L.memo();if(me!==gen)return;rows[QM]=r.rows[QM];EG.put(r.rows);mem=2;note1()}catch(e){if(me!==gen||over(e))return;mem=3}HUB.side?.again?.()})()}
if(L)H.lost=t=>miss.includes(t);if(L?.one){H.need=need;H.has=id=>got.has(+id)||!rows;H.memo=memo1;}
/* 연결판 전체에 적용: 탭 복귀 및 만료 시 민감 자료를 즉시 치운다. */
const checkSession=()=>{if(!rows)return;const n=L.left?.();if(!L.same()||n===0)return out1('로그인 시간이 지났거나 계정이 바뀌어 자료를 치웠습니다. 다시 로그인해 주세요.');if(n!=null&&n<12e4&&!soon1){soon1=1;toast('안전을 위해 2분 뒤 자료를 치웁니다. 쓰시던 글이 있으면 이어서 쓰기를 눌러 주세요.',['이어서 쓰기','rdk'])}};
if(L)setInterval(checkSession,5000);
const say=(t,active=false)=>{const e=$('#rdm'),v=$('#vill'),run=$('#ie-login-run');if(e)e.textContent=t;if(v)v.classList.toggle('ie-login-busy',active);if(run)run.hidden=!active};
const hubM=()=>[...(rows.wd_partners_quickmemo||[]).map(r=>memoT(r.content)),...(memo2?['[다른 자리에 적어 두신 메모]',memoT(memo2)]:[])].filter(Boolean).join('\n'),note1=()=>{if(!PN)S().memo=hubM()},seed=()=>{fresh();EG.seed(rows);PN?.load(rows,miss);PN?.nums(nums);note1()};
/* 허브의 보험 메모는 묶음 글(JSON)로 저장된다. 하루 일지는 빼고 메모만 읽기 쉬운 줄로 편다 */
const memoT=v=>{v=String(v||'').trim();if(v[0]!=='{')return v;let j;try{j=JSON.parse(v)}catch{return v}return Array.isArray(j?.notes)?j.notes.filter(n=>n?.kind!=='wd-day-journal'&&String(n?.text||'').trim()).map(n=>`${n.date?+String(n.date).slice(5,7)+'.'+(+String(n.date).slice(8,10))+' ':''}${String(n.text).trim()}`).join('\n'):v};
/* 로그인 단추 하나로 본진 로그인을 이어받고, 이어서 Google 읽기를 여쭌다 */
async function enter(go,direct=false){if(busy)return;const b=$('.gg');
 if(rows&&L.has()&&L.same())return go();
 busy=1;if(b)b.disabled=true;say('사무실로 가는 중…',true);const me=++gen;
 /* 보험 입장과 선택적인 Google 일정·Drive 읽기 연결을 분리한다. 기존 연결이 있으면 재사용하고, 추가 동의창은 기존 전체 메뉴에서 이용한다. */
 try{await L.login();const r=await L.load(()=>say('사무실로 가는 중…',true));if(me!==gen)return;rows=thin(r.rows);ov=r.over||[];nums=r.vault;memo2=r.memo2||'';miss=r.miss;odd=cnt(r.odd);at=new Date().toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'});seed();say('');go();
  if(miss.length)toast(miss.map(t=>NM[t]).join(', ')+' 자료는 읽지 못했습니다. 나머지는 모두 읽었습니다.');
  ovT();if(L.goo())await pull()}
 catch(e){if(me!==gen)return;clear();L.leave();say(e.message);const a=$('#rdh');if(a)a.hidden=true;if(!direct&&e.code==='HQ')mountDirect();else if(b&&!direct)b.textContent='다시 시도'}
 finally{busy=0;if(b)b.disabled=false}}
async function pull(){const me=gen,g0=G;G={load:1,t:g0.t?.items?g0.t:undefined,e:g0.e?.items?g0.e:undefined};paint();cn(1);const f=async(k,p)=>{let v;try{v=await p()}catch(e){v={err:e.message,code:e.code}}if(me===gen){G[k]=v;paint()}};
 await Promise.all([f('t',()=>L.tasks()),f('e',()=>L.events(kst(),kst(7))),...(L.drive&&!L.dr()?[]:[f('d',()=>L.folder())])]);if(me!==gen)return;G.load=0;paint()}
async function link(k){const me=gen;try{if(k==='d'&&L.drive){await L.drive();if(me!==gen)return;G.d=null;paint();let v;try{v=await L.folder()}catch(e){v={err:e.message}}if(me===gen){G.d=v;paint()}return}await L.google();if(me!==gen)return;const d=G.d;G={};await pull();if(me===gen&&d&&!G.d){G.d=d;paint()}}catch(e){if(me===gen)toast(e.message)}}
async function again(){if(busy)return;busy=1;toast('자료를 다시 읽고 있습니다.');const me=++gen;try{await L.login(1);let r,w0;do{w0=wrote;r=await L.load();if(me!==gen)return}while(w0!==wrote);old1=0;/* 읽는 사이에 저장이 끝났으면 저장 전 모습일 수 있어 한 번 더 읽는다 */got=new Set;ing={};mem=0;soon1=0;rows=thin(r.rows);ov=r.over||[];nums=r.vault;memo2=r.memo2||'';miss=r.miss;odd=cnt(r.odd);at=new Date().toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'});const w=view.who&&C[view.who]?H.idOf(view.who):null;seed();view.who=w?H.kOf(w)||null:null;render();ov.length?ovT():toast('다시 읽었습니다.');if(L.goo())pull()}catch(e){if(over(e))return;toast(e.message+' 화면의 자료는 '+at+'에 읽은 것입니다.')}finally{busy=0}}
/* ---- 사무실 첫 화면의 오늘 할 일, 일정, 드라이브 ---- */
const todos=()=>(rows?.wd_partners_todos||[]).filter(r=>!r.done).map(r=>({tid:r.id,t:r.txt||'',d:String(r.date||'').slice(0,10),l:'설계사허브'}));
/* 할 일은 한 곳에서만 센다: 고객님 다음 연락, 설계사허브 할 일, 구글 할 일. 첫 화면, 지점장실, 온이가 모두 이 목록을 쓴다.
   허브 첫 화면처럼 오늘 것부터 보이고 날짜 없는 것은 오늘로 본다. 지난 것은 지우지 않고 접어 둔다 */
const work=()=>{const n={},q=x=>[x.d||'',String(x.t).trim()].join('|'),a=[...CUX.calls().map(x=>({t:x.t,d:x.d,h:x.h,k:x.k,ids:x.ids,l:'다음 연락'})),...todos().map(x=>({...x,t:H.plain(x.t).t})),...(G.t?.items||[]).map(x=>({...x,l:'구글 할 일'}))].filter(x=>String(x.t).trim());
 /* 이름과 날짜가 같아도 다른 기록일 수 있으므로 합치지 않는다. 대신 어디 것인지 옆에 적는다 */
 for(const x of a)if(!x.k)n[q(x)]=(n[q(x)]||0)+1;for(const x of a)if(!x.k&&n[q(x)]>1)x.src=x.l;return a.sort((a,b)=>(a.d||kst()).localeCompare(b.d||kst()))};
const now=()=>work().filter(x=>!x.d||x.d===kst()),soon=()=>work().filter(x=>x.d>kst()),old=()=>work().filter(x=>x.d&&x.d<kst()).reverse();
const nmk=x=>x.k&&C[x.k]?C[x.k].n+'님 ':'';
const dd=d=>!d?'날짜 없음':d<kst()?'지남 '+(+d.slice(5,7))+'.'+(+d.slice(8,10)):d===kst()?'오늘':d===kst(1)?'내일':(+d.slice(5,7))+'.'+(+d.slice(8,10));
const tr=x=>{const b=`<i class="${!x.d||x.d<=kst()?'h':''}">${dd(x.d)}</i><span>${esc(nmk(x)+x.t)}${x.h?` <small>${esc(x.h)}</small>`:''}${x.ids?.length>1?` <small>같은 기록 ${x.ids.length}건</small>`:''}${x.src?` <small>${x.src}</small>`:''}</span>`;return `<li>${x.k?`<button data-a="cust:${x.k}:기록">${b}</button>`:b+(SV&&x.tid?SV.tb(x.tid):'')}</li>`},oldB=()=>{const n=old().length;return n?`<button class="tx" data-a="rdt:p">지난 일 ${n}건 보기 (마치지 않음)</button>`:''},when=e=>{const d=e.all?e.s:new Date(+new Date(e.s)+324e5).toISOString().slice(0,10);return [d,e.all?'하루 종일':new Date(+new Date(e.s)+324e5).toISOString().slice(11,16)]},ev=e=>{const [d,h]=when(e);return `<li><i class="${d<=kst()?'h':''}">${dd(d)} ${h}</i><span>${esc(e.t)}</span></li>`};
const fr=(f,i)=>`<li><button data-a="${f.d?'rdf:'+f.id:'rdo:'+f.id}"><i class="${f.d?'fo':''}">${f.d?'폴더':KD(f.k)}</i><span>${esc(f.n)}</span></button></li>`,KD=k=>/pdf/.test(k)?'PDF':/spreadsheet|excel/.test(k)?'시트':/document|word/.test(k)?'문서':/image/.test(k)?'그림':/audio/.test(k)?'녹음':/shortcut/.test(k)?'바로가기':'파일';
const part=(v,n,f,none,a)=>!v?'<p class="non">읽고 있습니다.</p>':v.err?`<p class="non">${esc(v.err)}</p>`:v.items.length?`<ul>${v.items.slice(0,n).map(f).join('')}</ul>${v.items.length>n?`<button class="tx" data-a="${a}">${v.items.length}건 모두 보기</button>`:''}${v.part?'<p class="non">일부 목록은 읽지 못했습니다.</p>':''}`:`<p class="non">${none}</p>`;
/* 첫 화면은 한 칸만: 오늘 할 일과 오늘 일정. 바로 아래가 사무실 그림이다. 나머지는 눌러서 연다 */
/* 읽지 못한 것은 '없음'과 다르다. 무엇이 빠졌는지 늘 함께 적는다 */
const lack=()=>[...miss.filter(t=>t==='wd_partners_todos').map(()=>'설계사허브 할 일'),...(G.load&&!G.t?[]:!G.t?['구글 할 일(아직 잇지 않음)']:G.t.err?['구글 할 일']:G.t.part?['구글 할 일 일부']:[])],lackB=()=>{const a=lack();return (ov.length?`<p class="lk1" role="status"><b>고치신 고객 정보가 옛 내용으로 돌아간 분이 ${ov.length===1?'한 분':ov.length+'명'} 있습니다.</b> <button class="tx" data-a="ovw">확인하고 되살리기</button></p>`:'')+(old1?'<p class="lk1" role="status"><b>할 일은 저장했지만 새로 읽지 못했습니다.</b> 이 목록은 저장 전 모습입니다. <button class="tx" data-a="rda">다시 읽기</button></p>':'')+(a.length?`<p class="lk1" role="status"><b>빠진 자료가 있습니다: ${a.join(', ')}.</b> 할 일이 실제보다 적게 보일 수 있습니다.</p>`:'')+(odd?`<p class="lk1" role="status"><b>적힌 모양이 달라 보이지 않는 칸이 ${odd}개 있습니다.</b> 노아에게 알려 주세요.</p>`:'')},noT=()=>G.load&&!G.t?'구글 할 일을 읽고 있습니다.':lack().length?'읽은 자료에는 오늘 할 일이 없습니다.':'오늘 할 일이 없습니다.';
/* 설계사허브가 옛 내용으로 덮은 고객(link.js over). 저절로 고치지 않고 한 분씩 여쭌다 */
const OVN={name:'이름',phone:'연락처',ctype:'고객 구분',birth:'생년월일',gender:'성별',job:'직업',jobDetail:'직업 상세',addr1:'주소',addr2:'상세 주소',zip:'우편번호',route:'알게 된 길',regdate:'등록일',special:'특이사항',memo:'메모',telecom:'통신사',rrn:'주민번호',paymentMethods:'계좌와 카드',next:'다음 약속',status:'진행 상태'};
const ovT=()=>{if(ov.length)toast('고치신 고객 정보가 옛 내용으로 돌아간 분이 있습니다.',['확인하기','ovw'])};
const ovV=f=>f.x?'이 칸은 번호가 들어 있어 여기서 되살리지 못합니다. 고객 정보에서 다시 적어 주세요.':f.v==null||f.v===''?'지우셨던 칸입니다.':typeof f.v==='object'?'고치신 내용이 그대로 있습니다.':'고치신 내용: '+esc(String(f.v).slice(0,80));
const ovW=()=>{const a=ov.map(o=>{const r=(rows?.[CL]||[]).find(x=>String(x.id)===String(o.id)),d=new Date(+new Date(o.at)+324e5).toISOString();return `<div class="item"><b>${esc(r?.name||'고객')}님</b><p>${+d.slice(5,7)}월 ${+d.slice(8,10)}일에 이음온에서 고치신 것이 옛 내용으로 돌아갔습니다.</p><ul>${o.f.map(f=>`<li><b>${OVN[f.k]||'그 밖의 칸'}</b> ${ovV(f)}</li>`).join('')}</ul><div class="ac"><button class="soft" data-a="ovk:${o.id}">지금 내용이 맞아요</button>${o.f.some(f=>!f.x)?`<button class="go" data-a="ovf:${o.id}">고친 내용으로 되살리기</button>`:''}</div></div>`}).join('');
 win('옛 내용으로 돌아간 고객 정보','설계사허브를 오래 켜 두고 저장하면 생길 수 있습니다',a||'<p>돌아간 것이 없습니다.</p>')};
const ovDo=async(id,f,t)=>{shut();try{await PN?.flush(1);const n=await L.save[f](id);ov=ov.filter(o=>String(o.id)!==String(id));await again();toast(f==='fix'&&!n?'이미 바뀌어 있어 그대로 두었습니다.':t,ov.length?['남은 분 보기','ovw']:null)}catch(e){toast(e.message)}};
const wn=()=>S().rq.filter(q=>C[q.who]&&q.st===1).length;
const lnk=()=>`<button class="go" data-a="rdl">${L.drive?'구글 할 일, 일정 잇기':'구글 할 일, 일정, 드라이브 잇기'}</button>${G.err?`<p class="non">${esc(G.err)}</p>`:''}`;
const on=()=>L.goo()||G.load||G.t;
function body(){const t=now(),s=soon().length,e=G.e?.items||[],d=e.filter(x=>when(x)[0]<=kst()),b=(a,n)=>`<button class="tx" data-a="${a}">${n}</button>`;
 return `<header><h2>오늘 할 일 <em>${t.length}건</em></h2><button class="soft" data-a="rda" aria-label="자료 다시 읽기" title="${at}에 읽음">다시 읽기</button></header>
 ${t.length?`<ul>${t.slice(0,3).map(tr).join('')}</ul>${b('rdt',t.length>3?`오늘 할 일 ${t.length}건 모두 보기`:'목록 보기와 고치기')}`:`<p class="non">${noT()}</p>`}${lackB()}
 ${d.length?`<h3>오늘 일정</h3><ul>${d.slice(0,2).map(ev).join('')}</ul>`:G.e?.err?`<p class="non">일정: ${esc(G.e.err)}</p>`:''}
 <div class="rdx">${SV?b('svtn','할 일 적기'):''}${s?b('rdt:s',`다가오는 일 ${s}건`):''}${e.length?b('rde',d.length>2?`오늘 일정 ${d.length}건, 이번 주 ${e.length}건`:`이번 주 일정 ${e.length}건`):''}${miss.includes('wd_partners_design_requests')?'<span class="non">회신 대기는 읽지 못했습니다</span>':''}${PN?.bin()?b('pnbin','지운 기록'):''}</div>${on()?'':lnk()}`}
const box=()=>`<section class="box rdb" id="rdb" aria-label="오늘 할 일과 일정">${body()}</section>`;
/* 자료실의 보험 드라이브 */
const drv=()=>`<h2>보험 드라이브</h2>${L.drive&&!L.dr()&&!G.d?'<p class="non">드라이브 읽기는 여실 때만 구글에 여쭙니다.</p><button class="go" data-a="rdl:d">보험 드라이브 열기</button>':on()||G.d?part(G.d,8,fr,'폴더가 비어 있습니다.','rdf:'):'<p class="non">Google을 이으면 여기에 폴더가 보입니다.</p>'+lnk()}`,drive=()=>`<div class="box rdb" id="rdd">${drv()}</div>`;
const paint=()=>{for(const [q,f] of [['#rdb',body],['#turnbox',list],['#rdd',drv]]){const e=$(q);if(e)e.innerHTML=f()}HUB.wk?.paint();window.IEROOM?.secv?.paint();HUB.side?.again?.();HUB.ntc?.tick()};
const list=()=>{const t=now();return `<h2>오늘 할 일 <span class="pill">${t.length}건</span></h2><div class="rdb rdw">${t.length?`<ul>${t.map(tr).join('')}</ul>`:`<p class="non">${noT()}</p>`}${lackB()}${oldB()}</div>`};
const HUBU='<a class="rdu" href="https://pro.wdwave.kr/" target="_blank" rel="noopener">설계사허브 열기</a>';
/* 온이 창: 읽는 일만 둔다 */
const oni=()=>[['day','오늘 할 일',`${now().length}건`,'@day'],['rec','고객 찾기','이름으로 찾기','custlist:'],['next','이번 주 일정',G.e?.items?`${G.e.items.length}건`:'구글 캘린더','rde:'],['diary','보험 드라이브','폴더 열기','rdf:'],['design','회신 대기',miss.includes('wd_partners_design_requests')?'읽지 못함':`${wn()}건`,'rdw:'],['find','메뉴 찾기','이름으로 찾기','@find']];
async function open(id){if(L.drive&&!L.dr())return win('보험 드라이브','파일은 새 창에서 열립니다','<p class="non">드라이브 읽기는 여실 때만 구글에 여쭙니다.</p><button class="go" data-a="rdl:d">구글에서 확인하고 열기</button>');const p=path.findIndex(f=>f.id===id);if(!id)path=[];else if(p>=0)path=path.slice(0,p+1);else{const f=(fold?.items||G.d?.items||[]).find(f=>f.id===id);path.push({id,n:f?.n||'폴더'})}
 const crumb=()=>`<p class="rdp"><button class="tx" data-a="rdf:">보험 드라이브</button>${path.map(f=>` › <button class="tx" data-a="rdf:${f.id}">${esc(f.n)}</button>`).join('')}</p>`,me=gen,at=path.length;win('보험 드라이브','파일은 새 창에서 열립니다',crumb()+'<p class="non">읽고 있습니다.</p>');
 try{const v=await L.folder(id||'');if(me!==gen||at!==path.length)return;fold=v;all={};for(const f of v.items)all[f.id]=f;win('보험 드라이브','파일은 새 창에서 열립니다',crumb()+`<label for="rdq">이 폴더에서 찾기</label><input id="rdq" type="search" autocomplete="off" placeholder="파일이나 폴더 이름"><div class="rdb rdw"><ul id="rdl">${v.items.map(fr).join('')||''}</ul>${v.items.length?'':'<p class="non">폴더가 비어 있습니다.</p>'}</div>`)}catch(e){win('보험 드라이브','파일은 새 창에서 열립니다',crumb()+`<p class="non">${esc(e.message)}</p>`+(e.code==='GOO'?'<button class="go" data-a="rdl">구글 다시 잇기</button>':''))}}
/* 간추린 설계 요청 창은 연습용 두 분에게만 맞으므로, 연결판은 바로 전체 기능을 연다 */
const dsg=a=>{const k=String(a||'').split(/[:.]/)[0];return X.eng('design'+(k&&Object.prototype.hasOwnProperty.call(C,k)?'.'+k:''))};
const contract=a=>{const k=String(a||view.who||'').split(/[:.]/)[0];return X.eng('contract'+(C[k]?'.'+k:''))};
/* 로그인 시간만 새로 받는다. 서버가 대표님을 다시 확인하고, 화면과 쓰시던 글은 그대로 둔다 */
const stay=async()=>{if(!rows)return;try{await L.login(1);soon1=0;toast('이어서 쓰실 수 있습니다. 적으시던 글은 그대로 있습니다.')}catch(e){toast(e.message)}};
Object.assign(X,{ovw:ovW,ovf:id=>ovDo(id,'fix','고치신 내용으로 되살렸습니다.'),ovk:id=>ovDo(id,'keep','지금 내용으로 두었습니다.'),rdk:stay,design:dsg,askins:dsg,hnc:contract,cunc:contract,rda:again,rdl:link,rdf:open,rdt(k){const a=k==='p'?old():k==='s'?soon():now();win(k==='p'?'마치지 않은 지난 일':k==='s'?'다가오는 일':'오늘 할 일',`${a.length}건. 고객 기록, 설계사허브, 구글에서 읽었습니다`,`<div class="rdb rdw"><ul>${a.map(tr).join('')||(lack().length?'<li>읽은 자료에는 없습니다.</li>':'<li>없습니다.</li>')}</ul>${lackB()}</div>`)},rdw(){X.mvrq();X.mvrf('회신 기다림')},rde(){win('이번 주 일정','구글 캘린더에서 읽었습니다',`<div class="rdb rdw"><ul>${(WK7=G.e?.items||[]).map((e,i)=>HUB.more?ev(e).replace('</li>',()=>`<button class="soft evb" data-a="evo:${i}">${HUB.more.eventName(e)||'상담 준비'}</button></li>`):ev(e)).join('')}</ul><div class="ac"><button class="go" data-a="onipick:cufo">고객 약속 적기</button></div>${G.e?.part?'<p class="lk1" role="status"><b>일부 달력은 읽지 못했습니다.</b> 일정이 실제보다 적게 보일 수 있습니다.</p>':''}</div>`)},evo(i){const e=WK7[+i];if(!e)return;const [d,h]=when(e);HUB.more?.event(e,dd(d)+' '+h)},
 rdo(id){const f=all[id]||(G.d?.items||[]).find(f=>f.id===id);if(f?.u){window.open(f.u,'_blank','noopener,noreferrer');HUB.more?.file(id,f.n)}else toast('이 파일은 드라이브에서 직접 열어 주세요.')},
 hbu(){X.eng('after')},hau(){X.eng('auto')}});
/* ---- 적은 것은 저장하지 않는다 ---- */
let told=0,chk;const no=m=>toast(typeof m==='string'?m:SAY);H.ro=no;
const look=()=>{if(!rows||S().at!=='work'||document.body.classList.contains('engo'))return;if(PN)return PN.flush();if(!H.same()){const w=view.who&&C[view.who]?H.idOf(view.who):null;seed();view.who=w?H.kOf(w)||null:null;$('#sheet').hidden||X.shut?.();render();no()}};
for(const k of ['click','change'])document.addEventListener(k,e=>{if(!e.target.closest?.('button,a,input,select,textarea,label,[data-a]'))return;/* 바로 한 번, 늦게 끝나는 저장까지 한 번 더 본다 */setTimeout(look,0);clearTimeout(chk);chk=setTimeout(look,450)});
const PASS=/찾|검색/,lab=t=>(t.placeholder||'')+(t.getAttribute('aria-label')||'')+(t.id||'')+(t.labels?.[0]?.textContent||'');let warned=new WeakSet;
const first=e=>{if(FU)return;const t=e.target;if(SV&&t?.closest&&SV.own(t))return;if(!t?.matches?.('textarea,input:not([type=search]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=file]),[contenteditable=true]')||warned.has(t)||PASS.test(lab(t)))return;warned.add(t);if(Date.now()-told>6e4){told=Date.now();toast((WR?'':'읽기만 하는 연결입니다. ')+'여기에 적으신 글은 저장되지 않습니다.')}};
document.addEventListener('focusin',first);H.onfocus=first;
/* 적는 칸이 있는 창에는 늘 보이는 안내를 맨 위에 붙인다 */
const mark=()=>{if(!rows||FU)return;for(const b of document.querySelectorAll('#sheet .nbb,#sheet .sh,#win .body')){if(SV?.own(b)||b.querySelector('.lrnf')/* 학습함은 이 브라우저에만 적는다 */||b.matches('.sh')&&b.querySelector('.nbb')||b.querySelector(':scope>.rob'))continue;if([...b.querySelectorAll('textarea:not([readonly]),input:not([type]),input[type=text],input[type=tel],input[type=date]')].some(t=>!PASS.test(lab(t)))){const p=document.createElement('p');const sv=[...b.querySelectorAll('button')].filter(x=>/저장|남기기|등록|추가하기/.test(x.textContent)&&!/PDF|파일|사진|엑셀|내려/.test(x.textContent)),lock=sv.length>0&&!/계산|문구|복사|비교|안내문/.test(b.textContent);if(lock)for(const x of sv)x.disabled=true;if(lock)for(const t of b.querySelectorAll('textarea,input:not([type=search]):not([type=button])'))if(!PASS.test(lab(t))){if('readOnly' in t)t.readOnly=true;if(/checkbox|radio|file|date/.test(t.type))t.disabled=true;t.classList.add('lk2')}
 p.className='rob';p.innerHTML=(WR?'이 일은 설계사허브에서 합니다. <b>':'읽기만 하는 화면입니다. <b>')+(lock?'여기서는 적을 수 없습니다.':'여기에 적으신 글은 저장되지 않습니다.')+'</b> 적는 일은 '+HUBU+'에서 해 주세요.';b.prepend(p)}}};
if(L){document.documentElement.classList.add('ro');for(const q of ['#sheet','#win'])new MutationObserver(mark).observe($(q),{childList:true,subtree:true})}
document.addEventListener('input',e=>{if(e.target.id!=='rdq')return;const q=e.target.value.replace(/\s/g,'').toLowerCase();for(const l of document.querySelectorAll('#rdl li'))l.hidden=!!q&&!l.textContent.replace(/\s/g,'').toLowerCase().includes(q)});
const bye=()=>{HUB.wk?.reset();clear();L.leave();for(const k of Object.keys(C))delete C[k];fresh();EG.reset()};
const out1=t=>{if(!rows)return;H.leave?.();X.bye(1);toast(t)};
addEventListener('ielink-out',()=>out1('로그인 세션이 종료되어 자료를 모두 치웠습니다.'));
addEventListener('pagehide',()=>{if(rows){H.leave?.();X.bye(1)}else if(busy)clear()});
addEventListener('pageshow',e=>{if(e.persisted&&rows){H.leave?.();X.bye(1)}else checkSession()});
addEventListener('focus',checkSession);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkSession()});
const gate=`<div id="ie-direct-google" aria-label="이음온 Google 로그인" hidden></div><div id="ie-login-run" class="ie-login-run" aria-hidden="true" hidden><span class="ie-login-oni"></span></div><p id="rdm" role="status"></p><p id="rdh" hidden></p>`;
const directSay=t=>{if(t==='대표님 Google 계정을 확인하고 있습니다.'||t==='로그인을 처리하고 있습니다.')say('사무실로 가는 중…',true);else say(t==='Google 로그인 준비 중…'?'':t)};
const mountDirect=()=>{const slot=$('#ie-direct-google'),b=$('.gg');if(!slot)return;if(b)b.hidden=true;slot.hidden=false;if(slot.dataset.ready)return;slot.dataset.ready='1';void L.directButton(slot,()=>X.directEnter(),directSay)};
const mount=()=>{const slot=$('#ie-direct-google'),b=$('.gg');if(!slot||slot.dataset.ready)return;if(L.hqReady()){if(b)b.hidden=false;slot.hidden=true}else mountDirect()};
/* 저장하는 판에서만: 저장한 뒤에는 그 고객을 서버에서 다시 읽어 보인다 */
if(FU){PN=PEN({$,esc,S,C,G:CUX.g,X,EG,H,L,KEEP:HUB.t.KEEP,win,shut,toast,render,NM,get:()=>rows,gen:()=>gen,touch:()=>wrote++});PN.hook(seed);H.wr=PN.wr}
SV=WR?SAVE({$,esc,dbox,C,X,S,L:PN?PN.svl:L,win,shut,toast,render,view,idOf:k=>+H.idOf(k),recIn:H.recIn,row:(c,i)=>FU||got.has(+c)?rows?.[CO].find(r=>r.customer_id===+c&&String(r.id)===String(i)):null,todo:i=>rows?.wd_partners_todos.find(r=>+r.id===+i&&!r.done),again:async id=>{wrote++;const me=gen;if(FU){paint();return true}/* 저장한 줄은 이미 서버에서 다시 읽어 놓았다 */
  if(id){if(ing[id])await ing[id];if(me!==gen)return false;got.delete(+id);return need(id)}/* 저장 전에 떠난 읽기가 있으면 기다렸다가 새로 읽는다 */
  /* 할 일은 첫 화면 자료를 서버에서 새로 받아 할 일 표만 통째로 바꾼다. 못 읽으면 지금 목록이 저장 전 모습이라고 적어 둔다 */
  try{const r=await L.load();if(me!==gen)return false;if(r.miss.includes(TD))throw 0;rows[TD]=r.rows[TD];miss=miss.filter(t=>t!==TD);old1=0;EG.put({[TD]:r.rows[TD]});paint();return true}catch(e){if(me!==gen||e&&over(e))return false;old1=1;paint();return false}}}):null;
const home5Meta=()=>({live:true,request:Object.fromEntries((rows?.wd_partners_design_requests||[]).map(r=>[String(r.id),r.data?.date||r.date||''])),claim:Object.fromEntries((rows?.wd_partners_claim_records||[]).map(r=>[String(r.id),r.data?.date||r.date||''])),missing:miss.filter(k=>['wd_partners_customers','wd_partners_communications','wd_partners_contracts','wd_partners_design_requests','wd_partners_claim_records','wd_ieumon_records'].includes(k)).map(k=>NM[k]||k)});
return {home5Meta,overN:()=>ov.length,work,mount,flush:f=>PN?.flush(f),hubMemo:hubM,pend:()=>PN?.pend()||'',list,drive,calls:()=>CUX.calls(),oni,HUBU,care:()=>[...now().map(x=>[1,x.d||'9',x.d?'오늘':'날짜 없음',x.t+(x.h?', '+x.h:''),x.k?`cust:${x.k}:기록`:'rdt:',x.k||null])],oldB,lackB,noT,want,talk:()=>`<p class="sm"><b>토크는 아직 실제 대화와 이어지지 않았습니다.</b> 지금은 보내거나 받은 글이 없습니다.</p>`,memo:()=>{memo1();return S().memo||''},memoL:()=>!!L.memo&&mem===1,memoX:()=>mem===3||miss.includes('wd_partners_quickmemo'),enter,box,bye,gate,on:()=>!!rows,goo:()=>L.goo()}};
