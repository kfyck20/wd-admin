// 데이터관리실. checks.js에 적힌 점검 결과를 보여 주기만 한다. 저장하거나 보내지 않고, 저장소에 접속하지 않는다.
(()=>{'use strict';const $=s=>document.querySelector(s),R=$('#r'),tv=$('.tv'),card=$('.card'),veil=$('.veil'),chest=$('.chest');
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;if(t==='button')n.type='button';return n};
const ROOMS=[['store','저장소'],['backup','백업과 복구'],['error','오류·중복·누락'],['learn','온이의 배움과 기억'],['handoff','AI별 저장과 인계'],['approve','대표님 승인']],SPLIT=['보험','가족','업무'],WORD={ok:'괜찮음',see:'봐 주세요',ai:'AI가 챙길 것',none:'확인 전'},RANK=['see','ai','none','ok'],DAILY=['store','backup','error'];
const seoul=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date()),day=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(d||'');const t=m?Date.parse(d+'T00:00:00Z'):NaN;return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===d?t/864e5:null},kor=d=>+d.slice(5,7)+'월 '+ +d.slice(8)+'일';
// 공개되면 안 되는 모양(주소, 이메일, 긴 번호, 열쇠)이 섞이면 글을 가린다
const LEAK=/https?:|www\.|@|\d{6,}|\d{2,4}-\d{3,4}-\d{4}|[A-Za-z0-9_-]{20,}|supabase\.co/i;
function read(x){const s=v=>typeof v==='string'?v.trim():'',i={room:x?.room,area:s(x?.area),state:x?.state,title:s(x?.title),text:s(x?.text),next:s(x?.next),by:s(x?.by),checked:s(x?.checked)},d=day(i.checked),now=day(seoul);
 if(!ROOMS.some(r=>r[0]===i.room)||!i.area||!i.text)return null;
 if([i.area,i.title,i.text,i.next,i.by].some(v=>LEAK.test(v)))return {room:i.room,area:LEAK.test(i.area)?'공통':i.area,state:'ai',title:'',text:'여기 적으면 안 되는 내용이 섞여 글을 가렸어요.',next:'점검 결과를 다시 적어야 해요.',by:'',checked:''};
 if(d===null||d>now)i.checked='';
 if(!Object.hasOwn(WORD,i.state))i.state='none';
 // 달력에 없는 날짜가 적힌 줄은 믿지 않는다
 if(d===null&&s(x?.checked)){i.state='none';i.next='확인한 날짜가 잘못 적혀 있어 다시 적어야 해요.'}
 // 가상자료로 해 본 것은 실제 확인이 아니다
 if(i.area==='연습'&&i.state==='ok')i.state='none';
 if(i.state==='ok'&&(!i.checked||!i.by))i.state='none';
 const keep=x.good>0?x.good:1;if(i.state==='ok'&&now-d>(DAILY.includes(i.room)?Math.min(keep,1):keep)){i.state='none';i.next='확인한 지 '+(now-d)+'일이 지나 다시 봐야 해요.'}
 return i}
