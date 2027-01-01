// 은혜의 뜰 회원용: 이름과 초대번호 6자리로 들어오기, 휴대폰에 깔기 안내, 임원의 초대와 승인.
// 시험본이라 모든 기록은 이 브라우저 안에만 남는다. 여러 휴대폰을 잇는 것은 서버를 붙인 뒤에 된다.
(()=>{'use strict';
const SS=window.MYON30Storage,DEV='sy7-device-v1',TRY='sy7-try-v1',WEEK=7*864e5,src=n=>new URL(n,document.baseURI).href,img=(n,c='giI')=>'<img class="'+c+'" src="'+src('em/'+n+'.webp')+'" alt="" width="48" height="48">';
const same=(a,b)=>a.replace(/\s+/g,'')===b.replace(/\s+/g,''),nice=c=>c.slice(0,3)+' '+c.slice(3),rnd=()=>to64(crypto.getRandomValues(new Uint8Array(24)));
const read=(k,d)=>{try{return JSON.parse(SS.getItem(k))||d}catch{return d}},dev=()=>read(DEV,null);
const sync=()=>{s.people=sharedState().people},who=id=>s.people.findIndex(p=>p.memberId===id&&!p.withdrawn);
const ago=t=>{const d=new Date(t),h=d.getHours();return (d.toDateString()===new Date().toDateString()?'오늘':(d.getMonth()+1)+'월 '+d.getDate()+'일')+' '+(h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(d.getMinutes()?' '+d.getMinutes()+'분':'')};
/* ---------- 어느 휴대폰인지 ---------- */
const UA=navigator.userAgent,look=new URLSearchParams(location.search).get('look'),ios=/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1;
const standalone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const kind=()=>look||(standalone()?'app':/KAKAOTALK/i.test(UA)?(ios?'kakao-iphone':'kakao-galaxy'):ios?'iphone':/SamsungBrowser/.test(UA)?'samsung':/Android/.test(UA)?'galaxy':'pc');
let skip=false,offer=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e;if($('giInstall'))$('giInstall').hidden=false});
addEventListener('appinstalled',()=>{offer=null;if($('giSteps'))$('giSteps').innerHTML='<p class="giBig">다 깔았어요</p><p>이 창을 닫고, 휴대폰 첫 화면에서 꽃 그림 “은혜의 뜰”을 눌러 주세요.</p>'});
const share='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4l4 4M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',dots=(h)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+[5,12,19].map(v=>'<circle cx="'+(h?v:12)+'" cy="'+(h?12:v)+'" r="2.1" fill="currentColor"/>').join('')+'</svg>',lines='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const HOW={
'kakao-galaxy':['먼저 카카오톡에서 나와요',[[dots(),'오른쪽 아래 점 세 개를 눌러요'],['','“다른 브라우저로 열기”를 눌러요'],['','새로 열린 화면에서 이어서 해요']]],
'kakao-iphone':['먼저 카카오톡에서 나와요',[[share,'오른쪽 아래 공유 단추를 눌러요'],['','“Safari로 열기”를 눌러요'],['','새로 열린 화면에서 이어서 해요']]],
iphone:['휴대폰에 깔아 주세요',[[dots(1),'점 세 개를 누르고 “공유”를 눌러요'],[share,'“홈 화면에 추가”를 눌러요'],['','“추가”를 누르면 끝이에요']]],
samsung:['휴대폰에 깔아 주세요',[[lines,'오른쪽 아래 줄 세 개를 눌러요'],['','“현재 페이지 추가”를 눌러요'],['','“홈 화면”을 고르고 “추가”를 눌러요']]],
galaxy:['휴대폰에 깔아 주세요',[[dots(),'오른쪽 위 점 세 개를 눌러요'],['','“홈 화면에 추가”를 눌러요'],['','“설치”를 누르면 끝이에요']]]};
/* ---------- 들어오는 화면 ---------- */
let timer=0;const g1=gateScreen;
gateScreen=function(change){clearInterval(timer);if(change===true)SS.removeItem(DEV);sync();g1(change);const f=$('gateForm'),d=dev(),me=d&&s.people[who(d.id)],k=kind();f.onsubmit=e=>e.preventDefault();
 const foot=(t,fn)=>{const j=$('gateJoin')||$('gateChange');if(!j)return;j.hidden=!t;j.style.display=t?'':'none';j.textContent=t||'';j.onclick=fn||null};
 const help=entrance.querySelector('.gmHelpBox');help.querySelector('p').textContent='초대번호가 없거나 열리지 않으면 임원에게 말씀해 주세요.';help.querySelector('small').textContent='시험용이에요. 실제 이름은 넣지 마세요.';
 const b=document.createElement('button');b.type='button';b.id='giTestOfficer';b.textContent='시험 임원으로 둘러보기';b.onclick=testOfficer;$('gateTestMember').after(b);
 entrance.dataset.gi='';
 if(d&&me?.proof&&d.ok){f.innerHTML='<p class="giBig">'+esc(me.name)+' 님, 반가워요</p><p class="giP">오늘의 말씀이 기다리고 있어요.</p><div role="alert" id="gateError"></div><button id="gateSubmit" type="submit">들어가기</button>';foot('다른 이름으로 들어가기',()=>ask('이 기기에서 이름을 지울까요?','다시 들어오려면 임원에게 초대번호를 새로 받아야 해요.','지우기',()=>gateScreen(true)));f.onsubmit=e=>{e.preventDefault();enter()};return}
 if(d&&me?.claim){entrance.dataset.gi='wait';f.innerHTML='<div class="giWait">'+img('news','giL')+'<p class="giBig">'+esc(me.name)+' 님,<br>신청을 잘 받았어요</p><p class="giP">임원이 확인하면 바로 열려요.<br>창을 닫으셔도 괜찮아요.</p></div><div role="alert" id="gateError"></div>';foot('이름을 잘못 적었어요',()=>{sync();const i=who(d.id);if(s.people[i]?.claim){delete s.people[i].claim;s.people[i].pending=false;save()}gateScreen(true)});timer=setInterval(check,1500);return}
 const lost=d&&!d.ok?'신청이 돌아왔어요. 임원에게 말씀해 주세요.':d?'이 기기의 문이 닫혔어요. 다시 들어오시려면 임원에게 초대번호를 받아 주세요.':'';
 if(HOW[k]&&!skip&&!lost){const [t,L]=HOW[k];entrance.dataset.gi='how';f.innerHTML='<div id="giSteps"><p class="giBig">'+t+'</p><button type="button" id="giInstall"'+(offer?'':' hidden')+'>휴대폰에 깔기</button><ol class="giOl">'+L.map(([i,x])=>'<li><span>'+x+'</span>'+(i?'<i>'+i+'</i>':'')+'</li>').join('')+'</ol>'+(k.startsWith('kakao')?'':'<p class="giNote"><img src="'+src('icon-192.png')+'" alt="" width="60" height="60"><span>깐 다음에는 첫 화면의 이 꽃을 눌러 주세요.</span></p>')+'</div>';
  $('giInstall').onclick=async()=>{const o=offer;if(!o)return;offer=null;$('giInstall').hidden=true;await o.prompt()};foot('깔지 않고 들어가기',()=>{skip=true;gateScreen()});return}
 entrance.dataset.gi='join';f.innerHTML=(lost?'<p class="giLost">'+lost+'</p>':'<p class="giBig">처음 한 번만 적어 주세요</p>')+'<label class="giL1" for="giName">이름</label><input id="giName" autocomplete="name" maxlength="24" required><label class="giL1" for="giCode">초대번호 6자리</label><input id="giCode" inputmode="numeric" autocomplete="one-time-code" maxlength="7" required><label><input type="checkbox" id="giOk">내 이름을 회원 확인에 쓰는 데 동의해요</label><div role="alert" id="gateError"></div><button id="gateSubmit" type="submit">들어가기 부탁하기</button>';
 foot(HOW[k]?'휴대폰에 까는 방법':'',()=>{skip=false;SS.removeItem(DEV);gateScreen()});$('giCode').oninput=e=>{const v=e.target.value.replace(/\D/g,'').slice(0,6);e.target.value=v.length>3?nice(v):v};f.onsubmit=e=>{e.preventDefault();apply()}};
