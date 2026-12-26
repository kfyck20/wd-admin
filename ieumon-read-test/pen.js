/* 저장을 켠 연결판에서만 쓴다(IELINK.save.row가 있을 때). 이음온에서 바뀐 것을 서버에 저장하고 다시 읽은 것만 화면에 놓는다.
   1. 고객, 계약, 상담, 청구, 설계의뢰: 원본과 같은 표의 줄로 저장한다(brg.js의 diff). 허브 화면에서 적은 것도 같은 길로 나간다(wr).
   2. 이음온에만 있는 기록(건강 이력, 상담 진행판, 영업계획, 연락 보류, 신계약 단계, 설계안, 심사, 자료 목록, 사진, 메모, 협업실 기록): 이음온 표에 고객마다 한 줄, 사무실 한 줄로 저장한다.
   저장하지 못한 것은 지우지 않는다. 화면에 남겨 두고 다시 저장할지 여쭌다. 적던 초안(S.dm)은 저장하지 않는다. */
const PEN=({$,esc,S,C,G,X,EG,H,L,B,KEEP,win,shut,toast,render,NM,get,gen,touch})=>{
const OWN='wd_ieumon_records',UID='WD23000',js=v=>JSON.stringify(v??null),cp=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),CM='wd_partners_communications',TD='wd_partners_todos';
/* 원본 표에 자리가 있는 칸. 여기 없는 칸이 이음온에만 있는 기록이다. 앞으로 칸이 늘어도 빠지지 않게 있는 쪽을 적어 둔다 */
const CU=new Set(['type','ty','tel','tc','birth','sex','job','jd','rt','sp','reg','rr','addr','pay','ins','cl','fam','ref','mgr']),IN=new Set(['k','co','pr','fee','s','py','ed','rn','ag','sum','mm','dy','st','os','ot','nw','car','use','e']),CL=new Set(['d','t','st','pay','mm','in','ii']),LG=new Set(['k','st','nx','nd','nt','ok','da','gl','ln','o','hd']);
const ROOM=['memo','extra','nt','off','lk','mg','mgl','mgan','mm','ono','bw'],KP=['my','star','trip','url'];
/* 허브 화면이 기기에 적는 것 가운데 화면 모양일 뿐인 것 */const LX=/^(bjm\.(ui|tool)$|wd:arrival)/;
const full=v=>v!==undefined&&v!==null&&v!==''&&v!==0&&v!==false&&!(typeof v==='object'&&!Object.values(v).some(full)),rest=(o,no)=>{const r={};for(const n in o)if(n!=='eid'&&!no.has(n)&&full(o[n]))r[n]=o[n];return r},some=o=>Object.keys(o).length?o:undefined,each=(a,no)=>{const r={};for(const x of a){const v=some(rest(x,no));if(v)r[EID(x)]=v}return some(r)};
/* 사진은 글자만으로 바꿔 담는다. 숫자가 이어진 곳을 전체 번호로 잘못 보고 가리면 사진이 깨진다 */
const pE=v=>/^data:image\//.test(v||'')?'ph:'+[...v].map(c=>{const n=c.charCodeAt(0);return String.fromCharCode(103+(n>>4),103+(n&15))}).join(''):v,pD=v=>/^ph:/.test(v||'')?v.slice(3).replace(/../g,q=>String.fromCharCode(q.charCodeAt(0)-103<<4|q.charCodeAt(1)-103)):v;
const ownC=k=>{const x=G(k),o={cu:some(rest(x.ph?{...x,ph:pE(x.ph)}:x,CU)),fam:x.fam.filter(f=>!f.k||!C[f.k]).map(f=>({n:f.n,r:f.r,l:f.l})),mgr:x.mgr&&!/\(본인\)$/.test(x.mgr)&&!x.fam.some(f=>f.k&&x.mgr===`${f.n} (${f.r})`)?x.mgr:'',ins:each(x.ins,IN),cl:each(x.cl,CL)},lg={};for(const l of S().logs[k]||[]){const v={...rest(l[4]||{},LG),...(l[0]&&l[0]!=='고객님'?{who:l[0]}:{})};if(some(v))lg[EID(l)]=v}o.log=some(lg);return NOFULL.deep(rest(o,new Set))};
const rqk=q=>q.oq?'o'+q.oq.id+'|'+q.co:q.dk&&!/~ie/.test(q.dk)?q.dk+'|'+q.co+'|'+H.idOf(q.who):'',ownR=()=>{const s=S(),o={s:{},rq:{},keep:{}};for(const n of ROOM)if(full(s[n]))o.s[n]=s[n];for(const q of s.rq){const k=rqk(q),v=rest({st:q.st>1?q.st:0,rp:q.rp,rs:q.rs,to:q.to==='sub'?'sub':''},new Set);if(k&&some(v))o.rq[k]=v}for(const k of KP){const v=KEEP.get(k);if(v?.length||full(v))o.keep[k]=v}return NOFULL.deep(cp(o))};
const ownL=()=>{const o={};if(!H.ls)Object.assign(o,H.ls0);else for(let i=0;i<H.ls.length;i++){const k=H.ls.key(i),v=H.ls.getItem(k);if(v&&v.length<1e5&&!LX.test(k))o[k]=v}return Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]]))};
let base=new Map,snap={},busy=0,more=0,hold=null,room=true,old=new Map,said=0;
const own=(c,kind)=>base.get(c+'|'+kind)||null,put=(o,v)=>{for(const n in v)o[n]=v[n]};
/* 서버에서 읽은 이음온 기록을 제자리에 놓는다. 원본 줄에서 만든 자료 위에 얹기만 한다 */
function load(R,miss){base=new Map;snap={};old=new Map;hold=null;room=!miss.includes(OWN);const s=S();s.memo='';
 for(const r of R[OWN]||[]){base.set(r.customer_id+'|'+r.kind,/^file:/.test(r.kind)?r:EG.view1(r));const d=base.get(r.customer_id+'|'+r.kind).data||{};
  if(r.kind==='cust'){const k=H.kOf(r.customer_id);if(!k||!C[k])continue;const x=G(k);put(x,cp(d.cu)||{});if(x.ph)x.ph=pD(x.ph);for(const f of d.fam||[])if(!x.fam.some(g=>g.n===f.n))x.fam.push({...f});if(d.mgr&&!x.mgr)x.mgr=d.mgr;for(const i of x.ins)put(i,cp(d.ins?.[EID(i)])||{});for(const q of x.cl)put(q,cp(d.cl?.[EID(q)])||{});
   for(const l of s.logs[k]||[]){const v=d.log?.[EID(l)];if(!v)continue;const {who,...m}=cp(v);if(who)l[0]=who;put(l[4]??={},m)}}
  else if(r.kind==='room'){put(s,cp(d.s)||{});for(const k of KP)if(d.keep?.[k])KEEP.set(k,cp(d.keep[k]))}}
 const F=(R[OWN]||[]).filter(r=>r.kind.startsWith('file:')&&r.data?.meta).map(r=>({...r.data.meta,...(r.data.b64!=null?{bytes:Uint8Array.from(atob(r.data.b64),c=>c.charCodeAt(0)).buffer}:{})}));if(F.length){EG.db.__gdx=F;EG.reqs()}
 const q0=own(0,'room')?.data?.rq||{};for(const q of s.rq){const v=q0[rqk(q)];if(v)put(q,cp(v))}
 /* 놓고 난 모습을 저장된 모습으로 적는다. 이제부터 달라진 것만 저장한다 */EG.note();for(const k of Object.keys(C))snap[H.idOf(k)+'|cust']=js(ownC(k));snap['0|room']=js(ownR());H.ls0=own(0,'local')?.data||{};H.ls?.clear();for(const k in H.ls0)H.ls?.setItem(k,H.ls0[k]);snap['0|local']=js(ownL())}
