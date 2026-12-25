/* 읽기만 하는 연결판. IELINK(web/link.js)가 있을 때만 쓴다. 연습판에서는 아무 일도 하지 않는다.
   실제 자료는 이 탭의 기억에만 두고, 새로고침이나 퇴근이면 사라진다. 적거나 고치면 저장하지 않고 원래대로 되돌린 뒤 알린다. */
const READ=({$,esc,S,C,X,EG,view,fresh,render,toast,win,cn,dock,render0})=>{
const L=window.IELINK,SAY='읽기만 하는 연결이라 저장하지 않았습니다. 고치거나 적는 일은 설계사허브에서 해 주세요.',H=window.IEHUB;
const kst=(n=0)=>new Date(Date.now()+324e5+n*864e5).toISOString().slice(0,10),NM={wd_partners_customers:'고객',wd_partners_contracts:'계약',wd_partners_communications:'상담기록',wd_partners_claim_records:'청구',wd_partners_design_requests:'설계의뢰',wd_partners_todos:'할 일',wd_partners_quickmemo:'보험 메모',wd_partners_managers:'보험사 담당자'};
let rows=null,G={},at='',busy=0,gen=0,miss=[],path=[],fold=null,all={};
const clear=()=>{gen++;rows=null;G={};path=[];fold=null;miss=[];all={};at=''};
const say=t=>{const e=$('#rdm');if(e)e.textContent=t};
const seed=()=>{fresh();EG.seed(rows)};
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
const work=()=>[...todos(),...(G.t?.items||[])].filter(x=>x.t).sort((a,b)=>(a.d||'9').localeCompare(b.d||'9'));
const dd=d=>!d?'날짜 없음':d<kst()?'지남 '+(+d.slice(5,7))+'.'+(+d.slice(8,10)):d===kst()?'오늘':d===kst(1)?'내일':(+d.slice(5,7))+'.'+(+d.slice(8,10));
const tr=x=>`<li><i class="${x.d&&x.d<=kst()?'h':''}">${dd(x.d)}</i><span>${esc(x.t)}</span></li>`,when=e=>{const d=e.all?e.s:new Date(+new Date(e.s)+324e5).toISOString().slice(0,10);return [d,e.all?'하루 종일':new Date(+new Date(e.s)+324e5).toISOString().slice(11,16)]},ev=e=>{const [d,h]=when(e);return `<li><i class="${d<=kst()?'h':''}">${dd(d)} ${h}</i><span>${esc(e.t)}</span></li>`};
const fr=(f,i)=>`<li><button data-a="${f.d?'rdf:'+f.id:'rdo:'+f.id}"><i class="${f.d?'fo':''}">${f.d?'폴더':KD(f.k)}</i><span>${esc(f.n)}</span></button></li>`,KD=k=>/pdf/.test(k)?'PDF':/spreadsheet|excel/.test(k)?'시트':/document|word/.test(k)?'문서':/image/.test(k)?'그림':/audio/.test(k)?'녹음':/shortcut/.test(k)?'바로가기':'파일';
const part=(v,n,f,none,a)=>!v?'<p class="non">읽고 있습니다.</p>':v.err?`<p class="non">${esc(v.err)}</p>`:v.items.length?`<ul>${v.items.slice(0,n).map(f).join('')}</ul>${v.items.length>n?`<button class="tx" data-a="${a}">${v.items.length}건 모두 보기</button>`:''}${v.part?'<p class="non">일부 목록은 읽지 못했습니다.</p>':''}`:`<p class="non">${none}</p>`;
function body(){const on=L.goo()||G.load||G.t,t=work(),o=todos();
 return `<header><h2>오늘 할 일과 자료</h2><button class="soft" data-a="rda">다시 읽기</button><small>${at}에 읽음</small></header><div class="rdg">
 <div><h3>할 일 <em>${t.length}건</em></h3>${on||o.length?part(G.t?.err&&!o.length?G.t:G.load&&!G.t&&!o.length?null:{items:t,part:G.t?.part||!!G.t?.err},6,tr,'남은 할 일이 없습니다.','rdt'):'<p class="non">Google을 이으면 여기에 보입니다.</p>'}</div>
 <div><h3>이번 주 일정</h3>${on?part(G.e,6,ev,'이번 주 일정이 없습니다.','rde'):'<p class="non">Google을 이으면 여기에 보입니다.</p>'}</div>
 <div><h3>보험 드라이브</h3>${on?part(G.d,8,fr,'폴더가 비어 있습니다.','rdf:'):'<p class="non">Google을 이으면 여기에 보입니다.</p>'}</div></div>${on?'':`<button class="go" data-a="rdl">구글 할 일, 일정, 드라이브 잇기</button>${G.err?`<p class="non">${esc(G.err)}</p>`:''}`}`}
const box=()=>`<section class="box rdb" id="rdb" aria-label="오늘 할 일과 자료">${body()}</section>`;
const paint=()=>{const e=$('#rdb');if(e)e.innerHTML=body()};
async function open(id){const p=path.findIndex(f=>f.id===id);if(!id)path=[];else if(p>=0)path=path.slice(0,p+1);else{const f=(fold?.items||G.d?.items||[]).find(f=>f.id===id);path.push({id,n:f?.n||'폴더'})}
 const crumb=()=>`<p class="rdp"><button class="tx" data-a="rdf:">보험 드라이브</button>${path.map(f=>` › <button class="tx" data-a="rdf:${f.id}">${esc(f.n)}</button>`).join('')}</p>`,me=gen,at=path.length;win('보험 드라이브','읽기만 합니다. 파일은 새 창에서 열립니다',crumb()+'<p class="non">읽고 있습니다.</p>');
 try{const v=await L.folder(id||'');if(me!==gen||at!==path.length)return;fold=v;all={};for(const f of v.items)all[f.id]=f;win('보험 드라이브','읽기만 합니다. 파일은 새 창에서 열립니다',crumb()+`<label for="rdq">이 폴더에서 찾기</label><input id="rdq" type="search" autocomplete="off" placeholder="파일이나 폴더 이름"><div class="rdb rdw"><ul id="rdl">${v.items.map(fr).join('')||''}</ul>${v.items.length?'':'<p class="non">폴더가 비어 있습니다.</p>'}</div>`)}catch(e){win('보험 드라이브','읽기만 합니다',crumb()+`<p class="non">${esc(e.message)}</p>`+(e.code==='GOO'?'<button class="go" data-a="rdl">구글 다시 잇기</button>':''))}}
Object.assign(X,{rda:again,rdl:link,rdf:open,rdt(){win('할 일','설계사허브와 구글에서 읽었습니다',`<div class="rdb rdw"><ul>${work().map(tr).join('')}</ul></div>`)},rde(){win('이번 주 일정','구글 캘린더에서 읽었습니다',`<div class="rdb rdw"><ul>${(G.e?.items||[]).map(ev).join('')}</ul></div>`)},
 rdo(id){const f=all[id]||(G.d?.items||[]).find(f=>f.id===id);if(f?.u)window.open(f.u,'_blank','noopener,noreferrer');else toast('이 파일은 드라이브에서 직접 열어 주세요.')},
 hbu(){X.eng('after')},hau(){X.eng('auto')}});
/* ---- 적은 것은 저장하지 않는다 ---- */
let told=0,chk;const no=()=>toast(SAY);H.ro=no;
const look=()=>{if(!rows||S().at!=='work'||document.body.classList.contains('engo'))return;if(!H.same()){const w=view.who&&C[view.who]?H.idOf(view.who):null;seed();view.who=w?H.kOf(w)||null:null;$('#sheet').hidden||X.shut?.();render();no()}};
for(const k of ['click','change'])document.addEventListener(k,e=>{if(!e.target.closest?.('button,a,input,select,textarea,label,[data-a]'))return;/* 바로 한 번, 늦게 끝나는 저장까지 한 번 더 본다 */setTimeout(look,0);clearTimeout(chk);chk=setTimeout(look,450)});
const PASS=/찾|검색/;let warned=new WeakSet;
const first=e=>{const t=e.target;if(!t?.matches?.('textarea,input:not([type=search]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=file]),[contenteditable=true]')||warned.has(t)||PASS.test((t.placeholder||'')+(t.getAttribute('aria-label')||'')+(t.id||'')))return;warned.add(t);if(Date.now()-told>6e4){told=Date.now();toast('읽기만 하는 연결입니다. 여기에 적으신 글은 저장되지 않습니다.')}};
document.addEventListener('focusin',first);H.onfocus=first;
document.addEventListener('input',e=>{if(e.target.id!=='rdq')return;const q=e.target.value.replace(/\s/g,'').toLowerCase();for(const l of document.querySelectorAll('#rdl li'))l.hidden=!!q&&!l.textContent.replace(/\s/g,'').toLowerCase().includes(q)});
const bye=()=>{clear();L.leave();for(const k of Object.keys(C))delete C[k];fresh();EG.reset()};
addEventListener('ielink-out',()=>{if(!rows)return;bye();S().at='village';X.shut?.();render();toast('본진에서 로그아웃하셔서 자료를 모두 치웠습니다.')});
addEventListener('pageshow',e=>{if(e.persisted&&rows){bye();S().at='village';render()}});
const gate=`<p class="rdn">대표님 자료를 <b>읽기만</b> 합니다. 고치거나 지우지 못합니다.</p><p id="rdm" role="status"></p><p id="rdh" hidden><a href="https://admin.wdwave.kr/" target="_blank" rel="noopener">본진 열기</a></p>`;
return {enter,box,bye,gate,on:()=>!!rows,goo:()=>L.goo()}};