const say=t=>{$('gateError').textContent=t};
let busy=false;
async function apply(){if(busy)return;const name=$('giName').value.trim(),code=$('giCode').value.replace(/\D/g,''),box=$('giCode'),T=read(TRY,{n:0,until:0});
 if(!name)return say('이름을 적어 주세요.');if(code.length!==6)return say('초대번호 숫자 6자리를 적어 주세요.');if(!$('giOk').checked)return say('동의하는 곳을 눌러 표시해 주세요.');
 if(T.until>Date.now())return say('여러 번 맞지 않았어요. '+Math.ceil((T.until-Date.now())/6e4)+'분 뒤에 다시 해 주세요.');
 busy=true;say('확인하고 있어요.');$('gateSubmit').disabled=true;
 try{sync();let hit;for(const p of s.people)if(p.invite&&!p.withdrawn&&p.expires>Date.now()&&same(p.name,name)&&(await pinProof(code,p.invite.salt)).digest===p.invite.digest){hit=p.memberId;break}
  if(box!==$('giCode'))return;
  if(!hit){const n=T.n+1;SS.setItem(TRY,JSON.stringify(n>=5?{n:0,until:Date.now()+6e5}:{n,until:0}));return say('이름과 초대번호가 맞지 않아요. 받은 말과 똑같이 적어 주세요. 7일이 지난 번호는 쓸 수 없어요.')}
  const token=rnd(),claim=await pinProof(token);sync();const p=s.people[who(hit)];if(!p?.invite)return say('이 번호는 쓸 수 없어요. 임원에게 말씀해 주세요.');
  if(p.claim)p.again=true;p.claim=claim;p.pending=!p.proof;p.asked=Date.now();save();if(!local)return say('이 기기에 저장하지 못했어요.');
  SS.setItem(DEV,JSON.stringify({id:hit,token,ok:false}));SS.removeItem(TRY);gateScreen()
 }finally{busy=false;if($('gateSubmit'))$('gateSubmit').disabled=false}}
