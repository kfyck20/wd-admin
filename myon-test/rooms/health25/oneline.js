// 한 줄 글에서 무엇을, 언제, 몇 시에를 읽어 낸다. 읽은 것은 저장하지 않고 돌려주기만 하며, 저장은 확인을 받은 뒤에 live.js가 한다.
// 병 이름을 짐작하거나 치료를 권하지 않는다. 종류를 모르면 kind를 비워 두고 묻게 한다.
window.MyonOneLine=(()=>{'use strict';
const DAY='일월화수목금토',NUM={한:1,하나:1,두:2,둘:2,세:3,석:3,셋:3,네:4,넉:4,넷:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열한:11,열두:12,열:10,일:1,이:2,삼:3,사:4,오:5,육:6},n=s=>/^\d+$/.test(s)?+s:NUM[s];
const ms=d=>Date.parse(d+'T00:00:00Z'),iso=t=>new Date(t).toISOString().slice(0,10),add=(d,k)=>iso(ms(d)+k*864e5),dow=d=>new Date(ms(d)).getUTCDay();
const month=(d,k,day)=>{const x=new Date(ms(d)),y=x.getUTCFullYear(),m=x.getUTCMonth()+k,last=new Date(Date.UTC(y,m+1,0)).getUTCDate();return iso(Date.UTC(y,m,Math.min(day||x.getUTCDate(),last)))};
const real=(y,m,d)=>{const t=Date.UTC(y,m-1,d),x=new Date(t);return x.getUTCMonth()===m-1&&x.getUTCDate()===d?iso(t):''};
const DONE=/다녀왔|다녀온|갔다\s*왔|갔다\s*온|갔었|했어|했다|했음|했습니다|마쳤|끝냈|끝났|완료|걸었/;
const BUY=/사기|사야|사러|사\s?둘|사\s?두|살\s?거|살\s?것|주문|구입|구매|떨어졌|떨어져|떨어질|다\s?먹었|다\s?먹어|남았/;
const CARE=/병원|의원|치과|안과|내과|외과|피부과|비뇨|이비인후과|소아과|부인과|산부인과|신경과|정신과|재활|한의원|한방|보건소|검진|진료|검사|물리치료|스케일링|예방접종|접종|주사/;
const MOVE=/필라테스|에어로빅|문화센터|운동|산책|걷기|걸었|걸을|요가|수영|헬스|등산|스트레칭|체조|자전거|탁구|배드민턴|골프|댄스|줄넘기|달리기|조깅|아쿠아로빅|게이트볼/;
const GOOD=/비타민|영양제|오메가|유산균|홍삼|루테인|칼슘|마그네슘|콜라겐|프로폴리스|단백질|건강식품|약$/;
function read(line,today){let s=' '+String(line).replace(/[.,!?~]/g,' ').replace(/\s+/g,' ').trim()+' ',date='',time='',m;const done=DONE.test(s),again=/매주|매일|마다/.test(s),raw=s;
 const cut=(re,f)=>{if(m=s.match(re)){const v=f(m);if(v==null)return false;s=s.replace(m[0],' ');return true}return false};
 // 시간
 const ap=(h,k)=>{if(h>24)return null;if(/오후|저녁|밤|낮/.test(k||''))return h<12?h+12:h===12&&/밤/.test(k)?0:h;if(/오전|아침|새벽/.test(k||''))return h===12?0:h;return h>=1&&h<=6?h+12:h%24},hm=(h,x)=>h==null||x>59?null:time=String(h).padStart(2,'0')+':'+String(x).padStart(2,'0');
 cut(/(오전|오후|아침|저녁|새벽|밤|낮)?에?\s*(\d{1,2}):(\d{2})(?:에)?/,m=>hm(ap(+m[2],m[1]),+m[3]))||cut(/(오전|오후|아침|저녁|새벽|밤|낮)?에?\s*(\d{1,2}|열한|열두|열|한|두|세|네|다섯|여섯|일곱|여덟|아홉)\s*시(?!간|장|력|작)\s*(?:(반)|(\d{1,2})\s*분)?\s*(?:쯤|경)?(?:까지|부터|에)?/,m=>hm(ap(n(m[2]),m[1]),m[3]?30:+(m[4]||0)))||cut(/\s정오(?:에)?/,()=>time='12:00');
 // 날짜
 const N='(\\d{1,3}|한|두|세|석|네|넉|다섯|여섯|일|이|삼|사)',near=d=>{const k=dow(today);return add(today,done?-((k-d+7)%7):(d-k+7)%7)},mon=add(today,-((dow(today)+6)%7));
 const D=[[/그저께|그제/,()=>add(today,-2)],[/어제|어저께/,()=>add(today,-1)],[/오늘/,()=>today],[/내일\s*모레|모레/,()=>add(today,2)],[/글피/,()=>add(today,3)],[/내일/,()=>add(today,1)],
  [/(\d{4})[-./년]\s*(\d{1,2})[-./월]\s*(\d{1,2})일?/,m=>real(+m[1],+m[2],+m[3])||null],
  [/(다음\s*달|이번\s*달|이달)\s*(\d{1,2})\s*일/,m=>+m[2]<1||+m[2]>31?null:month(today,/다음/.test(m[1])?1:0,+m[2])],
  [/(\d{1,2})\s*(?:월|\/)\s*(\d{1,2})\s*일?/,m=>{const y=+today.slice(0,4),d=real(y,+m[1],+m[2]);if(!d)return null;return done?(d>today?real(y-1,+m[1],+m[2]):d)||null:(d<today?real(y+1,+m[1],+m[2]):d)||null}],
  [new RegExp('(일주일|이주일|보름)\\s*(?:뒤|후|있다가)'),m=>add(today,{일주일:7,이주일:14,보름:15}[m[1]])],
  [new RegExp(N+'\\s*(일|주|주일|달|개월)\\s*(?:뒤|후|있다가)'),m=>{const k=n(m[1]);return /주/.test(m[2])?add(today,k*7):m[2]==='일'?add(today,k):month(today,k)}],
  [/(다다음\s*주|다음\s*주|담\s*주|차주|이번\s*주|금주|지난\s*주|저번\s*주)\s*([일월화수목금토])요일/,m=>{const k=/다다음/.test(m[1])?14:/다음|담|차/.test(m[1])?7:/지난|저번/.test(m[1])?-7:0;return add(mon,k+(DAY.indexOf(m[2])+6)%7)}],
  [/지난\s*([일월화수목금토])요일/,m=>{const k=(dow(today)-DAY.indexOf(m[1])+7)%7||7;return add(today,-k)}],
  [/(?:매주\s*|돌아오는\s*|오는\s*)?([일월화수목금토])요일(?:마다)?/,m=>near(DAY.indexOf(m[1]))],
  [/다음\s*달/,()=>month(today,1)],[/다음\s*주/,()=>add(today,7)],
  [/(?:^|\s)(\d{1,2})\s*일(?=\s|에|날)/,m=>{const k=+m[1];if(k<1||k>31)return null;const y=+today.slice(0,4),x=+today.slice(5,7);const d=real(y,x,k);if(done)return d&&d<=today?d:month(today,-1,k);return d&&d>=today?d:month(today,1,k)}]];
 if(m=s.match(/(\d{1,2})\s*(?:월|\/)\s*(\d{1,2})\s*일?/)){if(!real(2028,+m[1],+m[2]))s=s.replace(m[0],' ')}
 for(const [re,f] of D)if(cut(new RegExp(re.source+'(?:날|까지|부터|에는|에|은|는)?(?=\\s|[^가-힣]|[가-힣]|$)'),m=>{const v=f(m);if(!v)return null;return date=v}))break;
 const kind=BUY.test(raw)?'supplies':CARE.test(raw)?'clinic':MOVE.test(raw)?'movement':GOOD.test(raw.trim())?'supplies':'';
 // 남은 말에서 이름만
 if(/(떨어|다\s?먹|없|남았)/.test(s))s=s.replace(/([가-힣A-Za-z0-9]{2,})(이|가)(?=\s)/g,(a,w,j)=>/오메가$/.test(a)?a:w);
 s=s.replace(/\s(매주|매일|오전|오후|아침|저녁|새벽|밤|낮)에?(?=\s)/g,' ').replace(/(?:예약|방문)?\s*(?:다시|거의|이제|다|좀|꼭)?\s*(갔다\s*왔\S*|갔다\s*온\S*|다녀왔\S*|다녀온\S*|갔었\S*|가야\s?\S*(?:\s해\S*)?|가기로\S*(?:\s했\S*)?|가기|가는\s?날\S*|가요|갈\s?거\S*|간다|가자|했\S*|마쳤\S*|끝냈\S*|끝났\S*|완료\S*|해야\s?\S*|하기|할\s?거\S*|하러\S*(?:\s가\S*)?|받으러\S*(?:\s가\S*)?|사야\s?\S*|사기|사러\S*|사\s?두\S*|사\s?둘\S*|살\s?거\S*|살\s?것\S*|주문\S*|구입\S*|구매\S*|떨어\S*|먹었\S*|먹어\s?가\S*|남았\S*|잡혔\S*|잡았\S*|있어\S*|있다|있음|있습니다|이에요|예요|입니다|적어\s?\S*(?:\s?줘\S*|\s?둬\S*)?|기억해\S*|알려\s?\S*)(?=\s)/g,' ').replace(/\s(다시|거의|이제|또|좀|꼭|나|내가|저)(?=\s)/g,' ').replace(/(?<=[가-힣])\s?예약(?:이|을|은)?(?=\s|$)/g,' ').replace(/([가-힣A-Za-z0-9]{2,})(에서|으로|을|를|은|는|에)(?=\s)/g,'$1').replace(/\s해야(?=\s)/g,' ').replace(/\s+/g,' ').trim();
 return {kind,name:s.slice(0,80),date,time,done:done&&(!date||date<=today),again,line:String(line).trim()}}
return {read,add,iso}})();
