/* 저장을 켠 연결판에서만 쓴다(IELINK.save.row가 있을 때). 이음온에서 바뀐 것을 서버에 저장하고 다시 읽은 것만 화면에 놓는다.
   1. 고객, 계약, 상담, 청구, 설계의뢰: 원본과 같은 표의 줄로 저장한다(brg.js의 diff). 허브 화면에서 적은 것도 같은 길로 나간다(wr).
   2. 이음온에만 있는 기록(건강 이력, 상담 진행판, 영업계획, 연락 보류, 신계약 단계, 설계안, 심사, 자료 목록, 사진, 메모, 협업실 기록): 이음온 기록 표(wd_ieumon_records)에 고객마다 한 줄, 사무실 한 줄로 저장한다(link.js).
   3. 지우기: 지울 것을 보여 드리고 한 번 여쭌 뒤에 지운다. 고객은 원래 자료를 둔 채 한 번에 감추고 언제든 되돌린다. 한 건씩 지운 것은 30일 동안 되돌릴 수 있다.
   저장하지 못한 것은 지우지 않는다. 화면에 남겨 두고 다시 저장할지 여쭌다. 적던 초안(S.dm)은 저장하지 않는다. */
const PEN=({$,esc,S,C,G,X,EG,H,L,B,KEEP,win,shut,toast,render,NM,get,gen,touch})=>{
const OWN='wd_ieumon_records',UID=window.IELINK?.who?.uid||'WD23000',js=v=>JSON.stringify(v??null),cp=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),CM='wd_partners_communications',TD='wd_partners_todos';
/* 원본 표에 자리가 있는 칸. 여기 없는 칸이 이음온에만 있는 기록이다. 앞으로 칸이 늘어도 빠지지 않게 있는 쪽을 적어 둔다 */
const CU=new Set(['type','ty','tel','tc','birth','sex','job','jd','rt','sp','reg','rr','addr','pay','ins','cl','fam','ref','mgr']),IN=new Set(['k','co','pr','fee','s','py','ed','rn','ag','sum','mm','dy','st','os','ot','nw','car','use','e']),CL=new Set(['d','t','st','pay','mm','in','ii']),LG=new Set(['k','st','nx','nd','nt','ok','da','gl','ln','o','hd']);
const ROOM=['memo','extra','nt','off','lk','mg','mgl','mgan','mm','ono','bw'],KP=['my','star','trip','url','way'],/* 기기에만 남던 것(2027-01-01): 학습함, 내 말, 호칭, 보장 기준, 내 모습, 사무실 분위기. 새 주소나 다른 기기에서도 이어지게 함께 저장한다 */KQ=['learn','word','call','rec','need','me-look-1','look','news','pwok'];
const lkK=()=>'ieumon:look:'+(S().uid||'boss'),kg=k=>{if(k!=='look')return KEEP.get(k);try{return localStorage.getItem(lkK())||''}catch{return ''}},ks=(k,v)=>{if(k!=='look')return KEEP.set(k,v);try{localStorage.setItem(lkK(),v)}catch{}};
/* 학습함과 내 말은 지우지 않고 빼 두기만 하므로, 기기마다 따로 적은 것을 합쳐도 지운 것이 살아나지 않는다. 같은 것은 나중에 고친 쪽 */
const join2=(a,b)=>{if(!Array.isArray(a)||!Array.isArray(b))return a;const m=new Map(a.map(x=>[x.id,x]));for(const x of b)if(x?.id&&(!m.has(x.id)||(x.v||0)>(m.get(x.id).v||0)))m.set(x.id,x);return [...m.values()].slice(0,300)};
/* 허브 화면이 기기에 적는 것 가운데 화면 모양일 뿐인 것 */const LX=/^(bjm\.(ui|tool)$|wd:arrival)/;
const full=v=>v!==undefined&&v!==null&&v!==''&&v!==0&&v!==false&&!(typeof v==='object'&&!Object.values(v).some(full)),rest=(o,no)=>{const r={};for(const n in o)if(n!=='eid'&&!no.has(n)&&full(o[n]))r[n]=o[n];return r},some=o=>Object.keys(o).length?o:undefined,each=(a,no)=>{const r={};for(const x of a){const v=some(rest(x,no));if(v)r[EID(x)]=v}return some(r)};
/* 사진은 글자만으로 바꿔 담는다. 숫자가 이어진 곳을 전체 번호로 잘못 보고 가리면 사진이 깨진다 */
const pE=v=>/^data:image\//.test(v||'')?'ph:'+[...v].map(c=>{const n=c.charCodeAt(0);return String.fromCharCode(103+(n>>4),103+(n&15))}).join(''):v,pD=v=>/^ph:/.test(v||'')?v.slice(3).replace(/../g,q=>String.fromCharCode(q.charCodeAt(0)-103<<4|q.charCodeAt(1)-103)):v;
const ownC=k=>{const x=G(k),o={cu:some(rest(x.ph?{...x,ph:pE(x.ph)}:x,CU)),fam:x.fam.filter(f=>!f.k||!C[f.k]).map(f=>({n:f.n,r:f.r,l:f.l})),mgr:x.mgr&&!/\(본인\)$/.test(x.mgr)&&!x.fam.some(f=>f.k&&x.mgr===`${f.n} (${f.r})`)?x.mgr:'',ins:each(x.ins,IN),cl:each(x.cl,CL)},lg={};for(const l of S().logs[k]||[]){const v={...rest(l[4]||{},LG),...(l[0]&&l[0]!=='고객님'?{who:l[0]}:{})};if(some(v))lg[EID(l)]=v}o.log=some(lg);return NOFULL.deep(rest(o,new Set))};
const rqk=q=>q.oq?'o'+q.oq.id+'|'+q.co:q.dk&&!/~ie/.test(q.dk)?q.dk+'|'+q.co+'|'+H.idOf(q.who):'',ownR=()=>{const s=S(),o={s:{},rq:{},keep:{}};for(const n of ROOM)if(full(s[n]))o.s[n]=s[n];for(const q of s.rq){const k=rqk(q),v=rest({st:q.st>1?q.st:0,rp:q.rp,rs:q.rs,to:q.to==='sub'?'sub':'',rv:q.rv>1?q.rv:0,ask:q.ask},new Set);if(k&&some(v))o.rq[k]=v}const x=(s.rx||[]).filter(x=>x.key&&!x.oq);if(x.length)o.s.rx=x;for(const k of [...KP,...KQ]){const v=kg(k);if(v?.length||full(v))o.keep[k]=v}return NOFULL.deep(cp(o))};
const ownL=()=>{const o={};if(!H.ls)Object.assign(o,H.ls0);else for(let i=0;i<H.ls.length;i++){const k=H.ls.key(i),v=H.ls.getItem(k);if(v&&v.length<1e5&&!LX.test(k))o[k]=v}return Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]]))};
let base=new Map,snap={},busy=0,more=0,hold=null,room=true,old=new Map,said=0;
const own=(c,kind)=>base.get(c+'|'+kind)||null,put=(o,v)=>{for(const n in v)o[n]=v[n]};
/* 서버에서 읽은 이음온 기록을 제자리에 놓는다. 원본 줄에서 만든 자료 위에 얹기만 한다 */
function load(R,miss){base=new Map;snap={};old=new Map;hold=null;room=!miss.includes(OWN);const s=S();s.memo='';
 for(const r of R[OWN]||[]){base.set(r.customer_id+'|'+r.kind,/^file:/.test(r.kind)?r:EG.view1(r));const d=base.get(r.customer_id+'|'+r.kind).data||{};
  if(r.kind==='cust'){const k=H.kOf(r.customer_id);if(!k||!C[k])continue;const x=G(k);put(x,cp(d.cu)||{});if(x.ph)x.ph=pD(x.ph);for(const f of d.fam||[])if(!x.fam.some(g=>g.n===f.n))x.fam.push({...f});if(d.mgr&&!x.mgr)x.mgr=d.mgr;for(const i of x.ins)put(i,cp(d.ins?.[EID(i)])||{});for(const q of x.cl)put(q,cp(d.cl?.[EID(q)])||{});
   for(const l of s.logs[k]||[]){const v=d.log?.[EID(l)];if(!v)continue;const {who,...m}=cp(v);if(who)l[0]=who;put(l[4]??={},m)}}
  else if(r.kind==='room'){put(s,cp(d.s)||{});for(const k of KP)if(d.keep?.[k])KEEP.set(k,cp(d.keep[k]));for(const k of KQ)if(d.keep?.[k]){const v=cp(d.keep[k]);ks(k,k==='learn'||k==='word'?join2(v,KEEP.get(k)):v)}}}
 const F=(R[OWN]||[]).filter(r=>r.kind.startsWith('file:')&&!r.kind.startsWith('file:sg_')&&r.data?.meta).map(r=>({...r.data.meta,...(r.data.b64!=null?{bytes:Uint8Array.from(atob(r.data.b64),c=>c.charCodeAt(0)).buffer}:{})}));if(F.length){EG.db.__gdx=F;EG.reqs()}
 const q0=own(0,'room')?.data?.rq||{};for(const q of s.rq){const v=q0[rqk(q)];if(v)put(q,cp(v))}
 /* 놓고 난 모습을 저장된 모습으로 적는다. 이제부터 달라진 것만 저장한다 */EG.note();for(const k of Object.keys(C))snap[H.idOf(k)+'|cust']=js(ownC(k));{/* 이 기기에만 있던 것은 아직 저장되지 않은 것으로 보아 한 번 올린다 */const o=ownR(),d=own(0,'room')?.data?.keep||{};for(const k of KQ)if(d[k])o.keep[k]=NOFULL.deep(cp(d[k]));else delete o.keep[k];snap['0|room']=js(o)}X.wearRe?.();H.ls0=own(0,'local')?.data||{};H.ls?.clear();for(const k in H.ls0)H.ls?.setItem(k,H.ls0[k]);snap['0|local']=js(ownL())}