const mine=()=>{const o=[],add=(c,kind,v)=>{const k=c+'|'+kind,t=js(v);if((snap[k]??js(kind==='room'?null:{}))===t)return;const b=own(c,kind),now=new Date().toISOString();o.push({key:k,own:t,t:OWN,base:b,mine:b?{...cp(b),data:cp(v)}:{uid:UID,customer_id:+c,kind,data:cp(v),created_at:now,updated_at:now}})};
 for(const k of Object.keys(C))add(H.idOf(k),'cust',ownC(k));add(0,'room',ownR());add(0,'local',ownL());return o};
const keep=(t,r)=>{const a=get()[t]??=[],k=L.save.kid(t,r),i=a.findIndex(x=>L.save.kid(t,x)===k);if(i<0)a.push(r);else a[i]=r};
/* 보던 모습이 서버와 달라 새로 읽은 줄. 옛 모습을 적어 두어, 열려 있던 창이 남의 변경을 되돌리지 못하게 한다 */
const fresh=(t,r)=>{const k=L.save.kid(t,r),b=(EG.db[t]||[]).find(x=>L.save.kid(t,x)===k),v=EG.view1(r);if(b&&js(b)!==js(v))old.set(k,[...(old.get(k)||[]),cp(b)].slice(-5));keep(t,r);EG.row(t,r)};
const olds=(t,r)=>old.get(L.save.kid(t,r))||[];
const all=()=>[...EG.diff(),...(room?mine():[])];
const nm=j=>j.t===OWN?(j.key==='0|room'?'사무실 기록':j.key==='0|local'?'업무 화면 설정과 내 문구':(j.mine.customer_id?(C[H.kOf(j.mine.customer_id)]?.n||'고객')+'님 이음온 기록':'이음온 기록')):`${C[H.kOf(j.mine.customer_id??j.mine.id)]?.n||'새 고객'}님 ${NM[j.t]||'기록'}`;
const bad=(e,js1)=>{hold={e,n:js1.map(nm)};win('저장하지 못했습니다',[...new Set(hold.n)].slice(0,3).join(', '),`<p class="wt" role="alert">${esc(e.message)}</p><p>적으신 것은 지우지 않고 화면에 그대로 두었습니다. 새로고침하시면 사라집니다.</p><div class="ac"><button data-a="pnx">적은 것을 버리고 저장된 것 보기</button>${/^(STALE|DUP|GONE|MASKED|RRN|FULL|KEY)$/.test(e.code)?'<button class="go" data-a="shut">닫고 옮겨 적기</button>':'<button class="go" data-a="pnr">다시 저장</button>'}</div>`)};
/* 이음온 화면에서 바뀐 것을 모두 저장한다 */
async function flush(force){if(!get())return;if(busy){more=1;return}if(hold&&!force){if(Date.now()-said>2e4&&all().length){said=Date.now();toast('저장하지 못한 기록이 있습니다. 화면에는 그대로 있습니다.',['다시 저장','pnr'])}return}
 if(!room&&Date.now()-said>6e4&&mine().length){said=Date.now();toast('이음온에만 있는 기록은 담을 자리가 아직 없어 저장되지 않습니다. 나가시면 사라집니다.')}
 const J=all();if(!J.length){hold=null;return}
 if(J.some(j=>j.del)){toast('지우기는 이음온에서 하지 않습니다. 화면을 저장된 모습으로 되돌렸습니다.');return X.pnx(1)}
 if(J.length>40)return bad(Object.assign(Error(`한 번에 ${J.length}건이 바뀌어 멈췄습니다. 잘못 바뀐 것일 수 있어 하나도 저장하지 않았습니다.`),{code:'MANY'}),J);
 busy=1;hold=null;const me=gen();touch();toast('저장하고 있습니다.');let n=0,moved=0;
 for(const j of J){try{const r=await L.save.row({t:j.t,base:j.base,mine:j.mine,olds:j.base?olds(j.t,j.base):[]});if(me!==gen()){busy=0;return}
   if(j.t===OWN){base.set(j.key,EG.view1(r.row));snap[j.key]=j.own}else{keep(j.t,r.row);EG.ack(j,EG.view1(r.row))}n+=!r.none;moved+=!!r.moved}
  catch(e){busy=0;if(me!==gen())return;touch();if(e.row&&j.t!==OWN){old.set(L.save.kid(j.t,e.row),[...olds(j.t,e.row),cp(j.base)].slice(-5));keep(j.t,e.row)}render();return bad(e,all())}}
 busy=0;touch();if(n)toast(moved?'저장했습니다. 다른 곳에서 바뀐 것도 있어 다시 읽기를 한 번 눌러 주세요.':'저장하고 다시 읽어 확인했습니다.');if(more){more=0;return flush()}}
