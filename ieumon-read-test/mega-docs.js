/* 자료 부탁하고 올리는 자리(대표님 2027-01-02). 총무님 온이는 강의자료와 서식을, 육근성 대표님 온이는 시책과 수수료 원장을 챙긴다.
   - 지금은 연습 자료만. 이 브라우저(ieumon:)에 하루 동안만 두고 서버로 보내지 않는다. 실제 로그인으로 연결되면 이 자리는 나오지 않는다(저장할 곳이 아직 없어서)
   - 보이는 범위는 BOX 한 곳에서만 정한다: 올리는 분은 본인이 받은 부탁과 본인이 올린 것만, 받는 분은 본인 부탁과 본인에게 보이기로 한 것만
   - 파일은 저장된 것을 다시 읽어 확인한 뒤에만 '올렸어요'라고 말한다 */
window.MegaDocs=(()=>{'use strict';
const KEY='ieumon:mega-docs-1',DAY=864e5,MAX=1048576,N={owner:'최윤경 지점장님',hyungmin:'형민 팀장님',guest:'고은희 총무님',rep:'육근성 대표님'},ASK=['owner','hyungmin'],GIVE=['guest','rep'];
const OK=/\.(pdf|jpe?g|png|webp|heic|xlsx?|csv|docx?|pptx?|hwpx?|txt|zip)$/i,MONEY=/시책|수수료|원장|시상|환수|정산|지급/;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),uid=()=>crypto.randomUUID();
/* 을/를 */const obj=t=>{const c=t.charCodeAt(t.length-1);return t+(c>=44032&&c<=55203&&(c-44032)%28?'을':'를')};
const ago=m=>Date.now()-m*6e4,seed=()=>({at:Date.now(),asks:[{id:'a1',by:'owner',to:'guest',t:'원수사 강의자료',at:ago(40)},{id:'a2',by:'hyungmin',to:'rep',t:'이번 달 시책',at:ago(30)},{id:'a3',by:'owner',to:'rep',t:'수수료 원장',at:ago(25)}],
 files:[{id:'f1',from:'guest',t:'시험 일정표',name:'예시_시험일정표.txt',data:'data:text/plain;base64,'+btoa(unescape(encodeURIComponent('가상 시험 일정표'))),see:['owner','hyungmin'],at:ago(20),got:[]}]});
const BOX=(()=>{let mem=null;const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v?.asks&&v.files&&Date.now()-v.at<DAY)return v}catch{}return mem&&Date.now()-mem.at<DAY?mem:mem=seed()},
 keep=d=>{const s=JSON.stringify(d);try{localStorage.setItem(KEY,s)}catch{throw Error('이 기기에 자리가 모자라 올리지 못했어요.')}if(localStorage.getItem(KEY)!==s)throw Error('저장을 확인하지 못했어요. 다시 올려 주세요.')},lite=({data,...f})=>f,no=m=>{throw Error(m)};
 return {list(r){const d=load();return GIVE.includes(r)?{asks:d.asks.filter(a=>a.to===r),files:d.files.filter(f=>f.from===r).map(lite)}:{asks:d.asks.filter(a=>a.by===r),files:d.files.filter(f=>f.see.includes(r)).map(lite)}},
  ask(r,t,to){ASK.includes(r)||no('부탁은 지점장님과 팀장님만 하실 수 있어요.');GIVE.includes(to)||no('누구께 부탁할지 골라 주세요.');t=String(t||'').trim().slice(0,60)||no('어떤 자료인지 적어 주세요.');const d=load();if(d.asks.some(a=>a.by===r&&a.to===to&&a.t===t))no('이미 부탁드린 자료예요. 기다리고 있어요.');d.asks.push({id:uid(),by:r,to,t,at:Date.now()});keep(d)},
  drop(r,id){const d=load(),n=d.asks.length;d.asks=d.asks.filter(a=>!(a.id===id&&a.by===r));if(d.asks.length===n)no('이미 바뀐 부탁이에요.');keep(d)},
  give(r,{ask,t,name,data,see}){GIVE.includes(r)||no('자료는 총무님과 대표님만 올리실 수 있어요.');see=ASK.filter(k=>see.includes(k));see.length||no('누가 볼지 골라 주세요.');const d=load(),a=ask?d.asks.find(x=>x.id===ask&&x.to===r):null;if(ask&&!a)no('그사이에 거두신 부탁이에요.');d.files.push({id:uid(),from:r,t:a?a.t:t,name,data,see,at:Date.now(),got:[]});if(a&&see.includes(a.by))d.asks=d.asks.filter(x=>x!==a);keep(d)},
  back(r,id){const d=load(),n=d.files.length;d.files=d.files.filter(f=>!(f.id===id&&f.from===r));if(d.files.length===n)no('이미 거두신 자료예요.');keep(d)},
  open(r,id){const d=load(),f=d.files.find(x=>x.id===id&&(x.see.includes(r)||x.from===r))||no('거두신 자료예요. 다시 부탁해 주세요.');if(f.see.includes(r)&&!f.got.includes(r)){f.got.push(r);keep(d)}return f}}})();