/* 승인되면 기다리던 화면이 저절로 열린다 */
let checking=false;
async function check(){const d=dev();if(checking||!d||entrance.hidden||officer)return;checking=true;try{sync();const p=s.people[who(d.id)];if(p?.claim)return;
 if(p?.proof&&(await pinProof(d.token,p.proof.salt)).digest===p.proof.digest){clearInterval(timer);SS.setItem(DEV,JSON.stringify({...d,ok:true}));enter();return}
 clearInterval(timer);gateScreen()}finally{checking=false}}
function open(id){const i=who(id);g29SetMyId(id);s.meIdx=i;s.meName=s.people[i].name;entering=true;go('home');entrance.classList.add('opening');entrance.inert=true;
 setTimeout(()=>{if(!entrance.hidden&&signedMember){exitGate();lydiaAt('home',true)}},matchMedia('(prefers-reduced-motion:reduce)').matches?10:900)}
async function enter(){const d=dev();if(!d||entering||officer)return;const b=$('gateSubmit');if(b)b.disabled=true;sync();const p=s.people[who(d.id)];
 if(p?.proof&&(await pinProof(d.token,p.proof.salt)).digest===p.proof.digest)return open(d.id);
 SS.setItem(DEV,JSON.stringify({...d,ok:true,closed:true}));const x=who(d.id);if(x>-1){SS.setItem(DEV,JSON.stringify({id:'closed',token:'',ok:true}))}gateScreen()}