/* 허브 화면(업무 화면)의 저장 */
const wr={has:t=>L.save.has(t),async save(q){const me=gen(),no=(code,message)=>({error:{code,message}});if(!get())return no('OUT','로그인이 끝나 저장하지 않았습니다.');if(busy)await new Promise(r=>{const i=setInterval(()=>{if(!busy){clearInterval(i);r()}},50)});touch();
  try{const r=await L.save.row({...q,olds:q.base?olds(q.t,q.base):[]});if(me!==gen())return no('OUT','로그인이 끝나 화면에 놓지 않았습니다.');touch();keep(q.t,r.row);const v=EG.row(q.t,r.row);if(r.moved||r.again&&!q.skip)EG.again();return {row:v,moved:r.moved}}
  catch(e){if(me!==gen())return no('OUT','로그인이 끝났습니다.');if(e.row){fresh(q.t,e.row);EG.again()}toast(e.message);return no(e.code==='DUP'?'23505':e.code||'SAVE',e.message)}},
 /* 글로 된 작은 자료만 담는다. 증권 PDF나 사진 원본은 드라이브를 이은 뒤에 저장한다 */
 async file(f){const m=await this.file1(f),me=gen();/* 의뢰서에서 바꾼 회신과 보낸 표시를 협업실에 잇는다. 이음온이 스스로 맞추는 동안(sys)은 이미 같다 */if(!m&&!H.sys)setTimeout(()=>{if(me===gen()&&get()&&EG.reqs())render()},0);return m},
 async file1(f){/* 협업실 의뢰에서 그때그때 만들어 보이는 이력(~ie)은 담지 않는다. 그 원본은 의뢰내역과 이음온 기록이다 */if(/~ie/.test(f.appProperties?.month||''))return '';if(!room)return '이음온 기록을 담을 자리가 아직 없어 저장하지 않았습니다.';const {bytes,...meta}=f,n=bytes?.byteLength||0;if(n>3e5)return '큰 파일은 아직 이음온에 저장하지 못합니다. 보험 드라이브에 직접 올려 주세요.';const u=new Uint8Array(bytes||0);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));
  const kind='file:'+f.id,b=own(0,kind),now=new Date().toISOString(),data={meta:cp(meta),b64:bytes?btoa(s):null},me=gen();try{const r=await L.save.row({t:OWN,base:b,mine:b?{...cp(b),data}:{uid:UID,customer_id:0,kind,data,created_at:now,updated_at:now}});if(me!==gen())return '로그인이 끝났습니다.';base.set('0|'+kind,r.row);return ''}catch(e){return e.message}}};