/* 말씀 읽기. 시책과 수수료는 누구를 부르셔도 육근성 대표님께만 간다(총무님 화면에 보이지 않게) */
const read=s=>{const q=String(s||'').trim(),to=MONEY.test(q)?'rep':/총무|고은희/.test(q)?'guest':/육근성|육\s*대표|대표님/.test(q)?'rep':/강의|교육|시험|서식|양식|매뉴얼|위촉|일정/.test(q)?'guest':'';
 const t=q.replace(/^온이(야|님)?[\s,]*/,'').replace(/(고은희|육근성)?\s*(총무|대표)\s*님?\s*(께|한테|에게|보고|님께)?\s*/g,' ').replace(/[\s.!~?]+$/,'').replace(/(\s*(좀|필요(해|해요|합니다)|부탁(해|해요|해줘|드려|드려요|드립니다|합니다)?|요청(해|해줘|해요)?|말(해|해줘)|(올려|보내|챙겨)\s*(달라고|주시라고|줘|주세요)|달라고|해\s*달라고|해\s*줘|해\s*주세요|해|줘|주세요|할게))+$/,'').replace(/\s+/g,' ').trim().replace(/([가-힣]{2,})(을|를)$/,'$1').trim();return {t,to}};
let box=null,role='',st={},busy=false;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
const day=t=>new Date(t).toDateString()===new Date().toDateString()?'오늘':new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric'}).format(t);
const head=(img,h,s)=>`<div class="a"><img src="${img}" alt=""><div><h2>${h}</h2>${s?`<small>${s}</small>`:''}</div>`,row=(t,s,b)=>`<div class="r"><span>${esc(t)}<small>${s}</small></span>${b}</div>`,msg=()=>`<p class="m${st.bad?' bad':''}" role="status">${esc(st.msg||'')}</p>`;
const PIC={guest:'img/oni-motion/carry.webp',rep:'img/oni-pose/report.webp'},ME={guest:'총무님',rep:'대표님'};
function giver(d){const a=d.asks[0],f=[...d.files].reverse(),all=st.all?f:st.new?f.slice(0,1):f.filter(x=>x.id===st.back);
 if(st.pick){const p=st.pick,by=p.by,only=MONEY.test(p.t)||by,order=only?[[by||'owner'],[by==='hyungmin'?'owner':'hyungmin'],ASK]:[ASK,['owner'],['hyungmin']];
  return head(PIC[role],'누가 볼 자료예요?',esc(p.name))+`</div><div class="c">${order.map((v,i)=>`<button ${!i?'class="p"':''} data-d="see" data-v="${v}">${v.length>1?'두 분 모두':N[v[0]]+'만'}</button>`).join('')}<button class="q" data-d="no">취소</button></div>`+msg()}
 return head(PIC[role],a?`${ME[role]},<br>${esc(obj(a.t))} 기다려요`:`${ME[role]},<br>기다리는 자료가 없어요`,a?N[a.by]+' 부탁':'')+(a?`<button class="p" data-d="file" data-id="${a.id}">파일 올리기</button>`:'')+'</div>'+msg()
  +d.asks.slice(1).map(x=>row(x.t,N[x.by]+' 부탁',`<button data-d="file" data-id="${x.id}">올리기</button>`)).join('')
  +all.map(x=>row(x.t,`${day(x.at)} · ${x.see.length>1?'두 분 모두':N[x.see[0]]+'만'} 봐요`,st.back===x.id?`<span class="g"><button class="p" data-d="back!" data-id="${x.id}">거두기</button><button data-d="no">그대로</button></span>`:`<span class="g"><i>✓ 올렸어요</i><button class="q" data-d="back" data-id="${x.id}">거두기</button></span>`)).join('')
  +`<div class="e"><button class="${a?'q':'p'}" data-d="file">${role==='rep'?'다른 문서':'다른 자료'} 올리기</button>${f.length>all.length?`<button class="q" data-d="all">올린 자료 ${f.length}개 보기</button>`:''}</div>`}
