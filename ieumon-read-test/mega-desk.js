/* 총무님 화면의 원수사 자리(대표님 2027-01-02 "고은희에게는 최윤경 아이디비번 … 관리함께하도록 해주고"). 화면은 이음온의 room/tel.js를 그대로 쓴다.
   - 실제로는 창구(ieumon-desk) 하나로만 들어온다. 대표님이 허락하신 Google 계정이 아니면 이 자리는 나오지 않는다
   - 입장 표는 이 화면의 기억에만 둔다. 새로고침하거나 로그아웃하면 사라진다. 비밀번호는 기기에 남기지 않는다
   - 연습으로 들어오면 가상 자료만 보인다 */
window.MegaDesk=(()=>{'use strict';
const H='https://tiwgzmmizmkbvbyfgmyw.supabase.co/functions/v1/',$=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let key='',mode='',n=0,tel=null,end=0;
const no=(m,c)=>Object.assign(Error(m),{code:c||''});
async function post(f,b,t=key){let r;try{r=await fetch(H+f,{method:'POST',headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:JSON.stringify(b),cache:'no-store',signal:AbortSignal.timeout(20000)})}catch{throw no('원수사 자리에 닿지 못했어요. 잠시 뒤 다시 눌러 주세요.')}
 if(t&&t!==key)throw no('로그인 상태가 바뀌었어요.');
 if(!r.ok){const s=r.status;if(t&&(s===401||s===403)){key='';throw no('들어오신 시간이 끝났어요. 로그아웃하고 다시 로그인해 주세요.')}throw no(s===409?'그사이 다른 분이 바꿨어요.':s===400?'적으신 것을 다시 확인해 주세요.':s===404?'아직 저장할 수 없는 보험사예요. 대표님께 말씀해 주세요.':'지금은 열지 못했어요. 잠시 뒤 다시 눌러 주세요.',s===409?'CHANGED':'DESK')}return await r.json()}
/* ---- 연습 자료(가상) ---- */
const F=[{t:'손해보험',n:'KB손해보험',cd:'000000',id:'가상아이디',pw:'가상비번',up:'2026-08-01T00:00:00Z'},{t:'손해보험지점',n:'KB손해보험',cd:'가상지점코드',id:'',pw:'가상지점비번',up:'2026-12-20T00:00:00Z'},{t:'생명보험',n:'삼성생명',cd:'000001',id:'가상아이디',pw:'가상비번',up:'2026-12-01T00:00:00Z'}];
const fake={list:async()=>F.map(x=>({...x,cd:!!x.cd,id:!!x.id,pw:!!x.pw})),see:async b=>({...F.find(x=>x.t===b.t&&x.n===b.n)}),fix:async({t,n,up,...w})=>{let x=F.find(x=>x.t===t&&x.n===n);if(!x)F.push(x={t,n,cd:'',id:'',pw:''});Object.assign(x,w,{up:new Date().toISOString()})}};
const real={list:async()=>(await post('ieumon-desk',{do:'list'})).rows,see:b=>post('ieumon-desk',{do:'see',...b}),fix:b=>post('ieumon-desk',{do:'fix',...b})},on=()=>mode==='demo'?fake:real;
window.IELINK=Object.freeze({get demo(){return mode==='demo'?'desk':undefined},has:()=>mode==='demo'||!!key,get who(){return {uid:mode+n}},contacts:b=>post('ieumon-contacts',b),desk:Object.freeze({list:()=>on().list(),see:b=>on().see(b),fix:b=>on().fix(b)})});
/* ---- 화면 ---- */
const COS={손해보험:['삼성화재','KB손해보험','현대해상','DB손해보험','메리츠화재','한화손해보험','롯데손해보험','흥국화재','NH농협손해보험','라이나손해보험'],생명보험:['삼성생명','한화생명','신한라이프','KB라이프생명','NH농협생명','미래에셋생명','흥국생명','동양생명','라이나생명','메트라이프생명','ABL생명','DB생명','KDB생명','하나생명','iM라이프','IBK연금보험']};
const lgo=c=>{for(const [t,f] of [['손해보험','gen'],['생명보험','life']]){const a=COS[t],i=a.indexOf(c);if(i>=0)return `<span class="lgo"><img src="img/lgo_${f}.webp" alt="" style="width:${a.length*100}%;left:-${i*100}%"></span>`}return ''};
let back=null;const shut=()=>{const s=$('#sheet');if(!s||s.hidden)return;s.hidden=true;s.replaceChildren();document.body.classList.remove('sheeton');back?.focus?.()};
const sheet=(h,k)=>{let s=$('#sheet');if(!s){s=document.createElement('div');s.id='sheet';document.body.append(s);s.onclick=e=>{if(e.target===s||e.target.closest('[data-a=shut]'))shut()}}back=document.activeElement;s.innerHTML=`<div class="sh ${k}" role="dialog" aria-modal="true" aria-label="원수사">${h}</div>`;s.hidden=false;document.body.classList.add('sheeton');s.querySelector('button')?.focus({preventScroll:true})};
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const open=()=>{tel||=(window.IEROOM.tel({$,esc,C:{},X:{},HUB:{t:{KEEP:new Map}},EG:()=>null,sheet,toast:()=>{},lgo,live:()=>false}),window.IEROOM.telv);tel.open('')};
const card=()=>{$('#insd')?.remove();if(!mode)return;const b=document.createElement('button');b.id='insd';b.type='button';b.innerHTML='<img src="img/ic3_phone.webp" alt=""><span><b>원수사 연락처와 비밀번호</b><small>대표님 것을 함께 챙겨요</small></span><i aria-hidden="true">›</i>';b.onclick=open;($('#docs:not([hidden])')||$('#mine')).after(b)};
const out=()=>{const k=key;key=mode='';clearTimeout(end);shut();$('#insd')?.remove();document.body.classList.remove('alone');if(k)fetch(H+'ieumon-desk',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+k},body:'{"do":"out"}',keepalive:true}).catch(()=>{})};
return Object.freeze({card,out,
 demo(){out();mode='demo';n++},
 /* 대표님이 열어 두셨을 때만 true. 닫혀 있거나 다른 계정이면 조용히 false */
 async login(credential){out();const my=++n;try{const v=await post('ieumon-desk',{do:'in',credential},'');if(my!==n)return false;key=v.token;mode='live';return true}catch{return false}},
 ends:f=>{end=setTimeout(f,4*36e5-6e4)}});
})();
