/* 메가종합금융 시안용 가상 자료. 서버에 가지 않고 이 브라우저 안에만 하루 동안 둔다. 역할별로 할 수 있는 일은 mega-room-role-qa4.js 규칙과 같다 */
window.MegaFake=(()=>{'use strict';
const KEY='ieumon:mega-design-1',ROLES=['rep','guest','owner','hyungmin'],ago=m=>new Date(Date.now()-m*60000).toISOString(),b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const F=(id,name,t)=>({id,name,mime:'text/plain',base64:b64(t)});
const seed=()=>({requests:[
 {id:'d1',requester:'owner',category:'시험·보증보험',title:'예시 · 시험 접수 확인 부탁',body:'다음 달 시험 일정과 접수 마감일을 확인해 주세요.',state:'replied',created_at:ago(190),reply:'접수했습니다. 일정표를 붙였어요.',reply_file:F('d1f','예시_시험일정.txt','가상 시험 일정표')},
 {id:'d2',requester:'hyungmin',category:'인사·위촉',title:'예시 · 위촉 서류 목록 요청',body:'새로 오시는 분 위촉 서류 목록을 부탁드려요.',state:'processing',created_at:ago(130)},
 {id:'d3',requester:'owner',category:'원수사 전산·수납',title:'예시 · 전산 계정 잠김 문의',body:'전산 계정이 잠겼어요. 푸는 방법을 확인해 주세요.',state:'pending',created_at:ago(55)},
 {id:'d4',requester:'hyungmin',category:'시책·공지·양식',title:'예시 · 이달 시책표 요청',body:'이달 시책표를 보내 주세요.',state:'pending',created_at:ago(20)},
 {id:'d5',requester:'owner',category:'기타',title:'예시 · 회의실 예약',body:'금요일 회의실 예약을 부탁드려요.',state:'done',created_at:ago(1500),reply:'예약했습니다.'}],
 messages:[{id:'m1',sender:'owner',body:'시험 접수 확인 부탁드려요.',created_at:ago(188)},{id:'m2',sender:'guest',body:'네, 확인하고 바로 회신드릴게요.',created_at:ago(180)},{id:'m3',sender:'hyungmin',body:'위촉 서류도 부탁드립니다.',created_at:ago(128)},{id:'m4',sender:'guest',body:'일정표를 업무 회신에 붙였습니다.',created_at:ago(60)}]});
let mem=null;const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v?.requests&&Date.now()-v.at<864e5)return v}catch{}return mem||=seed()},keep=d=>{mem=d;d.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(d))}catch{}};
const lite=f=>f&&{id:f.id,name:f.name,mime:f.mime};
return Object.freeze({reset(){mem=null;try{localStorage.removeItem(KEY)}catch{}},for:(role,here=ROLES)=>async(action,p={})=>{
 const d=load(),can=['owner','hyungmin'].includes(role),bad=m=>{throw Error(m)},find=s=>{const r=d.requests.find(x=>x.id===p.id);if(!r)bad('업무를 찾지 못했습니다.');if(r.state!==s)bad('다른 곳에서 업무 상태가 바뀌었습니다. 새로고침해 주세요.');return r},now=new Date().toISOString();
 const mine=r=>role!=='hyungmin'||r.requester===role;
 if(action==='logout')return {ok:true};
 if(action==='download'){for(const f of [...d.requests.filter(mine).flatMap(r=>[r.file,r.reply_file]),...d.messages.map(m=>m.file)])if(f?.id===p.id)return f;bad('파일을 찾지 못했습니다.')}
 if(action==='request'){can||bad('요청은 지점장·팀장만 할 수 있습니다.');if(!d.requests.some(r=>r.id===p.id))d.requests.unshift({id:p.id,requester:role,category:p.category,title:p.title,body:p.body,state:'pending',created_at:now,...(p.file?{file:{id:p.id,...p.file}}:{})})}
 else if(action==='send'){if(!p.body&&!p.file)bad('내용을 적어 주세요.');if(!d.messages.some(m=>m.id===p.id))d.messages.push({id:p.id,sender:role,body:p.body,created_at:now,...(p.file?{file:{id:p.id,...p.file}}:{})})}
 else if(action==='accept'){role==='guest'||bad('접수는 총무님만 할 수 있습니다.');find('pending').state='processing'}
 else if(action==='reply'){role==='guest'||bad('회신은 총무님만 할 수 있습니다.');const r=find('processing');r.state='replied';r.reply=p.body;if(p.file)r.reply_file={id:p.opId,...p.file}}
 else if(action==='finish'){can||bad('완료 확인은 부탁한 분만 할 수 있습니다.');const r=find('replied');mine(r)||bad('본인이 부탁한 업무만 완료할 수 있습니다.');r.state='done'}
 /* 읽기만 할 때는 다시 적지 않는다. 적으면 함께 열어 둔 창들이 서로를 끝없이 새로 읽게 만든다 */
 if(['request','send','accept','reply','finish'].includes(action)||!d.at)keep(d);
 return {role,presence:ROLES.map(r=>({role:r,online:r===role||here.includes(r)})),manuals:[],messages:d.messages.map(m=>({...m,file:lite(m.file)})),requests:d.requests.filter(mine).map(r=>({...r,file:lite(r.file),reply_file:lite(r.reply_file)}))}}})})();