function testOfficer(){if(entering||officer||entrance.hidden)return;const id='MYON30-GRACE-TEST-OFFICER';sync();if(who(id)<0){s.people.push({name:'시험 임원',role:'임원',isOfficer:true,memberId:id});save()}open(id)}
/* 그만 보기를 누르면 열려 있던 화면도 닫힌다 */
addEventListener('storage',()=>{sync();if(signedMember&&!officer){const i=who(signedMember);if(i<0){D.close();g29SetMyId('');s.meIdx=null;s.meName='';go('home');gateScreen();return}if(D.open&&$('giMgr'))inviteManager();else if(!D.open&&page==='home')render()}else if(!entrance.hidden&&entrance.dataset.gi==='wait')check()});
/* ---------- 임원: 초대, 승인, 그만 보기 ---------- */
const ask=(t,b,y,fn)=>{pop(t,'<p>'+b+'</p>'+btn(y,'giYes()','btn')+btn('그대로 두기','D.close()','btn outline'));window.giYes=()=>{D.close();fn()}};
const waiting=()=>s.people.filter(p=>p.claim&&!p.withdrawn);
inviteManager=function(){if(!canApprove())return;sync();const P=s.people.map((p,i)=>({...p,i})).filter(p=>!p.withdrawn),W=P.filter(p=>p.claim),I=P.filter(p=>p.invite&&!p.claim),M=P.filter(p=>p.proof||p.isOfficer&&p.memberId);
 pop('회원 초대','<div id="giMgr">'+(W.length?'<h3>'+img('heart')+'기다리는 분 '+W.length+'명</h3>'+W.map(p=>'<div class="giCard"><b>'+esc(p.name)+'</b><small>'+(p.proof?'새 휴대폰으로 ':'')+ago(p.asked)+' 신청</small>'+(p.again?'<small class="giWarn">두 번 신청했어요. 본인께 확인해 주세요.</small>':'')+'<div class="gmTwo">'+btn('승인하기',"giApprove('"+p.memberId+"')",'btn giGo')+btn('돌려보내기',"giBack('"+p.memberId+"')",'btn outline')+'</div></div>').join(''):'')
 +(mayInvite()?'<h3>'+img('news')+'새로 초대하기</h3><label class="giL1" for="giWho">초대할 분 이름</label><input id="giWho" maxlength="24" autocomplete="off">'+btn('초대번호 만들기','giMake()','btn giGo'):'')
 +(mayInvite()&&I.length?'<h3>'+img('key')+'번호를 드린 분</h3>'+I.map(p=>'<div class="giLine"><span><b>'+esc(p.name)+'</b><small>'+(p.expires>Date.now()?'아직 안 들어왔어요':'7일이 지났어요')+'</small></span>'+btn('새 번호',"giAgain('"+p.memberId+"')",'btn outline')+'</div>').join(''):'')
 +(mayInvite()&&M.length?'<h3>'+img('woman')+'함께하는 분 '+M.length+'명</h3>'+M.map(p=>'<div class="giLine"><span><b>'+esc(p.name)+'</b>'+(p.isOfficer?'<small>임원</small>':'')+'</span>'+(p.memberId===signedMember?'<small>나</small>':btn('고치기',"giEdit('"+p.memberId+"')",'btn outline'))+'</div>').join(''):'')+'<p id="err" role="alert"></p></div>')};
const at=id=>{sync();return s.people[who(id)]},number=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
window.giMake=async()=>{if(!mayInvite())return;const name=val('giWho').trim();if(!name)return err('이름을 적어 주세요.');sync();const old=s.people.find(p=>!p.withdrawn&&(p.proof||p.invite)&&same(p.name,name));if(old)return err(old.proof?'이미 함께하는 분이에요. 휴대폰을 바꾸셨으면 아래 “고치기”를 눌러 주세요. 이름이 같은 다른 분이면 “김은혜 2”처럼 적어 주세요.':'이미 번호를 드린 분이에요. 아래 “새 번호”를 눌러 주세요.');const id='G'+crypto.randomUUID();await issue(id,name)};
async function issue(id,name){const code=number(),invite=await pinProof(code);if(!mayInvite())return;sync();let p=s.people[who(id)];if(!p){p={name,role:'회원',memberId:id};s.people.push(p)}p.invite=invite;p.expires=Date.now()+WEEK;delete p.claim;delete p.again;p.pending=!p.proof;save();if(!local)return err('저장하지 못했어요.');
 const url=location.origin+location.pathname,text=p.name+' 님, 은혜의 뜰에 초대합니다.\n신양교회 7여전도회 앱이에요. (시험용)\n\n여는 곳\n'+url+'\n\n초대번호 '+nice(code)+'\n\n적으실 이름 '+p.name+'\n번호는 혼자만, 7일 동안 쓸 수 있어요.';
 pop(p.name+' 님의 초대번호','<p class="giNum" id="giNum">'+nice(code)+'</p><p class="giC">한 분만, 7일 동안 쓸 수 있어요.<br>이 창을 닫으면 번호가 다시 보이지 않아요.</p>'+btn('카카오톡으로 보내기','giSend()','btn giGo')+'<p class="giC" id="giSent" role="status">단체방이 아니라 그분 대화방으로 보내 주세요.</p>'+btn('회원 초대로 돌아가기','inviteManager()','btn outline'));
 window.giSend=async()=>{if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(text);$('giSent').textContent='초대하는 말을 복사했어요. 그분 대화방에 붙여 넣어 주세요.'}catch{$('giSent').innerHTML='<textarea rows="8" readonly>'+esc(text)+'</textarea>'}}}
