// 부모님 집의 기록. 이 기기에만 남고 밖으로 보내지 않는다. 집마다(?house=) 따로 담아 친정과 시댁이 섞이지 않는다.
// 진료 기록의 모양은 건강생활센터와 같다(person, place, date, time, phone, ride, bring). 함께 가는 분은 with.
window.ParentsHouse=(()=>{'use strict';
const q=new URLSearchParams(location.search),house=/^[a-z0-9]{1,12}$/.test(q.get('house')||'')?q.get('house'):'one',grand=q.get('who')==='grand',demo=q.has('example'),key='myon-test50-parents-'+house+'-v1',S=window.MYON30Storage;
const PLATE={one:'부모님 집',mine:'친정 부모님 집',his:'시부모님 집'},blank=()=>({plate:'',grandPlate:'',home:'',taxi:'',people:[],clinic:[],asks:[],big:false,voice:true,seen:0});
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
let data=blank(),broken=false;
if(demo)Object.assign(data,{home:'마이온시 해안로 12, 101동 302호',people:[{id:'a',name:'큰딸',phone:'예시'},{id:'b',name:'작은딸',phone:'예시'},{id:'c',name:'아들',phone:'예시'}],clinic:[{id:'v',person:'챙길 사람',place:'바다안과',date:today(),time:'15:00',phone:'예시',ride:'동행 준비',with:'큰딸'}],asks:[{id:'q',text:'안약은 하루에 몇 번 넣나요?'},{id:'r',text:'다음에는 언제 오면 되나요?'}]});
else try{const p=JSON.parse(S.getItem(key)||'null');if(p)for(const k of Object.keys(data))if(typeof p[k]===typeof data[k]&&Array.isArray(p[k])===Array.isArray(data[k]))data[k]=p[k]}catch{broken=true}
// 저장하지 못하면 화면의 값도 바꾸지 않는다
function save(patch){const next={...data,...patch};if(!demo){if(broken)return false;try{S.setItem(key,JSON.stringify(next))}catch{return false}}data=next;return true}
// 건강생활센터에 "챙길 사람"으로 적어 둔 앞으로의 진료(같은 기기일 때만 보인다)
function fromHealth(){if(demo)return [];try{const s=JSON.parse(S.getItem('myon-test25-example-health-v1')||'null');return (s?.clinic||[]).filter(r=>r.person==='챙길 사람'&&r.date>=today()&&!data.clinic.some(c=>c.place===r.place&&c.date===r.date))}catch{return []}}
// 거실 사진 액자(photo-frame.js)가 쓰는 사진첩. 집마다 따로 둔다
const db=()=>new Promise((ok,no)=>{const r=window.MYON30DB.open('parents-'+house,1);r.onupgradeneeded=()=>r.result.createObjectStore('album',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const run=async(mode,f)=>{const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction('album',mode),r=f(t.objectStore('album'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
window.MyonLiving={list:()=>run('readonly',s=>s.getAll()),keep:r=>run('readwrite',s=>s.put(r)),drop:id=>run('readwrite',s=>s.delete(id))};
return {house,grand,demo,today,save,fromHealth,get d(){return data},get broken(){return broken},plate:()=>grand?data.grandPlate||'할머니 집':data.plate||PLATE[house]||'부모님 집'}})();
