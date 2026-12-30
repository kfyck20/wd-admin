(()=>{
const guest=()=>/^#(mina|minju|mill)/.test(location.hash);
if(guest())return;
try{window.MYON30Session.setItem('village62','yes')}catch{}
let handle,rows=[],note='기기 연결 전 · Google Drive 동기화 폴더에서 ONI-62-TEST.txt를 선택하세요.',busy=false,refresh=null;
const db=new Promise(resolve=>{try{const r=window.MYON30DB.open('oni62',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null)}catch{resolve(null)}});
async function fileDB(op,h){const d=await db;if(!d)return null;return new Promise(resolve=>{const s=d.transaction('files','readwrite').objectStore('files');const r=op==='get'?s.get('oni'):op==='put'?s.put(h,'oni'):s.delete('oni');r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null)})}
function parse62(str){
if(!/^ONI-62-TEST\r?\n/.test(str))throw Error();
const list=str.replace(/\r/g,'').split(/\n(?=20\d\d-\d\d-\d\d[^\n]*\|)/).slice(1).map(s=>s.trim()).filter(s=>s.length<1500);
if(!list.length)throw Error();return [...new Set(list)].slice(0,100)}
async function sync(ask=false){
if(busy||guest()||!handle)return;
busy=true;
try{if(handle.queryPermission&&await handle[ask?'requestPermission':'queryPermission']({mode:'read'})!=='granted')throw Error();
const f=await handle.getFile();if(f.name!=='ONI-62-TEST.txt'||f.size>600000)throw Error();
const next=parse62(await f.text());rows=next;note='기기 파일 읽음 · '+new Date().toLocaleString('ko-KR')+' · 최근 기록 '+rows[0].split('\n')[0]+' · Drive 최신 여부는 원본에서 확인하세요.'}
catch{rows=[];note='파일을 읽지 못했어요. Drive 동기화와 파일 선택 권한을 확인해 주세요.'}
finally{busy=false;if(!guest())refresh?.()}}
window.memory62={get rows(){return rows},panel(w,q,run,b,action){
const redraw=()=>{if(b.open&&b.isConnected)run(w,q,true)};refresh=redraw;
const p=w.document.createElement('p');p.textContent=note;b.append(p);
action(handle?'다시 읽기':'기억장 연결',null,async()=>{
if(handle)return sync(true);
try{if(!window.showOpenFilePicker){note='이 브라우저는 자동 읽기를 지원하지 않아요. 아래 직접 붙여넣기를 이용하세요.';return redraw()}
const [f]=await window.showOpenFilePicker({multiple:false,types:[{description:'온이 기억장',accept:{'text/plain':['.txt']}}]});
if(f.name!=='ONI-62-TEST.txt'){note='ONI-62-TEST.txt만 선택해 주세요.';return redraw()}
handle=f;await sync();if(rows.length)await fileDB('put',f)
}catch(e){if(e.name!=='AbortError'){note='파일 선택을 열 수 없어요. PC 크롬에서 연결해 주세요.';redraw()}}});
if(handle)action('연결 해제',null,async()=>{if(busy)return;handle=null;rows=[];await fileDB('delete');note='기기 연결 해제됨';redraw()})
}};
fileDB('get').then(f=>{if(f&&!handle){handle=f;sync()}});
window.addEventListener('focus',()=>sync());setInterval(()=>{if(!document.hidden)sync()},300000)
})();
