/* 읽기만 하는 연결판. IELINK(web/link.js)가 있을 때만 쓴다. 연습판에서는 아무 일도 하지 않는다.
   실제 자료는 이 탭의 기억에만 두고, 새로고침이나 퇴근이면 사라진다. 적거나 고치면 저장하지 않고 원래대로 되돌린 뒤 알린다. */
const READ=({$,esc,CUX,S,C,X,EG,view,fresh,render,toast,win,cn,dock,render0})=>{
const L=window.IELINK,SAY='읽기만 하는 연결이라 저장하지 않았습니다. 고치거나 적는 일은 설계사허브에서 해 주세요.',H=window.IEHUB;
const kst=(n=0)=>new Date(Date.now()+324e5+n*864e5).toISOString().slice(0,10),NM={wd_partners_customers:'고객',wd_partners_contracts:'계약',wd_partners_communications:'상담기록',wd_partners_claim_records:'청구',wd_partners_design_requests:'설계의뢰',wd_partners_todos:'할 일',wd_partners_quickmemo:'보험 메모',wd_partners_managers:'보험사 담당자'};
let rows=null,G={},at='',busy=0,gen=0,miss=[],path=[],fold=null,all={};
const clear=()=>{gen++;rows=null;G={};path=[];fold=null;miss=[];all={};at=''};
const say=t=>{const e=$('#rdm');if(e)e.textContent=t};
const seed=()=>{fresh();EG.seed(rows);S().memo=(rows.wd_partners_quickmemo||[]).map(r=>String(r.content||'')).filter(Boolean).join('\n')};
/* 로그인 단추 하나로 본진 로그인을 이어받고, 이어서 Google 읽기를 여쭌다 */
async function enter(go){if(busy)return;const b=$('.gg');
 if(rows&&L.has()&&L.same())return go();
 busy=1;if(b)b.disabled=true;say('본진 로그인을 확인하고 있습니다.');const me=++gen;
 /* 계정 창은 누른 바로 그 순간에만 뜨므로 먼저 부르고, 본진 로그인이 없으면 부르지 않는다 */
 const g=L.ready()?L.google().then(v=>({v}),e=>({e})):null;
 try{await L.login();const r=await L.load(t=>say(`${NM[t]} 자료를 읽고 있습니다.`));if(me!==gen)return;rows=r.rows;miss=r.miss;at=new Date().toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'});seed();say('');go();
  if(miss.length)toast(miss.map(t=>NM[t]).join(', ')+' 자료는 읽지 못했습니다. 나머지는 모두 읽었습니다.');
  if(g){const v=await g;if(me!==gen)return;if(v.e){G.err=v.e.message;paint()}else await pull()}}
 catch(e){if(me!==gen)return;clear();L.leave();say(e.message+(e.code==='HQ'?'':''));const a=$('#rdh');if(a)a.hidden=e.code!=='HQ'}
 finally{busy=0;if(b)b.disabled=false}}
async function pull(){const me=gen;G={load:1};paint();cn(1);const f=async(k,p)=>{try{G[k]=await p()}catch(e){G[k]={err:e.message,code:e.code}}if(me===gen)paint()};
 await Promise.all([f('t',()=>L.tasks()),f('e',()=>L.events(kst(),kst(7))),f('d',()=>L.folder())]);if(me!==gen)return;G.load=0;paint()}
async function link(){try{await L.google();G={};await pull()}catch(e){toast(e.message)}}
async function again(){if(busy)return;busy=1;toast('자료를 다시 읽고 있습니다.');const me=++gen;try{await L.login();const r=await L.load();if(me!==gen)return;rows=r.rows;miss=r.miss;at=new Date().toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'});const w=view.who&&C[view.who]?H.idOf(view.who):null;seed();view.who=w?H.kOf(w)||null:null;render();toast('다시 읽었습니다.');if(L.goo())pull()}catch(e){toast(e.message+' 화면의 자료는 '+at+'에 읽은 것입니다.')}finally{busy=0}}
/* ---- 사무실 첫 화면의 오늘 할 일, 일정, 드라이브 ---- */
const todos=()=>(rows?.wd_partners_todos||[]).filter(r=>!r.done).map(r=>({t:r.txt||'',d:String(r.date||'').slice(0,10),l:'설계사허브'}));
/* 할 일은 한 곳에서만 센다: 고객님 다음 연락, 설계사허브 할 일, 구글 할 일. 첫 화면, 지점장실, 온이가 모두 이 목록을 쓴다.
   허브 첫 화면처럼 오늘 것부터 보이고 날짜 없는 것은 오늘로 본다. 지난 것은 지우지 않고 접어 둔다 */
const work=()=>{const seen=new Set;return [...CUX.calls().map(x=>({t:x.t,d:x.d,h:x.h,k:x.k,l:'다음 연락'})),...todos().map(x=>({...x,t:H.plain(x.t).t})),...(G.t?.items||[]).map(x=>({...x,l:'구글 할 일'}))].filter(x=>{const q=[x.k||'',x.d||'',String(x.t).trim()].join('|');return String(x.t).trim()&&!seen.has(q)&&seen.add(q)}).sort((a,b)=>(a.d||kst()).localeCompare(b.d||kst()))};
const now=()=>work().filter(x=>!x.d||x.d===kst()),soon=()=>work().filter(x=>x.d>kst()),old=()=>work().filter(x=>x.d&&x.d<kst()).reverse();
const nmk=x=>x.k&&C[x.k]?C[x.k].n+'님 ':'';
const dd=d=>!d?'날짜 없음':d<kst()?'지남 '+(+d.slice(5,7))+'.'+(+d.slice(8,10)):d===kst()?'오늘':d===kst(1)?'내일':(+d.slice(5,7))+'.'+(+d.slice(8,10));
const tr=x=>{const b=`<i class="${!x.d||x.d<=kst()?'h':''}">${x.d?dd(x.d):'오늘'}</i><span>${esc(nmk(x)+x.t)}${x.h?` <small>${esc(x.h)}</small>`:''}</span>`;return `<li>${x.k?`<button data-a="cust:${x.k}:기록">${b}</button>`:b}</li>`},oldB=()=>{const n=old().length;return n?`<button class="tx" data-a="rdt:p">지난 일 ${n}건 보기</button>`:''},when=e=>{const d=e.all?e.s:new Date(+new Date(e.s)+324e5).toISOString().slice(0,10);return [d,e.all?'하루 종일':new Date(+new Date(e.s)+324e5).toISOString().slice(11,16)]},ev=e=>{const [d,h]=when(e);return `<li><i class="${d<=kst()?'h':''}">${dd(d)} ${h}</i><span>${esc(e.t)}</span></li>`};
const fr=(f,i)=>`<li><button data-a="${f.d?'rdf:'+f.id:'rdo:'+f.id}"><i class="${f.d?'fo':''}">${f.d?'폴더':KD(f.k)}</i><span>${esc(f.n)}</span></button></li>`,KD=k=>/pdf/.test(k)?'PDF':/spreadsheet|excel/.test(k)?'시트':/document|word/.test(k)?'문서':/image/.test(k)?'그림':/audio/.test(k)?'녹음':/shortcut/.test(k)?'바로가기':'파일';
const part=(v,n,f,none,a)=>!v?'<p class="non">읽고 있습니다.</p>':v.err?`<p class="non">${esc(v.err)}</p>`:v.items.length?`<ul>${v.items.slice(0,n).map(f).join('')}</ul>${v.items.length>n?`<button class="tx" data-a="${a}">${v.items.length}건 모두 보기</button>`:''}${v.part?'<p class="non">일부 목록은 읽지 못했습니다.</p>':''}`:`<p class="non">${none}</p>`;
function body(){const on=L.goo()||G.load||G.t,t=now(),s=soon(),n=t.length+s.length;
 return `<header><h2>오늘 할 일과 자료</h2><button class="soft" data-a="rda">다시 읽기</button><small>${at}에 읽음</small></header><div class="rdg">
 <div><h3>오늘 할 일 <em>${t.length}건</em></h3>${t.length?`<ul>${t.slice(0,6).map(tr).join('')}</ul>${t.length>6?`<button class="tx" data-a="rdt">${t.length}건 모두 보기</button>`:''}`:`<p class="non">${G.load&&!G.t?'구글 할 일을 읽고 있습니다.':'오늘 할 일이 없습니다.'}</p>`}${G.t?.err?`<p class="non">${esc(G.t.err)}</p>`:G.t?.part?'<p class="non">구글 할 일 목록 일부는 읽지 못했습니다.</p>':on?'':'<p class="non">구글 할 일은 아래에서 이으시면 함께 보입니다.</p>'}${s.length?`<h4>다가오는 일</h4><ul>${s.slice(0,3).map(tr).join('')}</ul>${s.length>3?`<button class="tx" data-a="rdt:s">${s.length}건 모두 보기</button>`:''}`:''}${oldB()}</div>
 <div><h3>이번 주 일정</h3>${on?part(G.e,6,ev,'이번 주 일정이 없습니다.','rde'):'<p class="non">Google을 이으면 여기에 보입니다.</p>'}</div>
 <div><h3>보험 드라이브</h3>${on?part(G.d,8,fr,'폴더가 비어 있습니다.','rdf:'):'<p class="non">Google을 이으면 여기에 보입니다.</p>'}</div></div>${on?'':`<button class="go" data-a="rdl">구글 할 일, 일정, 드라이브 잇기</button>${G.err?`<p class="non">${esc(G.err)}</p>`:''}`}`}
const box=()=>`<section class="box rdb" id="rdb" aria-label="오늘 할 일과 자료">${body()}</section>`;
const paint=()=>{const e=$('#rdb');if(e)e.innerHTML=body();const b=$('#rdh1');if(b)b.outerHTML=brief();const l=$('#turnbox');if(l)l.innerHTML=list();HUB.side?.again?.()};
/* 맨 위 한 칸: 오늘 할 일 가운데 첫 번째 */
const brief=()=>{const t=now(),f=t[0],p=old().length;return `<div class="brief" id="rdh1"><div><span class="lb">오늘 할 일 ${t.length}건</span><h2>${f?esc(nmk(f)+f.t):'오늘 할 일이 없습니다'}</h2><small>${f?esc([f.l,f.h].filter(Boolean).join(', ')):p?`지난 일 ${p}건은 아래에 접어 두었습니다.`:'편안한 하루 보내세요.'}</small></div>${f?.k?`<button class="go" data-a="cust:${f.k}:기록">상담실로 가기</button>`:''}</div>`};
const list=()=>{const t=now();return `<h2>오늘 할 일 <span class="pill">${t.length}건</span></h2><div class="rdb rdw">${t.length?`<ul>${t.map(tr).join('')}</ul>`:'<p class="non">오늘 할 일이 없습니다.</p>'}${oldB()}</div>`};
const HUBU='<a class="rdu" href="https://pro.wdwave.kr/" target="_blank" rel="noopener">설계사허브 열기</a>';
/* 온이 창: 읽는 일만 둔다 */
const oni=()=>[['day','오늘 할 일',`${now().length}건`,'@day'],['rec','고객 찾기','이름으로 찾기','custlist:'],['next','이번 주 일정',G.e?.items?`${G.e.items.length}건`:'구글 캘린더','rde:'],['diary','보험 드라이브','폴더 열기','rdf:'],['design','회신 대기',`${S().rq.filter(q=>C[q.who]&&q.st===1).length}건`,'rdw:'],['find','메뉴 찾기','이름으로 찾기','@find']];
async function open(id){const p=path.findIndex(f=>f.id===id);if(!id)path=[];else if(p>=0)path=path.slice(0,p+1);else{const f=(fold?.items||G.d?.items||[]).find(f=>f.id===id);path.push({id,n:f?.n||'폴더'})}
 const crumb=()=>`<p class="rdp"><button class="tx" data-a="rdf:">보험 드라이브</button>${path.map(f=>` › <button class="tx" data-a="rdf:${f.id}">${esc(f.n)}</button>`).join('')}</p>`,me=gen,at=path.length;win('보험 드라이브','읽기만 합니다. 파일은 새 창에서 열립니다',crumb()+'<p class="non">읽고 있습니다.</p>');
 try{const v=await L.folder(id||'');if(me!==gen||at!==path.length)return;fold=v;all={};for(const f of v.items)all[f.id]=f;win('보험 드라이브','읽기만 합니다. 파일은 새 창에서 열립니다',crumb()+`<label for="rdq">이 폴더에서 찾기</label><input id="rdq" type="search" autocomplete="off" placeholder="파일이나 폴더 이름"><div class="rdb rdw"><ul id="rdl">${v.items.map(fr).join('')||''}</ul>${v.items.length?'':'<p class="non">폴더가 비어 있습니다.</p>'}</div>`)}catch(e){win('보험 드라이브','읽기만 합니다',crumb()+`<p class="non">${esc(e.message)}</p>`+(e.code==='GOO'?'<button class="go" data-a="rdl">구글 다시 잇기</button>':''))}}
/* 간추린 설계 요청 창은 연습용 두 분에게만 맞으므로, 연결판은 바로 전체 기능을 연다 */
const dsg=a=>X.eng('design'+(C[String(a||'').split(/[:.]/)[0]]?'.'+String(a).split(/[:.]/)[0]:''));
Object.assign(X,{design:dsg,askins:()=>dsg(),rda:again,rdl:link,rdf:open,rdt(k){const a=k==='p'?old():k==='s'?soon():now();win(k==='p'?'지난 일':k==='s'?'다가오는 일':'오늘 할 일',`${a.length}건. 고객 기록, 설계사허브, 구글에서 읽었습니다`,`<div class="rdb rdw"><ul>${a.map(tr).join('')||'<li>없습니다.</li>'}</ul></div>`)},rdw(){X.mvrq();X.mvrf('회신 기다림')},rde(){win('이번 주 일정','구글 캘린더에서 읽었습니다',`<div class="rdb rdw"><ul>${(G.e?.items||[]).map(ev).join('')}</ul></div>`)},
 rdo(id){const f=all[id]||(G.d?.items||[]).find(f=>f.id===id);if(f?.u)window.open(f.u,'_blank','noopener,noreferrer');else toast('이 파일은 드라이브에서 직접 열어 주세요.')},
 hbu(){X.eng('after')},hau(){X.eng('auto')}});
/* ---- 적은 것은 저장하지 않는다 ---- */
let told=0,chk;const no=()=>toast(SAY);H.ro=no;
const look=()=>{if(!rows||S().at!=='work'||document.body.classList.contains('engo'))return;if(!H.same()){const w=view.who&&C[view.who]?H.idOf(view.who):null;seed();view.who=w?H.kOf(w)||null:null;$('#sheet').hidden||X.shut?.();render();no()}};
for(const k of ['click','change'])document.addEventListener(k,e=>{if(!e.target.closest?.('button,a,input,select,textarea,label,[data-a]'))return;/* 바로 한 번, 늦게 끝나는 저장까지 한 번 더 본다 */setTimeout(look,0);clearTimeout(chk);chk=setTimeout(look,450)});
const PASS=/찾|검색/,lab=t=>(t.placeholder||'')+(t.getAttribute('aria-label')||'')+(t.id||'')+(t.labels?.[0]?.textContent||'');let warned=new WeakSet;
const first=e=>{const t=e.target;if(!t?.matches?.('textarea,input:not([type=search]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=file]),[contenteditable=true]')||warned.has(t)||PASS.test(lab(t)))return;warned.add(t);if(Date.now()-told>6e4){told=Date.now();toast('읽기만 하는 연결입니다. 여기에 적으신 글은 저장되지 않습니다.')}};
document.addEventListener('focusin',first);H.onfocus=first;
/* 적는 칸이 있는 창에는 늘 보이는 안내를 맨 위에 붙인다 */
const mark=()=>{if(!rows)return;for(const b of document.querySelectorAll('#sheet .nbb,#sheet .sh,#win .body')){if(b.matches('.sh')&&b.querySelector('.nbb')||b.querySelector(':scope>.rob'))continue;if([...b.querySelectorAll('textarea:not([readonly]),input:not([type]),input[type=text],input[type=tel],input[type=date]')].some(t=>!PASS.test(lab(t)))){const p=document.createElement('p');p.className='rob';p.innerHTML='읽기만 하는 화면입니다. <b>여기에 적으신 글은 저장되지 않습니다.</b> 적는 일은 '+HUBU+'에서 해 주세요.';b.prepend(p)}}};
if(L){document.documentElement.classList.add('ro');for(const q of ['#sheet','#win'])new MutationObserver(mark).observe($(q),{childList:true,subtree:true})}
document.addEventListener('input',e=>{if(e.target.id!=='rdq')return;const q=e.target.value.replace(/\s/g,'').toLowerCase();for(const l of document.querySelectorAll('#rdl li'))l.hidden=!!q&&!l.textContent.replace(/\s/g,'').toLowerCase().includes(q)});
const bye=()=>{clear();L.leave();for(const k of Object.keys(C))delete C[k];fresh();EG.reset()};
addEventListener('ielink-out',()=>{if(!rows)return;bye();S().at='village';X.shut?.();render();toast('본진에서 로그아웃하셔서 자료를 모두 치웠습니다.')});
addEventListener('pageshow',e=>{if(e.persisted&&rows){bye();S().at='village';render()}});
const gate=`<p class="rdn">대표님 자료를 <b>읽기만</b> 합니다. 고치거나 지우지 못합니다.</p><p id="rdm" role="status"></p><p id="rdh" hidden><a href="https://admin.wdwave.kr/" target="_blank" rel="noopener">본진 열기</a></p>`;
return {brief,list,oni,HUBU,care:()=>[...now().map(x=>[1,x.d||'9',x.d?'오늘':'날짜 없음',x.t+(x.h?', '+x.h:''),x.k?`cust:${x.k}:기록`:'rdt:',x.k||null])],oldB,talk:()=>`<p class="sm"><b>토크는 아직 실제 대화와 이어지지 않았습니다.</b> 지금은 보내거나 받은 글이 없습니다.</p>`,memo:()=>S().memo||'',enter,box,bye,gate,on:()=>!!rows,goo:()=>L.goo()}};
