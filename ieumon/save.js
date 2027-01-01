/* 정해진 일만 저장하는 연결. IELINK.save가 있는 판에서만 쓴다(web/link2.js의 write 주소가 비어 있으면 아무 일도 하지 않는다).
   저장할 수 있는 일은 서버와 같은 일곱 가지: 업무기록 쓰기와 글 고치기, 약속 바꾸기와 마침, 할 일 적기와 고치기와 마침.
   순서: 원래 화면의 저장 단추 → 서버가 초안을 돌려줌 → 대표님이 그 초안을 보고 저장을 누름 → 저장 → 다시 읽어 화면에 보임.
   화면의 자료를 먼저 고치지 않는다. 저장되고 다시 읽은 것만 보인다. 저장하지 못하면 적으신 글을 그대로 둔다.
   저장은 됐는데 다시 읽지 못했으면 초안으로 화면을 채우지 않고, 화면이 저장 전 모습이라고 알린다. */
const SAVE=({$,esc,C,X,S,L,win,shut,toast,render,view,idOf,recIn,row,todo,again,dbox})=>{
const TY=['단순문의','영업관리','자동차보험','기타'],HUBR=['청구문의','청구업무','청구','자료전달','계약후업무'],nm=k=>C[k].n+'님';
/* 확인하실 날짜는 해와 요일까지 적는다. 모양이 다른 옛 날짜는 적힌 그대로 보인다 */
const kd=d=>{if(!d)return '날짜 없음';const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d);return m?`${m[1]}년 ${+m[2]}월 ${+m[3]}일 (${'일월화수목금토'[new Date(d+'T00:00:00Z').getUTCDay()]})`:d},kst=()=>new Date(Date.now()+324e5).toISOString().slice(0,10),dl=a=>`<dl class="svd">${a.filter(x=>x[1]).map(([t,v])=>`<dt>${t}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`,ac=(...b)=>`<div class="ac">${b.join('')}</div>`,bt=(a,t,g)=>`<button${g?' class="go"':''} data-a="${a}">${t}</button>`;
/* hang: 보냈지만 저장됐는지 모르는 일. 이것부터 확인하기 전에는 새 초안을 만들지 않는다. era: 나가면 하나 오른다. 나간 뒤 늦게 온 답은 버린다 */
let now=null,busy=0,hang=null,era=0;
/* 초안에서 화면에 보일 줄을 만든다. 적으신 것이 아니라 서버가 돌려준 것, 곧 저장될 것을 보인다 */
const lines=d=>[['업무 종류',d.type],['처리 상태',d.status],['업무 제목',d.title],['내용',d.body],['다음 할 일',d.nextContent],['예정일',d.nextContent?kd(d.nextDate):''],['할 일',d.txt],['날짜',d.txt?kd(d.date):'']];
const fail=e=>{win('저장하지 않았습니다',now.who,`<p class="wt" role="alert">${esc(e.message)}</p>${dl(now.typed)}${ac(bt('shut','닫기'),now.edit?bt('svb','다시 고치기',1):'')}`)};
const show=t=>win('저장 전 확인',now.who,`<p class="aw"><b>${now.what}</b>${t||'아래 내용 그대로 고객 원본에 저장합니다. 설계사허브에도 함께 보입니다.'}</p>${dl([...now.was,...lines(now.draft)])}${ac(bt(now.edit?'svb':'shut',now.edit?'고치기':'닫기'),bt('svg',now.go||'저장',1))}`);
async function ask(a,o){if(busy)return;if(hang){hang.next=o.edit;now=hang;return unsure('앞에 누르신 저장이 됐는지부터 확인해 주세요. 확인하시면 방금 적으신 글로 돌아갑니다.')}const me=era;busy=1;toast('저장할 내용을 확인하고 있습니다.');try{const d=await L.save.draft(a);if(me!==era)return;now={was:[],typed:[],...o,id:d.id,draft:d.draft};/* 저장 단추를 이미 누르셨으므로 허브처럼 한 번 더 묻지 않는다 */if(L.save.now){busy=0;await send('save')}else show()}catch(e){if(me!==era)return;now={was:[],typed:[],...o};if(o.stay&&e.code!=='stale')toast(e.message);else fail(e)}finally{if(me===era)busy=0}}
/* 저장된 뒤. 고객 기록이면 그 고객을, 할 일이면 할 일 목록을 서버에서 다시 읽어, 읽은 것만 보인다. 초안을 화면에 옮겨 적지 않는다 */
async function done(r){const n=now,me=era;now=hang=null;n.done?.();shut();await seen(n,r,me);if(me===era)n.next?.()}
async function seen(n,r,me){const v=await again(n.k?idOf(n.k):0);if(me!==era)return;render();
 const d=r.drive==='DRIVE_SYNC_PENDING'?' 드라이브의 고객 시트에는 아직 반영되지 않았습니다.':'';
 if(!v){F.r={n,r};return win('저장은 됐습니다',n.who,`<p class="wt" role="alert"><b>화면은 아직 저장 전 모습입니다.</b> 저장한 뒤 새로 읽지 못했습니다.${d}</p>${ac(bt('shut','닫기'),bt('svr','다시 읽기',1))}`)}
 toast(r.moved?'저장했습니다. 그 뒤에 다른 곳에서 또 바뀌어, 지금 저장된 것을 다시 읽어 보여 드립니다.'+d:'저장하고 다시 읽어 확인했습니다.'+d)}
const unsure=t=>win('저장됐는지 아직 모릅니다',now.who,`<p class="wt" role="alert">${t||'보낸 뒤 답을 받지 못했습니다. 아래 단추로 확인해 주세요. 두 번 저장되지 않습니다.'}</p>${dl(lines(now.draft))}${ac(bt('svf','저장됐는지 확인',1))}`);
async function send(f){if(busy||!now)return;const me=era,n=now;busy=1;const b=[...document.querySelectorAll('[data-a="svg"],[data-a="svf"],[data-a="svb"]')];for(const x of b)x.disabled=true;
 try{const r=await L.save[f](n.id);if(me!==era)return;if(r.none){hang=null;show('저장되지 않은 것을 확인했습니다. 저장을 다시 눌러 주세요.')}else await done(r)}catch(e){if(me!==era)return;if(e.code==='UNKNOWN'){hang=now=n;unsure()}else{hang=null;now=n;fail(e)}}finally{if(me===era)busy=0;for(const x of b)x.disabled=false}}
const nx=(d,t)=>t?{date:d||'',text:t}:null;
/* 업무기록 한 건. 원래 화면(업무기록, 간단 기록)이 모아 준 것을 그대로 받는다 */
const rec=(k,v,edit,ok)=>{if(!L.save.now&&!TY.includes(v.k))return toast(v.k+'은(는) 설계사허브에서 적어 주세요. 청구와 자료 목록까지 함께 바뀌는 업무입니다.');if(v.ln&&!L.save.now)return toast('관련 링크는 설계사허브에서 적어 주세요. 링크 칸을 비우시면 저장할 수 있습니다.');
 const n=nx(v.nd,v.nx&&v.nx+(v.nt?', '+v.nt:''));return ask({action:'consult.create',customer_id:idOf(k),data:{type:v.k,status:v.st,title:v.title||'',body:v.t||v.nx,...(v.ln?{link:v.ln}:{}),...(n?{next:n}:{})}},{k,who:nm(k),what:'업무기록 남기기. ',edit,done:ok,stay:1,typed:[['내용',v.t],['다음 할 일',n?.text]]})};
/* 이미 있는 기록. 보고 계시던 값을 함께 보내, 그 사이 바뀌었으면 저장하지 않는다 */
const at=(k,i)=>{const l=S().logs[k]?.[i],r=l&&row(idOf(k),l.eid);if(!r)toast('기록을 찾지 못했습니다. 고객을 다시 눌러 주세요.');return r?{l,r,c:String(r.data?.content||r.content||''),t:String(r.data?.nextContent||r.next_content||''),d:String(r.data?.nextDate||r.next_date||'').slice(0,10)}:null};
const base=(k,r)=>({customer_id:idOf(k),record_id:+r.id});
const fin=(k,i)=>{const q=at(k,i);if(q)return ask({action:'followup.complete',...base(k,q.r),seen:{date:q.d,text:q.t},data:{}},{k,who:nm(k),what:'다음 할 일 마치기. ',go:'마침으로 저장',was:[['다음 할 일',q.l[4].nx+(q.l[4].nt?', '+q.l[4].nt:'')],['예정일',kd(q.d)]]})};
const val=q=>$(q)?.value.trim()||'',F={};
const form=(t,s,b,go)=>win(t,s,`${b}${ac(bt('shut','닫기'),bt(go,'저장',1))}`),badD=()=>[...document.querySelectorAll('#sheet .dw')].some(w=>!w.querySelector('[type=date]').value&&[...w.querySelectorAll('[data-dy]')].some(e=>e.value)),I=(id,t,v,x='')=>`<label for="${id}${x==='d'?'_y':''}">${t}</label>${x==='d'?dbox(id,v):x==='a'?`<textarea id="${id}" maxlength="2000" rows="6">${esc(v)}</textarea>`:`<input id="${id}" type="text" value="${esc(v)}" autocomplete="off">`}`;
/* 고치는 창. v가 있으면 적으시던 글로 다시 연다 */
const eText=(k,i,v)=>{const q=at(k,i);if(!q)return;F.e={k,i,q};const p=recIn(q.c);form('업무기록 글 고치기',nm(k),I('sv_t','업무 제목',v?v[0]:p.t)+I('sv_b','내용',v?v[1]:p.b,'a'),'svxe')},eNext=(k,i,v)=>{const q=at(k,i);if(!q)return;F.e={k,i,q};form(q.t?'약속 바꾸기':'약속 넣기',nm(k),I('sv_x','다음 할 일',v?v[0]:q.t)+I('sv_d','예정일',v?v[1]:q.d,'d'),'svxn')},eTodo=(id,v)=>{const q=id?todo(id):null;if(id&&!q)return toast('할 일을 찾지 못했습니다. 다시 읽기를 눌러 주세요.');F.t={id,q};form(id?'할 일 고치기':'할 일 적기','설계사허브의 오늘 할 일과 같은 목록입니다',I('sv_x','할 일',v?v[0]:q?.txt||'')+I('sv_d','날짜',v?v[1]:String(q?.date||'').slice(0,10)||kst(),'d'),'svxt')};
/* 저장하지 못한 뒤 다시 고치면 지금 저장된 것을 새로 읽고, 적으시던 글을 그 위에 다시 놓는다 */
const re=(k,i,f,v)=>async()=>{const e=S().logs[k]?.[i]?.eid;await again(idOf(k));render();const j=(S().logs[k]||[]).findIndex(l=>String(l.eid)===String(e));if(j<0)return toast('이 기록은 이미 지워졌습니다.');f(k,j,v)};
Object.assign(X,{svb(){const e=now?.edit;if(e)e()},svg(){send('save')},svf(){send('find')},async svr(){const x=F.r;if(!x||busy)return;const me=era;busy=1;shut();try{await seen(x.n,x.r,me)}finally{if(me===era)busy=0}},
 sve(a){const [k,i]=a.split('.');eText(k,+i)},svp(a){const [k,i]=a.split('.');eNext(k,+i)},svtn(){eTodo(0)},svte(id){eTodo(+id)},
 svxe(){const {k,i,q}=F.e,v=[val('#sv_t'),val('#sv_b')];if(!v[1])return toast('내용을 적어 주세요.');const p=recIn(q.c);if(v[0]===p.t&&v[1]===p.b)return toast('바뀐 것이 없습니다.');ask({action:'consult.edit',...base(k,q.r),seen:{content:q.c},data:{title:v[0],body:v[1]}},{k,who:nm(k),what:'업무기록 글 고치기. ',edit:re(k,i,eText,v),stay:1,typed:[['업무 제목',v[0]],['내용',v[1]]]})},
 svxn(){const {k,i,q}=F.e,v=[val('#sv_x'),val('#sv_d')];if(!v[0])return toast('다음 할 일을 적어 주세요.');if(badD())return toast('예정일을 끝까지 적어 주세요.');if(v[0]===q.t&&v[1]===q.d)return toast('바뀐 것이 없습니다.');ask({action:'followup.set',...base(k,q.r),seen:{date:q.d,text:q.t},data:{date:v[1],text:v[0]}},{k,who:nm(k),what:'약속 바꾸기. ',was:q.t?[['지금까지',q.l[4]?.nx+' ('+kd(q.d)+')']]:[],edit:re(k,i,eNext,v),stay:1,typed:[['다음 할 일',v[0]],['예정일',kd(v[1])]]})},
 svxt(){const {id,q}=F.t,v=[val('#sv_x'),val('#sv_d')];if(!v[0])return toast('할 일을 적어 주세요.');if(badD())return toast('날짜를 끝까지 적어 주세요.');if(q&&v[0]===q.txt&&v[1]===String(q.date||''))return toast('바뀐 것이 없습니다.');ask({action:id?'todo.edit':'todo.create',...(id?{record_id:id,seen:{date:String(q.date||''),text:String(q.txt||'')}}:{}),data:{text:v[0],date:v[1]}},{act:id?'edit':'new',who:'오늘 할 일',what:id?'할 일 고치기. ':'할 일 적기. ',was:q?[['지금까지',q.txt+' ('+kd(String(q.date||'').slice(0,10))+')']]:[],edit:()=>eTodo(id,v),stay:1,typed:[['할 일',v[0]],['날짜',kd(v[1])]]})},
 svtd(id){const q=todo(+id);if(!q)return toast('할 일을 찾지 못했습니다. 다시 읽기를 눌러 주세요.');ask({action:'todo.complete',record_id:+id,seen:{date:String(q.date||''),text:String(q.txt||'')},data:{}},{act:'done',who:'오늘 할 일',what:'할 일 마치기. ',go:'마침으로 저장',was:[['할 일',q.txt],['날짜',kd(String(q.date||'').slice(0,10))]]})}});
/* 기록 한 줄에 붙는 단추. 허브의 다른 화면이 만들어 넣는 기록에는 붙이지 않는다 */
const btn=(k,i,l)=>{const m=l[4]||{},r=row(idOf(k),l.eid),t=String(r?.data?.type||r?.type||m.k||'');return ` <span class="svl">${L.save.now&&X.pncl?`<button class="tx" data-a="pncl:${k}.${i}">지우기</button> `:''}${HUBR.includes(t)?'':`<button class="tx" data-a="sve:${k}.${i}">글 고치기</button>`}${t==='계약후업무'||m.nx&&m.ok?'':` <button class="tx" data-a="svp:${k}.${i}">${m.nx?'약속 바꾸기':'약속 넣기'}</button>`}</span>`};
const tb=id=>`<span class="svl"><button class="tx" data-a="svtd:${id}">마침</button> <button class="tx" data-a="svte:${id}">고치기</button>${L.save.now?` <button class="tx" data-a="pnct:${id}">지우기</button>`:''}</span>`;
/* 적을 수 있는 창인지. 이 창에는 읽기만 한다는 안내를 붙이지 않는다 */
const own=b=>!!b.closest('#sheet')?.querySelector('[data-a^="cuws:"],[data-a^="noted:"],[data-a^="svx"]');
return X._sv={rec,fin,btn,tb,own,note:(k,h,t)=>rec(k,{k:'기타',st:'진행 중',title:h,t},()=>X.note(k),()=>{delete S().dm?.[k];if(view.on===k)view.on=null;view.tab='기록'}),clear(){now=hang=null;busy=0;era++;for(const k in F)delete F[k]}}};