const mine=()=>{const o=[],add=(c,kind,v)=>{const k=c+'|'+kind,t=js(v);if((snap[k]??js(kind==='room'?null:{}))===t)return;const b=own(c,kind),now=new Date().toISOString();o.push({key:k,own:t,t:OWN,base:b,mine:b?{...cp(b),data:cp(v)}:{uid:UID,customer_id:+c,kind,data:cp(v),created_at:now,updated_at:now}})};
 for(const k of Object.keys(C))add(H.idOf(k),'cust',ownC(k));add(0,'room',ownR());add(0,'local',ownL());return o};
const keep=(t,r)=>{const a=get()[t]??=[],k=L.save.kid(t,r),i=a.findIndex(x=>L.save.kid(t,x)===k);if(i<0)a.push(r);else a[i]=r};
/* 보던 모습이 서버와 달라 새로 읽은 줄. 옛 모습을 적어 두어, 열려 있던 창이 남의 변경을 되돌리지 못하게 한다 */
const fresh=(t,r)=>{const k=L.save.kid(t,r),b=(EG.db[t]||[]).find(x=>L.save.kid(t,x)===k),v=EG.view1(r,t);if(b&&js(b)!==js(v))old.set(k,[...(old.get(k)||[]),cp(b)].slice(-5));keep(t,r);EG.row(t,r)};
const olds=(t,r)=>old.get(L.save.kid(t,r))||[];
/* 전체 번호: 이 화면에서 새로 적으신 것이 있으면 그 고객을 저장할 때 함께 보낸다 */
const CT='wd_partners_customers',num0=new Map,fullOf=id=>{const v=H.vault?.[id];return v?cp(v):undefined},numNew=id=>{const v=H.vault?.[id]||{},b=num0.get(String(id))||{};return v.rrn===null&&!!b.rrn||!!v.rrn&&v.rrn!==b.rrn||Object.keys(v.pay||{}).some(k=>v.pay[k]&&v.pay[k]!==b.pay?.[k])},numOk=id=>num0.set(String(id),fullOf(id)||{});
const all=()=>{const d=EG.diff(),has=new Set(d.filter(j=>j.t===CT).map(j=>String(j.mine.id)));for(const j of d)if(j.t===CT)j.full=fullOf(j.mine.id);for(const id of Object.keys(H.vault||{}))if(!has.has(id)&&numNew(id)){const r=(EG.db[CT]||[]).find(r=>String(r.id)===id);if(r)d.push({key:'c|'+id,t:CT,base:cp(r),mine:cp(r),full:fullOf(id)})}return [...d,...(room?mine():[])]};
const nm=j=>j.t===OWN?(j.key==='0|room'?'사무실 기록':j.key==='0|local'?'업무 화면 설정과 내 문구':(j.mine.customer_id?(C[H.kOf(j.mine.customer_id)]?.n||'고객')+'님 이음온 기록':'이음온 기록')):`${C[H.kOf(j.mine.customer_id??j.mine.id)]?.n||'새 고객'}님 ${NM[j.t]||'기록'}`;
const bad=(e,js1)=>{hold={e,n:js1.map(nm)};win('저장하지 못했습니다',[...new Set(hold.n)].slice(0,3).join(', '),`<p class="wt" role="alert">${esc(e.message)}</p><p>적으신 것은 지우지 않고 화면에 그대로 두었습니다. 새로고침하시면 사라집니다.</p><div class="ac"><button data-a="pnx">적은 것을 버리고 저장된 것 보기</button>${/^(STALE|DUP|GONE|MASKED|RRN|FULL|KEY)$/.test(e.code)?'<button class="go" data-a="shut">닫고 옮겨 적기</button>':'<button class="go" data-a="pnr">다시 저장</button>'}</div>`)};
/* 이음온 화면에서 바뀐 것을 모두 저장한다 */
async function flush(force){if(!get())return;if(busy){more=1;return}if(hold&&!force){if(Date.now()-said>2e4&&all().length){said=Date.now();toast('저장하지 못한 기록이 있습니다. 화면에는 그대로 있습니다.',['다시 저장','pnr'])}return}
 if(!room&&Date.now()-said>6e4&&mine().length){said=Date.now();toast('이음온에만 있는 기록은 담을 자리가 아직 없어 저장되지 않습니다. 나가시면 사라집니다.')}
 const J=all();if(!J.length){hold=null;return}
 if(J.some(j=>j.del)){toast('화면에서 사라진 기록이 있어 저장된 모습으로 되돌렸습니다. 지우실 때는 그 기록의 지우기를 눌러 주세요.');return X.pnx(1)}
 if(J.length>40)return bad(Object.assign(Error(`한 번에 ${J.length}건이 바뀌어 멈췄습니다. 잘못 바뀐 것일 수 있어 하나도 저장하지 않았습니다.`),{code:'MANY'}),J);
 busy=1;hold=null;const me=gen();touch();toast('저장하고 있습니다.');let n=0,moved=0;
 for(const j of J){try{const r=await L.save.row({t:j.t,base:j.base,mine:j.mine,full:j.full,olds:j.base?olds(j.t,j.base):[]});if(me!==gen()){busy=0;return}
   if(j.t===OWN){base.set(j.key,EG.view1(r.row,OWN));snap[j.key]=j.own}else{keep(j.t,r.row);EG.ack(j,EG.view1(r.row,j.t));if(j.t===CT)numOk(r.row.id)}n+=!r.none;moved+=!!r.moved}
  catch(e){busy=0;if(me!==gen())return;touch();if(e.row&&j.t!==OWN){old.set(L.save.kid(j.t,e.row),[...olds(j.t,e.row),cp(j.base)].slice(-5));keep(j.t,e.row)}render();return bad(e,all())}}
 busy=0;touch();if(n)toast(moved?'저장했습니다. 다른 곳에서 바뀐 것도 있어 다시 읽기를 한 번 눌러 주세요.':'저장하고 다시 읽어 확인했습니다.');if(more){more=0;return flush()}}
