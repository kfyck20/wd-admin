/* 마을 정류장
   - 일정은 나의 집 서재에 적은 것을 읽기만 한다. 병원 가는 날은 켜셨을 때만 읽는다.
   - 자주 가는 곳과 걸리는 시간은 이 기기에만 남는다. 길찾기와 호출은 만들지 않고 쓰시는 앱으로 이어 준다.
   - 바깥으로 나가는 주소는 아래 OUT 다섯 곳과 전화 세 곳뿐. */
(()=>{'use strict';
const P='WD:MYON:TEST30:',KEY='myon-test60-station-v1',AGENDA='myon-test31-study-v1',CLINIC='myon-test25-example-health-v1',HOME='../merge-review/test73.html',ONI='../../gate/oni-',root=document.documentElement,enc=encodeURIComponent;
const read=k=>{try{return JSON.parse(localStorage.getItem(P+k))}catch{return null}};
const st=Object.assign({places:[],plan:{},clinic:false,slack:10},read(KEY));
const keep=()=>{try{localStorage.setItem(P+KEY,JSON.stringify(st));return true}catch{note('이 기기에 저장하지 못했어요. 브라우저의 저장 설정을 확인해 주세요.');return false}};
const ios=/iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent),android=/Android/.test(navigator.userAgent);
const OUT={kakaot:()=>ios?'https://apps.apple.com/kr/app/id981110422':android?'https://play.google.com/store/apps/details?id=com.kakao.taxi':'https://www.kakaocorp.com/page/service/service/KakaoT/',
 kmap:q=>'https://map.kakao.com/link/search/'+enc(q),gmap:q=>'https://www.google.com/maps/dir/?api=1&travelmode=transit&destination='+enc(q),rail:()=>'https://www.korail.com/',
 fly:(a,b,d)=>'https://www.google.com/travel/flights?hl=ko&q='+enc(`Flights from ${a} to ${b}${d?' departing '+d:''}`)};
const el=(t,a={},...k)=>{const n=document.createElement(t);for(const [i,v] of Object.entries(a))if(i.startsWith('on'))n[i]=v;else if(v!=null)n.setAttribute(i,v);n.append(...k.filter(x=>x!=null));return n};
const I={pen:'<path d="m5 19 1-4.500L16 4.500l3.500 3.500-10 10zM14 6.500l3.500 3.500"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',back:'<path d="m15 5-7 7 7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',taxi:'<path d="M4 16v-3.2L6 8.6A2 2 0 0 1 7.8 7.5h8.4A2 2 0 0 1 18 8.6l2 4.2V16a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16zM4.4 12.5h15.2M9.5 7.5v-3h5v3M6 17.5V19M18 17.5V19M7.3 15h1.4M15.3 15h1.4"/>',bus:'<rect x="4.5" y="4" width="15" height="14" rx="3"/><path d="M4.5 12h15M12 7v5M8.5 7h7M7.5 18v2M16.5 18v2M7.8 15h1.2M15 15h1.2"/>',train:'<path d="M12 3.5c4 0 6.5 2.6 6.5 7V15a2.5 2.5 0 0 1-2.5 2.5H8A2.5 2.5 0 0 1 5.5 15v-4.500c0-4.400 2.500-7 6.500-7zM8.500 8.500h7M5.500 12.500h13M8 17.500 6 20.500M16 17.500l2 3M12 12.500v2"/>',plane:'<path d="M20.500 4.200c-1-1-2.600-.7-3.600.3l-3.200 3.200L5.500 5.500 4 7l6.600 3.800-3.300 3.300-2.600-.5L3.500 14.800l3.600 2.100 2.100 3.600 1.200-1.200-.5-2.600 3.300-3.300L17 20l1.500-1.500-2.200-8.200 3.200-3.200c1-1 1.900-2 1-2.900z"/>',call:'<path d="M6.500 4h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A16 16 0 0 1 4.500 6.200 2 2 0 0 1 6.500 4z"/>',go:'<path d="M8 16 17 7M9.500 7H17v7.500"/>',copy:'<rect x="8.500" y="8.500" width="11" height="11.500" rx="2.500"/><path d="M15.500 8.500V6A2.500 2.500 0 0 0 13 3.500H7A2.500 2.500 0 0 0 4.500 6v7A2.500 2.500 0 0 0 7 15.500h1.500"/>',eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',bell:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>'};
const ic=k=>{const d=el('span',{'aria-hidden':'true',style:'display:contents'});d.innerHTML=`<svg viewBox="0 0 24 24">${I[k]}</svg>`;return d};
/* 시각: 마을은 서울 시각으로 산다 */
const day=(t=Date.now())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(t),hm=t=>{const d=new Date(t+324e5),h=d.getUTCHours(),m=d.getUTCMinutes();return `${h<12?'오전':'오후'} ${h%12||12}시${m?` ${m}분`:''}`},dur=m=>m<60?`${m}분`:`${Math.floor(m/60)}시간${m%60?` ${m%60}분`:''}`;
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c<11172&&!(c%28)?b:a)};
const word=p=>p.q||p.name;
function trips(){const now=Date.now(),max=day(now+864e5),rows=[];
 for(const r of read(AGENDA)?.agenda||[])if(r.type!=='task'&&!r.done&&r.date&&r.time)rows.push({id:'a'+r.id,t:r.title,at:Date.parse(`${r.date}T${r.time}:00+09:00`),d:r.date});
 if(st.clinic)for(const r of read(CLINIC)?.clinic||[])if(r.date&&r.time)rows.push({id:'c'+r.id,t:r.place,at:Date.parse(`${r.date}T${r.time}:00+09:00`),d:r.date});
 return rows.filter(r=>r.at>now&&r.d<=max).sort((a,b)=>a.at-b.at).map(r=>{const p=st.plan[r.id]||{},place=st.places.find(x=>x.id===p.place)||(p.place===0?null:st.places.find(x=>r.t.includes(x.name))),min=p.min||place?.min||0;return {...r,place,min,leave:min?r.at-(min+st.slack)*6e4:0}})}
