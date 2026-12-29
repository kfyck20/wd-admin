/* node 기능 가운데 원본이 쓰는 것만 브라우저에서 흉내 낸다. 기록은 localStorage 한 칸에만 남고, 요청마다 다시 읽고 끝에 저장한다 */
import {Buffer} from 'buffer/';
import DATA from 'f18:data';
import VM from 'f18:vm';
export {Buffer};
export const process={env:{PORT:'18795',TEST_DB:'/store/f18.sqlite',...(globalThis.__F18ENV||{})}};
const KEY='ieumon:f18-r10-test',MAX=3e6,enc=new TextEncoder;
const K=(()=>{const k=[],h=[];let n=2;const fr=x=>(x-Math.floor(x))*4294967296|0;while(k.length<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break}if(p){if(h.length<8)h.push(fr(Math.sqrt(n)));k.push(fr(Math.cbrt(n)))}n++}return {k,h}})();
const sha256=m=>{const l=m.length,N=((l+8>>6)+1)*64,b=new Uint8Array(N);b.set(m);b[l]=128;const v=new DataView(b.buffer);v.setUint32(N-8,Math.floor(l/536870912));v.setUint32(N-4,l<<3);const H=K.h.slice(),w=new Int32Array(64),r=(x,n)=>x>>>n|x<<32-n;for(let o=0;o<N;o+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(o+i*4);for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=w[i-16]+(r(a,7)^r(a,18)^a>>>3)+w[i-7]+(r(c,17)^r(c,19)^c>>>10)|0}let [a,B,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){const t=h+(r(e,6)^r(e,11)^r(e,25))+(e&f^~e&g)+K.k[i]+w[i]|0,u=(r(a,2)^r(a,13)^r(a,22))+(a&B^a&c^B&c)|0;h=g;g=f;f=e;e=d+t|0;d=c;c=B;B=a;a=t+u|0}[a,B,c,d,e,f,g,h].forEach((x,i)=>H[i]=H[i]+x|0)}return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')};
export const createHash=()=>{let d=new Uint8Array;return {update(x){const n=typeof x==='string'?enc.encode(x):x;if(d.length){const t=new Uint8Array(d.length+n.length);t.set(d);t.set(n,d.length);d=t}else d=n;return this},digest:()=>sha256(d)}};
export const randomBytes=n=>Buffer.from(crypto.getRandomValues(new Uint8Array(n)));
export const randomUUID=()=>crypto.randomUUID();
/* 경로와 파일. /app은 원본 묶음(읽기만), /store는 저장, 나머지는 쓰고 버리는 자리 */
const norm=p=>{if(p instanceof URL)p=decodeURIComponent(p.pathname);const o=[];for(const s of String(p).split('/'))if(s==='..')o.pop();else if(s&&s!=='.')o.push(s);return '/'+o.join('/')};
export const join=(...a)=>norm(a.join('/')),dirname=p=>norm(p).replace(/\/[^/]*$/,'')||'/',resolve=(...a)=>norm(a.reduce((x,y)=>y.startsWith('/')?y:x+'/'+y,'')),tmpdir=()=>'/tmp',fileURLToPath=u=>decodeURIComponent(new URL(u).pathname);
export const F=new Map(Object.entries(DATA.files).map(([k,v])=>['/app/'+k,Buffer.from(v,'base64')])),fds=new Map;let fdn=3;
export const existsSync=p=>{p=norm(p);return F.has(p)||[...F.keys()].some(k=>k.startsWith(p+'/'))},mkdirSync=()=>{},fsyncSync=()=>{},closeSync=d=>{fds.delete(d)};
export const openSync=p=>{fds.set(++fdn,norm(p));F.set(norm(p),Buffer.alloc(0));return fdn};
export const writeFileSync=(p,d)=>{F.set(typeof p==='number'?fds.get(p):norm(p),typeof d==='string'?Buffer.from(d):d)};
export const readFileSync=(p,o)=>{p=norm(p);if(!F.has(p))throw Error('파일 없음');const v=F.get(p);return o?v.toString('utf8'):v};
export const renameSync=(a,b)=>{a=norm(a);F.set(norm(b),F.get(a));F.delete(a)},unlinkSync=p=>{F.delete(norm(p))},rmSync=p=>{p=norm(p);for(const k of [...F.keys()])if(k===p||k.startsWith(p+'/'))F.delete(k)};
export const mkdtempSync=p=>p+randomBytes(6).toString('hex');
export const cpSync=(a,b)=>{a=norm(a);b=norm(b);for(const [k,v] of [...F])if(k.startsWith(a+'/'))F.set(b+k.slice(a.length),v)};
/* 판독기(파이썬)는 브라우저에서 못 돈다. 만들 때 원본 판독기로 미리 읽어 둔 가상 가입설계서만 답하고, 그 밖의 파일은 읽은 척하지 않는다 */
const NOTREADY='이 화면은 준비된 가상 가입설계서만 자동으로 읽어요. 다른 PDF의 자동 판독은 아직 연결 전이에요.';
export const spawnSync=(cmd,args,o={})=>{const s=args[0].split('/').pop();
 if(s==='proposal_pdf.py'){const x=DATA.parsed[sha256(readFileSync(args[1]))];if(!x)throw Error(NOTREADY);return {status:0,stdout:JSON.stringify(x)}}
 if(s==='preview_page.py'){const h=sha256(o.input);if(!DATA.parsed[h])throw Error(NOTREADY.replace('자동으로 읽어요','원문 그림이 있어요').replace('자동 판독은','원문 보기는'));return {status:0,stdout:Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),Buffer.from('page:'+h.slice(0,16)+'-'+args[1])])}}
 throw Error('없는 실행 파일')};