/* 허브 화면(업무 화면)의 저장 */
const wr={has:t=>L.save.has(t),async save(q){const me=gen(),no=(code,message)=>({error:{code,message}});if(!get())return no('OUT','로그인이 끝나 저장하지 않았습니다.');if(busy)await new Promise(r=>{const i=setInterval(()=>{if(!busy){clearInterval(i);r()}},50)});touch();
  try{const r=await L.save.row({...q,full:q.t===CT?fullOf(q.mine.id):undefined,olds:q.base?olds(q.t,q.base):[]});if(q.t===CT)numOk(r.row.id);if(me!==gen())return no('OUT','로그인이 끝나 화면에 놓지 않았습니다.');touch();keep(q.t,r.row);const v=EG.row(q.t,r.row);if(r.moved||r.again&&!q.skip)EG.again();return {row:v,moved:r.moved}}
  catch(e){if(me!==gen())return no('OUT','로그인이 끝났습니다.');if(e.row){fresh(q.t,e.row);EG.again()}toast(e.message);return no(e.code==='DUP'?'23505':e.code||'SAVE',e.message)}},
 /* 허브 화면의 지우기. 확인은 그 화면이 이미 여쭈었다 */
 async cut(t,rows){const no=(code,message)=>({error:{code,message}});if(!get())return no('OUT','로그인이 끝나 지우지 않았습니다.');try{const r=await cut(rows.map(b=>({t,base:b})));if(r)toast(said1(r),['되돌리기','pnbk:'+r.id]);return {}}catch(e){toast(e.message);return no(e.code||'SAVE',e.message)}},
 can:t=>L.save.can(t),
 /* 상담 서명 그림 */
 async sign(p,b){const id='sg_'+String(p).replace(/[^\w.-]/g,'_').slice(0,100);return this.file1({id,name:'상담 서명',mimeType:b.type||'image/png',appProperties:{},parents:['sign'],version:'1',bytes:await b.arrayBuffer()})},signOf:p=>{const r=own(0,'file:sg_'+String(p).replace(/[^\w.-]/g,'_').slice(0,100));return r?.data?.b64?new Blob([Uint8Array.from(atob(r.data.b64),c=>c.charCodeAt(0))],{type:r.data.meta?.mimeType||'image/png'}):null},
 att:p=>L.file(p),
 /* 보관함에 넣어 둔 큰 PDF를 열 때 가져온다 */
 async box(f){const [c,n]=String(f.box||'').split('/');return (await L.f21Storage('docs-'+c,'get',n)).arrayBuffer()},
 /* 글로 된 작은 자료만 담는다. 증권 PDF나 사진 원본은 드라이브를 이은 뒤에 저장한다 */
 async file(f){const m=await this.file1(f),me=gen();/* 의뢰서에서 바꾼 회신과 보낸 표시를 협업실에 잇는다. 이음온이 스스로 맞추는 동안(sys)은 이미 같다 */if(!m&&!H.sys)setTimeout(()=>{if(me===gen()&&get()&&EG.reqs())render()},0);return m},
 async file1(f){/* 협업실 의뢰에서 그때그때 만들어 보이는 이력(~ie)은 담지 않는다. 그 원본은 의뢰내역과 이음온 기록이다 */if(/~ie/.test(f.appProperties?.month||''))return '';const {bytes,...meta}=f,n=bytes?.byteLength||0;/* 큰 PDF(사진이 든 청구서)는 이미 쓰는 비공개 보관함의 그 고객님 서류함 자리에 넣고, 표에는 이름표만 남긴다 */const cid=String(f.appProperties?.customerId||'');let box='';if(n>3e5){if(f.mimeType!=='application/pdf'||!/^[1-9]\d{0,15}$/.test(cid)||!L.f21Storage)return '이 파일은 커서 여기에 저장하지 못했습니다. 보험 드라이브에 직접 올려 주세요.';if(n>6*1024*1024)return '청구 PDF가 6MB를 넘어 저장하지 못했습니다. 사진 장수를 줄이거나 보험사별로 나눠 주세요.';try{box=(await L.f21Storage('docs-'+cid,'save',new Blob([bytes],{type:'application/pdf'}))).name}catch(e){return e.message}if(!box)return '보관함에 넣지 못했습니다.'}const u=new Uint8Array(bytes||0);let s='';if(!box)for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));
  const kind='file:'+f.id,b=own(0,kind),now=new Date().toISOString(),data={meta:{...cp(meta),...(box?{box:cid+'/'+box,size:String(n)}:{})},b64:bytes&&!box?btoa(s):null},me=gen();try{const r=await L.save.row({t:OWN,base:b,mine:b?{...cp(b),data}:{uid:UID,customer_id:0,kind,data,created_at:now,updated_at:now}});if(me!==gen())return '로그인이 끝났습니다.';base.set('0|'+kind,r.row);return ''}catch(e){return e.message}}};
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
/* ---- 지우기 ---- */
const said1=r=>`${r.n>1?r.n+'건을 ':''}지웠습니다.${r.kept?' 이 가운데 서버가 지우기를 허락하지 않은 '+r.kept+'건은 이음온에서만 보이지 않게 했습니다.':''}${r.soft?' 이음온에서만 보이지 않고 설계사허브에는 그대로 보입니다. ‘지운 기록’에서 언제든 되돌릴 수 있습니다.':''}`,KID=['wd_partners_communications','wd_partners_claim_records','wd_partners_contracts','wd_partners_design_requests'],find=(t,id,c)=>(EG.db[t]||[]).find(r=>String(r.id)===String(id)&&(c==null||String(r.customer_id)===String(c)));
async function cut(list,label){if(busy)await new Promise(r=>{const i=setInterval(()=>{if(!busy){clearInterval(i);r()}},50)});const me=gen(),L1=list.map(x=>({t:x.t,base:cp(x.base)}));
 label??=L1.length===1?nm({t:L1[0].t,mine:L1[0].base}):`${NM[L1[0].t]||'기록'} ${L1.length}건`;
 let r,err;try{r=await L.save.cut({list:L1,label})}catch(e){if(!e.part)throw e;err=e}if(me!==gen())return null;touch();
 if(err){setTimeout(()=>X.rda(),600);throw err}
 const out=[];for(const {t,base} of L1){out.push([t,base]);if(t===CT)for(const k of KID)for(const x of EG.db[k]||[])if(String(x.customer_id)===String(base.id))out.push([k,x])}
 const s=new Set(out.map(([t,x])=>L.save.kid(t,x))),R=get();for(const t of new Set(out.map(x=>x[0])))R[t]=(R[t]||[]).filter(x=>!s.has(L.save.kid(t,x)));
 for(const [t,x] of out)if(t===CT){delete H.vault?.[x.id];num0.delete(String(x.id));base.delete(x.id+'|cust');delete snap[x.id+'|cust']}EG.cut(out);EG.again();return r}