/* 화면 */
const hall=el('main',{id:'hall'}),world=el('div',{id:'world'}),pic=el('img',{alt:''}),board=el('button',{id:'board',type:'button'}),say=el('p',{id:'say',role:'status'}),oni=el('div',{id:'oni','data-p':'smile','aria-hidden':'true'});
world.append(pic);for(const [c,f] of [['smile','smile'],['blink','blink'],['w1','wave-1'],['w2','wave-2']])oni.append(el('img',{class:c,src:ONI+f+'.webp',alt:''}));
const WAYS=[['taxi','택시','부르기',taxi],['bus','버스·지하철','가는 길 보기',bus],['train','기차','표 사기',train],['plane','비행기','표 알아보기',plane]];
hall.append(world,el('header',{id:'top'},el('a',{href:'../../village/index.html','aria-label':'마을로 돌아가기'},ic('back')),el('h1',{},'마을 정류장')),board,oni,say,el('nav',{id:'ways','aria-label':'무엇을 타고 가실까요'},...WAYS.map(([i,b,s,f])=>el('button',{type:'button','data-way':i,onclick:()=>open(f)},ic(i),el('span',{},el('b',{},b),el('small',{},s))))));
const veil=el('div',{id:'veil',onclick:()=>close()}),inn=el('div',{id:'in'}),panel=el('section',{id:'panel',role:'dialog','aria-modal':'true','aria-label':'가는 길'},el('button',{id:'x',type:'button','aria-label':'닫기',onclick:()=>close()},ic('x')),inn);
document.body.append(hall,veil,panel);
function fit(){const W=innerWidth,H=innerHeight,tall=W<=H,s=tall?Math.max(Math.min(W*.92,560)/520,.5):Math.max(W/1300,H/900),bw=520*s,x=tall?W/2-595*s:Math.min(0,Math.max(W-1360*s,-40*s)),want=tall?84-290*s:Math.max(96,H*.13)-290*s,y=Math.min(0,Math.max(tall?-1e4:H-1060*s,want));
 world.style.transform=`translate(${x}px,${y}px) scale(${s})`;board.style.cssText=`left:${x+336*s}px;top:${y+291*s}px;width:${518*s}px;height:${331*s}px;--u:${bw/100}px`}
