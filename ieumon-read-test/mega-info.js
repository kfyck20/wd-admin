/* N34 메가종합금융 온이: 보험사 변경 확인. 기존 업무매뉴얼(N10)을 그대로 읽고, 새 소식은 비교 → 확인 → 승인을 거친 것만 안내에 반영한다.
   서버와 DB는 쓰지 않는다. 새 소식과 승인 기록은 TEST로 이 브라우저(ieumon:)에만 둔다. N34 비공개 자료함을 승인받아 열면 load/save 두 곳만 바꾸면 된다 */
window.MegaInfo=(()=>{'use strict';
const KEY='ieumon:mega-info-1',OLD=90,ALL='모든 보험사',KINDS=['상품','약관','전산','보안','청구','수납','계약변경','고객센터'],WHO={owner:'최윤경 지점장',guest:'고은희 총무',rep:'육근성 대표',hyungmin:'형민 팀장',oni:'온이 점검'};
const DATA=window.MEGA_INFO,BASE=DATA.items,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date()),day=s=>s?s.replace(/^(\d{4})-0?(\d+)-0?(\d+)$/,'$1. $2. $3.'):'';
/* 2026-12-29에 공식 자료에서 찾은 변경 후보. 아직 아무도 승인하지 않았으므로 온이는 내용을 답으로 말하지 않는다 */
const SEED=[
 {id:'s1',co:ALL,kind:'상품',t:'오래된 실손보험 할인 두 가지',type:'신설',before:'',after:'2013년 3월 이전에 가입한 1·2세대 실손 가운데 재가입 조건이 없는 계약이 대상입니다. 5세대로 바꾸면 3년 동안 보험료의 50%를 할인하거나(2027년 5월 22일까지), 지금 계약을 두고 일부 보장을 빼서 할인받을 수 있습니다.',eff:'2026-11-23',src:'https://m.korea.kr/briefing/pressReleaseView.do?newsId=156789917',grade:'공식 원문'},
 {id:'s2',co:ALL,kind:'청구',t:'실손24 미청구 보험금 찾기',type:'예정',before:'',after:'최근 3년 동안 청구하지 않은 실손보험금을 카드 결제정보로 찾아 주는 서비스가 2027년 1분기에 나올 예정입니다.',eff:'',src:'https://m.korea.kr/briefing/pressReleaseView.do?newsId=156789917',grade:'공식 원문'},
 {id:'s3',co:'교보생명',kind:'청구',t:'디지털 청구 금액',type:'변경',target:id('교보생명','청구',/접수/),before:'일반 디지털 청구는 500만원 이하입니다. (2023년 안내 PDF)',after:'홈페이지와 모바일 청구는 1,000만원 이하입니다. 필요하면 원본을 요청할 수 있습니다.',eff:'',src:'https://www.kyobo.com/dgt/web/customer/support/need-papers/list',grade:'공식 원문'},
 {id:'s4',co:'신한라이프',kind:'청구',t:'사본으로 낼 수 있는 금액',type:'변경',target:id('신한라이프','청구',/서류/),before:'사본은 500만원 이하까지 인정합니다. (2021년 7월 안내 PDF)',after:'사본은 3,000만원 이하까지 인정합니다. 심사할 때 원본을 요구할 수 있습니다.',eff:'',src:'https://www.shinhanlife.co.kr/hp/cdhf0020t02.do',grade:'업무매뉴얼 기록'},
 {id:'s5',co:'NH농협손해보험',kind:'청구',t:'사본으로 낼 수 있는 금액',type:'상충',target:id('NH농협손해보험','청구',/서류/),before:'사본은 300만원 이하까지 인정합니다. (청구서 V16)',after:'사본은 100만원 이하까지 인정합니다. (다른 공식 청구서 4쪽)',eff:'',src:'https://www.nhfire.co.kr/file/service/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C.pdf#page=4',grade:'업무매뉴얼 기록'}
].map(x=>({state:'wait',by:'oni',seen:'2026-12-29',...x}));
function id(co,kind,re){return BASE.find(i=>i.co===co&&i.kind===kind&&re.test(i.t))?.id||''}
let mem=null;
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v?.cands){const have=new Set(v.cands.map(c=>c.id));for(const s of SEED)if(!have.has(s.id))v.cands.push({...s});return mem=v}}catch{}return mem||={cands:SEED.map(s=>({...s})),check:'2026-12-29'}};
const save=d=>{mem=d;try{localStorage.setItem(KEY,JSON.stringify(d));return localStorage.getItem(KEY)===JSON.stringify(d)}catch{return false}};
const flat=s=>String(s||'').replace(/[\s.,·()'"“”]/g,''),sents=s=>String(s).split(/(?<=[.!?다요])\s*\n|(?<=\.)\s+(?=[^\d])/).map(x=>x.trim()).filter(Boolean);
/* 안내에 쓰는 지금 모습 = 업무매뉴얼 + 승인되고 시행일이 된 변경. 이전 내용은 hist에 남는다 */
function items(d=load()){const t=today(),m=new Map(BASE.map(i=>[i.id,{...i,hist:[]}]));
 for(const c of d.cands.filter(c=>c.state==='on').sort((a,b)=>(a.eff||a.on.at)<(b.eff||b.on.at)?-1:1)){const k=c.target||'n:'+c.id,o=m.get(k);if(c.eff&&c.eff>t){if(o)(o.next||=[]).push(c);else m.set(k,{id:k,co:c.co,kind:c.kind,t:c.t,ok:false,src:[c.src].filter(Boolean),seen:c.on.at,hist:[],next:[c]});continue}
  const now={id:k,co:c.co,kind:c.kind,t:o?.t||c.t,ok:c.type!=='폐지',gone:c.type==='폐지',say:sents(c.after),part:!!o&&!o.ok,base:c.eff,src:[c.src].filter(Boolean),seen:c.on.at,grade:c.grade,hist:[...(o?.hist||[]),...(o?.say||c.before?[{say:o?.say||sents(c.before),until:c.eff||c.on.at}]:[])]};
  /* 한 가지 사실만 바뀐 소식이면 나머지 안내는 그대로 두고 앞에 얹는다 */
  if(o?.ok&&c.add)now.say=[...now.say,...o.say];m.set(k,now)}
 for(const c of d.cands)if(['wait','ok1'].includes(c.state)){const o=m.get(c.target);if(o)(o.wait||=[]).push(c)}
 for(const i of m.values())i.old=(Date.parse(t)-Date.parse(i.seen||t))/864e5>OLD;
 return [...m.values()]}
const sure=i=>i.ok&&!i.old&&!i.wait?.length;
/* 새 내용을 기존과 견준다. 같으면 저장하지 않는다 */
function compare({co,kind,t,after,target,eff}){const d=load(),o=items(d).find(i=>i.id===target),have=o?.say?.join(' ')||'';
 if(o&&flat(have).includes(flat(after)))return {same:true,why:'지금 안내와 같은 내용이에요. 저장하지 않았어요.'};
 if(d.cands.some(c=>c.co===co&&c.kind===kind&&flat(c.after)===flat(after)&&c.state!=='no'))return {same:true,why:'이미 들어와 있는 소식이에요. 저장하지 않았어요.'};
 return {type:/종료|폐지|중단합|없어집/.test(after)?'폐지':!o?'신설':eff&&eff>today()?'예정':'변경',before:have}}
const PRIVATE=/\d{6}\s*-?\s*[1-4]\d{6}|01[016789][- ]?\d{3,4}[- ]?\d{4}|(비밀번호|비번|인증번호|OTP)\s*(은|는|:|=)\s*\S+/i;
const official=(co,u)=>{try{const h=new URL(u);if(h.protocol!=='https:')return false;const b=h.hostname.split('.').slice(-3).join('.'),own=BASE.filter(i=>i.co===co).flatMap(i=>i.src).map(s=>{try{return new URL(s).hostname}catch{return ''}});return /\.(go|or)\.kr$|(^|\.)korea\.kr$/.test(h.hostname)||own.some(x=>x&&(x===h.hostname||x.split('.').slice(-3).join('.')===b&&!/^(co|or|go)\.kr$/.test(b)))}catch{return false}};
function add(role,v){if(!['guest','rep','owner'].includes(role))throw Error('소식 등록은 총무님과 대표님만 할 수 있어요.');const c={co:v.co,kind:v.kind,t:v.t.trim(),after:v.after.trim(),eff:v.eff||'',src:(v.src||'').trim(),target:v.target||''};
 if(!c.co||!c.kind||!c.t||!c.after)throw Error('보험사, 분야, 제목, 내용을 적어 주세요.');if(PRIVATE.test(c.t+' '+c.after+' '+c.src))throw Error('주민번호, 휴대전화 번호, 비밀번호는 넣을 수 없어요.');if(c.src&&!/^https:\/\//.test(c.src))throw Error('링크는 https로 시작해야 해요.');
 const r=compare(c);if(r.same)return r;const d=load();d.cands.unshift({id:'c'+Date.now(),...c,type:r.type,before:r.before,add:!!r.before,state:'wait',by:role,seen:today(),grade:official(c.co,c.src)?'공식 원문':'사내 등록 (공식 링크 없음)'});return {saved:save(d),type:r.type}}
/* 두 사람이 본다: 1차 확인(등록한 사람은 안 됨) → 지점장 승인 */
const can=(role,c,a)=>a==='ok1'?c.state==='wait'&&['guest','rep'].includes(role)&&c.by!==role:a==='on'?c.state==='ok1'&&role==='owner'&&c.type!=='상충':a==='no'?['wait','ok1'].includes(c.state)&&role==='owner':false;
function move(role,cid,a){const d=load(),c=d.cands.find(x=>x.id===cid);if(!c||!can(role,c,a))throw Error('지금 할 수 없는 일이에요. 새로고침해 주세요.');c.state=a;c[a]={by:role,at:today()};if(!save(d))throw Error('저장하지 못했어요.');return true}
/* 온이에게 묻기 */
const NAME=[['현대해상'],['흥국화재'],['흥국생명'],['DB생명'],['DB손해보험','DB손보','디비손보'],['KB라이프생명','KB라이프','KB생명'],['KB손해보험','KB손보'],['KDB생명'],['NH농협생명','농협생명'],['NH농협손해보험','농협손보','농협손해'],['iM라이프','아이엠라이프'],['교보생명','교보'],['동양생명','동양'],['라이나생명'],['라이나손해보험(에이스)','라이나손보','에이스손보','에이스'],['롯데손해보험','롯데손보','롯데'],['메리츠화재','메리츠'],['메트라이프생명','메트라이프'],['미래에셋생명','미래에셋'],['삼성생명'],['삼성화재'],['신한라이프','신한생명','오렌지라이프','신한'],['하나생명'],['하나손해보험','하나손보'],['한화생명'],['한화손해보험','한화손보'],['ABL생명','ABL'],['AIA생명','AIA'],['AIG손해보험','AIG'],['MG손해보험(기존) → 예별손해보험','MG손보','MG손해','엠지손보','예별']];
const HALF={삼성:/^삼성/,한화:/^한화/,하나:/^하나/,흥국:/^흥국/,DB:/^DB/,KB:/^KB/,농협:/^NH/,라이나:/^라이나/,현대:/^현대/};
const TOPIC=[['보안',/보안|인증|비밀번호|비번|로그인|OTP/i],['전산',/전산|영업포털|시스템|접속|점검/],['약관',/약관|공시/],['수납',/수납|납입|자동이체|가상계좌|부활|미납|카드/],['계약변경',/계약.?변경|수익자|계약자|감액|해지|주소/],['청구',/청구|보험금|팩스|서류|사본|한도|실손|접수/],['상품',/상품|할인|판매/],['고객센터',/고객센터|콜센터|전화|번호|상담|운영시간|몇\s*시|연락처/]];
const DO=/^(업무\s*)?(요청|부탁|접수|회신|완료)[^:：]{0,8}[:：]|(요청|부탁|전달|회신|완료|접수|작성|등록)\s*(을|를|좀)?\s*(해\s*(줘|주세요|요)|할게|하자|드려|처리)|보내\s*(줘|주세요)|취소|업무\s*현황|토크/;
function find(q){const f=q.replace(/\s+/g,'');let co=NAME.filter(a=>a.some(n=>f.toLowerCase().includes(n.toLowerCase()))).map(a=>a[0]);const half=co.length?null:Object.keys(HALF).find(h=>f.toUpperCase().includes(h.toUpperCase()));return {co,half:half&&NAME.map(a=>a[0]).filter(n=>HALF[half].test(n)),kind:TOPIC.find(([,r])=>r.test(q))?.[0]||''}}
const link=i=>i.src.filter(s=>/^https?:\/\//.test(s)).slice(0,1).map(s=>'<a href="'+esc(s)+'" target="_blank" rel="noopener noreferrer">공식 안내 열기</a>').join('');
const foot=i=>'<small>'+(i.base&&/^\d{4}-\d\d-\d\d$/.test(i.base)?'기준일 '+day(i.base)+' · ':'')+'확인한 날 '+day(i.seen)+(i.grade?' · '+esc(i.grade):'')+'</small>'+link(i);
const NOTE=k=>['약관','상품'].includes(k)?'<p class="mi-note">이미 가입한 계약은 지금 파는 상품이 아니라 가입한 때의 약관이 기준이에요.</p>':'';
const body=i=>{const s=i.say||[];return s.slice(0,5).map(x=>'<li>'+esc(x)+'</li>').join('')+(s.length>5?'</ul><details><summary>나머지 '+(s.length-5)+'가지 더 보기</summary><ul>'+s.slice(5).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details><ul>':'')};
const card=i=>sure(i)?'<div class="mi-a"><b>'+esc(i.co+' · '+i.t)+'</b><ul>'+body(i)+'</ul>'+(i.part?'<p class="mi-note">이 내용만 확인됐어요. 나머지 '+esc(i.t)+' 조건은 확인 필요예요.</p>':'')+(i.next||[]).map(c=>'<p class="mi-note">'+day(c.eff)+'부터 바뀌어요: '+esc(c.after)+'</p>').join('')+NOTE(i.kind)+foot(i)+'</div>'
 :'<div class="mi-a need"><b>'+esc(i.co+' · '+i.t)+' <em>확인 필요</em></b><p>'+(i.gone?'없어진 업무로 확인됐어요. 이전 안내를 쓰지 마세요.':i.wait?.length?'바뀐 내용이 들어와 확인하고 있어요. 확인이 끝날 때까지 답하지 않을게요.':i.old?'확인한 지 '+OLD+'일이 넘었어요. 다시 확인하기 전에는 답하지 않을게요.':i.next?.length?day(i.next[0].eff)+'부터 시작돼요. 아직 시행 전이에요.':'아직 검수가 끝나지 않아 답하지 않을게요.')+'</p>'+link(i)+'</div>';
function ask(q,role){if(DO.test(q))return null;const {co,half,kind}=find(q),d=load(),news=/바뀐|달라진|새\s*소식|변경된|변경\s*(사항|내용)|최신|새\s*공지/.test(q);
 if(news&&(!kind||kind==='계약변경')&&(!half)){const on=d.cands.filter(c=>c.state==='on'&&(!co.length||co.includes(c.co)||c.co===ALL)),w=d.cands.filter(c=>['wait','ok1'].includes(c.state)&&(!co.length||co.includes(c.co)||c.co===ALL));
  return {say:on.length?'확인이 끝난 변경 '+on.length+'건을 알려 드릴게요.':'확인이 끝난 변경은 아직 없어요.',html:on.map(c=>'<div class="mi-a"><b>'+esc(c.co+' · '+c.t)+'</b><p>'+esc(c.after)+'</p>'+foot({...c,src:[c.src],seen:c.on.at,base:c.eff})+'</div>').join('')+(w.length?'<div class="mi-a need"><b>확인하고 있는 소식 '+w.length+'건 <em>확인 필요</em></b><p>'+w.map(c=>esc(c.co+' '+c.t)).join(', ')+'</p></div>':'')}}
 if(half&&kind)return {say:'어느 보험사인지 골라 주세요.',html:'<div class="mgs-row">'+half.map(n=>'<button type="button" data-mi-ask="'+esc(n+' '+q)+'">'+esc(n)+'</button>').join('')+'</div>'};
 if(!co.length&&/실손/.test(q)&&kind)co.push(ALL);if(!co.length)return null;
 const all=items(d).filter(i=>co.includes(i.co)),common=d.cands.filter(c=>c.co===ALL&&c.kind===kind&&['wait','ok1'].includes(c.state)&&co.includes(ALL)).map(c=>({id:'w:'+c.id,co:c.co,t:c.t,kind:c.kind,ok:false,src:[c.src],seen:c.seen,wait:[c]}));
 const hit=[...all.filter(i=>!kind||i.kind===kind),...common];
 if(!hit.length)return {say:'확인된 자료가 없어 임의로 답하지 않을게요.',html:'<div class="mi-a need"><b>'+esc(co.join(', ')+(kind?' · '+kind:''))+' <em>확인 필요</em></b><p>검수된 자료가 아직 없어요.</p></div>'+askDesk(role,co[0],kind),need:true};
 const good=hit.filter(sure),need=hit.filter(i=>!sure(i));
 return {say:good.length?(need.length?'확인된 것만 알려 드릴게요. 나머지는 확인이 필요해요.':'확인된 내용이에요.'):'아직 확인되지 않아 답하지 않을게요.',html:[...good,...need].map(card).join('')+(need.length?askDesk(role,co[0],kind||need[0].kind):''),need:!!need.length}}
const askDesk=(role,co,k)=>['owner','hyungmin'].includes(role)&&co!==ALL?'<button type="button" class="primary" data-mi-desk="'+esc('업무 요청: '+co+' '+(k||'업무')+' 최신 내용을 확인해 주세요.')+'">총무님께 확인 부탁하기</button>':'';
/* 화면 */
let root,bar,role='',tab='',msg='',pick='',open=false;const ST={wait:'1차 확인 전',ok1:'지점장 승인 전',on:'안내에 반영',no:'반영 안 함'};
const mark=(a,b)=>{const w=new Set(String(a).split(/\s+/));return String(b).split(/(\s+)/).map(x=>!a||/^\s*$/.test(x)||w.has(x)?esc(x):'<mark>'+esc(x)+'</mark>').join('')};
const cardC=c=>'<article class="mi-c"><header><span class="mi-k">'+esc(c.type)+'</span><b>'+esc(c.co+' · '+c.t)+'</b><em class="'+c.state+'">'+ST[c.state]+'</em></header>'+(c.before?'<div class="mi-d"><p><small>'+(c.type==='상충'?'자료 1':'이전')+'</small>'+esc(c.before)+'</p><p><small>'+(c.type==='상충'?'자료 2':'새 내용')+'</small>'+mark(c.before,c.after)+'</p></div>':'<div class="mi-d one"><p><small>새 내용</small>'+esc(c.after)+'</p></div>')+'<footer><small>'+esc(c.kind)+' · 시행일 '+(c.eff?day(c.eff):'표시 없음')+' · 찾은 날 '+day(c.seen)+' · '+esc(c.grade)+(c.ok1?' · 1차 '+esc(WHO[c.ok1.by]):'')+(c.on?' · 승인 '+esc(WHO[c.on.by])+' '+day(c.on.at):'')+'</small>'+(c.src?'<a href="'+esc(c.src)+'" target="_blank" rel="noopener noreferrer">공식 안내 열기</a>':'')+[['ok1','원문과 맞아요'],['on','안내에 반영하기'],['no','반영 안 함']].filter(([a])=>can(role,c,a)).map(([a,n])=>'<button data-mi="'+a+'" data-id="'+c.id+'" class="'+(a==='no'?'':'primary')+'">'+n+'</button>').join('')+(c.type==='상충'&&role!=='hyungmin'&&c.state!=='no'?'<small>두 자료가 달라 보험사에 확인한 뒤 새 소식으로 다시 등록해야 해요.</small>':'')+'</footer></article>';
function draw(){if(!root)return;const d=load(),all=items(d),good=all.filter(sure).length,w=d.cands.filter(c=>['wait','ok1'].includes(c.state)),mine=w.filter(c=>can(role,c,'ok1')||can(role,c,'on')).length,on=d.cands.filter(c=>c.state==='on'),old=all.filter(i=>i.old).length;
 bar.hidden=false;bar.innerHTML='<span><b>보험사 변경 소식</b> 확인 중 '+w.length+'건'+(mine&&role!=='hyungmin'?' · <strong>내가 볼 것 '+mine+'건</strong>':'')+' · 마지막 점검 '+day(d.check)+'</span><button data-mi="open">'+(role==='hyungmin'?'보험사 안내 보기':'소식 확인하기')+'</button>';
 const tabs=role==='hyungmin'?[['list','보험사별 안내'],['done','바뀐 기록']]:[['news','확인할 소식 '+w.length],['list','보험사별 안내'],['done','바뀐 기록'],['add','새 공지 등록']];if(!tabs.some(t=>t[0]===tab))tab=tabs[0][0];
 const cos=[...new Set(BASE.map(i=>i.co))].sort(),opt=v=>'<option value="">보험사 고르기</option>'+cos.map(c=>'<option'+(c===v?' selected':'')+'>'+esc(c)+'</option>').join('');
 let h='';if(tab==='news')h=w.map(cardC).join('')||'<p class="mi-e">확인할 소식이 없어요.</p>';
 else if(tab==='done')h=d.cands.filter(c=>c.state==='on'||c.state==='no'&&role!=='hyungmin').map(cardC).join('')||'<p class="mi-e">아직 반영된 변경이 없어요.</p>';
 else if(tab==='list')h='<label class="mi-f">보험사<select data-mi-co>'+opt(pick)+'</select></label>'+(pick?all.filter(i=>i.co===pick||i.co===ALL).map(i=>card(i)+(i.hist.length?'<details class="mi-h"><summary>이전 내용 보기</summary>'+i.hist.map(x=>'<p>'+day(x.until)+' 전: '+esc(x.say.join(' '))+'</p>').join('')+'</details>':'')).join(''):'<p class="mi-e">보험사를 고르면 확인된 안내와 확인이 필요한 항목이 보여요.</p>');
 else h='<form data-mi-form><label class="mi-f">보험사<select name="co" required>'+opt('')+'<option>'+ALL+'</option></select></label><label class="mi-f">분야<select name="kind" required>'+KINDS.map(k=>'<option>'+k+'</option>').join('')+'</select></label><label class="mi-f wide">바뀌는 기존 안내<select name="target"><option value="">없음 (새로 생긴 내용)</option></select></label><label class="mi-f wide">제목<input name="t" maxlength="80" required></label><label class="mi-f wide">바뀐 내용<textarea name="after" rows="3" maxlength="600" required></textarea></label><label class="mi-f">시행일<input name="eff" type="date"></label><label class="mi-f">공식 링크<input name="src" type="url" placeholder="https://"></label><button class="primary">기존 내용과 비교하기</button><small>고객 정보와 비밀번호는 넣지 마세요.</small></form>';
 root.hidden=!open;root.innerHTML='<h2>보험사 업무 안내</h2><p class="mi-s">온이가 답하는 항목 <b>'+good+'</b> / '+all.length+' · 확인 필요 <b>'+(all.length-good)+'</b>'+(old?' · 오래된 것 <b>'+old+'</b>':'')+' · 반영한 변경 <b>'+on.length+'</b> · TEST라 이 브라우저에만 저장돼요.</p><nav>'+tabs.map(([k,n])=>'<button data-mi="tab" data-k="'+k+'" aria-pressed="'+(k===tab)+'">'+n+'</button>').join('')+'</nav><p class="mi-m" role="status">'+esc(msg)+'</p><div class="mi-b">'+h+'</div>'}
const targets=f=>{const co=f.elements.co.value,k=f.elements.kind.value;f.elements.target.innerHTML='<option value="">없음 (새로 생긴 내용)</option>'+items().filter(i=>i.co===co&&i.kind===k).map(i=>'<option value="'+esc(i.id)+'">'+esc(i.t)+'</option>').join('')};
function mount(r,room){role=r;msg='';if(!root){bar=document.createElement('section');bar.id='infobar';root=document.createElement('section');root.id='info';room.before(bar);room.after(root);
  bar.onclick=e=>{if(e.target.closest('button')){open=true;draw();root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}};
  root.addEventListener('click',e=>{const b=e.target.closest('[data-mi]');if(!b)return;const a=b.dataset.mi;if(a==='tab'){tab=b.dataset.k;msg=''}else{try{move(role,b.dataset.id,a);msg=a==='ok1'?'1차 확인을 저장했어요. 지점장님 승인을 기다려요.':a==='on'?'안내에 반영했어요. 이제 온이가 이 내용으로 답해요.':'반영하지 않기로 했어요.'}catch(x){msg=x.message}}draw()});
  root.addEventListener('change',e=>{if(e.target.matches('[data-mi-co]')){pick=e.target.value;draw()}else if(e.target.form?.matches('[data-mi-form]')&&['co','kind'].includes(e.target.name))targets(e.target.form)});
  root.addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f));try{const x=add(role,v);if(x.same)msg=x.why;else if(!x.saved)msg='저장하지 못했어요.';else{tab='news';msg='기존 내용과 비교해 “'+x.type+'”로 올렸어요. 확인이 끝나기 전에는 온이가 답하지 않아요.'}if(x.same){root.querySelector('.mi-m').textContent=msg;return}}catch(x){root.querySelector('.mi-m').textContent=x.message;return}draw()});
  addEventListener('storage',e=>{if(e.key===KEY)draw()});
  /* 온이 창: 보험사 질문이면 여기서 답하고, 업무 처리 말은 기존 온이가 그대로 한다 */
  document.addEventListener('submit',e=>{if(!e.target.matches?.('[data-oni-ask]'))return;const q=e.target.elements.question.value.trim(),x=q&&ask(q,role);const box=e.target.closest('[data-oni-dialog]'),p=box.querySelector('[data-oni-plan]');if(!x){return}e.preventDefault();e.stopImmediatePropagation();box.querySelector('[data-oni-answer]').textContent=x.say;p.hidden=false;p.innerHTML='<div class="mi-ans">'+x.html+'</div>';p.scrollIntoView({block:'nearest'})},true);
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-mi-ask],[data-mi-desk]');if(!b)return;const f=document.querySelector('[data-oni-ask]');f.elements.question.value=b.dataset.miAsk||b.dataset.miDesk;f.requestSubmit()})}
 draw()}
function hide(){if(root){root.hidden=bar.hidden=true;open=false;tab=''}}
return Object.freeze({mount,hide,ask,add,move,items,compare,sure,reset(){mem=null;localStorage.removeItem(KEY)},get cands(){return load().cands}})})();