let ask=null;const askCut=(t,row,what,more)=>{if(!row)return toast('기록을 찾지 못했습니다. 다시 읽기를 눌러 주세요.');ask={t,base:row};win('지울까요?',what,`${more||''}<p>${t===CT?'이음온에서 이 고객님과 모든 기록이 한 번에 보이지 않게 됩니다. 원래 자료는 서버에 남아 설계사허브에는 계속 보입니다. 첫 화면의 ‘지운 기록’에서 언제든 되돌릴 수 있습니다.':'지우시면 설계사허브에서도 사라집니다. 30일 동안은 첫 화면의 ‘지운 기록’에서 되돌릴 수 있습니다.'}</p><div class="ac"><button data-a="shut">그대로 두기</button><button class="go" data-a="pncy">지우기</button></div>`)};
const go1=async q=>{shut();toast('지우고 있습니다.');try{await flush(1);if(hold)return;const r=await cut([q]);if(!r)return;render();toast(said1(r),['되돌리기','pnbk:'+r.id])}catch(e){render();win('지우지 못했습니다','',`<p class="wt" role="alert">${esc(e.message)}</p><div class="ac"><button class="go" data-a="shut">닫기</button></div>`)}};
const rqdy0=X.rqdy;
Object.assign(X,{pncy(){const q=ask;ask=null;if(q)return go1(q)},
 cudel(k){const id=H.idOf(k),n=t=>(EG.db[t]||[]).filter(r=>String(r.customer_id)===String(id)).length,a=KID.map(t=>[NM[t],n(t)]).filter(x=>x[1]);askCut(CT,find(CT,id),C[k].n+'님',a.length?`<p class="aw"><b>이 고객님의 기록도 함께 지웁니다.</b> ${a.map(x=>x[0]+' '+x[1]+'건').join(', ')}</p>`:'')},
 pncl(a){const [k,i]=a.split('.'),l=S().logs[k]?.[i];if(l)askCut(CM,find(CM,l.eid,H.idOf(k)),C[k].n+'님 업무기록',`<p class="aw"><b>${esc(l[1])}</b><br>${esc(String(l[3]||'').slice(0,120))}</p>`)},
 pnci(a){const [k,i]=a.split('.'),x=G(k).ins[i];if(!x)return;if(x.k==='자동차보험'){ask=null;return win('지울까요?',C[k].n+'님 자동차보험',`<p class="aw"><b>${esc(x.pr||x.co)}</b></p><p>고객 정보 안에 적힌 자동차보험 한 건을 지웁니다. 이것은 되돌리기가 되지 않습니다.</p><div class="ac"><button data-a="shut">그대로 두기</button><button class="go" data-a="pnca:${a}">지우기</button></div>`)}askCut('wd_partners_contracts',find('wd_partners_contracts',x.eid),C[k].n+'님 가입보험',`<p class="aw"><b>${esc([x.co,x.pr].filter(Boolean).join(' '))}</b></p>`)},
 pnca(a){const [k,i]=a.split('.');G(k).ins.splice(+i,1);shut();render();return flush(1)},
 pncc(a){const [k,i]=a.split('.'),x=G(k).cl[i];if(x)askCut('wd_partners_claim_records',find('wd_partners_claim_records',x.eid,H.idOf(k)),C[k].n+'님 청구',`<p class="aw"><b>${esc(x.t)}</b> ${esc(x.d||'')}</p>`)},
 pnct(id){const r=find(TD,id);askCut(TD,r,'할 일',`<p class="aw"><b>${esc(r?.txt||'')}</b></p>`)},
 /* 보험사가 하나뿐인 의뢰는 줄을 지우고, 여럿이면 그 보험사만 뺀다 */
 rqdy(id){const q=S().rq.find(r=>String(r.id)===String(id)),r=q?.oq&&find('wd_partners_design_requests',q.oq.id);if(r&&(r.data?.companies||[]).length<2)return go1({t:'wd_partners_design_requests',base:r});rqdy0(id);return flush(1)},
 async pnbk(id){shut();toast('되돌리고 있습니다.');try{const n=await L.save.back(id);toast(`${n}건을 되돌렸습니다. 자료를 다시 읽습니다.`);await X.rda()}catch(e){toast(e.message)}},
 pnbin(){const a=L.save.bin();win('지운 기록','고객님은 언제든, 한 건씩 지운 기록은 30일 동안 되돌릴 수 있습니다',a.map(x=>`<div class="item"><b>${esc(x.label)}</b><p>${x.n>1?x.n+'건, ':''}${new Date(+new Date(x.at)+324e5).toISOString().slice(5,16).replace('-','월 ').replace('T','일 ')}에 지움</p><button class="soft" data-a="pnbk:${x.id}">되돌리기</button></div>`).join('')||'<p>지운 기록이 없습니다.</p>')},
 pnr(){shut();flush(1)},pnx(q){hold=null;shut();after();render();if(!q)toast('저장된 모습으로 되돌렸습니다. 다른 곳에서 바뀐 것까지 보시려면 다시 읽기를 눌러 주세요.')},svgo(){hold?bad(hold.e,all()):flush(1)}});
