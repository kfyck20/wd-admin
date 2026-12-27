/* 온이가 챙기는 일(30차). 흩어진 약속, 회신, 청구, 만기를 한 목록으로 모으고, 여쭈시면 실제 기록에서 찾아 답한다.
   새 저장소는 없다. 마침, 미루기, 다시 여쭘은 모두 원래의 상담기록(S.logs)에 남아 같은 길로 저장된다.
   기록에 있는 것만 말한다. 외부 AI를 부르지 않고, 고객님이나 보험사에 아무것도 보내지 않는다. */
const WORK=({$,esc,S,C,X,EG,g,logs,win,shut,copy,dbox,toast,side,who,rl,calls,turns,render,EID})=>{
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,on=n=>{const d=new Date;d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return iso(d)},T=()=>on(0),WD='일월화수목금토';
const kd=s=>{const d=new Date(s+'T12:00');return `${s.slice(0,4)===T().slice(0,4)?'':d.getFullYear()+'년 '}${d.getMonth()+1}월 ${d.getDate()}일(${WD[d.getDay()]})`},md=()=>{const d=new Date;return `${d.getMonth()+1}/${d.getDate()}`},gap=(a,b=T())=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
/* 기록에 적힌 짧은 날(12.27, 12/27)과 청구일의 여러 모양을 한 모양으로 읽는다. 해가 없으면 오늘까지의 가장 가까운 날로 본다 */
const day=s=>{s=String(s||'').trim();let m=/^(\d{4})[-.](\d{1,2})[-.](\d{1,2})/.exec(s);if(m)return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;m=/^(\d{2})\.(\d{1,2})\.(\d{1,2})$/.exec(s);if(m)return `20${m[1]}-${pad(m[2])}-${pad(m[3])}`;m=/^(\d{1,2})[./](\d{1,2})$/.exec(s);if(!m)return '';const y=+T().slice(0,4),d=`${y}-${pad(m[1])}-${pad(m[2])}`;return d>T()?`${y-1}${d.slice(4)}`:d};
const nm=k=>esc(C[k].n)+'님',keys=()=>Object.keys(C).filter(k=>C[k]?.n),FU=()=>!window.IELINK||!!window.IELINK.save?.row;
/* 미룬 까닭: 글 안에 한 줄로 남긴다. 다른 화면과 설계사허브에서도 그대로 읽힌다 */
const WHY=[['고객님과 연락이 안 됨','고객 확인 대기'],['고객님이 생각해 보기로 하심','고객 확인 대기'],['서류를 기다림','고객 확인 대기'],['보험사 답을 기다림','보험사 확인 대기'],['다른 일로 미룸','진행 중']],LATE=/^\S+ 미룸: ([^\n(]+?) \(/gm,lates=l=>[...String(l?.[3]||'').matchAll(LATE)].map(m=>m[1]);
const same=x=>logs(x.k).filter(l=>l[4]?.nx===x.t&&(l[4].nd||'')===(x.d||'')&&(l[4].nt||'')===(x.h||'')&&!l[4].ok);
let L=[];/* 화면에 보인 줄. 단추는 이 줄의 번호로 찾는다 */
const reg=x=>{L.push(x);return L.length-1};
/* ---- 모으기 ---- */
const jobs=()=>rl()?rl().work():calls().concat(turns().map(x=>({t:x[0],d:T(),go:`cust:${x[2]}:${x[3]}`}))),
 past=()=>jobs().filter(x=>x.d&&x.d<T()).sort((a,b)=>b.d.localeCompare(a.d)),now=()=>jobs().filter(x=>!x.d||x.d===T());
const asked=q=>(logs(q.who)||[]).filter(l=>l[3]&&l[3].startsWith(q.co+' 회신을 다시 여쭘')).length;
const reply=()=>S().rq.filter(q=>C[q.who]&&(q.st===1||q.st===2)).map(q=>({q,d:day(q.at)})).sort((a,b)=>b.q.st-a.q.st||(a.d<on(-30))-(b.d<on(-30))||a.d.localeCompare(b.d));/* 한 달 안의 것부터 오래 기다린 차례로, 그보다 묵은 것은 뒤에 */
const claim=()=>keys().flatMap(k=>g(k).cl.map((x,i)=>({k,i,x,d:day(x.d)}))).filter(x=>!/완료/.test(x.x.st||'')||x.x.st==='접수 완료').sort((a,b)=>a.d.localeCompare(b.d));
const ends=(n=60)=>keys().flatMap(k=>g(k).ins.map((x,i)=>({k,i,x,d:/^\d{4}-\d\d-\d\d$/.test(x.e||'')?x.e:''}))).filter(x=>x.d&&x.d>=T()&&x.d<=on(n)&&!/해지|실효|만기/.test(x.x.st||'')).sort((a,b)=>a.d.localeCompare(b.d));
/* 최근 60일 안에 이야기를 나누고 아직 진행 중인데, 다음 할 일이 적혀 있지 않은 고객님 */
const gapless=()=>keys().filter(k=>!g(k).hold).map(k=>{const a=logs(k);if(!a.length||a.some(l=>l[4]?.nx&&!l[4].ok))return null;const l=a[0],d=day(l[2]);return d&&gap(d)<=60&&l[4]?.st&&l[4].st!=='완료'?{k,l,d}:null}).filter(Boolean).sort((a,b)=>a.d.localeCompare(b.d));
/* ---- 한 줄 ---- */
const bt=(a,t,c='')=>`<button${c?` class="${c}"`:''} data-a="${a}">${t}</button>`,tel=(k,c='')=>{const n=String(g(k).tel||C[k].p||'').replace(/\D/g,'');return n.length>8?`<a class="wkt${c}" href="tel:${n}">전화</a>`:''};
const row=(tag,hot,t,sub,btn)=>`<li class="wk"><div><i class="${hot?'h':''}">${tag}</i><p>${t}${sub?`<small>${sub}</small>`:''}</p></div><span class="wkb">${btn}</span></li>`;
const ago=n=>n>0?`${n}일 지남`:n===0?'오늘':n===-1?'내일':`${-n}일 남음`;
const R={
 job(x){const n=x.d?gap(x.d):0,tag=x.d?ago(n):'날짜 없음';if(x.k&&C[x.k]){const l=same(x)[0],w=lates(l),i=reg({y:'job',...x});return row(tag,n>=0,`<b>${nm(x.k)}</b> ${esc(x.t)}${x.h?', '+esc(x.h):''}`,w.length?`${w.length}번 미룸. 까닭: ${esc(w.at(-1))}`:'',(l&&FU()?bt('wkok:'+i,'마침','go')+bt('wkl:'+i,'미루기'):'')+tel(x.k)+bt(`cust:${x.k}:기록`,'열기'))}
  return row(tag,n>=0,`<b>${esc(x.t)}</b>`,x.l?x.l==='구글 할 일'?'구글 할 일입니다. 마침은 구글에서 하십니다':esc(x.l):'',x.tid?bt('svtd:'+x.tid,'마침','go')+bt('svte:'+x.tid,'날짜 바꾸기'):x.go?bt(x.go,'열기'):'')},
 reply({q,d}){const n=d?gap(d):0,a=asked(q),i=reg({y:'reply',q});return q.st===2?row('회신 옴',1,`<b>${nm(q.who)}</b> ${esc(q.co)} ${esc(q.job)}`,'',bt('rqv:'+q.id,'회신 보기','go')+bt(`cust:${q.who}:설계`,'열기')):row(n?`${n}일째`:'오늘 보냄',n>=3,`<b>${nm(q.who)}</b> ${esc(q.co)} ${esc(q.job)}`,a?`다시 여쭌 것 ${a}번`:'',bt('wkr:'+i,'다시 여쭙기','go')+bt(`cust:${q.who}:설계`,'열기'))},
 claim({k,i,x,d}){const n=d?gap(d):0;return row(esc(x.st||'상태 없음'),x.st==='접수 전',`<b>${nm(k)}</b> ${esc(String(x.t||'보험금 청구').split('\n')[0].slice(0,40))}`,d?`${kd(d)}에 적음, ${n}일째`:'',bt(`cucl:${k}.${i}`,'이어서 하기','go')+tel(k))},
 end({k,x,d}){return row(ago(gap(d)),gap(d)>-15,`<b>${nm(k)}</b> ${esc(x.pr||x.k)}`,`${kd(d)} 만기`,(FU()?bt(`wkn:${k}.${encodeURIComponent('만기 안내: '+(x.pr||x.k))}`,'할 일로 넣기','go'):'')+bt(`cust:${k}:보험`,'열기'))},
 gap({k,l,d}){return row(gap(d)?`${gap(d)}일 전`:'오늘',0,`<b>${nm(k)}</b> ${esc(String(l[3]||l[1]).split('\n')[0].slice(0,46))}`,'진행 중인데 다음 할 일이 적혀 있지 않습니다',(FU()?bt('wkn:'+k,'다음 할 일 넣기','go'):'')+bt(`cust:${k}:기록`,'열기'))}};
/* ---- 챙길 일 한 화면 ---- */
const TB={now:['오늘',now,'job','오늘 챙기실 일이 없습니다.'],past:['지난 일',past,'job','마치지 않은 지난 일이 없습니다.'],reply:['설계 회신',reply,'reply','기다리는 회신이 없습니다.'],claim:['청구',claim,'claim','남은 청구가 없습니다.'],end:['만기',ends,'end','두 달 안에 만기가 오는 보험이 없습니다.'],gap:['빠진 것',gapless,'gap','다음 할 일이 빠진 고객님이 없습니다.']};
let tab='now',more=0,open=0,from=null;/* from: 지금 보고 있는 목록. 마치거나 미룬 뒤 그 자리로 돌아온다 */
const didB=()=>did&&back?`<p class="wkd" role="status"><span>${did}</span>${bt('wkz:','되돌리기')}</p>`:'';
const cnt=()=>Object.fromEntries(Object.keys(TB).map(k=>[k,TB[k][1]().length]));
const PAGE=12;
const board=t=>{if(TB[t]){if(t!==tab)more=0;tab=t}const n=cnt();if(!TB[t]&&!open&&!n[tab])tab=Object.keys(TB).find(k=>n[k])||'now';L=[];const [,f,r,none]=TB[tab],a=f(),m=PAGE*(more+1);open=1;from=()=>board(tab);
 win('온이가 챙기는 일',say1(n),`<div class="ch cw wkt0" role="tablist">${Object.keys(TB).map(k=>`<button role="tab" data-a="wk:${k}" aria-selected="${k===tab}" aria-pressed="${k===tab}">${TB[k][0]} <b>${n[k]}</b></button>`).join('')}</div>${didB()}
 ${a.length?`<ul class="wkl">${a.slice(0,m).map(R[r]).join('')}</ul>`:`<p class="aw">${tab==='now'&&rl()?rl().noT():none}</p>`}${a.length>m?bt('wkm:',`${a.length-m}건 더 보기`,'soft'):''}${rl()&&(tab==='now'||tab==='past')?rl().lackB():''}<div class="ac">${bt('wkd:','오늘 한 일 정리')}${bt('shut','닫기')}</div>`)};
const say1=n=>{const p=[n.now&&`오늘 ${n.now}건`,n.past&&`지난 일 ${n.past}건`].filter(Boolean);return p.length?p.join(', ')+' 있습니다':'급한 일은 없습니다'};
const again=()=>{render();if(!$('#sheet').hidden&&open)from?.()};
/* ---- 마침과 미루기. 바꾸기 전 모습을 들고 있어 한 번 되돌릴 수 있다 ---- */
let back=null,did='';
const change=(ls,f)=>{const was=ls.map(l=>[l,l[3],{...l[4]}]);side().put(()=>ls.forEach(f));back=()=>side().put(()=>{for(const [l,t,m] of was){l[3]=t;for(const k in l[4])if(!(k in m))delete l[4][k];Object.assign(l[4],m)}})};
const done=i=>{const x=L[i],ls=x?same(x):[];if(!ls.length)return toast('이미 바뀐 기록입니다. 목록을 새로 그렸습니다.'),again();change(ls,l=>{l[4].ok=1;l[4].st='완료';l[4].da=new Date().toISOString()});did=`${nm(x.k)} ‘${esc(x.t)}’ 마침`;again()};
let P=null;
const late=(x,d,w)=>{P={x,d:d||'',w:w??-1};lateD()};
const lateD=()=>{const {x,d,w}=P;open=0;win('미루기',nm(x.k),`<p class="aw"><b>${esc(x.t)}</b>${x.d?` 원래 ${kd(x.d)}`:''}</p><label>까닭</label><div class="ch cw">${WHY.map((y,i)=>`<button data-a="wkw:${i}" aria-pressed="${i===w}">${y[0]}</button>`).join('')}</div><label for="wk_d_y">언제 다시 챙길까요?</label><div class="ch cw">${[['내일',1],['3일 뒤',3],['일주일 뒤',7],['한 달 뒤',30]].map(([t,n])=>`<button data-a="wkq:${n}" aria-pressed="${d===on(n)}">${t}</button>`).join('')}</div>${dbox('wk_d',d)}<p class="er" id="wker" role="alert"></p><div class="ac">${bt('wkb:','그만두기')}${bt('wkx:','미루기 저장','go')}</div>`)};
const lateS=()=>{const {x,w}=P,d=$('#wk_d')?.value||'',er=t=>{$('#wker').textContent=t};if(w<0)return er('까닭을 하나 골라 주세요.');if(!d)return er('다시 챙길 날을 골라 주세요.');if(d<T())return er('지난 날짜로는 미룰 수 없습니다.');const ls=same(x);if(!ls.length){toast('그 사이 기록이 바뀌었습니다. 다시 골라 주세요.');return board(tab)}if(d===x.d)return er('원래 날짜와 같습니다.');
 change(ls,l=>{const m=l[4];l[3]=`${l[3]?l[3]+'\n':''}${md()} 미룸: ${WHY[w][0]} (${m.nd?kd(m.nd):'날짜 없음'}에서 ${kd(d)}로)`;m.nd=d;m.st=WHY[w][1]});did=`${nm(x.k)} ‘${esc(x.t)}’ ${kd(d)}로 미룸`;P=null;render();from?from():board(tab)};
/* ---- 다시 여쭙기: 글만 만들어 드린다. 보내기는 대표님이 하신다 ---- */
let Q=null;
const reask=i=>{const {q}=L[i]||{};if(!q)return;Q=q;open=0;const n=day(q.at)?gap(day(q.at)):0;win('다시 여쭐 글',`${esc(q.co)} 매니저님께`,`<textarea id="wkrt" rows="6" maxlength="600" aria-label="다시 여쭐 글">안녕하세요, 매니저님.\n${n?`${n}일 전`:'오늘'} 부탁드린 ${esc(q.job)} 건 진행 상황이 궁금해 연락드립니다.\n언제쯤 회신을 받을 수 있을지 알려 주시면 고객님께 안내드리겠습니다. 감사합니다.</textarea><p class="mt">고객님 이름은 넣지 않았습니다. 온이가 보내지는 않습니다. 복사해서 보내 주세요.</p>${FU()?`<p class="mt">보내신 뒤 ‘보냈음’을 누르시면 기록에 남고, 이틀 뒤 다시 챙겨 드립니다.</p>`:''}<div class="ac">${bt('wk:reply','목록으로')}${bt('wkrc:','글 복사')}${FU()?bt('wkrs:','보냈음','go'):''}</div>`)};
const sent=()=>{const q=Q;if(!q)return;Q=null;const d=on(2),l=['매니저님','기타',md(),`${q.co} 회신을 다시 여쭘`,{k:'기타',st:'보험사 확인 대기',nx:`${q.co} 회신 확인`,nd:d,nt:''}];side().put(()=>logs(q.who).unshift(l));back=()=>side().put(()=>{const a=logs(q.who),i=a.indexOf(l);if(i>=0)a.splice(i,1)});did=`${nm(q.who)} 다시 여쭘을 기록함. ${kd(d)}에 다시 챙깁니다`;render();board('reply')};
/* ---- 다음 할 일 넣기: 원래 있던 약속 적기 창을 쓴다 ---- */
const next=a=>{const j=a.indexOf('.'),k=j<0?a:a.slice(0,j),t=j<0?'':a.slice(j+1);if(C[k])HUB.rule.todo(k,{nx:t?decodeURIComponent(t):'',nd:t?T():on(1),nt:''})};
/* ---- 고객 한 분 정리 ---- */
const one=k=>{const a=logs(k),l=a.find(l=>l[3]&&l[0]==='고객님')||a[0],x=g(k),td=a.filter(l=>l[4]?.nx&&!l[4].ok).sort((p,q)=>(p[4].nd||'9').localeCompare(q[4].nd||'9')),rq=S().rq.filter(q=>q.who===k&&(q.st===1||q.st===2)),cl=claim().filter(c=>c.k===k),en=ends(90).filter(e=>e.k===k),d=l&&day(l[2]);L=[];open=1;from=()=>one(k);
 const li=[...td.slice(0,4).map(l=>R.job({k,t:l[4].nx,d:l[4].nd||'',h:l[4].nt||''})),...rq.slice(0,4).map(q=>R.reply({q,d:day(q.at)})),...cl.slice(0,3).map(R.claim),...en.slice(0,2).map(R.end)],left=td.length+rq.length+cl.length+en.length;
 win(nm(k)+' 정리','기록에 있는 것만 모았습니다',`${didB()}${x.hold?`<p class="wt">연락 보류: ${esc(x.hold)}</p>`:''}<div class="wks"><small>마지막 이야기${d?` ${kd(d)}, ${gap(d)?gap(d)+'일 전':'오늘'}`:''}</small><p>${l?esc(String(l[3]||l[1]).split('\n').filter(s=>!/ 미룸: /.test(s))[0]?.slice(0,160)||l[1]):'아직 남긴 기록이 없습니다.'}</p></div>
 <h3 class="wkh">${left?`남은 일 ${left}건`:'남은 일이 없습니다'}</h3>${li.length?`<ul class="wkl">${li.join('')}</ul>`:''}${left>li.length?`<p class="mt">${left-li.length}건은 고객 자료에서 보실 수 있습니다.</p>`:''}
 <p class="mt">가입보험 ${x.ins.length}건, 지금까지 기록 ${a.length}건</p><div class="ac">${bt('br:'+k,'상담 전 브리핑')}${FU()?bt('cuwk:'+k,'이어서 기록하기','go'):bt(`cust:${k}:기록`,'고객 자료 열기','go')}</div>`)};
/* ---- 오늘 한 일 정리 ---- */
const today=()=>{const a=[],b=[],c=[];for(const k of keys())for(const l of logs(k)){const s=String(l[3]||'').split('\n');if(day(l[2])===T())a.push([k,(l[3]?s.find(z=>!/ 미룸: /.test(z)):l[1])||l[1]]);if(l[4]?.da&&iso(new Date(l[4].da))===T())b.push([k,l[4].nx]);const p=s.filter(z=>z.startsWith(md()+' 미룸: '));if(p.length)c.push([k,l[4]?.nx||'',p.at(-1).replace(/^\S+ 미룸: /,'')])}return {a,b,c}};
const dayT=()=>{const {a,b,c}=today(),n=C2=>x=>`- ${C[x[0]].n}님: ${x.slice(1).filter(Boolean).join(', ').slice(0,120)}`,part=(t,v)=>v.length?`\n${t} ${v.length}건\n${v.map(n()).join('\n')}\n`:'',m=jobs().filter(x=>x.d===on(1));return `${kd(T())} 업무 정리\n${part('상담과 기록',a)}${part('마친 일',b)}${part('미룬 일',c)}${a.length+b.length+c.length?'':'\n오늘 남긴 기록이 없습니다.\n'}${m.length?`\n내일 할 일 ${m.length}건\n${m.map(x=>`- ${x.k&&C[x.k]?C[x.k].n+'님: ':''}${x.t}${x.h?', '+x.h:''}`).join('\n')}\n`:''}`.trim()};
const dayW=()=>{open=0;win('오늘 한 일 정리','오늘 남기신 기록에서 모았습니다',`<textarea id="wkdt" rows="12" aria-label="오늘 한 일">${esc(NOFULL.clean(dayT()))}</textarea><div class="ac">${bt('eng:diary','업무일지 열기')}${bt('wkdc:','글 복사')}${FU()?bt('wkdm:','메모에 남기기','go'):''}</div>`)};
/* ---- 여쭈신 말씀 ---- */
const Z=[['past',/(밀린|지난|못\s*한|안\s*한|놓친|미룬)\s*(일|약속|할\s*일|거|것)/],['reply',/(회신|답장|답변).{0,8}(안|못|없|기다|대기|온|왔|언제|몇|누구|어디)|(안|못)\s*(온|받은)\s*(회신|답)|설계.{0,6}(안\s*온|기다리)/],['claim',/청구.{0,8}(남|안\s*끝|안\s*한|못\s*한|진행\s*(중|상황)|어디까지|몇\s*건|밀린)|(남은|밀린|진행\s*중인)\s*청구/],['end',/(이번\s*달|다음\s*달|곧|누구|누가|언제|가까운|다가오는|다가온).{0,10}(만기|갱신)|(만기|갱신).{0,8}(누구|누가|언제|곧|다가오|되는\s*(분|고객)|있어|있나|남은)/],['gap',/(빠진|빠뜨린|누락|놓치)|다음\s*할\s*일.{0,6}(없는|안\s*적)/],['now',/(누구|누굴|누군가?|어떤\s*고객).{0,10}(챙|연락|전화|만나)|챙길\s*(일|거|것|고객)|챙겨야|오늘\s*(할\s*일|뭐|일정|약속)|먼저\s*(할|챙)/]],
 ONE=/(어디까지|정리|요약|상황|근황|어떻게\s*(됐|되)|뭐\s*남|남은\s*(일|거|것)|다음\s*(할\s*일|약속)|마지막|지난번|이야기했|얘기했)/,DAY=/오늘\s*(내가\s*)?(한|했던|남긴)\s*(일|거|것|기록)|(하루|오늘|업무)\s*(일\s*)?(정리|마감|마무리)/,LT=/(미뤄|미루|(약속|날짜|할\s*일).{0,12}(바꿔|옮겨))/;
const hit=q=>[...new Set(keys().filter(k=>q.includes(C[k].n)))].sort((a,b)=>C[b].n.length-C[a].n.length),long=a=>a.filter(k=>!a.some(j=>j!==k&&C[j].n!==C[k].n&&C[j].n.includes(C[k].n)));
const read=q0=>{const q=String(q0||'').replace(/\s+/g,' ').trim().replace(/^(온이야|온이|나온아)[,\s]*/,'');if(!q||q.length>80)return null;const h=long(hit(q)),w=h.length?h:/(이분|그분|이\s*고객|그\s*고객|지금\s*고객)/.test(q)&&who()?[who()]:[];
 if(w.length&&LT.test(q)&&FU())return {y:'late',w,q};if(w.length&&ONE.test(q)&&!/(열어|꺼내)\s*(줘|주세요)?/.test(q))return {y:'one',w};if(w.length)return null;if(DAY.test(q))return {y:'day'};const z=Z.find(z=>z[1].test(q));return z?{y:'tab',t:z[0]}:null};
const which=(w,a)=>win('어느 고객님입니까?','이름이 같은 분이 계십니다',`<div class="ops">${w.map(k=>`<button data-a="${a}:${k}"><b>${nm(k)}</b><small>${esc(g(k).birth||'생년월일 모름')}${g(k).tel?', 전화 끝 '+esc(String(g(k).tel).slice(-4)):''}</small></button>`).join('')}</div>`);
let lq='';
const lateK=k=>{const td=logs(k).filter(l=>l[4]?.nx&&!l[4].ok).sort((p,q)=>(p[4].nd||'9').localeCompare(q[4].nd||'9'));if(!td.length)return win('미루기',nm(k),`<p class="aw">미룰 약속이나 할 일이 없습니다.</p><div class="ac">${bt('shut','닫기')}${bt('wkn:'+k,'다음 할 일 넣기','go')}</div>`);const m=td[0][4],d=side().when(lq)?.[0]||'';late({y:'job',k,t:m.nx,d:m.nd||'',h:m.nt||''},d)};
const say=q=>{const r=read(q);if(!r)return false;if(document.body.classList.contains('engo'))EG.X.engx();back=null;did='';from=null;if(r.y==='day')dayW();else if(r.y==='tab'){open=1;tab=r.t;more=0;board(r.t)}else{lq=r.q||'';const f=r.y==='one'?one:lateK;r.w.length>1?which(r.w,r.y==='one'?'wk1':'wkk'):f(r.w[0])}return true};
/* ---- 첫 화면: 지금 하실 일 하나만 크게 ----
   차례: 오늘 고객 약속, 온 회신, 오늘 할 일, 지난 고객 약속, 접수 전 청구, 사흘 넘게 기다린 회신, 지난 할 일, 날짜 없는 일. 모두 한 달 안의 것만. 건너뛴 자리는 화면에만 기억한다 */
let F=null,sk=0;
const cut=t=>{t=String(t||'').split('\n')[0].trim();return esc(t.length>44?t.slice(0,44)+'…':t)};
/* 한 달 넘게 묵은 일과 뜻을 알 수 없는 글(ㅁ, 1, … 같은 것)은 크게 띄우지 않는다. 지우지는 않고 '지난 일' 목록에 그대로 둔다 */
const OLD=30,plain=t=>/[가-힣]{2}|[A-Za-z]{3}/.test(String(t||'')),fresh=x=>plain(x.t)&&(!x.d||gap(x.d)<=OLD);
const queue=()=>{const j=x=>({y:'job',...x}),n=now().filter(fresh),p=past().filter(fresh),cu=x=>x.k&&C[x.k],rp=reply();return [...n.filter(x=>x.d&&cu(x)).map(j),...rp.filter(x=>x.q.st===2).map(x=>({y:'reply',...x})),...n.filter(x=>x.d&&!cu(x)).map(j),...p.filter(cu).map(j),...claim().filter(x=>x.x.st==='접수 전'&&x.d&&gap(x.d)<=OLD).map(x=>({y:'claim',...x})),...rp.filter(x=>x.q.st===1&&x.d&&gap(x.d)>=3&&gap(x.d)<=OLD).map(x=>({y:'reply',...x})),...p.filter(x=>!cu(x)).map(j),...n.filter(x=>!x.d).map(j)]};
const FV={
 job(x){const n=x.d?gap(x.d):0,c=x.k&&C[x.k],w=c?lates(same(x)[0]):[];const call=c&&/전화|연락|통화|안부/.test(x.t)&&tel(x.k,' go').replace('>전화<','>전화하기<');return {who:c?nm(x.k):'',t:cut(x.t),s:(x.d?n?`${kd(x.d)} 약속인데 ${n}일 지났습니다`:`오늘${x.h?' '+esc(x.h):''} 하실 일입니다`:'날짜를 정하지 않은 일입니다')+(w.length?`. ${w.length}번 미뤘습니다`:''),
  to:c?`cust:${x.k}:기록`:'',b:c?(call||bt(`cust:${x.k}:기록`,'기록 보기','go'))+(FU()&&same(x).length?bt('wkf:ok','마쳤어요')+bt('wkf:late','나중에'):''):x.tid?bt('svtd:'+x.tid,'마쳤어요','go')+bt('svte:'+x.tid,'날짜 정하기'):x.go?bt(x.go,'열기','go'):x.l==='구글 할 일'?bt('rdt','할 일 보기','go'):''}},
 reply({q,d}){return q.st===2?{who:nm(q.who),t:`${esc(q.co)} 회신이 왔습니다`,s:cut(q.job),b:bt('rqv:'+q.id,'회신 보기','go')}:{who:nm(q.who),t:`${esc(q.co)}에 회신 다시 여쭙기`,s:`부탁드린 지 ${gap(d)}일째입니다`,b:bt('wkf:ask','여쭐 글 만들기','go')+bt(`cust:${q.who}:설계`,'의뢰 보기')}},
 claim({k,i,x,d}){return {who:nm(k),t:'보험금 청구 접수하기',s:cut(x.t)+(d?`. 적으신 지 ${gap(d)}일째입니다`:''),b:bt(`cucl:${k}.${i}`,'이어서 하기','go')+tel(k)}}};
/* 다 읽지 못했으면 접힌 자리에만 두지 않고 한 줄로 알린다 */
const miss=()=>rl()?.lackB?.()?`<p class="wkno">아직 다 읽지 못한 자료가 있습니다. ${bt('wkf:lack','보기','tx')}</p>`:'';
const first=()=>{const a=queue(),u=didB();if(!a.length){F=null;return `${u}<h2>오늘 급한 일은 없습니다.</h2><p>${past().length?'묵은 일은 천천히 정리하셔도 됩니다.':'새 일이 생기면 말씀드리겠습니다.'}</p>${miss()}`}if(sk>=a.length)sk=0;F=a[sk];const v=FV[F.y](F);
 return `${u}<div class="wkh1" data-n="${a.length}" data-i="${sk}"><h2>${v.who?v.to?`<button class="wkw" data-a="${v.to}">${v.who}</button> `:`<b>${v.who}</b> `:''}${v.t}</h2>${a.length>1?bt('wkf:next','다음 ›','wknx'):''}</div><p>${v.s}</p><div class="wkfb">${v.b}</div>${miss()}`};
const fdo=a=>{if(a==='lack'){const d=$('.hmo');if(d)d.open=true;return setTimeout(()=>$('#rdb')?.scrollIntoView({block:'center'}),60)}if(a==='next'){sk++;back=null;did='';return paint()}const x=F;if(!x)return;open=0;from=null;L.push(x);const i=L.length-1;if(a==='ok')done(i);else if(a==='late'){from=()=>shut();late(x)}else if(a==='ask')reask(i)};
/* 첫 화면의 나머지 */
const chips=()=>{const n=cnt(),b=(k,t,h)=>n[k]?`<button data-a="wk:${k}"${h?' class="h"':''}>${t} <b>${n[k]}</b></button>`:'';return `${b('past','지난 일',1)}${b('reply','회신 대기')}${b('claim','남은 청구')}${b('end','다가온 만기')}${b('gap','빠진 것')}`},paint=()=>{const e=$('.wkc');if(e)e.innerHTML=chips();const f=$('#wkf');if(f)f.innerHTML=first()},bar=()=>`<div class="wkbar"><section class="wkf" id="wkf" aria-label="온이의 말">${first()}</section><div class="wkq"><input id="wkq" maxlength="80" enterkeyhint="search" autocomplete="off" placeholder="온이에게 말하기" aria-label="온이에게 말하기"><button class="go" data-a="wkgo:">묻기</button></div><div class="wkmt"><button data-a="wk:">챙길 일 모두</button><button data-a="wkside:memo">메모</button><button data-a="wkside:talk">토크</button></div></div>`;
const go=()=>{const q=$('#wkq')?.value.trim();if(!q)return $('#wkq')?.focus();$('#wkq').value='';if(!read(q)&&side().note?.(q))return;HUB.say(q)||X.hask(q)};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.id==='wkq'){e.preventDefault();go()}});
return {on:()=>!!$('.wkbar'),say,is:q=>!!read(q),bar,paint,count:()=>{const n=cnt();return n.now+n.past},cnt,reset(){back=null;did='';L=[];P=Q=null;open=0;from=null;tab='now';F=null;sk=0},X:{wkf:fdo,wkoni(){side().open()},wkside(k){document.querySelector(`#side [data-s="tab:${k}"]`)?.click()},wkb(){from?from():shut()},wk(t){if($('#sheet').hidden){back=null;did=''}board(t||tab)},wkm(){more++;board(tab)},wkok:i=>done(+i),wkl(i){const x=L[+i];if(x)late(x)},wkw(i){P.d=$('#wk_d')?.value||P.d;P.w=+i;lateD()},wkq(n){P.d=on(+n);lateD()},wkx:lateS,
 wkz(){const f=back;back=null;did='';if(!f)return toast('되돌릴 것이 없습니다.');f();again();toast('되돌렸습니다.')},wkr:i=>reask(+i),wkrc(){copy(NOFULL.clean($('#wkrt').value))},wkrs:sent,wkn:next,wk1:one,wkk:lateK,wkd:dayW,wkdc(){copy($('#wkdt').value)},wkdm(){const t=NOFULL.clean($('#wkdt').value.trim());if(!t)return;side().put(()=>{const s=S();s.memo=(s.memo?s.memo.replace(/\n+$/,'')+'\n\n':'')+t});shut();render();toast('메모에 남겼습니다.')},wkgo:go}}};