addEventListener('resize',fit);fit();
let seen='';function paint(){const now=Date.now(),h=new Date(now+324e5).getUTCHours(),night=h>=18||h<6;root.dataset.sky=night?'night':'day';const src=`live/hall${night?'-eve':''}.webp`;if(pic.getAttribute('src')!==src)pic.src=src;
 const r=trips()[0];let big,what,foot,talk,cls='';
 if(!r){big='나설 일정이\n없어요';what='';foot=['일정을 적어 두시면 나설 때를 알려 드려요'];talk='어디 가실 때 말씀해 주세요. 타실 것만 눌러 주시면 돼요.'}
 else{const d=r.d===day(now)?'':'내일 ';what=`${d}${hm(r.at)} · ${r.t}`;
  if(!r.min){big='가는 데\n얼마나 걸려요?';foot=['눌러서 한 번만 알려 주세요'];talk='걸리는 시간을 알려 주시면 나설 때를 챙겨 드릴게요.'}
  else{const left=Math.ceil((r.leave-now)/6e4);if(left<=0){big='이제\n나서실 때예요';cls='now';foot=[`가는 데 ${dur(r.min)}`];talk='이제 나서실 때예요. 조심히 다녀오세요.'}else{big=`${d}${hm(r.leave)}에\n나서세요`;foot=left<=180?[el('b',{},`${dur(left)} 남았어요`)]:[`가는 데 ${dur(r.min)}, 여유 ${st.slack}분`];talk=left<=30?'곧 나서실 때예요. 챙기실 것은 없으세요?':d?'내일 나서실 때를 적어 두었어요.':'나서실 때를 제가 보고 있을게요.'}}}
 const sig=big+what;board.className=cls;const st2=el('strong',{class:sig!==seen?'flip':''});big.split('\n').forEach((l,i)=>st2.append(...(i?[el('br'),l]:[l])));
 board.replaceChildren(el('span',{class:'row'},el('span',{},'다음 나설 때'),el('time',{},hm(now))),el('span',{},st2,what&&el('span',{class:'what'},what)),el('span',{class:'foot'},...foot));if(say.textContent!==talk)say.textContent=talk;if(sig!==seen&&seen)wave();seen=sig}