export const runInNewContext=(code,ctx)=>{const f=VM[sha256(enc.encode(code))];if(!f)throw Error('원본 규칙이 달라졌습니다');return f(ctx)};
/* sqlite: 원본이 쓰는 문장만 */
const S={records:new Map,pdfs:new Map,config:new Map},copy=()=>Object.fromEntries(Object.keys(S).map(k=>[k,new Map(S[k])]));let undo=null;
const uniq=(t,k,v)=>{if(S[t].has(k))throw Error('UNIQUE constraint failed: '+t);S[t].set(k,v)},rk=(t,k)=>t+'\u0000'+k;
export class DatabaseSync{exec(q){if(/^BEGIN/.test(q)){if(undo)throw Error('이미 저장 중');undo=copy()}else if(q==='COMMIT')undo=null;else if(q==='ROLLBACK'){Object.assign(S,undo);undo=null}else if(!/^CREATE TABLE IF NOT EXISTS/.test(q))throw Error('모르는 문장')}
 prepare(q){const go={
  'SELECT data FROM records WHERE tbl=?':{all:t=>[...S.records].filter(([k])=>k.startsWith(rk(t,''))).sort(([a],[b])=>a<b?-1:1).map(([,data])=>({data}))},
  'SELECT data FROM records WHERE tbl=? AND key=?':{get:(t,k)=>{const data=S.records.get(rk(t,k));return data===undefined?undefined:{data}}},
  'INSERT INTO records VALUES(?,?,?)':{run:(t,k,d)=>uniq('records',rk(t,k),d)},
  'UPDATE records SET data=? WHERE tbl=? AND key=?':{run:(d,t,k)=>{if(S.records.has(rk(t,k)))S.records.set(rk(t,k),d)}},
  'SELECT value FROM config WHERE key=?':{get:k=>S.config.has(k)?{value:S.config.get(k)}:undefined},
  'INSERT INTO config VALUES(?,?)':{run:(k,v)=>uniq('config',k,v)},
  'INSERT INTO pdfs VALUES(?,?)':{run:(k,b)=>uniq('pdfs',k,Buffer.from(b))},
  'SELECT bytes FROM pdfs WHERE id=?':{get:k=>S.pdfs.has(k)?{bytes:S.pdfs.get(k)}:undefined}}[q];if(!go)throw Error('모르는 문장: '+q);return go}}
/* 준비된 가상 PDF는 내용 대신 지문만 적어 저장 자리를 아낀다 */
const lib=new Map,put=b=>{const h=sha256(b);if(DATA.parsed[h]){lib.set(h,b);return '#'+h}return Buffer.from(b).toString('base64')};
let seen;const read=async()=>{const v=localStorage.getItem(KEY);if(v===seen)return;S.records=new Map;S.pdfs=new Map;S.config=new Map;for(const k of [...F.keys()])if(k.startsWith('/store/'))F.delete(k);if(v){const x=JSON.parse(v);for(const [k,d] of x.r)S.records.set(k,d);for(const [k,d] of x.c)S.config.set(k,d);for(const [k,d] of x.p){if(d[0]==='#'&&!lib.has(d.slice(1)))lib.set(d.slice(1),await pdf(d.slice(1)));S.pdfs.set(k,d[0]==='#'?lib.get(d.slice(1)):Buffer.from(d,'base64'))}for(const [k,d] of x.f)F.set(k,Buffer.from(d))}seen=v};
const pdf=async h=>{const n=DATA.parsed[h]&&DATA.names[h],b=globalThis.__F18PDF?__F18PDF(n):await(await fetch('pdf/'+n)).arrayBuffer();if(sha256(new Uint8Array(b))!==h)throw Error('준비된 가상 PDF가 달라졌습니다');return Buffer.from(b)};
const write=()=>{const v=JSON.stringify({r:[...S.records],c:[...S.config],p:[...S.pdfs].map(([k,b])=>[k,put(b)]),f:[...F].filter(([k])=>k.startsWith('/store/')).map(([k,b])=>[k,b.toString('utf8')])});if(v===seen)return;if(v.length>MAX)throw Error('가상 기록이 가득 찼어요. 맨 위의 가상 기록 비우기를 눌러 주세요.');localStorage.setItem(KEY,v);seen=v};
/* http: 원본 서버의 처리 함수를 그대로 부른다 */
let H,ready;export default {createServer:h=>{H=h;return {listen(p,a,f){}}}};
let line=Promise.resolve();
export const boot=start=>{ready=read().then(()=>{start();write()})};
export const call=(path,o={})=>line=line.catch(()=>{}).then(async()=>{await ready;await read();const host='127.0.0.1:'+process.env.PORT,h={host};for(const [k,v] of new Headers(o.headers))h[k]=v;if(o.host)h.host=o.host;
 let code,head,data;const req={method:o.method||'GET',url:path,headers:h,async*[Symbol.asyncIterator](){if(o.body)yield String(o.body)}},res={writeHead(c,x){code=c;head=x},end(d){data=d}};
 await H(req,res);try{write()}catch(e){seen=undefined;await read();code=507;head={'Content-Type':'application/json'};data=JSON.stringify({error:e.name==='QuotaExceededError'?'이 브라우저의 저장 자리가 부족해요.':e.message})}
 if(head['Content-Type']==='image/png'){const t=Buffer.from(data).subarray(8).toString();if(t.startsWith('page:'))return globalThis.__F18PAGE?new Response(__F18PAGE(t.slice(5)),{status:200,headers:head}):fetch('pages/'+t.slice(5)+'.webp')}
 return new Response(data,{status:code,headers:head})});
export const keyOf=k=>S.config.get(k);
export const wipe=()=>{localStorage.removeItem(KEY)};
export const snap=()=>localStorage.getItem(KEY);
export const samples=DATA.samples;