/* ---- 창에서 저장하는 일곱 가지(save.js). 서버의 초안 대신 여기서 줄을 만든다. 허브가 저장하는 것과 같은 칸, 같은 글 모양이다 ---- */
const wait=new Map,T0=()=>new Date(),stop=(m,c)=>{throw Object.assign(Error(m),{code:c||'SHAPE'})},one=(v,max,need,ln)=>{v=NOFULL.clean(String(v??'').replace(/\r\n?/g,'\n').trim());if(need&&!v)stop('내용을 적어 주세요.');if(v.length>max)stop(`글이 너무 깁니다. ${max}자까지 적을 수 있습니다.`);if(ln&&/[\n\]]/.test(v))stop('제목과 다음 할 일에는 줄바꿈과 ] 표시를 쓸 수 없습니다.');return v};
const kst=()=>new Date(Date.now()+324e5).toISOString();let tick=0;const nid=()=>{let t;do t=Date.now();while(t<=tick);return tick=t};
function draft(a){const now=T0().toISOString(),d=a.data||{},t=a.action.startsWith('todo.')?TD:CM;let b=null,m,v={};
 if(a.record_id!=null){b=(EG.db[t]||[]).find(r=>String(r.id)===String(a.record_id)&&(t===TD||String(r.customer_id)===String(a.customer_id)));if(!b)stop('기록을 찾지 못했습니다. 다시 읽기를 눌러 주세요.','stale');m=cp(b)}
 if(t===TD){if(b?.done)stop('이미 마친 일입니다.');if(a.action==='todo.complete')m.done=true;else{v={txt:one(d.text,500,1),date:d.date||kst().slice(0,10)};m={...(m||{uid:UID,id:nid(),done:false,created_at:now}),...v}}m.updated_at=now}
 else if(!b){const i=nid(),title=one(d.title,100,0,1),body=one(d.body,2000,1),n=d.next?{d:d.next.date||'',t:one(d.next.text,500,1,1)}:{d:'',t:''},c=(title?`[업무 제목: ${title}]\n`:'')+`[처리 상태: ${d.status}]\n\n${body}`,fin=d.status==='완료';v={type:d.type,status:d.status,title,body,nextDate:n.d,nextContent:n.t};
  const x={id:i,type:d.type,content:c,relatedLink:d.link||'',date:kst().slice(0,16),fileName:'',nextDate:n.d,nextContent:n.t,nextDoneAt:'',noNextContact:!n.d&&!n.t,contactDone:fin,updated:now,created:now};m={uid:UID,customer_id:+a.customer_id,id:i,type:d.type,content:c,date:x.date,file_name:'',next_date:n.d,next_content:n.t,no_next_contact:x.noNextContact,contact_done:fin,data:x,created_at:now,updated_at:now}}
 else{const x=m.data??={},c=String(x.content||m.content||''),nd=String(x.nextDate||m.next_date||''),nt=String(x.nextContent||m.next_content||'').trim(),ty=x.type||m.type,none=x.noNextContact||m.no_next_contact,fin=!!x.nextDoneAt||(x.contactDone||m.contact_done)&&H.recIn(c).st!=='완료';
  if(a.action!=='followup.complete'&&(x.salesMonth||ty==='계약후업무'))stop('영업계획이나 계약 후 업무에서 만든 기록입니다. 그 화면에서 고쳐 주세요.');
  if(a.action==='consult.edit'){const q=/^(\[다음\s*진행\s*목표\s*:[^\]]+\]\s*)?(?:\[업무\s*제목\s*:[^\]]+\]\s*)?(\[처리\s*상태\s*:[^\]]+\]\s*)?/.exec(c);v={title:one(d.title,100,0,1),body:one(d.body,2e4,1)};x.content=m.content=(q[1]||'')+(v.title?`[업무 제목: ${v.title}]\n`:'')+(q[2]||'[처리 상태: 진행 중]\n\n')+v.body}
  else if(a.action==='followup.set'){if(!none&&(nd||nt)&&fin)stop('이미 마친 약속입니다. 새 업무기록에 다음 약속을 적어 주세요.');v={nextDate:d.date||'',nextContent:one(d.text,500,1,1)};x.nextDate=m.next_date=v.nextDate;x.nextContent=m.next_content=v.nextContent;x.noNextContact=m.no_next_contact=false}
  else{if(none||!nd&&!nt)stop('마칠 약속이 없습니다.');if(fin)stop('이미 마친 약속입니다.');const q=/^((?:\[다음\s*진행\s*목표\s*:[^\]]+\]\s*)?(?:\[업무\s*제목\s*:[^\]]+\]\s*)?)(\[처리\s*상태\s*:[^\]]+\])?/.exec(c);x.content=m.content=q[1]+'[처리 상태: 완료]'+(q[2]?'':'\n\n')+c.slice(q[0].length);x.contactDone=m.contact_done=true;x.nextDoneAt||=now}
  x.updated=now;m.updated_at=now}
 const id=crypto.randomUUID();wait.set(id,{t,base:b?cp(b):null,mine:m});return {id,draft:v}}