board.onclick=()=>open(next);
/* 온이 */
const calm=matchMedia('(prefers-reduced-motion: reduce)'),wait=t=>new Promise(r=>setTimeout(r,t));let busy=false;async function wave(){if(busy||calm.matches)return;busy=true;for(let i=0;i<3;i++){oni.dataset.p='w1';await wait(420);oni.dataset.p='w2';await wait(420)}oni.dataset.p='smile';busy=false}
setInterval(()=>{if(!busy&&!calm.matches){oni.dataset.p='blink';setTimeout(()=>{if(!busy)oni.dataset.p='smile'},160)}},4300);setTimeout(wave,800);
/* 판 */
let now=null,from=null,dest=null,line=null;
const note=t=>{if(line)line.textContent=t};
function draw(f,...a){now=()=>draw(f,...a);line=el('p',{id:'note',role:'status'});inn.replaceChildren(...[f(...a)].flat(9).filter(Boolean),line)}
function open(f,...a){if(!document.body.classList.contains('open'))from=document.activeElement;dest=null;document.body.classList.add('open');hall.inert=true;draw(f,...a);inn.scrollTop=0;panel.querySelector('#x').focus({preventScroll:true})}
function turn(f,...a){draw(f,...a);inn.scrollTop=0}
function close(){if(location.hash)history.replaceState(null,'',location.pathname);document.body.classList.remove('open');hall.inert=false;paint();from?.focus?.()}
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const s=document.querySelector('#show');if(s)s.remove();else if(document.body.classList.contains('open'))close()});
const h2=t=>el('h2',{},t),p=(...t)=>el('p',{},...t),tell=(...t)=>el('p',{class:'tell'},...t);
const link=(c,i,url,t,s,pre)=>el('a',{class:c,href:url,target:'_blank',rel:'noopener noreferrer',onclick:pre},ic(i),el('span',{},t,s&&el('small',{},s)),c==='sub'||i==='go'?null:ic('go'));
const act=(c,i,t,s,f)=>el('button',{class:c,type:'button',onclick:f},ic(i),el('span',{},t,s&&el('small',{},s)));
const phone=(n,t,s)=>el('a',{class:'sub',href:'tel:'+n.replace(/\D/g,'')},ic('call'),el('span',{},t,el('small',{},s)));
async function copy(t,ok){try{await navigator.clipboard.writeText(t);note(ok)}catch{const a=el('textarea',{style:'position:fixed;opacity:0'});a.value=t;panel.append(a);a.select();const y=document.execCommand('copy');a.remove();note(y?ok:`복사하지 못했어요. 직접 적어 주세요: ${t}`)}}
const pick=(on,t,s,f)=>el('button',{class:'pick',type:'button','aria-pressed':String(on),onclick:f},el('i'),el('span',{},el('b',{},t),s&&el('small',{},s)));
/* 어디로: 나설 일정의 곳이 먼저, 그다음 자주 가는 곳 */
function where(f){const r=trips().find(x=>x.place);if(dest===null)dest=r?r.place.id:'';const list=[...st.places].sort((a,b)=>(b.id===r?.place.id)-(a.id===r?.place.id));
 return [el('div',{class:'list'},...list.map(x=>pick(dest===x.id,x.name,[x.id===r?.place.id?`${r.d===day()?'오늘':'내일'} ${hm(r.at)}에 가실 곳`:'',x.q].filter(Boolean).join(' · '),()=>{dest=x.id;now()}))),list.length?el('button',{class:'text',type:'button',onclick:()=>turn(edit,null,f)},'다른 곳 적어 두기'):[p('자주 가시는 곳을 한 번만 적어 두시면 다음부터는 누르기만 하시면 돼요.'),act('main','pen','가실 곳 적어 두기','',()=>turn(edit,null,f))]]}
const chosen=()=>st.places.find(x=>x.id===dest);
/* 전화로 부르기: 낮에는 전국 02-114(8~19시), 저녁에는 서울 02-120(22시까지) */
const call=()=>{const h=new Date(Date.now()+324e5).getUTCHours();return h>=19&&h<22?phone('02-120','전화로 부르기 02-120','서울에서 밤 10시까지. 6번을 누르세요'):phone('02-114','전화로 부르기 02-114','전국 어디서나, 아침 8시부터 저녁 7시까지')};
function taxi(){const w=where(taxi),d=chosen();return [h2('택시로 어디 가세요?'),w,...(d?[link('main','taxi',OUT.kakaot(),'카카오 T로 가기','',()=>{copy(word(d),'목적지를 복사했어요. 카카오 T의 목적지 칸에 붙여 넣으세요.')}),p('앱 소개 화면이 먼저 나오면 "열기"를 누르세요. 목적지는 복사만 해 드리고, 카카오 T로 저절로 넘어가지 않아요.'),
 act('sub','eye','기사님께 보여 드리기','가실 곳을 큰 글씨로',()=>show(d)),act('sub','copy','피클에게 부탁할 말 복사','피클 앱에 붙여 넣으시면 돼요',()=>copy(`${word(d)}까지 가는 택시를 불러 줘.`,'복사했어요. 피클에 붙여 넣으세요.'))]:[]),call()]}