/* 이 고객님의 이음온 기록이 서버에 실제로 남았는지. 온이는 이 답을 보고서야 서류함에 넣는다 */H.kept=k=>!get()?'out':hold?'bad':!room?'none':busy||mine().some(j=>j.key===H.idOf(k)+'|cust')?'wait':'ok';
/* 고객 정보(자동차보험 예약카드)가 서버에 실제로 남았는지, 그리고 지금 바로 저장하기 */H.sent=k=>!get()?'out':hold?'bad':busy||all().some(j=>String(j.mine.customer_id??j.mine.id)===String(H.idOf(k)))?'wait':'ok';H.push=()=>flush();
/* 업무 화면이 열린 동안 이음온에만 있는 기록(내 링크, 내 문구, 메모)이 남지 않았으면 그것만 보낸다. 고객 줄이 함께 바뀌었거나 이미 막힌 것이 있으면 손대지 않고 원래 차례에 맡긴다. 아직 못 보냈으면 1 */
H.soft=()=>{if(!get()||hold)return 0;if(busy)return 1;const J=all();if(J.length&&J.every(j=>j.t===OWN&&!j.del))flush();return 0};H.redo=()=>EG.again?.();
let after=()=>{};
addEventListener('beforeunload',e=>{if(get()&&(busy||all().length))e.preventDefault()});
return {wr,svl,flush,load,nums:v=>{EG.vault(cp(v||{}));num0.clear();for(const id in v||{})num0.set(String(id),cp(v[id]))},bin:()=>L.save.bin().length,room:()=>room,pend:()=>get()&&(hold||busy)?all().map(nm).filter((x,i,a)=>a.indexOf(x)===i).join(', '):'',hook:f=>after=f}};
