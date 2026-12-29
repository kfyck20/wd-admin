"use strict";
/* F31-FIELD01 ⑤ 사진 준비 화면. 사진은 이 화면 메모리에만 있고 저장하거나 보내지 않는다. 남는 것은 준비 여부, 촬영일, 크기, 파일 지문뿐이다 */
(()=>{
const F=F31Photo,P=$("photo-panel"),ROOT=$("f31"),PKEY="wdwave-ieumon-f31-photo-test-v1",MODES=["renew","compare","links","workflow"],esc=escape;
let key=sample[0].key,limit=10,store={},work={};/* work[slot]={src,res,bytes,url,sha,legible,say} */
try{const x=JSON.parse(localStorage.getItem(PKEY)||"null");if(x?.version===1&&x.records&&typeof x.records==="object")store=x.records}catch{}
const rec=k=>store[k]||{},hex=async b=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",b))].map(x=>x.toString(16).padStart(2,"0")).join("");
const ready=k=>F.SLOTS.filter(([s])=>rec(k)[s]?.done).length;
function put(slot,v){const next={...store,[key]:{...rec(key)}};if(v)next[key][slot]=v;else delete next[key][slot];try{localStorage.setItem(PKEY,JSON.stringify({version:1,records:next}));store=next;return true}catch{return false}}
const drop=s=>{if(work[s]?.url)URL.revokeObjectURL(work[s].url);delete work[s]};
const on=()=>ROOT.classList.contains("photo-on");
const press=()=>{for(const m of MODES)$("mode-"+m).setAttribute("aria-pressed",String(!on()&&!$(m+"-panel").hidden));$("mode-photo").setAttribute("aria-pressed",String(on()))};
/* 다른 화면을 닫지 않고 가리기만 한다. 적던 내용이 그대로 남는다 */
function open(k){if(k&&sample.some(c=>c.key===k)&&k!==key){Object.keys(work).forEach(drop);key=k}ROOT.classList.add("photo-on");P.hidden=false;press();draw();P.scrollIntoView({block:"start",behavior:"instant"})}
$("mode-photo").onclick=()=>open(window.F31Now?.key?.());
for(const m of [...MODES.map(m=>"mode-"+m),"go-compare"])$(m).addEventListener("click",()=>{ROOT.classList.remove("photo-on");P.hidden=true;setTimeout(press)});
const ago=t=>{const d=F31Effect.validDate(t.slice(0,10))?Math.round((Date.parse(todayKST())-Date.parse(t.slice(0,10)))/dayms):null;return d===null?"":d<0?"촬영일이 오늘보다 뒤예요. 휴대폰 날짜를 확인해 주세요.":d===0?"오늘 찍은 사진이에요.":d+"일 전에 찍은 사진이에요. 지난 사진을 써도 되는지는 보험사 안내를 확인해 주세요."};
function slotHTML([s,name,how]){const w=work[s],r=rec(key)[s];let body="";
 if(w?.busy)body='<p class="ph-say" role="status">사진을 확인하고 있어요…</p>';
 else if(w?.stop)body='<p class="ph-say ph-bad" role="alert">'+esc(w.stop)+'</p>';
 else if(w?.url)body='<div class="ph-view"><img src="'+w.url+'" alt="'+name+' 결과 사진"><div><p class="ph-say '+(w.first.verdict==="ok"?"ph-good":"ph-fix")+'">'+esc(w.first.why)+'</p>'+(w.changed?'<p class="ph-say ph-good">진짜 JPEG로 바꾸고 다시 열어 확인했어요. 아래 단추로 받아 쓰세요.</p>':'')+'<p class="ph-facts">'+(w.changed?esc(F.NAMES[w.first.real])+" "+F.size(w.first.bytes)+" → JPEG "+F.size(w.bytes.length):"JPEG "+F.size(w.bytes.length))+" · "+w.w+"×"+w.h+'</p><p class="ph-facts">'+(w.first.taken?"촬영 "+esc(w.first.taken)+" · "+esc(ago(w.first.taken)):"사진에 촬영일 정보가 없어요. 언제 찍었는지 직접 확인해 주세요.")+(w.changed&&w.first.taken?" 바꾼 파일에는 촬영일 정보가 남지 않으니 원본도 지우지 마세요.":"")+'</p>'+w.hints.map(h=>'<p class="ph-say ph-fix">'+esc(h)+'</p>').join("")+'<label class="ph-ck"><input type="checkbox" data-legible="'+s+'" '+(w.legible?"checked":"")+'> 글자와 숫자가 또렷하게 보여요</label><button type="button" class="f31-primary" data-down="'+s+'" '+(w.legible?"":"disabled")+'>JPG로 내려받기</button><p class="ph-facts">파일 이름은 '+esc(F.fileName(s,todayKST()))+'</p></div></div>';
 else if(r?.done)body='<p class="ph-say ph-good">준비됨 · '+esc(r.at)+' · JPEG '+F.size(r.bytes)+'</p><p class="ph-facts">파일은 '+esc(F.fileName(s,r.day))+' 이름으로 내려받은 곳에 있어요. 사진 자체는 여기에 저장하지 않아요.</p>';
 else body='<p class="ph-facts">'+esc(how)+'</p>';
 const again=r?.done||w?.done;
 return '<section class="f31-card ph-slot" data-slot="'+s+'"><h2>'+name+(r?.done?' <span class="ph-ok">준비됨</span>':'')+'</h2>'+body+'<div class="ph-btns"><label class="ph-pick" tabindex="0">'+(w?.url||r?.done?"다른 사진 고르기":"사진 찍기 또는 고르기")+'<input type="file" accept="image/*,.heic,.heif" data-file="'+s+'"></label>'+(again?'<label class="ph-pick ph-line" tabindex="0">내려받은 파일 다시 확인<input type="file" accept="image/*" data-back="'+s+'"></label>':'')+'</div>'+(w?.say?'<p class="ph-say '+(w.sayBad?"ph-bad":"ph-good")+'" role="status">'+esc(w.say)+'</p>':'')+'</section>'}
function draw(){const c=sample.find(x=>x.key===key),d=days(c),n=ready(key);
 P.innerHTML='<div class="f31-oni"><div class="f31-oni-mark" aria-hidden="true">온</div><div><b>'+(n===3?"사진 3장이 다 준비됐어요. 보험사 화면에 올리시면 돼요.":"사진 "+n+"/3장 준비됐어요."+(d!==null&&d>=0&&d<=7?" 만기가 "+(d?d+"일":"오늘")+" 남아 사진부터 챙겨 주세요.":""))+'</b><p>사진은 이 화면에서만 바꾸고, 서버로 보내거나 저장하지 않아요.</p></div></div><section class="f31-card ph-top"><label>계약<select id="ph-contract">'+sample.map(x=>'<option value="'+esc(x.key)+'" '+(x.key===key?"selected":"")+'>'+esc(x.customer+" · "+x.vehicle)+'</option>').join("")+'</select></label><label>한 장 크기 기준<select id="ph-limit">'+[10,5,3].map(v=>'<option value="'+v+'" '+(v===limit?"selected":"")+'>'+v+'MB 이하</option>').join("")+'</select></label><p class="ph-facts">보험사별 공식 기준은 아직 확인하지 못했어요. 보험사 첨부 화면에 적힌 크기를 골라 주세요. 형식은 모두 JPEG로 맞춰 드려요.</p></section><div class="ph-grid">'+F.SLOTS.map(slotHTML).join("")+'</div>'}
const paint=async blob=>{let im;try{im=await createImageBitmap(blob,{imageOrientation:"from-image"})}catch{im=await new Promise((y,n)=>{const i=new Image,u=URL.createObjectURL(blob);i.onload=()=>{URL.revokeObjectURL(u);y(i)};i.onerror=()=>{URL.revokeObjectURL(u);n(Error("decode"))};i.src=u})}return {im,w:im.width||im.naturalWidth,h:im.height||im.naturalHeight}};
const canvas=(im,w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,w,h);g.imageSmoothingQuality="high";g.drawImage(im,0,0,w,h);return c};
async function toJpeg({im,w,h},max){let k=Math.min(1,4000/Math.max(w,h)),q=.92;for(let i=0;i<9;i++){const c=canvas(im,Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))),b=await new Promise(r=>c.toBlob(r,"image/jpeg",q));c.width=c.height=0;if(!b)throw Error("encode");if(b.size<=max)return new Uint8Array(await b.arrayBuffer());if(q>.8)q-=.06;else k*=.8}throw Error("size")}
async function take(s,file){drop(s);const mine=work[s]={busy:true};draw();const max=limit*1048576,k0=key;const live=()=>work[s]===mine&&key===k0;
 try{const src=new Uint8Array(await file.arrayBuffer()),first={...F.check(file.name,src,max),bytes:src.length};if(!live())return;
  if(first.verdict==="stop"){work[s]={stop:first.why};return draw()}
  let pic;try{pic=await paint(new Blob([src],{type:"image/"+(first.real==="jpeg"?"jpeg":first.real)}))}catch{work[s]={stop:first.real==="heic"?"이 기기에서는 아이폰 HEIC 사진을 열 수 없어요. 아이폰에서 이 화면을 열어 고르거나, 아이폰 설정 > 카메라 > 포맷에서 ‘높은 호환성’을 고른 뒤 다시 찍어 주세요.":"사진을 열 수 없어요. 파일이 깨졌을 수 있으니 다시 받거나 다시 찍어 주세요."};return live()||work[s].stop?draw():0}
  let bytes=src,changed=false;if(first.verdict==="convert"){bytes=await toJpeg(pic,max);changed=true}
  /* 만든 결과를 처음부터 다시 검사하고 다시 열어 본다 */
  const last=F.check("x.jpg",bytes,max);if(last.verdict!=="ok")throw Error("verify");const blob=new Blob([bytes],{type:"image/jpeg"}),again=await paint(blob);
  const t=640/Math.max(again.w,again.h,640),qw=Math.max(3,Math.round(again.w*t)),qh=Math.max(3,Math.round(again.h*t)),cv=canvas(again.im,qw,qh),hint=F.hints(F.quality(cv.getContext("2d").getImageData(0,0,qw,qh).data,qw,qh),pic.w,pic.h);
  const sha=await hex(bytes);if(!live())return;work[s]={first,bytes,changed,w:again.w,h:again.h,hints:hint,sha,url:URL.createObjectURL(blob),legible:false};draw();
 }catch(e){if(live()){work[s]={stop:e.message==="size"?"기준 크기보다 작게 줄이지 못했어요. 크기 기준을 확인해 주세요.":"JPEG로 바꾸지 못했어요. 사진을 다시 골라 주세요."};draw()}}}