function bus(){const w=where(bus),d=chosen(),q=d&&word(d);return [h2('버스·지하철로 어디 가세요?'),w,...(d?[tell('누르시면 ',el('b',{},`"${q}"`),' 이 말이 그 지도로 넘어가요. 지금 계신 곳은 여기서 보내지 않아요.'),link('main','bus',OUT.kmap(q),'카카오맵에서 찾기'),p('장소가 나오면 "길찾기"를 한 번 더 누르세요.'),link('sub','go',OUT.gmap(q),'구글 지도로 가는 길 바로 보기','대중교통 길이 바로 나와요')]:[])]}
function train(){return [h2('기차표'),p('KTX와 SRT 표를 코레일에서 함께 사실 수 있어요.'),link('main','train',OUT.rail(),'코레일에서 표 사기'),phone('1588-7788','전화로 물어보기 1588-7788','코레일 고객센터'),tell('코레일로 넘어가는 내용은 없어요. 역과 날짜는 그곳에서 고르시면 돼요.')]}
let way=0,when='';function plane(){const [a,b]=way?['SYR','ICN']:['ICN','SYR'];return [h2('비행기표'),el('div',{class:'list'},pick(!way,'인천에서 코틀랜드로','시러큐스 공항으로 가요',()=>{way=0;now()}),pick(!!way,'코틀랜드에서 인천으로','시러큐스 공항에서 떠나요',()=>{way=1;now()})),el('label',{class:'field'},'떠나는 날',el('input',{type:'date',value:when,min:day(),onchange:e=>{when=e.target.value;now()}})),link('main','plane',OUT.fly(a,b,when),'구글에서 표 알아보기'),tell('공항과 날짜만 구글로 넘어가요. 표를 사는 곳은 그다음에 고르세요.'),el('a',{class:'sub',href:HOME+'?tower=1&trip#map'},ic('go'),el('span',{},'시계탑에서 자세히 고르기',el('small',{},'다른 공항, 사람 수, 돌아오는 날')))]}
/* 다음 나설 때 */
const MIN=[20,30,40,60,90,120];
function next(id){const L=trips(),r=L.find(x=>x.id===id)||L[0],sw=el('button',{class:'pick',type:'button','aria-pressed':String(st.clinic),onclick:()=>{st.clinic=!st.clinic;if(!keep())st.clinic=!st.clinic;now()}},el('i'),el('span',{},el('b',{},'병원 가는 날도 함께 보기'),el('small',{},'건강생활센터에 적으신 날과 시간을 이 안내판에 보여요')));
 if(!r)return [h2('나설 일정이 없어요'),p('오늘과 내일 일정 가운데 시간이 적힌 것을 보여 드려요.'),el('a',{class:'main',href:HOME+'#study/schedule'},'일정 적으러 가기'),sw];
 const set=(k,v)=>{const old=st.plan;st.plan={...Object.fromEntries(Object.entries(st.plan).filter(([i])=>L.some(x=>x.id===i))),[r.id]:{...st.plan[r.id],[k]:v}};if(!keep())st.plan=old;now()},d=r.d===day()?'오늘 ':'내일 ';
 return [h2(r.t),el('div',{class:'sum'},el('b',{},r.min?(r.leave<=Date.now()?'이제 나서실 때예요':`${d}${hm(r.leave)}에 나서세요`):`${d}${hm(r.at)}`),p(r.min?`${hm(r.at)}까지, 가는 데 ${dur(r.min)}에 여유 ${st.slack}분을 더했어요. 직접 알려 주신 시간으로 셈했고, 길이 막히는 것은 들어 있지 않아요.`:'걸리는 시간을 고르시면 나설 때를 셈해 드려요.')),
 el('h3',{},'가는 데 얼마나 걸려요?'),el('div',{class:'chips'},...MIN.map(m=>el('button',{type:'button','aria-pressed':String(r.min===m),onclick:()=>set('min',m)},dur(m)))),
 r.min&&r.leave>Date.now()&&act('main','bell','휴대폰 달력에 알림 넣기','',()=>ics(r)),r.min&&r.leave>Date.now()&&p('정류장은 열려 있을 때만 알려 드릴 수 있어요. 달력에 넣어 두시면 닫아 두셔도 휴대폰이 울려요.'),
 st.places.length>0&&[el('h3',{},'어디로 가세요?'),el('div',{class:'chips'},...st.places.map(x=>el('button',{type:'button','aria-pressed':String(r.place?.id===x.id),onclick:()=>set('place',r.place?.id===x.id?0:x.id)},x.name)))],
 L.length>1&&[el('h3',{},'그다음 일정'),el('div',{class:'list'},...L.filter(x=>x.id!==r.id).slice(0,3).map(x=>el('button',{class:'pick',type:'button',onclick:()=>turn(next,x.id)},el('span',{},el('b',{},x.t),el('small',{},`${x.d===day()?'오늘':'내일'} ${hm(x.at)}`)))))],sw]}