window.giAgain=id=>{const p=at(id);if(p&&mayInvite())issue(id,p.name)};
window.giApprove=id=>{const p=at(id);if(!canApprove()||!p?.claim)return;p.proof=p.claim;p.pending=false;for(const k of ['claim','invite','expires','again','asked'])delete p[k];save();render();inviteManager();toast(p.name+' 님이 들어오실 수 있어요.')};
window.giBack=id=>{const p=at(id);if(!canApprove()||!p?.claim)return;ask(p.name+' 님의 신청을 돌려보낼까요?','쓰던 초대번호도 함께 지워요. 다시 초대할 수 있어요.','돌려보내기',()=>{const q=at(id);if(!q)return;for(const k of ['claim','invite','expires','again','asked'])delete q[k];if(q.proof)q.pending=false;else q.withdrawn=true;save();render();inviteManager()})};
window.giEdit=id=>{const p=at(id);if(!mayInvite()||!p)return;pop(p.name+' 님','<div class="gmList">'+[['key','휴대폰을 바꾸셨어요','새 번호를 드려요. 승인하면 옛 휴대폰은 닫혀요.',"giAgain('"+id+"')"],['heart',p.isOfficer?'임원을 그만하셨어요':'임원으로 세우기',p.isOfficer?'초대와 승인을 할 수 없게 돼요.':'초대와 승인을 할 수 있게 돼요.',"giOfficer('"+id+"')"],['card','그만 보기','그분 휴대폰에서 은혜의 뜰이 닫혀요.',"giStop('"+id+"')"]].map(([i,t,x,a])=>btn(img(i,'gmI')+'<span class="grow"><b>'+t+'</b><small>'+x+'</small></span>',a,'gmRow')).join('')+'</div>'+btn('돌아가기','inviteManager()','btn outline'))};
window.giOfficer=id=>{const p=at(id);if(!mayInvite()||!p||id===signedMember)return;p.isOfficer=!p.isOfficer;p.role=p.isOfficer?'임원':'회원';save();inviteManager()};
window.giStop=id=>{const p=at(id);if(!mayInvite()||!p||id===signedMember)return;ask(p.name+' 님을 그만 보기로 할까요?','그분 휴대폰에서 은혜의 뜰이 닫혀요. 쓰신 글은 남아요.','그만 보기',()=>{const q=at(id);if(!q)return;for(const k of ['proof','claim','invite','expires','again'])delete q[k];q.withdrawn=true;q.isOfficer=false;q.approver=false;save();render();inviteManager();toast(q.name+' 님의 문을 닫았어요.')})};
/* 비밀번호를 쓰던 자리 정리 */
requestInvite=()=>{if(signedMember||officer)return;gateScreen()};
leaveTest=()=>{if(!g29FindMyMember()||officer)return;ask('은혜의 뜰을 그만 쓰실까요?','이 기기에서 이름을 지우고 문을 닫아요. 쓰신 글은 남아요.','그만 쓰기',()=>{const i=who(signedMember);if(i<0)return;s.people[i]={name:'탈퇴 회원',role:'회원',withdrawn:true};SS.removeItem(DEV);signOutTest()})};
const info0=openSelfSignup;openSelfSignup=function(){info0.apply(this,arguments);const l=$('suPin')?.closest('label');if(l)l.hidden=true,l.style.display='none'};
/* 임원에게만: 더 보기의 맨 위와 첫 화면의 알림 */
const more0=gmMore;window.gmMore=()=>{more0();if(canApprove()&&!D.querySelector('.giTop'))D.querySelector('.gmList').insertAdjacentHTML('afterbegin',btn(img('news','gmI')+'<span class="grow"><b>회원 초대</b><small>'+(waiting().length?waiting().length+'명이 기다려요':'초대하고 승인해요')+'</small></span>','inviteManager()','gmRow giTop'))};
const r0=render;render=function(){r0();if(page==='home'&&!inside&&canApprove()&&waiting().length&&!$('giAlert'))$('main').insertAdjacentHTML('afterbegin','<button type="button" id="giAlert" onclick="inviteManager()">'+img('heart')+'<span>'+esc(waiting()[0].name)+' 님'+(waiting().length>1?' 외 '+(waiting().length-1)+'분이':'이')+' 기다려요</span><b>보기</b></button>')};
D.addEventListener('close',()=>setTimeout(()=>{if(!D.open&&entrance.hidden&&page==='home'&&canApprove()&&waiting().length&&!$('giAlert'))render()}));
if(!entrance.hidden)gateScreen();render();
})();