const KIND=[['원수사 강의자료','강의자료','guest'],['이번 달 시책','시책','rep'],['수수료 원장','수수료 원장','rep']];
function asker(d){const nw=d.files.filter(f=>!f.got.includes(role)).reverse(),old=d.files.filter(f=>f.got.includes(role)).reverse(),W='img/oni-motion/idle.webp',come=nw.map(x=>row(x.t,N[x.from]+' · '+day(x.at),`<button class="p" data-d="open" data-id="${x.id}">열기</button>`)).join('');
 if(st.sure){const {t,to}=st.sure;return head(W,to?`${N[to]}께<br>${esc(obj(t))} 부탁할까요?`:`${esc(obj(t))}<br>누구께 부탁할까요?`,'')+`</div><div class="c">${to?`<button class="p" data-d="send" data-v="${to}">부탁하기</button>`:GIVE.map(g=>`<button data-d="send" data-v="${g}">${N[g]}</button>`).join('')}<button class="q" data-d="say">다시 말하기</button></div>`+msg()}
 if(st.say)return head(W,'어떤 자료가 필요하세요?','예: 총무님께 교육 일정표 부탁해 줘')+`</div><form class="c"><input name="q" maxlength="80" autocomplete="off" aria-label="필요한 자료" value="${esc(st.q||'')}" placeholder="여기에 적어 주세요">${SR?`<button type="button" data-d="mic"${rec?' class="on"':''}>${rec?'듣고 있어요':'말하기'}</button>`:''}<button class="p">다음</button><button type="button" class="q" data-d="no">취소</button></form>`+msg();
 return head('img/oni-pose/'+(nw.length?'bell':'hello')+'.webp',nw.length?`자료가 ${nw.length}개 왔어요`:'어떤 자료를 부탁할까요?',nw.length?'':'누르면 맡은 분께 가요')+'</div>'+msg()+come+(nw.length?'<h3>어떤 자료를 부탁할까요?</h3>':'')
  +`<div class="c k">${KIND.map(([t,s,to],i)=>`<button data-d="ask" data-v="${i}">${s}<small>${N[to]}</small></button>`).join('')}<button data-d="say">말로 부탁하기</button></div>`
  +d.asks.map(x=>row(x.t,N[x.to]+'께 부탁했어요',`<button class="q" data-d="drop" data-id="${x.id}">거두기</button>`)).join('')
  +(old.length?st.all?old.map(x=>row(x.t,N[x.from]+' · '+day(x.at),`<button data-d="open" data-id="${x.id}">다시 열기</button>`)).join(''):`<button class="q" data-d="all">받은 자료 ${old.length}개 보기</button>`:'')}