function ics(r){const z=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,''),s=t=>t.replace(/\\/g,'\\\\').replace(/[,;]/g,'\\$&').replace(/\r?\n/g,' '),al=m=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:나설 때',`TRIGGER:-PT${m}M`,'END:VALARM'];
 const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MYON//Station//KO','BEGIN:VEVENT',`UID:${r.id}-${r.at}@myon-station`,`DTSTAMP:${z(Date.now())}`,`DTSTART:${z(r.leave)}`,`DTEND:${z(r.at)}`,`SUMMARY:${s(`나설 때: ${r.t}`)}`,...al(10),...al(0),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const a=el('a',{href:URL.createObjectURL(new Blob([body],{type:'text/calendar;charset=utf-8'})),download:'나설때.ics'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);note('받은 파일을 누르시면 달력에 들어가요. 일정 이름과 시간만 들어 있어요.')}
/* 자주 가는 곳: 한 번만 적는다 */
function edit(id,back){const o=st.places.find(x=>x.id===id),name=el('input',{maxlength:20,placeholder:'예: 부모님 병원',value:o?.name||'',autocomplete:'off'}),q=el('input',{maxlength:60,placeholder:'예: 병원 이름이나 주소',value:o?.q||'',autocomplete:'off'});let min=o?.min||0;
 const chips=el('div',{class:'chips'},...MIN.map(m=>el('button',{type:'button','aria-pressed':String(min===m),onclick:e=>{min=min===m?0:m;for(const b of chips.children)b.setAttribute('aria-pressed',String(b===e.currentTarget&&!!min))}},dur(m))));
 return [h2(o?'가실 곳 고치기':'가실 곳 적어 두기'),el('label',{class:'field'},'뭐라고 부를까요?',name),el('label',{class:'field'},'지도에서 찾을 이름이나 주소',q),el('h3',{},'가는 데 얼마나 걸려요?'),chips,
 act('main','ok','적어 두기','',()=>{const n=name.value.trim()||q.value.trim().slice(0,20);if(!n){note('이름이나 주소 가운데 하나는 적어 주세요.');name.focus();return}const v={id:o?.id||Date.now().toString(36),name:n,q:q.value.trim(),min},old=st.places;st.places=o?old.map(x=>x.id===o.id?v:x):[...old,v];if(!keep()){st.places=old;return}dest=v.id;turn(back)}),
 tell('이 기기에만 남아요. 지도를 누르실 때만 그 지도로 넘어가요.'),
 !o&&st.places.length>0&&[el('h3',{},'적어 둔 곳'),el('div',{class:'chips'},...st.places.map(x=>el('button',{type:'button',onclick:()=>turn(edit,x.id,back)},x.name+' 고치기')))],
 el('div',{class:'ends'},el('button',{class:'text',type:'button',onclick:()=>turn(back)},'돌아가기'),o&&el('button',{class:'text',type:'button',onclick:e=>{if(e.target.dataset.sure){st.places=st.places.filter(x=>x.id!==o.id);keep();dest=null;turn(back)}else{e.target.dataset.sure=1;e.target.textContent='한 번 더 누르시면 지워요'}}},'이곳 지우기'))]}
function show(d){const s=el('section',{id:'show',role:'dialog','aria-modal':'true','aria-label':'기사님께 보여 드리기'},el('small',{},'기사님, 여기로 가 주세요'),el('b',{},d.q||d.name),el('button',{type:'button',onclick:()=>s.remove()},'닫기'));document.body.append(s);s.querySelector('button').focus()}
/* 다른 방에서 바로: station/#taxi, #bus, #train, #plane, #next */
const jump=()=>{const f={taxi,bus,train,plane,next}[location.hash.slice(1)];if(f)open(f)};
paint();jump();addEventListener('hashchange',jump);setInterval(()=>{if(!document.hidden)paint()},5000);for(const e of ['storage','pageshow'])addEventListener(e,paint);document.addEventListener('visibilitychange',()=>{if(!document.hidden)paint()});
})();