const save=async id=>{const q=wait.get(id);if(!q)stop('저장할 것을 다시 적어 주세요.');const me=gen();touch();try{const r=await L.save.row({...q,olds:q.base?olds(q.t,q.base):[]});if(me!==gen())return {none:0};touch();keep(q.t,r.row);EG.row(q.t,r.row);wait.delete(id);return {id:r.row.id,moved:r.moved}}catch(e){if(me===gen()&&e.row)fresh(q.t,e.row);if(e.code==='STALE')e.code='stale';throw e}};
/* 답을 못 받은 저장은 같은 번호로 다시 보낸다. 이미 저장됐으면 그대로 확인되고, 아니면 저장된다 */
const svl={...L,save:{draft:async a=>draft(a),save,find:save,now:1}};
Object.assign(X,{rqdy(){shut();toast('지우기는 이음온에서 하지 않습니다. 지울 의뢰는 설계사허브 테스트에서 지워 주세요.')},pnr(){shut();flush(1)},pnx(q){hold=null;shut();after();render();if(!q)toast('저장된 모습으로 되돌렸습니다. 다른 곳에서 바뀐 것까지 보시려면 다시 읽기를 눌러 주세요.')},svgo(){hold?bad(hold.e,all()):flush(1)}});
let after=()=>{};
addEventListener('beforeunload',e=>{if(get()&&(busy||all().length))e.preventDefault()});
return {wr,svl,flush,load,room:()=>room,pend:()=>get()&&(hold||busy)?all().map(nm).filter((x,i,a)=>a.indexOf(x)===i).join(', '):'',hook:f=>after=f}};
