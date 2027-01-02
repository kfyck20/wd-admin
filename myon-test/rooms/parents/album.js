// 마루의 큰 사진틀: 사진과 한마디. 사진은 이 기기의 사진첩(house-store.js의 MyonLiving)에만 있고 밖으로 보내지 않는다.
// 사진 고르기와 캡처 다듬기는 거실 사진 액자(photo-frame.js)를 그대로 쓰고, 보여 주는 일만 여기서 한다.
window.ParentsAlbum=(()=>{'use strict';const H=window.ParentsHouse,L=window.MyonLiving,hide=document.createElement('div');hide.innerHTML='<button class="st-hit photo9"><span class="st-tag"></span></button>';
const ART='../',SAMPLE=[['13/mina47/live/garden.webp','엄마, 장미가 벌써 이만큼 피었어요.','큰딸'],['merge-review/home-art/v12/terrace-pc.webp','여기 바다가 참 예뻐요. 다음에는 같이 와요.','작은딸'],['merge-review/minju/live/porch.webp','집 앞에 꽃나무 심었어요. 보러 오세요.','아들']];
let items=[],done=null,fail=null,whole=null;const clean=r=>({id:r.id,note:r.note||'',from:H.was(r.from||''),time:r.time||r.wall||0,url:URL.createObjectURL(r.file),row:r});
async function load(){if(H.demo){items=SAMPLE.map(([u,note,from],i)=>({id:'s'+i,note,from,time:3-i,url:ART+u}));return items}const l=(await L.list()).filter(r=>r.file);items.forEach(i=>URL.revokeObjectURL(i.url));items=l.map(clean).sort((a,b)=>b.time-a.time);return items}
// photo-frame.js가 사진을 다듬어 keep으로 넘긴다. 그때 시각을 붙인다
const keep=L.keep;L.keep=r=>keep({...r,time:r.time||Date.now()});
const shim={world:()=>hide,name(){},hop(){},chime(){},wave(){},close(){},say:t=>{if(/걸었/.test(t)){whole=null;window.MyonPhoto.at()[5](hide.firstChild,shim);done?.()}else if(!/기억나/.test(t))fail?.()},open:(_,h,b)=>{whole=b.find(x=>x[0]==='자르지 않고 걸기')?.[1]||null}};
window.MyonPhoto.paint(shim);
// 새 사진을 고를 때는 빈 액자를 누르는 것과 같다
const pick=(ok,no)=>{done=ok;fail=no;document.querySelector('#photo9-file').click()};
const edit=async(id,o)=>{const i=items.find(x=>x.id===id);if(!i||H.demo)return;await keep({...i.row,...o});await load()},drop=async id=>{const i=items.find(x=>x.id===id),r=i.row;await L.drop(id);await load();return async()=>{await keep(r);await load()}};
return {load,pick,edit,drop,get items(){return items},get whole(){return whole}}})();