function down(s){const w=work[s];if(!w?.url||!w.legible)return;const day=todayKST(),a=document.createElement("a");a.href=w.url;a.download=F.fileName(s,day);document.body.append(a);a.click();a.remove();
 const at=new Intl.DateTimeFormat("ko-KR",{timeZone:"Asia/Seoul",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date());
 const ok=put(s,{done:true,at,day,bytes:w.bytes.length,taken:w.first.taken,from:w.first.real,sha:w.sha});w.done=ok;w.sayBad=!ok;w.say=ok?"내려받았어요. 받은 파일이 잘 열리는지 ‘내려받은 파일 다시 확인’으로 한 번 더 보시면 안전해요.":"내려받기는 했지만 준비 상태를 저장하지 못했어요.";draw()}
async function back(s,file){const w=work[s]||(work[s]={}),r=rec(key)[s];try{const b=new Uint8Array(await file.arrayBuffer()),c=F.check(file.name,b,limit*1048576);let opens=true;try{await paint(new Blob([b]))}catch{opens=false}
  const same=r&&await hex(b)===r.sha;w.sayBad=!opens||c.verdict!=="ok";w.say=!opens?"받은 파일이 열리지 않아요. 다시 내려받아 주세요.":c.verdict!=="ok"?"받은 파일을 보니, "+c.why:same?"방금 만든 파일과 똑같고 잘 열려요. 이 파일을 보험사 화면에 올리시면 돼요.":"JPEG가 맞고 잘 열리지만, 여기서 만든 파일과는 다른 사진이에요. 맞는 사진인지 확인해 주세요."}catch{w.sayBad=true;w.say="파일을 읽지 못했어요. 다시 골라 주세요."}draw()}
P.addEventListener("change",e=>{const t=e.target,f=t.files?.[0];if(t.id==="ph-contract"){Object.keys(work).forEach(drop);key=t.value;draw()}else if(t.id==="ph-limit"){limit=+t.value;Object.keys(work).forEach(drop);draw()}else if(t.dataset.file&&f)take(t.dataset.file,f);else if(t.dataset.back&&f)back(t.dataset.back,f);else if(t.dataset.legible){work[t.dataset.legible].legible=t.checked;draw()}});
P.addEventListener("click",e=>{const b=e.target.closest("[data-down]");if(b)down(b.dataset.down)});
P.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("ph-pick")){e.preventDefault();e.target.querySelector("input").click()}});
window.F31PhotoView={open,ready,key:()=>key,on};
})();