function draw(){if(!box)return;const d=BOX.list(role);box.innerHTML=(GIVE.includes(role)?giver(d):asker(d))+'<p class="t">연습 화면이에요. 실제 자료는 넣지 마세요.</p>'}
const go=(s,f)=>{st=s||{};draw();if(f)box.querySelector(f)?.focus()},tell=(t,bad)=>go({all:st.all,msg:t,bad});
const pick=id=>{const i=document.createElement('input');i.type='file';i.accept='.pdf,.jpg,.jpeg,.png,.webp,.heic,.xls,.xlsx,.csv,.doc,.docx,.ppt,.pptx,.hwp,.hwpx,.txt,.zip';i.hidden=true;box.append(i);i.onchange=()=>{const f=i.files[0];i.remove();if(!f)return;if(!OK.test(f.name))return tell('PDF, 사진, 엑셀, 한글, 워드, 파워포인트만 올릴 수 있어요.',1);if(!f.size)return tell('빈 파일이에요. 다른 파일을 골라 주세요.',1);if(f.size>MAX)return tell('연습에서는 1MB까지만 올릴 수 있어요.',1);
  const a=id&&BOX.list(role).asks.find(x=>x.id===id);go({pick:{file:f,name:f.name,ask:id||'',by:a?.by||'',t:a?a.t:f.name.replace(/\.[^.]+$/,'').slice(0,60)}},'.p')};i.click()};
const url=f=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=()=>n(Error('파일을 읽지 못했어요.'));r.readAsDataURL(f)});
const save=f=>{const [h,b]=f.data.split(','),u=URL.createObjectURL(new Blob([Uint8Array.from(atob(b||''),c=>c.charCodeAt(0))],{type:'application/octet-stream'})),a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
const hear=()=>{if(rec){rec.stop();return}try{rec=new SR;rec.lang='ko-KR';rec.onresult=e=>{st.q=e.results[0][0].transcript};rec.onerror=()=>{st.msg='잘 못 들었어요. 적어 주셔도 돼요.';st.bad=1};rec.onend=()=>{rec=null;if(!st.say)return;const q=st.q;if(q&&!st.bad)next(q);else draw()};st.q='';st.msg='';st.bad=0;rec.start();draw()}catch{rec=null;tell('이 기기에서는 말하기가 안 돼요. 적어 주세요.',1)}};
const next=q=>{const r=read(q);if(r.t.length<2)return go({say:1,q,msg:'어떤 자료인지 한 번만 더 말씀해 주세요.',bad:1},'input');go({sure:r},'.p')};
async function act(b){const k=b.dataset.d,id=b.dataset.id,v=b.dataset.v;try{
 if(k==='file')return pick(id);if(k==='no')return go({all:st.all});if(k==='all')return go({all:1});if(k==='say')return go({say:1},'input');if(k==='mic')return hear();
 if(k==='see'){if(busy)return;busy=true;const p=st.pick,see=v.split(',');try{BOX.give(role,{ask:p.ask,t:p.t,name:p.name,data:await url(p.file),see})}finally{busy=false}return go({all:st.all,new:1,msg:`올렸어요. ${see.length>1?'두 분 모두':N[see[0]]+'만'} 볼 수 있어요.`})}
 if(k==='back')return go({all:st.all,back:id});if(k==='back!'){BOX.back(role,id);return tell('거두었어요. 이제 아무도 볼 수 없어요.')}
 if(k==='ask'){const [t,,to]=KIND[v];BOX.ask(role,t,to);return tell(`${N[to]}께 부탁했어요.`)}
 if(k==='send'){const {t}=st.sure;BOX.ask(role,t,v);return tell(`${N[v]}께 부탁했어요.`)}
 if(k==='drop'){BOX.drop(role,id);return tell('부탁을 거두었어요.')}
 if(k==='open'){save(BOX.open(role,id));return tell('내려받았어요.')}}catch(e){tell(e.message,1)}}
addEventListener('storage',e=>{if(e.key===KEY&&box&&!st.pick&&!st.say&&!st.sure)draw()});
/* 역할이 정해지면 첫머리 위에 놓는다. 실제로 연결된 로그인에는 놓지 않는다 */
return {mount(r,real,at){rec?.abort?.();rec=null;box?.remove();box=null;st={};role=r;if(real||!N[r]||!at)return;box=document.createElement('section');box.id='docs';box.setAttribute('aria-label','자료 부탁과 올리기');at.before(box);box.onclick=e=>{const b=e.target.closest('[data-d]');if(b)act(b)};box.onsubmit=e=>{e.preventDefault();next(e.target.q.value)};draw()},read,box:BOX}})();
