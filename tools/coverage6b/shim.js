/* node 기능 가운데 원본이 쓰는 것만 브라우저에서 흉내 낸다. 저장은 비교 기록 한 파일만 localStorage에 남는다 */
const KEY='ieumon:n04-6b-test',SAVE='/store/',MAX=25e5,enc=new TextEncoder,dec=new TextDecoder;
class Buf extends Uint8Array{toString(){return dec.decode(this)}static isBuffer(x){return x instanceof Buf}}
const u8=x=>x instanceof Uint8Array?x:enc.encode(String(x));
const K=(()=>{const k=[],h=[];let n=2;const fr=x=>(x-Math.floor(x))*4294967296|0;while(k.length<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break}if(p){if(h.length<8)h.push(fr(Math.sqrt(n)));k.push(fr(Math.cbrt(n)))}n++}return {k,h}})();
const sha256=m=>{const l=m.length,N=((l+8>>6)+1)*64,b=new Uint8Array(N);b.set(m);b[l]=128;const v=new DataView(b.buffer);v.setUint32(N-8,Math.floor(l/536870912));v.setUint32(N-4,l<<3);const H=K.h.slice(),w=new Int32Array(64),r=(x,n)=>x>>>n|x<<32-n;for(let o=0;o<N;o+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(o+i*4);for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=w[i-16]+(r(a,7)^r(a,18)^a>>>3)+w[i-7]+(r(c,17)^r(c,19)^c>>>10)|0}let [a,B,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){const t=h+(r(e,6)^r(e,11)^r(e,25))+(e&f^~e&g)+K.k[i]+w[i]|0,u=(r(a,2)^r(a,13)^r(a,22))+(a&B^a&c^B&c)|0;h=g;g=f;f=e;e=d+t|0;d=c;c=B;B=a;a=t+u|0}[a,B,c,d,e,f,g,h].forEach((x,i)=>H[i]=H[i]+x|0)}return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')};
const norm=p=>{const o=[];for(const s of String(p).split('/'))if(s==='..')o.pop();else if(s&&s!=='.')o.push(s);return '/'+o.join('/')};
const path={join:(...a)=>norm(a.join('/')),resolve:(...a)=>norm(a.reduce((x,y)=>y.startsWith('/')?y:x+'/'+y,'')),dirname:p=>norm(p).replace(/\/[^/]*$/,'')||'/'};
const F=new Map(Object.entries(FILES).map(([k,v])=>[k,v.b?Buf.from(atob(v.b),c=>c.charCodeAt(0)):v])),fds=new Map;let fdn=3;
const main=SAVE+'oni-store.json';try{const v=localStorage.getItem(KEY);if(v){const x=JSON.parse(v);F.set(x.f,x.d)}}catch{}
const keep=p=>{if(!p.startsWith(SAVE)||p.startsWith(SAVE+'base-test'))return;const s=JSON.stringify({f:p,d:JSON.stringify(JSON.parse(F.get(p)))});if(s.length>MAX)throw Error('가상 비교 기록이 가득 찼어요. 저장된 비교에서 기록을 비워 주세요.');localStorage.setItem(KEY,s)};
const has=p=>{p=norm(p);return F.has(p)||[...F.keys()].some(k=>k.startsWith(p+'/'))};
const node={fs:{existsSync:has,mkdirSync(){},fsyncSync(){},closeSync(d){fds.delete(d)},openSync(p){fds.set(++fdn,norm(p));F.set(norm(p),'');return fdn},
 readFileSync(p,o){p=norm(p);if(!F.has(p))throw Error('파일 없음');const v=F.get(p);return o?typeof v==='string'?v:dec.decode(v):v},
 writeFileSync(p,d){F.set(typeof p==='number'?fds.get(p):norm(p),String(d))},
 renameSync(a,b){a=norm(a);b=norm(b);const old=F.get(b);F.set(b,F.get(a));F.delete(a);try{keep(b)}catch(e){old===undefined?F.delete(b):F.set(b,old);throw e.name==='QuotaExceededError'?Error('이 브라우저의 저장 자리가 부족합니다.'):e}},
 unlinkSync(p){F.delete(norm(p))},rmSync(p){p=norm(p);for(const k of [...F.keys()])if(k===p||k.startsWith(p+'/'))F.delete(k)},cpSync(a,b){a=norm(a);b=norm(b);for(const [k,v] of [...F])if(k.startsWith(a+'/'))F.set(b+k.slice(a.length),v)}},
 path,crypto:{createHash:()=>{let d='';return {update(x){d=u8(x);return this},digest:()=>sha256(d)}},randomUUID:()=>crypto.randomUUID()}};
const C={},load=k=>{if(C[k])return C[k].exports;const m=C[k]={exports:{}},d='/'+k.replace(/[^/]*$/,'');MODS[k](m,m.exports,n=>n[0]==='.'?load(path.join(d,n).slice(1)):node[n.replace('node:','')],norm(d),Buf);return m.exports};
/* 원본 server.cjs의 다섯 길과 같다. 다른 고객의 기록은 원본 OniDesk가 막는다 */
let desk;const open=()=>desk||=new(load('oni.cjs').OniDesk)(SAVE,load('fixtures/f18-refs.json'));
/* 4차 날짜별 이력(N03)을 읽기만 한다. 등록과 확정은 열지 않는다 */
const HX=d=>d.base.desk?.history||d.base.history||d.base.old?.history;
window.N04=Object.freeze({KEY,sha256:s=>sha256(u8(s)),async api(p,x){const u=new URL(p,'https://n04.invalid/'),c=u.searchParams.get('customer'),i=u.searchParams.get('id'),r=u.pathname.slice(1),d=open();
 const v=x?r==='run'?d.run(x.customerId,x):r==='draft'?d.draft(x.customerId,x.runId,x.kind,x):null:r==='context'?d.context(c):r==='list'?d.list(c):r==='run'?d.get(c,i):r==='draft'?d.readDraft(c,i):r==='dates'?HX(d).list(c):r==='dates-compare'?HX(d).compare(c,u.searchParams.get('a'),u.searchParams.get('b')):null;if(!v)throw Error('없는 경로');return JSON.parse(JSON.stringify(v))}});