const src=window.ONI_CHECKS,got=src?.schema===1&&Array.isArray(src.items)?src.items.map(read):[],lost=got.includes(null),items=[];
// 같은 항목이 두 번 적히면 하나로 센다. 내용이 서로 다르면 더 급한 쪽을 남기고 다시 봐야 한다고 알린다
for(const i of got.filter(Boolean)){const o=items.find(o=>o.room===i.room&&o.area===i.area&&(o.title||o.text)===(i.title||i.text));if(!o){items.push(i);continue}const same=o.state===i.state&&o.text===i.text&&o.next===i.next,top=same?i.checked>o.checked:RANK.indexOf(i.state)<RANK.indexOf(o.state);if(top)Object.assign(o,i);if(!same){if(o.state==='ok')o.state='none';o.next='같은 항목이 서로 다르게 적혀 있어 다시 확인해야 해요.'}}
const good=items.length>0;
for(const r of ['store','backup','error'])for(const a of SPLIT)if(!items.some(i=>i.room===r&&i.area===a))items.push({room:r,area:a,state:'none',text:'아직 확인하지 않았어요.',title:'',next:'',by:'',checked:''});
const todo=items.filter(i=>i.state==='see'),sort=L=>L.map((i,n)=>[i,n]).sort((a,b)=>RANK.indexOf(a[0].state)-RANK.indexOf(b[0].state)||a[1]-b[1]).map(x=>x[0]);
const list=r=>r==='approve'?todo:sort(items.filter(i=>i.room===r));
function sum(r){const L=list(r);if(r==='approve')return !good||!L.length&&(lost||items.some(i=>i.room==='approve'))?{s:'none',t:'확인 전'}:L.length?{s:'see',t:L.length+'가지 기다려요'}:{s:'ok',t:'기다리는 것 없음'};if(!L.length)return {s:'none',t:'확인 전'};const s=L[0].state;return {s,t:s==='none'&&L.some(i=>i.state==='ok')?'일부만 확인':WORD[s]}}
/* 작은 창 */
let back;const shut=()=>{card.hidden=veil.hidden=true;document.querySelectorAll('.out').forEach(n=>n.classList.remove('out'));back?.focus({preventScroll:true})};veil.onclick=shut;
addEventListener('keydown',e=>{if(card.hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){const b=[...card.querySelectorAll('button,a')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
const lamp=(s,t)=>{const n=el('span','lamp '+s);n.append(el('i'),t);return n};
function row(i){const n=el('li',i.state),h=el('div','h');h.append(el('b','ar',i.area),lamp(i.state,WORD[i.state]));n.append(h);if(i.title)n.append(el('strong','',i.title));n.append(el('p','',i.text));if(i.next)n.append(el('p','nx',i.next));if(i.checked)n.append(el('small','',kor(i.checked)+(i.by?', '+i.by+' 확인':'')));return n}
function open(t,L,note,from){if(card.hidden)back=from||document.activeElement;const x=el('button','x','×'),h=el('h2','',t),u=el('ul');h.id='ct';x.setAttribute('aria-label','닫기');x.onclick=shut;L.forEach(i=>u.append(row(i)));card.replaceChildren(x,h,...(L.length?[u]:[el('p','','지금 기다리는 것이 없어요.')]),el('p','note',note));card.hidden=veil.hidden=false;card.scrollTop=0;x.focus({preventScroll:true})}
const NOTE={store:'보험, 가족, 업무는 칸을 나눠 두어요. 여기에는 상태만 있고 내용은 없어요.',backup:'백업이 있는 것과 되살려 본 것은 따로 확인해요.',error:'확실해지기 전에는 지우거나 합치지 않아요.',learn:'고객과 가족의 실제 이야기는 배움 기록에 넣지 않아요.',handoff:'개수는 학습 원장에서만 세요. 결과가 모두 저장됐는지는 노아3가 맞춰 봐야 해요.',approve:'이 화면에서는 승인되지 않아요. 노아3에게 말씀해 주세요.'};
/* 서랍 여섯 */
for(const [r,name] of ROOMS){const s=sum(r),b=el('button','dw '+s.s);b.dataset.r=r;b.append(el('b','',name),lamp(s.s,s.t),el('i','hd'));b.onclick=()=>{b.classList.add('out');open(name,list(r),NOTE[r],b)};chest.append(b)}
/* 큰 화면: 한눈에 */
const S=ROOMS.map(r=>sum(r[0]).s),n=k=>S.filter(x=>x===k).length,last=items.map(i=>i.checked).filter(Boolean).sort().at(-1);
const head=!good?'점검 결과를 읽지 못했어요':todo.length?'대표님이 보실 것 '+todo.length+'가지':n('ok')===6?'모두 괜찮아요':'대표님이 하실 것은 없어요';
const k=el('span','ks');for(const s of RANK)if(s!=='see'&&n(s))k.append(lamp(s,(s==='none'?'확인이 남음':WORD[s])+' '+n(s)));tv.append(el('small','',last?'마지막 확인 '+kor(last):'아직 확인한 기록이 없어요'),el('strong','',head),k);tv.onclick=()=>open('대표님이 보실 것',todo,NOTE.approve,tv);
const first=todo.find(i=>i.room==='backup')||todo[0];$('.say').textContent=first?'“'+(first.title||first.text)+'”부터 부탁드려요.':'서랍을 누르면 자세히 보여 드릴게요.';
/* 그림 속 화면에 맞춘다. 노아의 데이터관리실 그림(PC, 휴대폰 따로)이 화면을 가득 채운다. 낮은 휴대폰에서는 서랍이 다 보이게 그림을 조금 올린다 */
function fit(){const W=innerWidth,H=innerHeight,up=H>W,[iw,ih,sx,sy,sw,sh]=up?[1200,2600,.09,.1319,.8192,.2554]:[2400,1350,.3458,.2452,.3088,.2452],k=Math.max(W/iw,H/ih),w=iw*k,h=ih*k,ox=(W-w)/2,oy=up?-Math.max(0,Math.min(h-H,h*sy-66)):(H-h)*.5,put=(n,o)=>{for(const q in o)n.style[q]=o[q]+'px'};
 put($('.room'),{left:ox,top:oy,width:w,height:h});const tx=ox+w*sx,ty=oy+h*sy,tw=w*sw,th=h*sh;put(tv,{left:tx,top:ty,width:tw,height:th});tv.style.fontSize=tw/(up?19:22)+'px';
 const e=ty+th,say=$('.say'),me=$('.who');R.classList.toggle('up',up);
 if(up){const band=H<600?0:Math.min(150,H*.135),t=e+h*.022+band+10,cw=Math.min(W-24,680);put(chest,{left:(W-cw)/2,top:t,width:cw,height:Math.max(258,H-t-14)});me.hidden=say.hidden=!band;const bw=band*1.02;put(me,{left:(W-cw)/2+6,top:e+h*.022+4,height:band+2,width:bw*.66});put(say,{left:(W-cw)/2+bw*.66+22,top:e+h*.022+band*.24});say.style.maxWidth=cw-bw*.66-30+'px';R.style.minHeight=t+272+'px'}
 else{const b=H*.035,room=H-e-h*.05-b,ch=Math.max(150,Math.min(room,W*.2)),t=Math.max(e+h*.05,H-b-ch-(room-ch)*.35),cw=Math.min(W*.56,1100),cl=W*.32;put(chest,{left:cl,top:t,width:cw,height:ch});me.hidden=say.hidden=false;const mh=Math.min(H*.42,W*.25);put(me,{left:cl-mh*.64-W*.012,top:H*.94-mh,height:mh,width:mh*.64});put(say,{left:W*.03});say.style.maxWidth=W*.19+'px';if(H<500)say.hidden=true;else say.style.top=Math.max(64,H*.94-mh-say.offsetHeight-14)+'px';R.style.minHeight=t+160+'px'}}
const hr=+new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',hour:'numeric',hourCycle:'h23'}).format(new Date());R.classList.toggle('night',hr>=18||hr<7);addEventListener('resize',fit);fit()})();
