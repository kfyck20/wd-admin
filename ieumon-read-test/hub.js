/* 옛 화면에서 옮겨 온 도구: 원수사, 실손 계산기, 자주 하는 상담, 청구 길잡이, 업무 문구, 공식 링크, 신계약 진행판, 매뉴얼, 온이에게 묻기.
   화면을 여는 함수는 HX에 모아 두고 app.js가 X에 붙인다. */
const HUB=({$,esc,lgo,sheet,copy,D0})=>{
/* 이 기기에만 두는 것: 별표와 내 바로가기. 저장이 막힌 곳에서는 열려 있는 동안만 기억한다 */
/* 연습 화면(가상 고객)은 칸을 따로 쓴다. 실제 화면은 별표, 바로가기, 출장을 서버에도 저장하므로 섞이면 안 된다 */
const KNS=!window.IELINK||window.IELINK.qa?'ieumon:demo:':'ieumon:';
const seeL=NOFULL.reader('local'),KEEP={get(k){try{const v=JSON.parse(localStorage.getItem(KNS+k))||[];seeL(v);return v}catch{return this[k]||[]}},set(k,v){v=NOFULL.deep(v);this[k]=v;try{localStorage.setItem(KNS+k,JSON.stringify(v))}catch{}}};
const CHO=s=>[...s].map(c=>{const k=c.charCodeAt(0)-44032;return k>=0&&k<11172?'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[k/588|0]:c}).join('');
const HDATE='2026년 12월 24일';
/* 전화 확인한 곳: a 생명보험협회 회원사 안내, y 회사 약관, h 회사 홈페이지, k 손해보험협회 회원사 안내, b 은행의 보험사 안내 화면 */
const PSRC={a:['생명보험협회 회원사 안내','https://www.klia.or.kr/klia/company/member/list.do'],y:['회사 약관 책자',''],h:['회사 홈페이지',''],k:['손해보험협회 회원사 안내','https://www.knia.or.kr/eng/member/member01'],f:['금융감독원 보험회사 목록','https://www.fss.or.kr/fss/bbs/B0000182/list.do?menuNo=200512&pageIndex=1&cl1Cd=465'],b:['은행 보험사 안내 화면','https://www.citibank.co.kr/InsInfocmpy0100.act']};
/* [이름, 손해·생명, 설계사 전산, 고객센터, 확인한 곳, 홈페이지, 보험금 청구 안내] */
const G='손해보험',L='생명보험';
const CAR=[
['삼성화재',G,'https://erp.samsungfire.com/','1588-5114','y','https://www.samsungfire.com/',''],
['KB손해보험',G,'http://sales.kbinsure.co.kr','1544-0114','y','https://www.kbinsure.co.kr/',''],
['현대해상',G,'https://sp.hi.co.kr/websquare/websquare.html?w2xPath=/common/xml/Login.xml','1588-5656','h','https://www.hi.co.kr/',''],
['DB손해보험',G,'https://www.mdbins.com/','1588-0100','y','https://www.idbins.com/',''],
['메리츠화재',G,'http://sales.meritzfire.com','1566-7711','y','https://www.meritzfire.com/',''],
['한화손해보험',G,'https://portal.hwgeneralins.com/','1566-8000','b','https://www.hwgeneralins.com/',''],
['롯데손해보험',G,'http://lottero.lotteins.co.kr','1588-3344','k','https://www.lotteins.co.kr/',''],
['흥국화재',G,'https://salesup.heungkukfire.co.kr','1688-1688','y','https://www.heungkukfire.co.kr/','https://www.heungkukfire.co.kr/FRW/compensation/accidentInfo.do'],
['NH농협손해보험',G,'https://ss.nhfire.co.kr','1644-9000','k','https://www.nhfire.co.kr/',''],
['라이나손해보험',G,'https://ga.linagi.com/html/gap/GA/GAZ911M0.html','1566-5800','h','https://www.chubb.com/kr-kr/','https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html'],
['AIG손해보험',G,'','1544-2792','k','https://www.aig.co.kr/',''],
['하나손해보험',G,'','1566-3000','f','https://www.hanainsure.co.kr/',''],
['예별손해보험',G,'','1588-5959','h','https://www.yebyeol.co.kr/',''],
['삼성생명',L,'https://ga.samsunglife.com','1588-3114','a','https://www.samsunglife.com/','https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010100M'],
['한화생명',L,'https://hmp.hanwhalife.com/online/ga','1588-6363','a','https://www.hanwhalife.com/','https://www.hanwhalife.com/static/main/customerCenter/documents/CU_RD00000_T1T100.jsp'],
['신한라이프',L,'http://ga.shinhanlife.co.kr','1588-5580','a','https://www.shinhanlife.co.kr/','https://www.shinhanlife.co.kr/hp/cdhf0020t01.do'],
['KB라이프생명',L,'https://sfa.kblife.co.kr/','1588-3374','a','https://www.kblife.co.kr/',''],
['NH농협생명',L,'https://sfa.nhlife.co.kr:8443/websquare/websquare.jsp','1544-4000','a','https://www.nhlife.co.kr/',''],
['미래에셋생명',L,'https://www.loveageplan.com','1588-0220','a','https://life.miraeasset.com/',''],
['흥국생명',L,'https://sales.heungkuklife.co.kr/','1588-2288','a','https://www.heungkuklife.co.kr/',''],
['동양생명',L,'https://1004.myangel.co.kr/','1577-1004','a','https://www.myangel.co.kr/',''],
['라이나생명',L,'https://ga.lina.co.kr','1588-0058','a','https://www.lina.co.kr/',''],
['메트라이프생명',L,'http://metplus.metlife.co.kr','1588-9600','a','https://www.metlife.co.kr/',''],
['ABL생명',L,'http://ga.abllife.co.kr','1588-6500','a','https://www.abllife.co.kr/',''],
['DB생명',L,'http://etopia.dongbulife.com','1588-3131','a','https://www.idblife.com/',''],
['KDB생명',L,'http://kss.kdblife.co.kr','1588-4040','a','https://www.kdblife.co.kr/',''],
['하나생명',L,'https://ga.hanalife.co.kr/','1577-1112','a','https://www.hanalife.co.kr/',''],
['iM라이프',L,'https://fgs.dgbfnlife.com:8443/','1588-4770','a','https://www.imlifeins.co.kr/',''],
['IBK연금보험',L,'https://sf.ibki.co.kr','1577-4117','b','https://www.ibki.co.kr/',''],
['교보생명',L,'','1588-1001','a','https://www.kyobo.com/','https://www.kyobo.com/dgt/web/customer/support/need-papers/list'],
['AIA생명',L,'','1588-9898','a','https://www.aia.co.kr/',''],
['처브라이프생명',L,'','1599-4600','a','https://www.chubblife.co.kr/',''],
['BNP파리바카디프생명',L,'','1688-1118','a','https://www.cardif.co.kr/',''],
['푸본현대생명',L,'','1577-3311','a','https://www.fubonhyundai.com/','']];
const HV={t:'전체',q:'',i:null,pa:0,pv:0,pq:'',cg:{s:1,t:'',a:[],c:[]},nc:{},ma:null,oq:'',oa:null,ed:null};
const cLgo=c=>COS[c[1]].includes(c[0])?lgo(c[0]):`<span class="lgo lgt" aria-hidden="true">${c[0].replace(/(손해보험|파리바카디프생명|현대생명|라이프생명|생명)$/,'')}</span>`;
const out=(u,t,c='')=>`<a class="bt1 ${c}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`;
/* 휴대폰·태블릿에서 쓰는 전산. 보험사가 직접 올린 앱 장터 화면이나 안내서로 확인한 것만 넣는다.
   [쓰는 기기(m 휴대폰, t 태블릿), 종류(a 안드로이드, i 아이폰·아이패드, w 주소), 이름, 주소], 확인하지 못한 것은 n에 사실대로 적는다 */
const MDATE='2026년 12월 24일',GP='https://play.google.com/store/apps/details?id=';
const MOB={'삼성화재':{l:[['mt','a','영업 ONE포탈 앱',GP+'com.samsungfire.salesplus.aosportal']],n:'아이폰용은 확인 전입니다. 앱 안내에는 삼성, LG 휴대폰에 맞췄다고 적혀 있습니다.'},
'현대해상':{l:[['mt','a','Hi-S포탈 앱',GP+'hi.co.kr.mobi.real']],n:'아이폰용은 확인 전입니다.'},
'DB손해보험':{l:[['mt','a','영업지원 시스템 앱',GP+'com.idbsupport.gmp'],['m','i','영업지원 시스템 앱','https://apps.apple.com/kr/app/id1572598617']],n:'아이패드용은 확인 전입니다. 아이폰 앱은 아이폰 전용으로 올라와 있습니다.'},
'메리츠화재':{l:[['mt','a','영업지원 모바일 앱',GP+'kr.co.meritzfire_sag']],n:'고객 관리와 보장분석, 계약 조회가 되는 메리츠화재 영업용 앱입니다. ‘영업비서’라는 이름의 앱은 앱 장터에서 찾지 못해 주소 확인 전입니다. 아이폰용도 확인 전입니다.'},
'한화손해보험':{l:[['mt','a','GA영업지원 앱',GP+'com.hwgi.gasales'],['mt','i','GA영업지원 앱','https://apps.apple.com/kr/app/id6798624432']],n:'앱 안내에는 실적, 영업 현황, 일정 관리가 적혀 있습니다. 설계까지 되는지는 확인 전입니다.'},
'DB생명':{l:[['m','a','모바일 영업지원 앱 (스마트폰용)',GP+'com.idblife.metopia'],['t','a','모바일 영업지원 앱 (태블릿용)',GP+'com.idblife.etopia']],n:'아이폰과 아이패드용은 확인 전입니다.'},
'라이나생명':{l:[['mt','a','라이나G 앱',GP+'kr.co.lina.ga'],['m','i','라이나G 앱','https://apps.apple.com/kr/app/id1621423757']],n:'아이패드에서도 되는지는 확인 전입니다.'},
'신한라이프':{l:[['mt','w','모바일 설치 화면','https://smd.shinhanlife.co.kr']],n:'회사 안내서에 적힌 주소입니다. 모바일 보안을 먼저 설치한 뒤 신한SOL GA 앱을 받습니다.'},
'NH농협생명':{l:[],n:'GA+라는 모바일 화면이 있습니다. 대표번호로 전화하면 접속 주소를 문자로 보내 준다고 2023년에 알려졌습니다. 받으신 주소를 아래에 넣어 두실 수 있습니다.'},
'한화생명':{l:[],n:'2026년 9월에 스마트폰 앱과 태블릿 화면을 새로 열었다고 알려졌습니다. 받는 주소는 확인 전입니다.'},
'KB손해보험':{l:[['mt','a','KB스마트비서 앱',GP+'com.kbinsure.KBSmart'],['mt','w','KB스마트비서 설치 화면','http://apps.kbinsure.co.kr/kbsmart.html']],n:'설치 화면은 KB손해보험 주소인 것까지 확인했고, 열어 보지는 못했습니다.',p:['GA·교차 전용 전산 열기','https://nsales.kbinsure.co.kr/eus/ch/ch_index.jsp','위 주소가 맞지 않으면 이 화면을 써 보세요. 회사 주소인 것까지 확인했고, 열어 보지는 못했습니다.']},
'메트라이프생명':{l:[],n:'2017년에 GMAP 앱이 나왔습니다. 지금도 받을 수 있는지는 확인 전입니다.'}};
/* 쓰는 기기: 아이패드는 맥으로 보일 때가 있어 손가락 화면인지도 본다 */
const DVN={p:'PC',m:'휴대폰',t:'태블릿'},dvOs=()=>{const u=navigator.userAgent;return /Android/i.test(u)?'a':/iPhone|iPod|iPad/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'i':''},dvNow=()=>{const u=navigator.userAgent,o=dvOs();return !o?'p':o==='a'?(/Mobile/i.test(u)?'m':'t'):/iPhone|iPod/i.test(u)?'m':'t'};
const badU=p=>/(^|[?&#;])(pw|pass\w*|pwd|token|key|\w*session\w*|sid|cust\w*|jumin|rrn|ssn)=/i.test(p.search+p.hash)||/\d{8,}/.test(p.search+p.hash+p.pathname),BADU='주소에 고객 번호나 로그인 값이 들어 있는 듯합니다. 첫 화면 주소만 넣어 주세요.';
const urlOf=n=>{const u=KEEP.get('url');return (Array.isArray(u)?{}:u)[n]||{}};
const sysBox=(c,i)=>{const now=dvNow(),d=HV.dv||now,me=urlOf(c[0]),mb=MOB[c[0]],os=dvOs(),nm={a:'안드로이드',i:d==='t'?'아이패드':'아이폰',w:''},pc=me.p||c[2],my=me[d],mine='<p>직접 넣으신 주소입니다.</p>';let b;
 if(d==='p')b=pc?out(pc,'전산 열기 ↗','go')+(me.p?mine:'')+(mb?.p?out(mb.p[1],mb.p[0]+' ↗')+`<p>${mb.p[2]}</p>`:''):'<p>PC 전산 주소가 아직 없습니다. 아시면 아래에서 넣어 주세요.</p>';
 else{const l=(mb?.l||[]).filter(x=>x[0].includes(d)),fit=x=>x[1]==='w'||!os||x[1]===os;l.sort((x,y)=>fit(y)-fit(x));
  b=(my?out(my,`${DVN[d]} 전산 열기 ↗`,'go')+mine:'')+l.map(x=>out(x[3],`${nm[x[1]]?nm[x[1]]+' ':''}${x[2].replace(/ 앱(?= |$)/,' 앱 받기')} ↗`,!my&&fit(x)?'go':'')).join('')+(l.length?`<p>보험사가 직접 올린 곳에서 확인했습니다. 확인일 ${MDATE}.</p>`:my?'':`<p><b>${DVN[d]} 주소 확인 전</b>${pc?'<br>지금은 PC 주소만 있습니다.':''}</p>`)+(mb?`<p>${mb.n}</p>`:'')+(!my&&!l.some(fit)&&pc?out(pc,'PC 주소로 열어 보기 ↗'):'')}
 return `<div class="dvb"><div class="ch sg">${Object.keys(DVN).map(k=>`<button data-a="hdv:${i}.${k}" aria-pressed="${k===d}">${DVN[k]}</button>`).join('')}</div>${d===now?`<p>지금 쓰시는 기기(${DVN[now]})에 맞췄습니다.</p>`:''}${b}<button class="soft" data-a="hdu:${i}">주소 넣기·고치기</button></div>`};
/* 보험사마다 다른 로그인 방법(N37). 보험사가 공개한 안내가 드물어 넣어 두지 않고, 쓰시는 분이 고른 것만 보인다.
   글을 적는 칸이 없어 아이디, 비밀번호, 생년월일, 인증번호는 담길 수 없다. 고른 것의 번호만 남는다 */
const WAY=[['id','아이디로 쓰는 것',['설계사 코드','휴대폰 번호','따로 만든 아이디']],['ck','비밀번호와 확인',['비밀번호','생년월일 여섯 자리','생년월일 여덟 자리','공동인증서','금융인증서','생년월일','주민번호 뒷자리','휴대폰 번호 뒷자리']],['ok','한 번 더 확인',['문자 인증번호','카카오톡 인증','인증 앱','OTP','추가 확인 없음','휴대폰 본인인증','간편인증(네이버, 토스 등)','카카오페이 인증','신용카드 인증']],['pc','PC에서 챙길 것',['보안 프로그램 설치','크롬에서 열기','엣지에서 열기','따로 뜨는 창','챙길 것 없음','PC 등록','VPN 연결']]],NO1={ok:4,pc:4};
const wayAll=()=>{const v=KEEP.get('way');return Array.isArray(v)?{}:v},wayOf=n=>{const v=wayAll()[n]||{},o={};for(const [k,,a] of WAY)o[k]=(Array.isArray(v[k])?v[k]:[]).filter(x=>a[x]);return {...o,d:/^\d{4}-\d\d-\d\d$/.test(v.d||'')?v.d:'',s:/^\d{4}-\d\d$/.test(v.s||'')?v.s:''}},wayHas=v=>WAY.some(([k])=>v[k].length);
/* 전산을 연 다음에 무엇으로 확인하는지 한 줄로. 코드·비밀번호 화면(eng.js)에서도 쓴다 */
const wayNext=n=>{const v=wayOf(n),f=k=>v[k].map(x=>WAY.find(w=>w[0]===k)[2][x]),o=f('ok').filter(x=>x!=='추가 확인 없음'),c=f('ck').filter(x=>x!=='비밀번호');return {o,c,has:wayHas(v),sure:!!v.d}};
const wayDay=()=>{const t=new Date;return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
/* 전에 조사한 자료 넣기: 보험사 이름과 고른 것의 번호만 받고 나머지는 버린다. 이미 적어 두신 곳은 건드리지 않는다 */
const wayTake=x=>{if(x?.ieumon!=='login-way'||!/^\d{4}-\d\d$/.test(x.at||'')||!x.w||typeof x.w!=='object')return null;const all={...wayAll()};let n=0,k=0;for(const c of CAR){const r=x.w[c[0]];if(!r)continue;if(wayHas(wayOf(c[0]))){k++;continue}const o={};for(const [g,,a] of WAY){const l=(Array.isArray(r[g])?r[g]:[]).filter(y=>Number.isInteger(y)&&a[y]);if(l.length)o[g]=[...new Set(l)]}if(!Object.keys(o).length)continue;all[c[0]]={...o,s:x.at};n++}if(n)KEEP.set('way',all);return {n,k}};
const wayBox=(c,i)=>{const v=wayOf(c[0]);return wayHas(v)?`<div class="wy"><b>로그인 방법</b><ol>${WAY.filter(([k])=>v[k].length).map(([k,t,a])=>`<li><span>${t}</span>${v[k].map(x=>a[x]).join(', ')}</li>`).join('')}</ol>${v.d?`<p>${v.d.replace(/-0?/g,'.')}에 확인해 적어 두셨어요.</p>`:v.s?`<p>${+v.s.slice(0,4)}년 ${+v.s.slice(5)}월 업무매뉴얼에서 옮겼어요. 여러 개면 그중 하나로 하는 곳도 있고, 그사이 바뀌었을 수 있어요.</p><button class="soft" data-a="hwyo:${i}">써 보니 맞아요</button>`:''}<button class="soft" data-a="hwy:${i}">로그인 방법 고치기</button></div>`:`<div class="wy"><button class="soft" data-a="hwy:${i}">로그인 방법 적어 두기</button></div>`};
/* 보험사 한 곳을 바로 여는 단추: 지금 기기에 맞는 주소가 없으면 기기 고르는 창을 연다. 고객 정보는 주소에 붙이지 않는다 */
const sysGo=(n,t)=>{const i=CAR.findIndex(c=>c[0]===n),d=dvNow(),os=dvOs(),me=urlOf(n),u=me[d]||(d==='p'?CAR[i][2]:MOB[n]?.l.find(x=>x[0].includes(d)&&(x[1]==='w'||x[1]===os))?.[3]);return u?out(u,t+' ↗'):`<button class="soft" data-a="hcar:${i}">${t}</button>`};
/* 창 제목 옆의 작은 온이(노아 그림): 학습함, 업무일지, 그리고 알림을 모두 확인하셨을 때. 장식이라 읽어 주기에는 넣지 않는다 */
const FACE={'온이 학습함':'learn','업무일지':'diary','받은 업무일지':'diary','낸 업무일지':'diary'};
const face=(t,s)=>{const k=t==='알림'?(s==='모두 확인했습니다'?'bell':''):FACE[t];return k?`<img class="nbo" src="img/oni-pose/${k}.webp" alt="" aria-hidden="true">`:''};
const hd=(t,s='',back='')=>`<div class="nbh">${face(t,s)}<h2>${s?`<small>${s}</small>`:''}${t}</h2>${back?`<button data-a="${back}">‹ 뒤로</button>`:''}<button data-a="shut">닫기</button></div>`;
/* 도구마다 어울리는 온이 그림과 한 줄 안내. 첫 문단이 안내면 그 옆에, 아니면 한 줄을 함께 놓는다 */
const ART={'계약 후 업무':['bu','접수부터 마침까지, 다음에 할 일을 놓치지 않게 모아 둡니다.'],'기한 계산':['dt','날짜는 달력대로 셉니다. 정확한 기한은 약관과 증권을 함께 봐 주세요.'],'보험 방향 점검':['qc'],'보장관리 안내서':['gd','가입하신 뒤에 챙길 것을 한 장에 담아 드립니다.'],'상담 내용 정리':['tx','대화를 넣으면 질문과 약속을 나누어 정리해 드립니다.'],'알릴 의무 확인':['gi'],'자동차보험 만기':['au','만기가 가까운 차부터 보여 드립니다.'],'월 보험료 비교':['cm','같은 조건으로 받은 견적끼리 비교해 주세요.'],'자동차 연 보험료 비교':['au','운전자 범위와 보장 금액이 같은 견적끼리 비교해 주세요.']};
const art=(t,body)=>{const a=ART[t],m=/^<p class="(aw|wt)">[\s\S]*?<\/p>/.exec(body);if(!a||(!m&&!a[1]))return body;const w=a[0];return `<div class="o3w"><img src="img/w_${w}.webp" alt="">${m?m[0]:`<p class="aw">${a[1]}</p>`}</div>`+(m?body.slice(m[0].length):body)};
const win=(t,s,body,back)=>sheet(`<div class="nb hb">${hd(t,s,back)}<div class="nbb">${art(t,body)}</div></div>`,'wide');
const seg=(k,a,on)=>`<div class="ch sg">${a.map(x=>`<button data-a="${k}:${x}" aria-pressed="${on===x}">${x}</button>`).join('')}</div>`;
const carHit=(c,q)=>{q=q.replace(/\s/g,'').toUpperCase();return !q||c[0].toUpperCase().includes(q)||CHO(c[0].toUpperCase()).includes(q)};
const codeRoute=c=>'eng:codes..'+(c[1]===G?'nonlife':'life')+'~'+encodeURIComponent(c[0]);
const carList=()=>{const st=KEEP.get('star'),a=CAR.map((c,i)=>[c,i]).filter(([c])=>carHit(c,HV.q)&&(HV.t==='전체'||HV.t==='별표'?HV.t==='전체'||st.includes(c[0]):c[1]===HV.t)).sort((x,y)=>st.includes(y[0][0])-st.includes(x[0][0]));
 return a.length?a.map(([c,i])=>`<div class="car"><button class="cm" data-a="hcar:${i}">${cLgo(c)}<span><b>${c[0]}</b><small>${c[3]||'번호 확인 전'}${MOB[c[0]]?.l.length||urlOf(c[0]).m||urlOf(c[0]).t?' · 모바일 있음':''}</small></span></button><button class="bt1" data-a="${esc(codeRoute(c))}" aria-label="${esc(c[0])} 코드·비밀번호">계정</button><button class="hst" data-a="hstar:${i}" aria-pressed="${st.includes(c[0])}" aria-label="${c[0]} 별표">${st.includes(c[0])?'★':'☆'}</button></div>`).join(''):`<p class="mt">${HV.t==='별표'&&!HV.q?'자주 가시는 보험사에 별표를 눌러 두시면 여기에 모입니다.':'찾는 보험사가 없습니다.'}</p>`};
/* 실비 계산: 지금 허브의 계산과 같은 식 */
const calcV=(h,v,p,lim)=>{if(!['c','g'].includes(h))throw Error('병원 종류를 골라 주세요.');if(lim===0)throw Error('한도가 0원이면 계산할 수 없습니다.');if(![v,p,lim].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=999999999)||v+p===0)throw Error('급여 본인부담금을 원 단위로 적어 주세요.');if(lim>200000)throw Error('한도는 20만 원까지 적을 수 있습니다.');const e=v+p,m=h==='c'?10000:20000,d=Math.min(e,Math.max(Math.ceil(e/5),m)),r=Math.min(e-d,lim);return {e,m,d,cut:e-d-r,r}};
const won=n=>n.toLocaleString('ko-KR')+'원';
/* 자주 하는 상담 [이름, 소제목, 먼저 여쭐 말, 확인할 것, 보낼 말, 볼 책, 도구] */
const TOP=[
['가입 전 상담','알릴 의무와 인수기준','최근 진료와 입원, 수술은 언제였나요?','청약서가 묻는 기간과 진료 사실을 맞춰 보고, 상품별 예외 조건은 원수사 자료에서 확인합니다.','가입을 알아보시는 상품의 질문에 맞춰 진료 이력을 함께 확인해 드리겠습니다. 최근 진료나 입원, 수술 시기를 떠올려 주세요.',[84,62,60],'gi'],
['보장분석','가입내역과 비교설계','계속 유지하고 싶은 보장과 월 예산은 얼마인가요?','지금 계약의 남은 납입기간과 보장기간을 확인하고, 바꾸면 달라지는 보장과 비용을 비교합니다.','현재 보험에서 계속 유지하고 싶은 부분과 부담 없는 월 보험료를 알려 주세요. 그대로 두는 경우와 조정하는 경우를 함께 비교해 드리겠습니다.',[50,39,36],'ba'],
['보험금 찾기','수술, 치료, 진단, 간병','진단서나 수술확인서에 어떤 이름으로 적혀 있나요?','진단명과 실제 받은 수술·치료를 나누어 보고 계약별 특약, 분류표, 지급 제한을 확인합니다.','진단명과 실제 받으신 수술이나 치료의 정확한 이름을 알려 주세요. 가입하신 보험별로 확인할 보장과 필요한 서류를 정리해 드리겠습니다. 지급 여부는 보험사 심사 뒤에 결정됩니다.',[30,31,56],'cg'],
['실손보험','예상금과 면책기간','처음 치료한 날과 마지막으로 보상받은 기간을 아시나요?','가입 시기와 실손 세대, 같은 질환의 보상 이력, 약관의 기간 계산 기준을 확인합니다.','실손보험 가입 시기와 이전에 보상받으신 기간을 함께 확인해 보겠습니다. 예상금은 참고용이며 실제 지급액과 보장이 다시 시작되는 날은 약관과 보험사 확인에 따라 달라질 수 있습니다.',[34,78],'calc'],
['계약관리와 변경','대리인, 수익자, 납입','어떤 계약에서 무엇을 바꾸고 싶으신가요?','계약자와 피보험자, 수익자를 구분하고 바꾸기 전후의 권리와 비용, 필요한 동의와 서류를 확인합니다.','변경을 원하시는 보험사와 항목을 알려 주세요. 신청하실 분과 준비하실 서류를 먼저 확인해 드리겠습니다.',[57,55,51],'sb'],
['상담 설명자료','비교표와 안내 문구','고객님께 어떤 내용을 쉽게 설명해 드릴까요?','함께 볼 자료를 고르고, 고객님께 보낼 글은 복사하기 전에 한 번 더 읽습니다.','오늘 상담하신 내용 중 다시 설명이 필요한 부분이 있으시면 편하게 말씀해 주세요. 궁금하신 부분부터 차근차근 안내해 드리겠습니다.',[47,63,70],'phr'],
['청구 준비','서류와 접수 방법','어떤 치료를 받으셨고 어떤 서류를 받으셨나요?','치료 내용과 보험사를 확인하고 접수 방법과 준비할 서류를 맞춰 봅니다.','치료 내용과 가지고 계신 서류를 알려 주시면 필요한 서류와 접수 방법을 확인해 드리겠습니다.',[54,93,92],'cg'],
['자동차보험','만기, 갱신, 사고 문의','어떤 차량인가요? 갱신과 사고 접수 중 무엇을 도와드릴까요?','담당 보험사와 차량별 가입 기간, 문의하신 업무를 확인합니다.','차량과 문의하실 내용을 알려 주시면 확인해 드리겠습니다.',[35],'au'],
['보험료 납입','카드 결제와 자동이체','이번 달 한 번만 결제하시나요, 매달 자동으로 내기를 원하시나요?','첫 보험료와 그다음 보험료, 한 번 결제와 자동납부가 되는지를 나누어 봅니다. 상품과 보험사마다 달라 신청하는 곳까지 확인합니다.','카드 결제를 이번 달 한 번만 하실지, 매달 자동으로 내실지 알려 주세요. 계약별로 가능한 방법과 직접 신청하실 곳을 확인해 드리겠습니다. 매달 손으로 결제해 드리는 것은 어려울 수 있어 미리 말씀드립니다.',[57,55],'car']];
const TOOL={ba:['보장분석','hba'],sb:['바꿀 항목 고르기','hsb'],calc:['실손 계산기','hcalc'],cg:['청구 길잡이','hcg'],car:['보험사 고객센터','hcars'],phr:['업무 문구','hphr'],gi:['알릴 의무 확인','hgi'],qc:['보험 방향 점검','hqc'],bu:['계약 후 업무','hbu'],au:['자동차보험 만기','hau']};
/* 청구 길잡이: 고르는 말과 서류, 갈래는 옛 화면의 식 그대로 */
const CGT=['실손·통원','입원','수술','진단','상해·골절','교통사고','후유장해 의심','난청·청각','배상책임','보험사 삭감·거절','잘 모르겠음'];
const CGS=['질병으로 치료받음','사고로 다침','치료 진행 중','치료 종료','입원함','수술함','통원 치료함','후유증이 남아 있음','청력 저하·난청 진단이나 검사 있음','관절 가동 제한·통증·보행 불편 있음','여러 보험사에 가입되어 있음','이미 청구함','보험사가 추가서류를 요청함','보험금이 삭감됨','보험금 지급 거절을 받음','아직 아무것도 청구하지 않음'];
const CGC=['실손','진단비','수술비','입원비','통원비','골절·깁스','후유장해','간병·생활자금','운전자','배상책임','기타 확인 필요'];
const cgCalc=({t,a,c})=>{const has=v=>a.includes(v),w=[],e=[],d=['진료비 영수증','진료비 세부내역서','처방전'],add=(...x)=>x.forEach(y=>d.includes(y)||d.push(y));
 if(t==='후유장해 의심')w.push('후유장해 가능성이 있음');if(t==='난청·청각'||has(CGS[8]))w.push('난청·청각 손상 관련');if(has(CGS[7]))w.push('후유증이 남아 있음');if(has(CGS[9]))w.push('관절 등 기능 제한이 남아 있음');if(t==='보험사 삭감·거절'||has(CGS[14]))w.push('보험사 지급 거절');if(has(CGS[13]))w.push('보험금 삭감');
 if(t==='교통사고')e.push('사고 경위 확인이 필요함');if(t==='배상책임')e.push('약관 해석 확인이 필요함');if(t==='잘 모르겠음')e.push('청구 유형부터 함께 정리');if(has(CGS[12]))e.push('추가서류 요청 대응');if(has(CGS[10]))e.push('여러 보험사 청구 정리');if(c.includes('후유장해'))e.push('후유장해 담보 확인');if(c.includes('기타 확인 필요'))e.push('담보 범위 추가 확인');
 if(t==='입원'||has('입원함'))add('입퇴원확인서');if(t==='수술'||has('수술함'))add('수술확인서');if(t==='진단')add('진단서','검사결과지');if(t==='상해·골절'||t==='교통사고'||has('사고로 다침'))add('초진기록지','사고사실확인서','영상검사 결과지','치료기록');
 if(t==='후유장해 의심'||has(CGS[7])||has(CGS[9]))add('후유장해진단서','검사결과지','치료기록','사고 또는 질병 경위 확인자료','장해 평가 관련 자료');if(t==='난청·청각'||has(CGS[8]))add('청력검사 결과지','진단서','치료기록','직업력·소음 노출 관련 확인자료 (필요할 수 있음)');
 const lv=w.length?2:e.length?1:0,li=d.map(x=>'- '+x).join('\n');
 return {lv,why:w.length?w:e.length?e:['일반 서류로 청구를 진행해 볼 수 있는 유형'],d,name:['서류를 모아 바로 청구','조금 더 확인한 뒤 청구','전문가 검토를 여쭐 단계'][lv],msg:['[보험금 청구 안내]\n고객님 건은 우선 서류를 모아 바로 청구해 보실 수 있습니다.\n\n준비하실 서류\n'+li+'\n\n청구는 고객님이 직접 진행하시고, 저는 필요한 서류와 확인할 점을 함께 안내해 드리겠습니다. 지급 여부는 약관과 보험사 심사에 따라 달라질 수 있습니다.','[보험금 청구 확인 안내]\n고객님 건은 서류를 보고 추가 확인이 필요한지 살펴봐야 합니다.\n\n먼저 준비하실 서류\n'+li+'\n\n약관과 의무기록을 확인한 뒤 더 청구할 수 있는 담보가 있는지 함께 보겠습니다. 지급 여부는 보험사 심사에 따라 달라질 수 있습니다.','[전문 검토 안내]\n고객님 건은 전문가 검토가 필요할 수 있습니다.\n\n먼저 준비하실 서류\n'+li+'\n\n청구는 고객님이 직접 진행하시고, 필요하면 손해사정 전문가 연결을 검토할 수 있습니다. 연결하기 전에 고객님 동의와 서류 확인이 먼저 필요합니다.'][lv]}};
/* 업무 문구 [묶음, 받는 분, [[이름, 글]]] */
const hi='안녕하세요, 고객님. ';
const PH=[
['상담 전후','고객님',[['첫 인사',hi+'보험이나 청구 관련해서 궁금하신 점이 있으시면 편하게 말씀해 주세요.'],['상담 후 감사',hi+'오늘 상담에 시간 내주셔서 감사드립니다. 말씀해 주신 내용은 정리해서 안내해 드리겠습니다.'],['추가 확인 요청',hi+'상담 내용을 정리하기 위해 [확인할 내용]을 알려 주시면 감사하겠습니다.'],['상담 일정 안내',hi+'[날짜/시간]에 상담 예정입니다. 일정 조정이 필요하시면 말씀해 주세요.']]],
['제안·설계','고객님',[['제안서 전달',hi+'말씀해 주신 내용을 바탕으로 제안서를 보내드립니다. 궁금하신 점은 편하게 문의해 주세요.'],['설계 검토 안내',hi+'요청하신 설계를 검토하고 있으며 [예상 시점]에 정리해 안내해 드리겠습니다.'],['보장 설명 후 확인',hi+'안내해 드린 보장 내용에서 다시 설명이 필요한 부분이 있으시면 말씀해 주세요.']]],
['계약·가입 후','고객님',[['계약 접수 안내',hi+'요청하신 계약이 접수되었습니다. 진행 상황이 확인되는 대로 안내해 드리겠습니다.'],['보험증권 확인',hi+'보험증권의 성함과 보장 내용, 수익자 정보가 맞는지 확인해 주세요.'],['보험료 납입일 안내',hi+'보험료는 매월 [납입일]에 [납입 방법]으로 납입 예정입니다.']]],
['청구·보험금','고객님',[['미청구 보험금 확인',hi+'청구하지 않은 보험금이 있는지 확인이 필요하시면 조회 방법을 안내해 드리겠습니다.'],['청구 접수 안내',hi+'보험금 청구가 접수되었습니다. 심사 결과가 확인되는 대로 안내해 드리겠습니다.'],['추가 서류 요청',hi+'보험사에서 추가로 요청한 [서류명]을 준비해 주시면 접수를 도와드리겠습니다.'],['청구 진행 상황',hi+'보험금 청구는 현재 [진행 상황]입니다. 달라지는 내용이 확인되는 대로 안내해 드리겠습니다.'],
 ['외래·검사 서류 안내',hi+'외래와 검사 청구 서류를 안내해 드립니다.\n\n필요한 서류\n- 진료비 영수증 (원본 또는 사본)\n- 진료비 세부내역서\n- 의사 소견서 또는 진단명이 적힌 서류 (필요할 때)\n\n안내\n- 실손보험과 정액보험은 함께 청구하실 수 있습니다.\n- 보험사 앱이나 팩스로 접수하실 수 있습니다.\n- 지급 여부는 약관과 심사 결과에 따라 달라질 수 있습니다.'],
 ['입원 서류 안내',hi+'입원 청구 서류를 안내해 드립니다.\n\n필요한 서류\n- 입퇴원확인서 (원본)\n- 진료비 영수증\n- 진료비 세부내역서\n- 진단서 (필요할 때)\n\n안내\n- 퇴원하신 뒤 서류가 준비되면 바로 청구해 주세요.\n- 3년 안에 청구하실 수 있습니다.\n- 지급 여부는 약관과 심사 결과에 따라 달라질 수 있습니다.'],
 ['수술 서류 안내',hi+'수술 청구 서류를 안내해 드립니다.\n\n필요한 서류\n- 수술확인서 또는 수술기록지 (원본)\n- 진단서 (수술명과 진단명 기재)\n- 진료비 영수증\n- 진료비 세부내역서\n\n안내\n- 수술 종류에 따라 적용되는 담보가 다를 수 있습니다.\n- 지급 여부는 약관과 심사 결과에 따라 달라질 수 있습니다.'],
 ['암 진단 서류 안내',hi+'암 진단 청구 서류를 안내해 드립니다.\n\n필요한 서류\n- 조직검사결과지 또는 병리검사결과지\n- 진단서 (암 진단명과 진단일 기재)\n- 진료비 영수증 (선택)\n\n안내\n- 암의 종류와 가입 상품에 따라 지급 내용이 다를 수 있습니다.\n- 지급 여부는 약관과 심사 결과에 따라 달라질 수 있습니다.\n\n필요하신 일은 제가 곁에서 챙기겠습니다.']]],
['정기관리','고객님',[['정기 점검 제안',hi+'가입하신 보험을 점검해 드리고자 합니다. 연락드리기 편한 시간을 알려 주시면 감사하겠습니다.'],['갱신 전 안내',hi+'[상품명] 갱신이 [갱신 시점]으로 예정되어 있습니다. 보험료가 달라지는지 확인되면 안내해 드리겠습니다.'],['안부 인사',hi+'잘 지내시는지 안부 전합니다. 보험이나 청구 관련해 궁금하신 점은 편하게 연락 주세요.']]],
['고객지원','고객님',[['카카오채널 안내',hi+'보험 문의와 청구 안내가 필요하실 때 카카오채널 [채널명]에서 편하게 문의하실 수 있습니다.'],['요청 접수 안내',hi+'요청하신 [요청 내용]이 접수되었습니다. 확인한 뒤 진행 상황을 안내해 드리겠습니다.'],['요청 처리 완료',hi+'요청하신 [처리 내용] 처리가 완료되었습니다. 확인해 주세요.'],['상담 신청 안내',hi+'보험 관련 궁금한 점이 있으시면 [신청 방법]으로 편하게 상담을 요청해 주세요.'],['고객 안내 페이지',hi+'요청하신 내용을 확인하실 수 있도록 안내 페이지를 보내드립니다.\n[링크]']]],
['자동차보험','고객님',[['만기 전 안내',hi+'자동차보험 만기가 [만기일]로 다가와 안내해 드립니다.\n갱신 조건을 확인해 드릴 수 있으니 통화 편하신 시간을 알려 주세요.'],['갱신 제안서 전달',hi+'자동차보험 갱신 제안서를 보내드립니다.\n보험료와 보장 조건을 보시고 궁금한 부분은 편하게 답장 주세요.'],['보험다모아 본인인증 안내',hi+'자동차보험은 같은 보장과 운전자 조건으로 다이렉트 보험료를 비교해 드리겠습니다.\n\n보험다모아에서 ‘개인용 자동차보험료 비교’를 누르고 본인인증을 해 주세요. 인증번호는 그 화면에만 직접 입력해 주세요.\nhttps://www.e-insmarket.or.kr/\n\n조회된 보험사 이름과 보험료만 알려 주시면, 확인한 견적 가운데 보험료가 가장 낮은 곳과 가입 링크를 안내해 드리겠습니다.'],['다이렉트 가입 링크 안내',hi+'같은 조건으로 확인한 견적 가운데 [보험사]의 연 보험료 [금액]원이 가장 낮게 나왔습니다.\n\n보험사 가입 링크\n[공식 제휴 가입 링크]\n\n가입하시기 전에 화면에 나오는 최종 보험료와 보장 조건을 확인해 주세요.\n\n가입 후 사고가 나면 가입하신 보험사에 직접 접수해 주세요. 사고 조사와 보상은 보험사가 담당하며 저는 직접 개입하지 않습니다. 제휴 링크로 가입하시면 제가 제휴사로부터 광고비를 받을 수 있습니다.']]],
['설계 요청','매니저님',[['설계 요청 전달','매니저님, 안녕하세요. [고객명]님 설계를 요청드립니다. [갱신조건]으로, [요청담보] 중심으로 봐 주시면 감사하겠습니다.'],['설계안 수정','매니저님, 보내주신 설계안 잘 받았습니다. [수정할 담보·조건]만 반영해서 다시 보내 주시면 감사하겠습니다.']]],
['대리점 업무','총무님',[['계약 서류 전달','총무님, [보험사] [업무명] 서류 보냅니다. 보완할 부분이 있으면 알려 주세요.'],['처리 여부 확인','총무님, [업무명] 건이 접수됐는지 확인을 요청드립니다.'],['자동차보험 견적 요청','총무님, 안녕하세요. [설계사명]입니다. 아래 차량의 [신규/갱신] 자동차보험 견적을 요청드립니다.\n\n고객 [고객명 또는 내부 고객번호]\n차량 [차종/차량번호]\n만기일 또는 시작 희망일 [날짜]\n운전자 범위와 원하는 보장 [조건]\n\n같은 보장 조건으로 가능한 보험사별 연 보험료를 알려 주세요. 추가로 필요한 서류가 있으면 말씀해 주세요.']]],
['보험사 업무','담당자님',[['접수 상태 확인','담당자님, [접수일]에 요청드린 [업무명] 건의 진행 단계와 필요한 서류를 알려 주시면 감사하겠습니다.'],['보완 서류 전달','담당자님, 요청하신 [서류명]을 전달드립니다. 추가로 필요한 내용이 있으면 알려 주세요.']]]];
/* 공식 링크 [묶음, [[이름, 주소, 하는 일, 이번에 열어 봄]]] */
const LW='https://www.law.go.kr/',LK=[
['조회와 청구',[['내보험다보여','https://www.credit4u.or.kr/','가입한 보험을 한 번에 조회',0],['손해보험협회 통합심사','https://www.kicis.or.kr/','광고와 자료 심사',0],['건강보험심사평가원','https://www.hira.or.kr/','진료 정보와 비급여 확인',0],['E클린보험서비스','https://www.eclean.or.kr/','설계사 정보 조회',0],['계좌정보통합관리','https://www.payinfo.or.kr/','계좌와 자동이체 조회 (페이인포)',1],['실손24','https://www.silson24.or.kr/','서류 발급 없이 실손 청구, 보험개발원',1],['보험다모아','https://www.e-insmarket.or.kr/','보험료 비교',0]]],
['감독과 협회',[['금융위원회','https://www.fsc.go.kr/','제도와 보도자료',1],['금융감독원','https://www.fss.or.kr/','민원과 소비자 정보',0],['생명보험협회','https://www.klia.or.kr/','회원사와 공시',1],['손해보험협회','https://www.knia.or.kr/','회원사와 공시',0],['보험개발원','https://www.kidi.or.kr/','보험 통계와 조회',1],['보험연수원','https://www.in.or.kr/','교육 신청',1]]],
['법령',[['보험업법',LW+'법령/보험업법','',0],['보험업법 시행령',LW+'법령/보험업법시행령','',0],['보험업법 시행규칙',LW+'법령/보험업법시행규칙','',0],['보험업감독규정',LW+'행정규칙/보험업감독규정','',0],['보험업감독업무시행세칙',LW+'행정규칙/보험업감독업무시행세칙','',0],['개인정보보호법',LW+'법령/개인정보보호법','',0]]],
['업무 도구',[['메가 영업지원','https://mega.ohmymanager.com/index_real.html','로그인은 그 화면에서',0],['메가 전자서명','https://megasign.co.kr/','로그인은 그 화면에서',0],['보케어 보험금 청구','https://www.bocare.co.kr/v2/views/crm/insurance_request_v2/select/','로그인은 그 화면에서',0],['보케어 계산기','https://www.bocare.co.kr/v2/views/crm/calculator/','로그인은 그 화면에서',0],['노트북LM','https://notebooklm.google.com/','고객님 자료는 넣지 마세요',0],['구글 드라이브','https://drive.google.com/drive/my-drive','로그인은 그 화면에서',0],['금융계산기','https://mmfncal.ohmymanager.com/index.html','',0],['웹팩스 보내기','https://webfax.uplus.co.kr/fax/send/new?cookieUserId=magicfaxUserId','보내기는 그 화면에서 직접',0],['보낸 팩스함','https://webfax.uplus.co.kr/fax/sent','',0]]]];
/* 신계약 7단계 */
/* 청약 상태는 표시한 항목에서만 읽는다. 첫 보험료와 보장 시작은 보험사에서 확인할 일이라 저절로 바뀌지 않는다 */
const NCS=['청약 준비','청약 접수','보험사 심사·보완','계약 확정 표시'],ncState=d=>d['3.5']&&d['3.4']&&d['1.2']?3:d['1.2']?(d['3.0']||d['3.1']||d['3.2']||d['3.3']||d['3.4']?2:1):0;
const NCW=[['보험사가 조건을 바꿨을 때','보험료, 보장하지 않는 부위, 기간을 다시 설명하고 고객님 동의를 새로 받은 뒤 이어 갑니다.'],['서류를 더 내라고 할 때','언제까지인지 적고, 승낙을 확인하기 전에는 지금 보험을 해지하지 않습니다.'],['제안서와 청약서가 다를 때','서명과 첫 보험료를 멈추고, 고친 설계서와 청약서를 다시 받아 확인합니다.'],['첫 보험료가 빠지지 않았을 때','보장이 시작됐다고 말씀드리지 않고 보험사에 확인합니다. 납입은 고객님이 직접 하십니다.'],['취소하고 싶어 하실 때','되는지와 돌려받을 금액은 짐작하지 않고 보험사와 약관으로 확인합니다.']];
const NC=[['고객·계약 기본정보',['고객 선택 완료','보험사 확인','상품명 확인','계약자·피보험자 관계 확인']],['청약 방식 결정',['모바일청약, 서면청약 가운데 결정','설계사 사전확인','고객 청약 완료']],['필수 확인서류',['비교확인서 발송','비교확인서 전자서명 완료','약관 제공','상품설명서 제공','설계사 등록증 첨부','추가서류 확인']],['총무 전달과 계약 반영',['완료내용 총무 전달','총무 접수 확인','보완 요청 확인','보완 완료','계약 반영 확인','계약 확정']],['모니터링',['모바일, 전화, 인콜 가운데 확인','고객 안내 완료','모니터링 완료']],['가입 후 고객 안내',['계약 후 안내장 작성','가입설계서 출력','보험증권 출력','고객 보험책자 제작','최종 설명 완료','책자 전달 완료']],['원본서류와 등기',['서면 원본 보관','월초 등기 대상 확인','비교확인서 원본 확인','대전 등기 발송','등기번호 기록','수령 확인']]];
const PD=['보험증권','가입제안서','청약서 부본','상품설명서','약관'];
/* 매뉴얼 20항목: 옛 매뉴얼북 20항목을 이음온 방 이름에 맞춰 옮김 */
const MB=[
['시작하기','사무실 소개','고객관리, 상담, 설계, 계약, 청구, 자동차보험, 자료, 업무 지원을 한곳에서 챙기는 공간입니다. 같은 내용을 여러 곳에 다시 적지 않는 것이 기본입니다.'],
['시작하기','출근부터 마감까지','오늘 할 일 1~3개를 봅니다. 다음 연락을 확인하고 고객 업무를 진행합니다. 답을 기다리는 일을 살핀 뒤 고객 업무기록을 정리합니다. 마감 때 남은 일과 다음 행동을 확인합니다. 기록은 그날 안에 남깁니다.'],
['시작하기','온이가 하는 일','빠진 다음 행동을 알려주는 안내 역할입니다. 업무를 대신 처리하거나 가입, 인수, 지급 판단을 확정하지 않습니다. 직접 할 일, 고객 확인, 요청, 답변 대기를 나누어 봅니다.'],
['시작하기','온이 말투 기준','다정하되 짧게 말합니다. 쉬운 말을 먼저 쓰고 정식 용어는 뒤에 작게 붙입니다. ‘부탁’ 대신 ‘요청’이라고 합니다. 아이 같은 말투와 느낌표를 줄입니다. 돈, 삭제, 보내기는 무엇이 어떻게 되는지 분명하게 확인합니다. 모르는 것은 모른다고 하고, 보험금이 나온다고 단정하지 않습니다.'],
['고객 업무','고객 찾기와 등록','고객 등록, 검색, 상세가 모든 업무의 출발점입니다. 고객님을 바꿀 때는 화면의 이름을 다시 확인해 다른 분의 자료가 섞이지 않게 합니다.'],
['고객 업무','고객 업무기록','상담, 설계, 계약, 청구, 자료 전달, 자동차보험 진행을 남깁니다. 제목, 처리 상태, 다음 할 일을 적습니다. 상세 병력, 계약번호, 계좌 원문은 적지 않습니다.'],
['고객 업무','상담 진행','고객 확인, 상담 방향, 지금 걱정, 기존 보험 확인, 다음 할 일 순서로 진행하고 마지막에 기록으로 남깁니다.'],
['고객 업무','설계 업무 4단계','설계 준비, 설계 요청, 제안서 확인, 고객 설명과 다음 행동 순서입니다. 인수나 가입 가능 여부는 보험사 심사 전에 단정하지 않습니다.'],
['고객 업무','신계약 업무','청약, 총무 전달, 보완, 계약 반영, 모니터링, 가입 후 서류 안내 순서로 확인합니다. 청약 직후를 계약 확정이라고 말하지 않습니다.','hnc'],
['고객 업무','계약 후 업무','미납, 실효와 부활, 주소·직업·납입방법 변경, 계약자·수익자 변경, 감액, 갱신과 만기, 해지환급금과 대출을 챙깁니다. 업무마다 상태와 다음 행동을 적습니다.'],
['고객 업무','자동차보험 만기','만기 확인, 비교견적 요청, 준비자료(차량사진, 계기판, 블랙박스), 견적 안내, 고객 선택, 계약, 완료 확인 순서입니다. 결제정보는 남기지 않습니다.'],
['고객 업무','보험금 청구','사고·질병 확인, 가입보험 확인, 기본서류 안내, 접수, 진행상태, 추가서류 순서로 돕습니다. 청구는 고객님이 직접 하시는 절차이며 지급 여부는 보험사 심사에 따라 달라질 수 있습니다.','hcg'],
['고객 업무','숨은 보험금 찾기','사건 등록, 그때의 계약 확인(실효·해지·만기 포함), 보상내역 확인, 홈택스 의료비와 치료 흔적 확인, 담보와 지급내역 대조 순서입니다. 그다음 일반 청구, 추가자료, 손해사정사 검토, 근거 부족으로 나눕니다.'],
['자료와 확인','고객 자료 만들기','고객님께 드릴 자료를 만듭니다. 내부 기록은 넣지 않고, 잘 유지되는 보장을 먼저 보여 드립니다. 전달하기 전에 설계사가 마지막으로 확인합니다.','hpd'],
['자료와 확인','보내는 글과 영업자료','업무 문구와 월간 영업자료를 씁니다. 가입제안서를 풀어볼 때는 근거 확인과 문장 다듬기를 나누고 마지막은 설계사가 확인합니다.','hphr'],
['자료와 확인','원문 확인 기준','가입제안서, 약관, 보험증권, 상품설명서는 역할이 다릅니다. 내용이 다르면 나란히 놓고 봅니다. 확인되지 않으면 ‘자료에서 확인되지 않음’으로 적고, 인용할 때는 자료 이름과 쪽수를 남깁니다.'],
['업무 지원','보험사 연락처 기준','대표번호와 고객센터를 청구, 계약변경, 설계지원으로 나누어 봅니다. 중요한 업무는 보험사 공식 화면에서 다시 확인합니다.','hcars'],
['업무 지원','총무님께 요청하는 기준','요청 준비, 전달, 답변 대기, 답변 확인, 완료 순서입니다. 공식 업무는 메가 총무님을 거치는 것을 먼저로 하고, 요청 글의 고객정보는 가립니다.'],
['개인과 보안','메모 쓰는 기준','개인 메모와 영업 복기를 위한 자리입니다. 고객님의 공식 기록을 메모로 대신하지 않고, 민감한 원문은 넣지 않습니다.'],
['개인과 보안','개인정보와 보안','주민번호, 계좌, 계약번호, 증권번호, 상세 병력 원문은 적지 않습니다. 비밀번호와 인증값은 화면, 메모, 메시지에 남기지 않습니다. 밖으로 보내기 전에 가렸는지 확인하고, 저장이 안 된 것을 저장됐다고 적지 않습니다.'],
['빠른 찾기','업무별 가는 길','고객 찾기, 청구, 신계약은 고객상담실입니다. 보험사 연락처와 전산, 설계 요청은 협업실입니다. 총무님 요청은 메가 대전팀, 실적과 메모는 지점장실, 책과 문구와 링크는 자료실입니다.']];
/* 온이에게 묻기: 밖으로 보내지 않고 책장과 도구 안에서만 찾는다 */
const STOPW=/^(보험|보험료|보험금|고객|고객님|가입|얼마|어떻게|무엇|뭐|뭔가|언제|어디|왜|알려|알려줘|알려주세요|있나요|있어|되나요|돼요|하나요|주세요|해줘|대해|관련|설명|방법|내용|것|거|수|좀|제가|나는|저는|지금|이번|추천|좋은|제일)$/;
const JOSA=/(이란|에서|에게|으로|이랑|부터|까지|처럼|이나|인가요|이에요|예요|은|는|이|가|을|를|의|에|도|만|로|와|과|요)$/;
const words=q=>[...new Set(q.replace(/[?!.,~"'“”]/g,' ').split(/\s+/).filter(Boolean).flatMap(w=>{const s=w.replace(JOSA,'');return s.length>1?[s]:[w]}).filter(w=>w.length>1&&!STOPW.test(w)))];
/* 자주 묻는 말은 가장 맞는 책을 먼저 */
const AIM=[[/상속세.*(언제|기한|내는|내요|납부)/,101],[/유사암/,79],[/연금.*(일찍|조기|미리|늦게|연기)/,122],[/사망보험금.*세금|보험금.*세금/,96],[/고지의무|알릴의무/,84],[/(두개|중복).*실손|실손.*(두개|중복)/,34],[/단기납/,110],[/밀리|미납|실효|부활/,51]];
const ALLT=BOOK.map(b=>b.t+b.k+b.say+b.easy+b.chk+b.ask+JSON.stringify(HIS[BOOK.indexOf(b)]||'')).join(' ').replace(/\s/g,'');
const askFind=q=>{const ws=words(q),f=q.replace(/\s/g,'');if(!ws.length)return [];const miss=ws.some(w=>!/(요|야|면|다|까|줘|서|고|는|니|해|돼|지|나|게|려|던|한|할|된|될|은|봐|데)$/.test(w)&&!ALLT.includes(w));return BOOK.map((b,i)=>{let n=0;const t=b.t.replace(/\s/g,''),ks=b.k.split(' ').filter(k=>k.length>1&&!STOPW.test(k)),body=b.say+b.easy+b.chk;if(t.length>1&&f.includes(t))n+=8;for(const k of ks)if(f.includes(k))n+=2+k.length;for(const w of ws){if(t.includes(w))n+=5;else if(ks.some(k=>k.includes(w)))n+=3;else if(body.includes(w))n+=1}if(n&&i<24)n=n*.6;AIM.forEach(a=>{if(a[1]===i&&a[0].test(f))n+=12});return [i,Math.round(n*10)/10]}).filter(x=>x[1]>=(miss?12:5)).sort((a,b)=>b[1]-a[1]).slice(0,4)};
/* 길을 물으면 메뉴를 먼저, 뜻을 물으면 책을 먼저 보인다. 메뉴는 find.js가 이름과 평소 말로 찾는다 */
const askOut=()=>{const q=HV.oq.trim(),N=HUB.nav;if(!q)return '<p class="mt">메뉴 이름이나 하시려는 일을 적으시면 바로 열어 드립니다. 궁금한 내용은 책장 132권 안에서 찾아 책과 함께 보여 드리고, 없는 내용은 없다고 말씀드립니다.</p>';
 {const l=HUB.learn?.hit(q)||HUB.more?.hit(q)||HUB.guide?.hit(q);if(l)return l}
 const n=N.find(q),h=n.note?[]:askFind(q),tb=n.rows.map(x=>N.row(x,n.c)).join(''),all='<button data-a="oall">모든 메뉴 보기</button>';
 const books=(a,t)=>a.length?`<p class="mt">${t}</p><div class="tos">${a.map(x=>`<button data-a="tk:${x[0]}">${esc(BOOK[x[0]].t)}</button>`).join('')}</div>`:'';
 if(n.note)return `<div class="an0"><b>지금은 열 수 없는 곳입니다.</b><p>${n.note}</p>${all}</div>`;
 if(n.nav&&n.rows.length){const two=n.rows.some((x,i)=>n.rows.some((y,k)=>k>i&&x.n===y.n));return `<p class="aw">${n.rows.length>1?'여기에서 여실 수 있습니다.':'여기입니다.'}</p>${tb}${two?'<p class="mt">같은 이름이 둘이면 ‘설계사허브 원본’이 쓰시던 전체 기능이고, ‘이음온’은 간단히 보는 화면입니다.</p>':''}${books(h.slice(0,3),'이 주제의 책')}`}
 if(n.near.length&&!h.length)return `<p class="aw">혹시 이 메뉴를 찾으셨습니까?</p>${n.near.map(x=>N.row(x,n.c)).join('')}<p class="mt">같은 이름의 메뉴는 없어서 비슷한 것을 보여 드립니다.</p><div class="ac">${HUB.more?.btn(q)||''}${all}</div>${HUB.learn?.btn(q,1)||''}`;
 if(!h.length)return tb?`<p class="aw">이음온에서 바로 여실 수 있습니다.</p>${tb}`:n.nav?`<div class="an0"><b>그런 이름의 메뉴는 찾지 못했습니다.</b><p>하시려는 일을 다른 말로 적어 주시거나, 방마다 모아 둔 메뉴에서 골라 주세요.</p>${HUB.learn?.btn(q)||''}${all}</div>`:`<div class="an0"><b>이음온 책장에는 없는 내용입니다.</b><p>짐작으로 답하지 않겠습니다. 가입하신 약관이나 보험사 고객센터에서 확인해 주세요.</p>${HUB.learn?.btn(q)||''}<button data-a="hcars">보험사 고객센터 보기</button> ${all}</div>`;
 const b=BOOK[h[0][0]],s=b.src.map(k=>SRC[k]).filter(Boolean);
 return `<div class="ans"><p class="aw">${esc(b.say)}</p><p>${esc(b.easy)}</p><p class="ck"><small>꼭 확인할 것</small>${esc(b.chk)}</p><p class="fr">찾은 책: <b>${esc(b.t)}</b> · ${SHELF[h[0][0]/12|0][0]} 책장${s.length?`<br>책에 적힌 근거: ${s.slice(0,3).map(x=>x[1]?`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`:esc(x[0])).join(', ')}`:''}</p><div class="ac"><button class="go" data-a="tk:${h[0][0]}">책 펼치기</button></div></div>${books(h.slice(1),'함께 보시면 좋은 책')}${tb?`<p class="mt">바로 여실 수 있는 메뉴</p>${tb}`:''}<p class="mt">가입하신 약관과 증권에 따라 달라집니다.</p>${HUB.learn?.btn(q,1)||''}`};
const chip=(k,a,on)=>`<div class="ch cw">${a.map((x,i)=>`<button data-a="${k}:${i}" aria-pressed="${on(x)}">${x}</button>`).join('')}</div>`;
const redo=fn=>{const y=$('#sheet .sh')?.scrollTop||0;fn();const s=$('#sheet .sh');if(s)s.scrollTop=y};
const HX={
 hcars(t){if(t)HV.t=t;else{HV.dv='';HV.t='전체';HV.q=''}win('보험사 연락처와 전산',`손해보험 ${CAR.filter(c=>c[1]===G).length}곳, 생명보험 ${CAR.filter(c=>c[1]===L).length}곳`,`<div class="ac"><button class="go" data-a="eng:codes">내 코드·비밀번호</button><button data-a="tel:">담당자 연락처</button></div><div class="tl1">${seg('hct',['전체',G,L,'별표'],HV.t)}<input id="hq" type="search" placeholder="이름이나 초성. 예: ㅅㅅ" aria-label="보험사 찾기" value="${esc(HV.q)}" autocomplete="off"></div><div class="cars" id="cars">${carList()}</div><p class="mt">별표는 이 기기에만 저장됩니다.</p><button class="soft" data-a="hwf">조사한 로그인 방법 파일 넣기</button><p class="mt" id="hwm" role="status"></p>`)},
 hct(t){HV.t=t;redo(()=>HX.hcars(t))},
 hstar(i){const n=CAR[i][0],a=KEEP.get('star');KEEP.set('star',a.includes(n)?a.filter(x=>x!==n):[...a,n]);if($('#cars'))$('#cars').innerHTML=carList();else HX.hcar(i)},
 hdv(a){const [i,k]=a.split('.');HV.dv=k;redo(()=>HX.hcar(i))},
 hdu(i){const n=CAR[i][0],u=urlOf(n);win(n+' 전산 주소','이 기기에만 저장됩니다',`${Object.keys(DVN).map(k=>`<label for="du_${k}">${DVN[k]}용 주소</label><input id="du_${k}" maxlength="400" value="${esc(u[k]||'')}" placeholder="${k==='p'&&CAR[i][2]?esc(CAR[i][2]):'https://'}" autocomplete="off" inputmode="url">`).join('')}<p class="er" id="dw" role="alert"></p><p class="mt">비워 두시면 원래 넣어 둔 주소를 씁니다. 사원번호와 비밀번호는 적지 마세요.</p><div class="ac"><button data-a="hcar:${i}">취소</button><button class="go" data-a="hds:${i}">저장</button></div>`,'hcar:'+i)},
 hds(i){const n=CAR[i][0],o={};for(const k of Object.keys(DVN)){let u=$('#du_'+k).value.trim();if(!u)continue;if(!/^[a-z]+:/i.test(u))u='https://'+u;try{const p=new URL(u);if(!/^https?:$/.test(p.protocol)||!p.hostname.includes('.')||p.username||p.password)throw 0;if(badU(p))return $('#dw').textContent=BADU}catch{return $('#dw').textContent=DVN[k]+'용 주소를 다시 확인해 주세요. http나 https로 시작하는 주소만 됩니다.'}o[k]=u}const a=KEEP.get('url'),all=Array.isArray(a)?{}:a;Object.keys(o).length?all[n]=o:delete all[n];KEEP.set('url',all);HX.hcar(i)},
 /* 로그인 방법: 눌러서 고르기만 한다. 없음은 다른 것과 함께 고르지 않는다 */
 hwy(i){HV.wy={i:+i,v:wayOf(CAR[i][0])};HX.hwyv()},hwyv(){const {i,v}=HV.wy,n=CAR[i][0];win(n+' 로그인 방법','쓰시는 것을 눌러 주세요',`${WAY.map(([k,t,a])=>`<label>${t}</label><div class="ch cw" role="group" aria-label="${t}">${a.map((x,j)=>[x,j]).filter(([x,j])=>x!=='생년월일'||v[k].includes(j)).sort((p,q)=>(p[1]===NO1[k])-(q[1]===NO1[k])).map(([x,j])=>`<button data-a="hwyk:${k}.${j}" aria-pressed="${v[k].includes(j)}">${x}</button>`).join('')}</div>`).join('')}<p class="mt">방법만 적어 둡니다. 아이디와 비밀번호, 인증번호는 여기에 적는 칸이 없습니다.</p><div class="ac"><button data-a="hcar:${i}">취소</button><button class="go" data-a="hwys">적어 두기</button></div>`,'hcar:'+i)},
 hwyk(a){const [k,j]=a.split('.'),v=HV.wy.v,x=+j,no=NO1[k],l=v[k];v[k]=l.includes(x)?l.filter(y=>y!==x):k==='id'||x===no?[x]:[...l.filter(y=>y!==no),x].sort((p,q)=>p-q);redo(()=>HX.hwyv())},
 hwys(){const {i,v}=HV.wy,n=CAR[i][0],all={...wayAll()};if(wayHas(v)){all[n]={...Object.fromEntries(WAY.map(([k])=>[k,v[k]]).filter(x=>x[1].length)),d:wayDay()}}else delete all[n];KEEP.set('way',all);window.IEHUB?.push?.();HX.hcar(i)},
 hwyo(i){const n=CAR[i][0],all={...wayAll()};if(!all[n])return;const {s,...r}=all[n];all[n]={...r,d:wayDay()};KEEP.set('way',all);window.IEHUB?.push?.();HX.hcar(i)},
 hwf(){const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{const b=f.files[0];if(!b)return;let r=null;try{if(b.size<2e5)r=wayTake(JSON.parse(await b.text()))}catch{}const m=x=>{const e=$('#hwm');if(e)e.textContent=x};if(!r)return m('로그인 방법 파일이 아니에요. 받으신 파일을 다시 골라 주세요.');if(r.n)window.IEHUB?.push?.();m(r.n?`${r.n}곳에 로그인 방법을 넣었어요.${r.k?` 이미 적어 두신 ${r.k}곳은 그대로 두었어요.`:''}`:'새로 넣을 곳이 없어요. 적어 두신 것을 그대로 두었어요.')};f.click()},
 hcar(i){const c=CAR[i],p=PSRC[c[4]],st=KEEP.get('star').includes(c[0]);win(c[0],c[1],`<div class="h3c"><div><small>설계사 전산</small>${sysBox(c,i)}${wayBox(c,i)}<div class="ac"><button data-a="${esc(codeRoute(c))}">코드·비밀번호 확인·수정</button><button data-a="tel:${esc(c[0])}">담당자 연락처</button></div></div><div><small>고객센터</small>${c[3]?`<a class="bt1" href="tel:${c[3].replace(/-/g,'')}">${c[3]}</a><p>${p[1]?`<a href="${p[1]}" target="_blank" rel="noopener">${p[0]}</a>`:p[0]}에서 확인했습니다. 확인일 ${HDATE}.</p>`:'<p>공식 화면에서 번호를 확인하지 못해 비워 두었습니다.</p>'}</div><div><small>보험금 청구</small>${c[6]?out(c[6],'청구 안내 열기 ↗'):out(c[5],'회사 홈페이지 열기 ↗')}<p>${c[6]?'회사가 올려 둔 서류와 접수 안내입니다.':'청구 안내 화면은 홈페이지에서 찾으셔야 합니다.'}</p></div></div><div class="ac"><button data-a="hstar:${i}" aria-pressed="${st}">${st?'★ 별표 빼기':'☆ 별표 하기'}</button><button data-a="hcg">청구 길잡이</button>${HUB.guide?.btn(c[0])||''}${COS[c[1]].includes(c[0])?`<button data-a="nb:${c[0]}">매니저님 책 펼치기</button>`:''}</div>`,'hct:'+HV.t)},
 hcalc(){win('실손 계산기','4세대 실손, 통원 급여',`<p class="wt">4세대 표준 실손의 일반 통원 한 번을 계산합니다. 1·2·3·5세대, 입원, 비급여, 특약은 이 계산에 맞지 않습니다.</p><div class="kf"><div class="k1"><label>병원 종류</label><div class="ch" id="kh"><button data-a="hkh:c" aria-pressed="false">병원·의원</button><button data-a="hkh:g" aria-pressed="false">종합병원·상급종합병원</button></div></div><div><label for="kv">병원 급여 본인부담금</label><input id="kv" inputmode="numeric" maxlength="11" placeholder="예: 50,000"></div><div><label for="kp">약국 급여 본인부담금</label><input id="kp" inputmode="numeric" maxlength="11" placeholder="없으면 비워 두세요"></div><div><label for="kl">한 번에 받는 한도</label><input id="kl" inputmode="numeric" maxlength="7" value="200,000"></div></div><p class="mt">영수증에서 비급여, 전액본인부담, 공단부담금은 빼고 적어 주세요. 약관 한도나 남은 연간 한도가 더 낮으면 낮은 금액을 적습니다.</p><div class="ac"><button class="go" data-a="hkgo">예상 보험금 계산</button></div><div id="kr" aria-live="polite"></div>`)},
 hkh(h){$('#kh').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='hkh:'+h));$('#kr').innerHTML=''},
 hkgo(){const n=(k,t)=>{const s=$(k).value.replace(/[\s,원]/g,'');if(!s){if(t)throw Error(t);return 0}let m=/^(\d+(?:\.\d+)?)만(?:(\d+)천)?(\d+)?$/.exec(s);if(m)return Math.round(m[1]*1e4)+(+m[2]||0)*1e3+(+m[3]||0);m=/^(\d+)천(\d+)?$/.exec(s);if(m)return m[1]*1e3+(+m[2]||0);if(!/^\d+$/.test(s))throw Error('금액은 50,000이나 5만처럼 적어 주세요. 빼기 표시는 쓰지 않습니다.');return +s},h=$('#kh [aria-pressed=true]')?.dataset.a.slice(4);try{const r=calcV(h,n('#kv'),n('#kp'),n('#kl','한 번에 받는 한도를 적어 주세요.'));$('#kr').innerHTML=`<div class="kr"><small>예상 보험금</small><b>${won(r.r)}</b><dl><dt>급여 본인부담금</dt><dd>${won(r.e)}</dd><dt>빼는 금액 <small>공제</small></dt><dd>${won(r.d)}</dd>${r.cut?`<dt>한도를 넘은 금액</dt><dd>${won(r.cut)}</dd>`:''}</dl><p>낸 돈의 20%와 ${won(r.m)} 가운데 큰 금액을 뺍니다. <a href="https://www.fsc.go.kr/po010103/86831" target="_blank" rel="noopener">금융위원회 기준</a></p><p>실제 지급액은 가입하신 약관과 보험사 심사에 따라 달라집니다.</p></div>`}catch(e){$('#kr').innerHTML=`<p class="er" role="alert">${e.message}</p>`}},
 htop(i){if(i==null)return win('자주 하는 상담','무엇부터 여쭐지 막막할 때',`<div class="tps">${TOP.map((t,k)=>`<button data-a="htop:${k}"><b>${t[0]}</b><small>${t[1]}</small></button>`).join('')}</div>`);const t=TOP[i],u=TOOL[t[6]];win(t[0],t[1],`<p class="tks">“${t[2]}”</p><div class="item"><small>확인할 것</small><p>${t[3]}</p></div><div class="item"><small>고객님께 보낼 글</small><p>${t[4]}</p><button class="soft" data-a="htc:${i}">복사</button></div><div class="item"><small>함께 볼 책</small><div class="tos">${t[5].map(n=>`<button data-a="tk:${n}">${esc(BOOK[n].t)}</button>`).join('')}</div></div>${u?`<div class="ac"><button class="go" data-a="${u[1]}">${u[0]} 열기</button></div>`:''}`,'htop')},
 htc(i){copy(TOP[i][4])},
 hcg(s){const g=HV.cg;if(s==null)HV.cg={s:1,t:'',a:[],c:[]};else g.s=+s;const v=HV.cg,st=['어떤 청구입니까?','지금 상황을 모두 골라 주세요','함께 확인할 담보를 골라 주세요'][v.s-1];
  if(v.s<4)return win('청구 길잡이',`${v.s} / 3`,`<h3>${st}</h3>${v.s===1?chip('hcg1',CGT,x=>v.t===x):v.s===2?chip('hcg2',CGS,x=>v.a.includes(x)):chip('hcg3',CGC,x=>v.c.includes(x))}<p class="mt">이름, 병명, 병원, 날짜는 적지 않습니다. 고르신 내용은 저장되지 않습니다.</p><div class="ac">${v.s>1?`<button data-a="hcg:${v.s-1}">‹ 이전</button>`:''}<button class="go" data-a="hcg:${v.s+1}" ${v.s===1&&!v.t?'disabled':''}>${v.s===3?'준비할 서류 보기':'다음'}</button></div>`);
  const r=cgCalc(v);win('청구 길잡이','확인 방향',`<div class="lv l${r.lv}"><b>${r.name}</b><p>${r.why.join(', ')}</p></div><h3>준비할 서류</h3><ul class="dl">${r.d.map(x=>`<li>${x}</li>`).join('')}</ul><p class="mt">보험사와 약관에 따라 서류가 더 필요할 수 있습니다. 보험금이 나온다고 확정하는 화면이 아닙니다.</p>${r.lv===2?'<p class="wt">손해사정 전문가 연결은 고객님 동의가 필요한 별도 절차입니다. 비용과 조건을 먼저 안내합니다.</p>':''}<div class="item"><small>고객님께 보낼 글</small><p class="pre">${r.msg}</p></div><div class="ac"><button data-a="hcg:3">‹ 이전</button><button data-a="hcg">처음부터</button><button data-a="hcars">보험사 찾기</button><button class="go" data-a="hcgc">안내 글 복사</button></div>`)},
 hcg1(i){HV.cg.t=CGT[i];HX.hcg(2)},hcg2(i){const a=HV.cg.a,x=CGS[i],k=a.indexOf(x);k<0?a.push(x):a.splice(k,1);redo(()=>HX.hcg(2))},hcg3(i){const a=HV.cg.c,x=CGC[i],k=a.indexOf(x);k<0?a.push(x):a.splice(k,1);redo(()=>HX.hcg(3))},hcgc(){copy(cgCalc(HV.cg).msg)},
 hphr(g){if(g!=null){HV.pa=+g;HV.pv=0}const p=PH[HV.pa],m=p[2][HV.pv];win('업무 문구',`모두 ${PH.reduce((n,x)=>n+x[2].length,0)}개`,`<div class="ch cw">${PH.map((x,i)=>`<button data-a="hphr:${i}" aria-pressed="${i===HV.pa}">${x[0]}</button>`).join('')}</div><div class="ph2"><div class="pl">${p[2].map((x,i)=>`<button data-a="hpv:${i}" aria-pressed="${i===HV.pv}">${x[0]}</button>`).join('')}</div><div class="pb"><label for="pt">${p[1]}께 보낼 글</label><textarea id="pt" rows="9">${esc(m[1])}</textarea><p class="mt">[ ] 자리를 고친 뒤 복사하세요. 여기서 바로 보내지는 않습니다.</p><div class="ac"><button class="go" data-a="hpc">복사</button></div></div></div>`)},
 hpv(i){HV.pv=+i;redo(()=>HX.hphr())},hpc(){copy($('#pt').value)},
 hlk(){const my=KEEP.get('my'),row=x=>`<a class="lk" href="${esc(x[1])}" target="_blank" rel="noopener noreferrer"><b>${esc(x[0])} ↗</b>${x[2]?`<small>${esc(x[2])}</small>`:''}</a>`;win('공식 링크와 내 바로가기','로그인은 언제나 그 화면에서 직접 하십니다',`<h3>내 바로가기</h3>${my.length?`<div class="lks">${my.map((x,i)=>`<div class="lkm">${row(x)}<button data-a="hle:${i}" aria-label="${esc(x[0])} 고치기">고치기</button></div>`).join('')}</div>`:'<p class="mt">자주 가시는 곳을 더해 두세요. 이 기기에만 저장됩니다.</p>'}<div class="ac l"><button data-a="hle:n">＋ 바로가기 더하기</button></div>${LK.map(g=>`<h3>${g[0]}</h3><div class="lks">${g[1].map(row).join('')}</div>`).join('')}`)},
 hle(i){const x=i==='n'?['','']:KEEP.get('my')[i];HV.ed=i;win(i==='n'?'바로가기 더하기':'바로가기 고치기','이 기기에만 저장됩니다',`<label for="ln">이름</label><input id="ln" maxlength="30" value="${esc(x[0])}" placeholder="예: 회사 교육 화면"><label for="lu">주소</label><input id="lu" maxlength="400" value="${esc(x[1])}" placeholder="https://"><p class="er" id="lw" role="alert"></p><p class="mt">비밀번호나 고객님 정보는 적지 마세요.</p><div class="ac">${i==='n'?'':'<button data-a="hld">지우기</button>'}<button class="go" data-a="hls">저장</button></div>`,'hlk')},
 hls(){const n=$('#ln').value.trim();let u=$('#lu').value.trim();if(!n)return $('#lw').textContent='이름을 적어 주세요.';if(!/^[a-z]+:/i.test(u))u='https://'+u;try{const p=new URL(u);if(!/^https?:$/.test(p.protocol)||!p.hostname.includes('.')||p.username||p.password)throw 0;if(badU(p))return $('#lw').textContent=BADU}catch{return $('#lw').textContent='주소를 다시 확인해 주세요. http나 https로 시작하는 주소만 됩니다.'}const a=KEEP.get('my');HV.ed==='n'?a.push([n,u]):a[HV.ed]=[n,u];KEEP.set('my',a);HX.hlk()},
 hld(){const a=KEEP.get('my'),x=a[HV.ed];win('바로가기를 지울까요?','',`<p>‘${esc(x[0])}’ 바로가기를 목록에서 지웁니다. 그 화면 자체가 없어지지는 않습니다.</p><div class="ac"><button data-a="hle:${HV.ed}">그대로 두기</button><button class="go" data-a="hldy">지우기</button></div>`)},
 hldy(){const a=KEEP.get('my');a.splice(HV.ed,1);KEEP.set('my',a);HX.hlk()},
 hncb(){const d=HV.nc,all=NC.reduce((n,x)=>n+x[1].length,0),ok=Object.keys(d).length,cur=NC.findIndex((x,i)=>x[1].some((_,k)=>!d[i+'.'+k]));if(HV.ncq)return win('신계약 진행판','고객님마다 하나씩 있습니다',`<p>어느 고객님의 계약입니까?</p><div class="ops">${HV.ncq.map(q=>`<button data-a="cunc:${q[0]}"><b>${esc(q[1])}</b></button>`).join('')||'<p class="mt">등록한 고객님이 없습니다.</p>'}</div>`);win('신계약 진행판',HV.ncn,`<div class="pg"><i style="width:${ok/all*100}%"></i></div><p class="pgt">${cur<0?'일곱 단계를 모두 마쳤습니다.':`지금 ${cur+1}단계, <b>${NC[cur][0]}</b>`} <small>${ok} / ${all}</small></p><div class="item"><small>청약 상태</small><p>${NCS.map((t,i)=>i===ncState(d)?`<b>${t}</b>`:t).join(' › ')}</p></div><p class="mt">보장이 언제 시작되는지는 승낙과 첫 보험료를 보험사에서 확인한 뒤 말씀드립니다.</p>${NC.map((x,i)=>{const n=x[1].filter((_,k)=>d[i+'.'+k]).length;return `<details class="nc" ${i===cur?'open':''}><summary><i>${i+1}</i><b>${x[0]}</b><span class="${n===x[1].length?'ok':''}">${n===x[1].length?'마침':n+' / '+x[1].length}</span></summary><div>${x[1].map((y,k)=>`<button class="tc" data-a="hnt:${i}.${k}" role="checkbox" aria-checked="${!!d[i+'.'+k]}">${y}</button>`).join('')}</div></details>`}).join('')}<details class="nc ncx"><summary><b>멈추고 확인할 때</b></summary><div>${NCW.map(q=>`<div class="item"><b>${q[0]}</b><p>${q[1]}</p></div>`).join('')}</div></details><p class="mt">저장을 누르시면 서버에 저장합니다. 청약을 마쳐도 계약 확정은 아닙니다.</p><div class="ac"><button data-a="hpd">가입 후 서류 안내 만들기</button>${HV.ncw?'<button class="go" data-a="cunw">확인한 항목을 업무기록으로</button>':''}</div>`)},
 hnt(k){const o=[...document.querySelectorAll('.nc:not(.ncx)')].map(x=>x.open);HV.nc[k]?delete HV.nc[k]:HV.nc[k]=1;redo(()=>{HX.hncb();const i=+k[0],full=NC[i][1].every((_,j)=>HV.nc[i+'.'+j]);document.querySelectorAll('.nc:not(.ncx)').forEach((x,j)=>{if(!(full&&(j===i||x.open)))x.open=o[j]})})},
 hpd(){HV.pd=HV.pd||{d:['보험증권','청약서 부본'],w:'카톡이나 이메일'};const p=HV.pd;win('가입 후 서류 안내','고객님께 보낼 글 만들기',`<label>안내할 서류</label>${chip('hpt',PD,x=>p.d.includes(x))}<label for="dc">보험사와 상품 <small>비워 두셔도 됩니다</small></label><input id="dc" maxlength="40" value="${esc(p.co||'')}"><label for="dt">안내 글</label><textarea id="dt" rows="10">${esc(HX.pdText())}</textarea><p class="mt">지급이나 보장을 단정하는 말은 넣지 않습니다.</p><div class="ac"><button class="go" data-a="hpdc">복사</button></div>`)},
 pdText(){const p=HV.pd;return `${hi}${p.co?p.co+' ':''}가입 후 받아 보실 서류를 안내해 드립니다.\n\n${p.d.length?p.d.map(x=>'- '+x).join('\n'):'- [서류명]'}\n\n서류를 받으시면 성함과 보장 내용, 수익자가 맞는지 확인해 주세요. 보장 내용은 약관과 보험증권이 기준이며, 보험금 지급은 약관과 보험사 심사에 따라 달라질 수 있습니다.\n\n궁금하신 점은 편하게 말씀해 주세요.`},
 hpt(i){const a=HV.pd.d,x=PD[i],k=a.indexOf(x);k<0?a.push(x):a.splice(k,1);redo(()=>HX.hpd())},hpdc(){copy($('#dt').value)},
 hmb(c){const cs=[...new Set(MB.map(m=>m[0]))];if(c!=null)HV.ma=c==='전체'?null:c;win('업무 매뉴얼',`${MB.length}항목`,`${HUB.guide?`<div class="ac l">${HUB.guide.btn()}</div>`:''}${seg('hmb',['전체',...cs],HV.ma||'전체').replace('ch sg','ch cw')}${MB.map((m,i)=>HV.ma&&m[0]!==HV.ma?'':`<details class="nc"><summary><i>${i+1}</i><b>${m[1]}</b></summary><div><p>${m[2]}</p>${m[3]?`<button class="soft" data-a="${m[3]}">바로 열기</button>`:''}</div></details>`).join('')}<p class="mt">옛 매뉴얼북 20항목을 이음온 방 이름에 맞춰 옮기고 온이 말투 기준을 더했습니다. 보장분석표, 가입제안서, 증권, 약관은 보험사 원본이 기준입니다.</p>`)},
 hask(q){if(q!=null)HV.oq=q;sheet(`<div class="nb hb">${hd('온이에게 묻기')}<div class="nbb"><div class="obk"><img src="img/o_read.webp" alt="책을 읽는 온이" width="92"><div class="oi"><label for="oq">무엇을 찾아 드릴까요?</label><div class="of"><input id="oq" maxlength="80" value="${esc(HV.oq)}" placeholder="예: 보장분석 어딨어?" autocomplete="off"><button class="go" data-a="hgo">찾기</button></div></div></div><div id="oa">${askOut()}</div><div class="orb"><button class="tx" data-a="orule">온이가 하는 일 보기</button></div>${HV.oq?'':`<div class="tos">${['보장분석 어딨어?','청구서 쓰는 곳','명함 열어줘','삼성화재 고객센터','무해지가 뭐예요','상속세는 언제까지 내요'].map(x=>`<button data-a="hask:${x}">${x}</button>`).join('')}</div>`}</div></div>`,'wide')},
 hgo(){const q=$('#oq').value;HUB.say?.(q)||HX.hask(q)}
};
/* 이름만 있던 기능 자리에서 바로 열리는 것 */
const FX={'상담 0~8단계 진행판':'cucw:b','고객 추가와 기본정보':'cuadd','청구 길잡이':'hcg','신계약 진행판':'hnc','매니저 연락처와 보험사 정보':'tel:','보험사 전산':'hcars','원수사 업무':'htop','업무 매뉴얼북':'hmb','공식 확인 링크와 내 도구':'hlk','상담 하이패스':'htx','자동차보험 만기와 견적':'hau','계약 후 업무':'hbu','간단 보험료 비교':'hcm:fee','고객 자료 만들기':'hgd','가입보험과 증권·약관':'hba'};
document.addEventListener('input',e=>{const t=e.target;if(t.id==='hq'){HV.q=t.value;$('#cars').innerHTML=carList()}if(['kv','kp','kl'].includes(t.id)&&/^[\d,]*$/.test(t.value)){const n=t.value.replace(/\D/g,'');t.value=n?(+n).toLocaleString('ko-KR'):'';$('#kr').innerHTML=''}if(t.id==='dc'){HV.pd.co=t.value.trim();$('#dt').value=HX.pdText()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){if(e.target.id==='oq'){e.preventDefault();HX.hgo()}if(['kv','kp','kl'].includes(e.target.id))HX.hkgo()}});
Object.assign(HX,HUB2({$,esc,copy,win,chip,redo,D0}));Object.assign(HX,HUB3({$,esc,copy,win,chip,redo,D0,KEEP,dbox:HUB2.dbox,...HUB2.t}));HUB.t={CAR,KEEP,wayNext,HV,win,PH,NC,askFind,askPane:q=>{const old=HV.oq;try{HV.oq=String(q).slice(0,80);return askOut()}finally{HV.oq=old}},chip,redo,sysGo,mob:()=>dvNow()!=='p'};return {HX,FX};
};
