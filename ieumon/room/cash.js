/* 나만의 방 장부. 들어온 돈과 나간 돈을 대표님 혼자 적고 보신다. 이 파일과 room/cash.css만 고친다.
   - 지금은 연습 화면에만 있다. 실제로 저장할 자리는 대표님이 정하신 뒤에 store만 바꿔 잇는다. 보험 고객 자료와 같은 자리에는 두지 않는다
   - 주머니 이름은 코드에 적지 않는다. 대표님이 화면에서 직접 붙이신다
   - 카드번호, 계좌번호, 비밀번호는 적는 칸이 없고, 긴 번호가 보이면 담지 않는다. 송금, 결제, 세무 신고도 없다
   - 금액은 이 창 밖으로 내보내지 않는다. 하루 보고, 업무일지, 알림에는 쓰지 않고 방에는 나갈 날이 몇 건인지만 보인다 */
(()=>{'use strict';
const PRACTICE=!window.IELINK;if(!PRACTICE)return; // 저장할 자리가 정해지기 전에는 로그인 화면에 만들지 않는다
const $=(s,r=document)=>r.querySelector(s),R=window.IEROOM=window.IEROOM||{};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),two=n=>String(n).padStart(2,'0');
/* ---------- 저장: 연습은 열려 있는 이 창에만 ---------- */
const KEY='ieumon-private-cash',blank=()=>({names:['','',''],named:false,rows:[],due:[],ok:[]});
const store={async load(){try{return {...blank(),...JSON.parse(sessionStorage.getItem(KEY)||'{}')}}catch{return blank()}},async save(d){const t=JSON.stringify(d);sessionStorage.setItem(KEY,t);if(sessionStorage.getItem(KEY)!==t)throw Error('저장됐는지 확인하지 못했어요.')}};
let D=blank(),ready=false,view='',pocket=-1,month='',hide=false,line='',said='',err='',queue=[],item=null,edit=false,tax=0,due=null,busy=false,total=0,again='',typed=null;
const load=async()=>{if(!ready){D=await store.load();ready=true}};
/* 저장에 실패하면 화면의 기록도 되돌린다. 적힌 것처럼 보이지 않게 한다 */
async function keep(f){if(busy)return false;busy=true;const was=JSON.stringify(D);try{f();await store.save(D);return true}catch(e){D=JSON.parse(was);err=e?.name==='QuotaExceededError'?'담을 자리가 없어요. 영수증 사진을 덜어 주세요.':e?.message||'저장하지 못했어요.';return false}finally{busy=false}}
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------- 날짜와 금액 ---------- */
const iso=d=>`${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}`,day=s=>new Date(s+'T00:00:00'),today=()=>iso(new Date()),move=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const last=(y,m)=>new Date(y,m+1,0).getDate(),put=(y,m,d)=>{const a=new Date(y,m,1);return iso(new Date(a.getFullYear(),a.getMonth(),Math.min(d,last(a.getFullYear(),a.getMonth()))))};
const gap=s=>Math.round((day(s)-day(today()))/864e5),md=s=>`${+s.slice(5,7)}월 ${+s.slice(8)}일`,mm=m=>(m.slice(0,4)===today().slice(0,4)?'':m.slice(0,4)+'년 ')+ +m.slice(5)+'월';
const COUNT=['오늘','내일','모레','사흘 뒤','나흘 뒤','닷새 뒤','엿새 뒤','이레 뒤'],soon=s=>{const n=gap(s);return n<0?`${-n}일 지났어요`:COUNT[n]||n+'일 뒤'};
const won=n=>hide?'•••원':Number(n).toLocaleString('ko-KR')+'원';
const pname=i=>D.names[i]||`주머니 ${i+1}`;
/* 카드번호, 계좌번호, 비밀번호로 보이는 것. 날짜와 금액은 빼고 본다. nofull.js가 먼저 가린 글(끝 0000)도 여기서 멈춘다 */
const secret=s=>{const t=String(s).normalize('NFKC').replace(/\d{4}[-./]\d{1,2}[-./]\d{1,2}/g,' ').replace(/\d{1,3}(,\d{3})+/g,' ').replace(/\d+\s*원/g,' ');return /\d{2,6}(?:[-\s]\d{2,7}){2,}|\d{10,}|끝\s?\d{3,4}|\*{3,}/.test(t)||/(비밀번호|비번|암호|인증번호|cvc|cvv)/i.test(t)&&/\d{3,}/.test(t)};
const NOSECRET='카드번호, 계좌번호, 비밀번호는 담지 않아요. 지우고 다시 적어 주세요.';

/* ---------- 온이가 한 줄을 나눈다 ---------- */
const UNIT={십:10,백:100,천:1e3,만:1e4,억:1e8},KD='일이삼사오육칠팔구';
function value(s){let all=0,sec=0,cur=null;for(const m of s.matchAll(/\d[\d,]*(?:\.\d+)?|[십백천만억]|[일이삼사오육칠팔구]/g)){const t=m[0],u=UNIT[t];if(!u)cur=KD.includes(t)?KD.indexOf(t)+1:+t.replace(/,/g,'');else if(u<1e4){sec+=(cur??1)*u;cur=null}else{all+=((sec+(cur??0))||1)*u;sec=0;cur=null}}return Math.round(all+sec+(cur??0))}
const TAIL='(?![가-힣\\d])|(?=이랑|랑|하고|을|를|에|씩|쯤|정도|이나|들어|받|썼|냈|줬|나갔|입금)';
const MONEY=new RegExp(`(?<![\\d.,-])(?:\\d[\\d,]*(?:\\.\\d+)?\\s?[십백천만억]+\\s?)(?:\\d[\\d,]*\\s?[십백천만억]+\\s?)*(?:\\d[\\d,]*(?=\\s?원)|\\d{3,})?(?:원|${TAIL})|(?<![\\d.,-])\\d[\\d,]*\\s?원|(?<![가-힣])(?:[일이삼사오육칠팔구]?[십백천만억]+\\s?)+원(?:${TAIL})|(?<![\\d.,-])\\d[\\d,]{2,}(?:${TAIL})`,'g');
const IN=/들어\s?(왔|옴|온|와)|입금\s?(됐|됨|받)|받(았|음|은)|수입|벌었|환급|매출/,WORD=/(들어\s?(?:왔어요|왔어|왔다|왔음|왔|옴|온|와)|입금\s?(?:됐어요|됐어|됨|받음|받았어|했어|함)?|받(?:았어요|았어|았다|았음|았|음|은)|벌었(?:어요|어|다)?|썼(?:어요|어|다|음)?|냈(?:어요|어|다|음)?|줬(?:어요|어|다|음)?|(?:돈\s?)?나(?:갔어요|갔어|갔다|갔음|갔|감|가)|나갈\s?(?:돈|거)|지출|수입|결제(?:했어요|했어|함)?|샀(?:어요|어|다|음)?|사용|보냈(?:어요|어|다|음)?|내야\s?(?:돼요|돼|함|해)?)/g;
function dates(s){let t=s,d='',cyc='';const T=new Date(),y=T.getFullYear(),m=T.getMonth(),cut=(re,f)=>{t=t.replace(re,(...a)=>{const v=f(...a);if(v===null)return a[0];if(!d)d=v;return ' '})};
 const real=(Y,M,N)=>M>=0&&M<12&&N>=1&&N<=31?put(Y,M,N):null;
 if(/매달|매월|달마다/.test(t)){cyc='month';t=t.replace(/매달|매월|달마다/g,' ')}else if(/매년|해마다/.test(t)){cyc='year';t=t.replace(/매년|해마다/g,' ')}
 cut(/(\d{4})[-./년]\s?(\d{1,2})[-./월]\s?(\d{1,2})일?/g,(_,a,b,c)=>real(+a,b-1,+c));
 cut(/(지난달|저번\s?달|다음\s?달|이번\s?달)\s?(\d{1,2})일/g,(_,w,n)=>real(y,m+(/다음/.test(w)?1:/이번/.test(w)?0:-1),+n)??(n>=1&&n<=31?put(y,m+(/다음/.test(w)?1:-1),+n):null));
 cut(/(\d{1,2})월\s?(\d{1,2})일/g,(_,a,b)=>{const v=real(y,a-1,+b);return v&&gap(v)>183?real(y-1,a-1,+b):v&&gap(v)<-183?real(y+1,a-1,+b):v});
 cut(/(?<!\d)(\d{1,2})\/(\d{1,2})(?!\d)/g,(_,a,b)=>real(y,a-1,+b));
 cut(/(?<![\d가-힣])(\d{1,2})일(?!간|차|치)에?/g,(_,n)=>real(y,m,+n));
 cut(/(그저께|그제|엊그제|어제|오늘|내일|모레)/g,(_,w)=>move(today(),{그저께:-2,그제:-2,엊그제:-2,어제:-1,오늘:0,내일:1,모레:2}[w]));
 return {t,d,cyc}}
const tidy=s=>{let t=s.replace(WORD,' ').replace(/^[\s,.·]*(?:이랑|랑|하고|그리고|또|및)\s+/,'').replace(/온이야/g,' ').replace(/[,.!~?·]+/g,' ').replace(/\s+/g,' ').trim();t=t.replace(/^(?:이랑|랑|하고|에|을|를|씩|쯤|정도|이나)\s+/,'');t=t.replace(/(?<=[가-힣A-Za-z]{2})(에서|에게서|한테서|으로|한테|에게|을|를)$/,'');return t.slice(0,40)};
function read(s){s=String(s).normalize('NFKC').replace(/\s+/g,' ').trim();const f=dates(s),hit=[...f.t.matchAll(MONEY)].map(m=>({i:m.index,e:m.index+m[0].length,n:value(m[0])})).filter(x=>x.n>0&&x.n<1e12);if(!hit.length)return [];
 const out=[];let from=0;hit.forEach((h,k)=>{const end=k<hit.length-1?hit[k+1].i:f.t.length,rest=f.t.slice(h.e,end),w=k<hit.length-1?(new RegExp('^\\s*'+WORD.source).exec(rest)?.[0].length||0):rest.length,seg=f.t.slice(from,h.i)+' '+f.t.slice(h.e,h.e+w);from=h.e+w;
  const d=f.d||today(),later=f.cyc||gap(d)>0;out.push({k:IN.test(seg)?'in':'out',t:tidy(seg),n:h.n,d:later&&!f.d?put(new Date().getFullYear(),new Date().getMonth()+1,new Date().getDate()):d,due:!!later&&!IN.test(seg),cyc:f.cyc||'once'})});
 return out.map(x=>{const old=D.rows.filter(r=>r.t&&r.t===x.t&&r.k===x.k).pop();return {...x,p:old?old.p:null,guess:!!old,r:''}})}

/* ---------- 셈 ---------- */
const rowsOf=(m,p=-1)=>D.rows.filter(r=>r.d.slice(0,7)===m&&(p<0||r.p===p)),sum=(l,k)=>l.reduce((a,r)=>a+(r.k===k?r.n:0),0),order=l=>[...l].sort((a,b)=>b.d.localeCompare(a.d)||D.rows.indexOf(b)-D.rows.indexOf(a));
/* 같은 달에 이름과 금액이 같은 구독료가 두 번 있으면 여쭙기만 한다. 지우거나 합계에서 빼지 않는다 */
const twice=(m,p)=>{const g={};for(const r of rowsOf(m,p))if(r.k==='out'&&/구독|멤버십|이용료|요금/.test(r.t))(g[r.t+'|'+r.n]??=[]).push(r);return Object.entries(g).filter(([k,v])=>v.length>1&&!D.ok.includes(m+'|'+k+'|'+v.length)).map(([k,v])=>({key:m+'|'+k+'|'+v.length,r:v}))};
const dues=(p=-1)=>D.due.filter(x=>p<0||x.p===p).sort((a,b)=>a.d.localeCompare(b.d)),near=()=>dues().filter(x=>gap(x.d)<=7);

/* ---------- 그리기 ---------- */
/* 장부 온이와 영수증 온이(노아, 2027-01-01). 영수증 온이는 사진이 실제로 붙었을 때와 자료를 모을 때만 */
const oni=(f,t)=>`<div class="ca-o"><img src="img/oni-pose/${f}.webp" alt=""><p>${t}</p></div>`,btn=(a,t,c='ca-a')=>`<button type="button" class="${c}" data-ca="${a}">${t}</button>`;
const tabs=(on,all,a)=>`<div class="ca-p" role="group" aria-label="주머니">${[...(all?[-1]:[]),0,1,2].map(i=>`<button type="button" data-ca="${a}:${i}" aria-pressed="${i===on}"${i===on?' class="on"':''}>${i<0?'전체':esc(pname(i))}</button>`).join('')}</div>`;
const three=(m,p)=>{const l=rowsOf(m,p),a=sum(l,'in'),b=sum(l,'out');return `<div class="ca-c ca-3 full"><div><small>들어온 돈</small><b class="in">${won(a)}</b></div><div><small>나간 돈</small><b>${won(b)}</b></div><div class="l"><small>남은 돈</small><b>${hide?won(0):(a-b<0?'-':'')+won(Math.abs(a-b))}</b></div></div>`};
const li=(a,d,n,m,b,c='')=>`<button type="button" class="ca-r" data-ca="${a}"><span class="d">${d}</span><span class="n">${n}<small>${m}</small></span><b class="${c}">${b}</b></button>`;
const row=r=>li('row:'+r.id,+r.d.slice(8)+'일',esc(r.t||'이름 없음'),esc(pname(r.p))+(r.r?' · 영수증 있음':''),(r.k==='in'&&!hide?'+':'')+won(r.n),r.k==='in'?'in':'');
const dueRow=x=>li('due:'+x.id,x.d.slice(0,7)===today().slice(0,7)?+x.d.slice(8)+'일':md(x.d).replace(' ','<br>'),esc(x.t),`${soon(x.d)}${x.cyc==='month'?' · 매달':x.cyc==='year'?' · 해마다':''}`,x.n?won(x.n):'금액 모름',gap(x.d)<0?'late':gap(x.d)<=7?'soon':'');
const alertLine=()=>err?`<p class="ca-e" role="alert">${esc(err)}</p>`:'';
const write=(big)=>`<div class="ca-w"><input class="ca-in" type="text" maxlength="200" autocomplete="off" enterkeyhint="done" aria-label="쓰신 돈이나 들어온 돈" placeholder="점심 2만 3천원" value="${esc(line)}"><button type="button" class="ca-go" data-ca="write">적기</button></div>${alertLine()}`;
const V={
 home(){const l=order(rowsOf(month,pocket)),t=twice(month,pocket),u=dues(pocket),any=D.rows.length||D.due.length;
  return [`${mm(month)} 장부`,'room',`<div class="ca-g">${three(month,pocket)}<div class="full ca-bar">${tabs(pocket,true,'pocket')}<div class="ca-m">${btn('prev','‹ '+mm(shift(-1)))}${month<today().slice(0,7)?btn('next',mm(shift(1))+' ›'):''}</div></div>
 <div class="col"><div class="ca-c">${oni('ledger',said?esc(said):'쓰신 돈이나 들어온 돈을 한 줄로 적어 주세요')}${write()}${any?'':`<p class="ca-s">어떤 모습인지 먼저 보고 싶으시면 지어낸 숫자로 채워 드릴게요.</p>${btn('sample','예시 숫자로 채워 보기')}`}</div>
 <div class="ca-c"><h2>최근에 적은 것</h2>${l.slice(0,5).map(row).join('')||`<p class="ca-s">${mm(month)}에 적은 것이 아직 없어요.</p>`}${l.length>5?btn('all',`${mm(month)} 모두 보기 ${l.length}건`):''}</div></div>
 <div class="col"><div class="ca-c"><h2>곧 나갈 돈</h2>${u.slice(0,5).map(dueRow).join('')||'<p class="ca-s">카드값, 보험료, 세금처럼 나갈 날을 적어 두시면 미리 말씀드려요.</p>'}${u.length>5?`<p class="ca-s">외 ${u.length-5}건이 더 있어요.</p>`:''}${t.map(x=>`<div class="ca-q"><p><b>같은 구독료가 ${x.r.length===2?'두':x.r.length} 번 나갔어요</b>${esc(x.r[0].t)} ${won(x.r[0].n)}. 모두 쓰시는 것인지 봐 주세요.</p><div>${btn('okdup:'+encodeURIComponent(x.key),'모두 맞아요')}${btn('row:'+x.r.at(-1).id,'나중 것 보기')}</div></div>`).join('')}${btn('newdue','나갈 날 더하기')}</div>
 <div class="ca-c"><h2>월말 한 장</h2><p class="ca-s">주머니마다 들어오고 나간 돈을 한 장으로 모아 드려요.</p>${btn('month',mm(month)+' 한 장 보기')}</div>${btn('names','주머니 이름 바꾸기','ca-t')}</div></div>`]},
 names(){return ['주머니 이름',D.named?'home':again?'':'home',`<div class="ca-g one"><div class="ca-c">${oni('tidy','돈을 나눠 담을 주머니 셋에 이름을 붙여 주세요')}<p class="ca-s">이름은 대표님만 보시고, 언제든 바꾸실 수 있어요.</p>${[0,1,2].map(i=>`<label class="ca-f"><span>${['첫째','둘째','셋째'][i]}</span><input type="text" maxlength="12" autocomplete="off" data-n="${i}" value="${esc((typed||D.names)[i])}"></label>`).join('')}${alertLine()}<div class="ca-2">${btn('skipnames',D.named?'그만두기':'나중에 할게요')}${btn('savenames','이 이름으로','ca-go')}</div></div></div>`]},
 check(){const x=item,old=!!x.id,d=x.due;const show=(a,b)=>`<div class="ca-f"><span>${a}</span><b>${b}</b></div>`,fld=(a,b)=>`<label class="ca-f"><span>${a}</span>${b}</label>`;
  const sel=(k,o)=>`<div class="ca-p">${o.map(([v,t])=>`<button type="button" data-ca="set:${k}:${v}" aria-pressed="${String(x[k])===v}"${String(x[k])===v?' class="on"':''}>${t}</button>`).join('')}</div>`;
  const ask=old?'적어 두신 것이에요':total>1?`${total}가지 가운데 ${total-queue.length}번째예요. 이렇게 적을까요?`:d?'나갈 날로 적어 둘까요?':'이렇게 적을까요?';
  return [d?'나갈 날':old?'적은 것':'확인하기','home',`<div class="ca-g one"><div class="ca-c">${oni(d?'bell':x.r?'receipt':'ledger',ask)}${edit?'':`<div class="ca-big">${d?'나갈 돈':x.k==='in'?'들어온 돈':'나간 돈'} ${x.n?won(x.n):'금액 모름'}</div>`}
 ${edit?`${d?'':`<div class="ca-f"><span>구분</span>${sel('k',[['out','나간 돈'],['in','들어온 돈']])}</div>`}${fld('금액',`<input type="text" inputmode="numeric" data-f="n" value="${x.n?Number(x.n).toLocaleString('ko-KR'):''}" placeholder="${d?'모르시면 비워 두세요':'숫자로 적어 주세요'}">`)}${fld('무엇',`<input type="text" maxlength="40" autocomplete="off" data-f="t" value="${esc(x.t)}">`)}${fld('언제',`<input type="date" data-f="d" value="${x.d}">`)}${d?`<div class="ca-f"><span>되풀이</span>${sel('cyc',[['once','한 번'],['month','매달'],['year','해마다']])}</div>`:''}`
  :show('무엇',esc(x.t)||'이름 없음')+show('언제',(x.d===today()?'오늘, ':x.d===move(today(),-1)?'어제, ':'')+md(x.d)+(d?` (${soon(x.d)})`:''))+(d?show('되풀이',{once:'한 번',month:'매달',year:'해마다'}[x.cyc]):'')}
 ${d?'':`<div class="ca-f"><span>영수증</span><div class="ca-rc">${x.r?`<img src="${x.r}" alt="붙인 영수증">${btn('rcx','사진 떼기')}`:`<label class="ca-a ca-file">사진 붙이기<input type="file" accept="image/*" data-rc></label>`}</div></div>`}
 <h2 class="ca-h">어느 주머니인가요?</h2>${tabs(x.p,false,'set:p')}${x.guess&&!old?`<p class="ca-s">지난번 ${esc(x.t)}도 ${esc(pname(x.p))}에 적으셔서 먼저 골라 두었어요.</p>`:''}${alertLine()}
 ${old&&d?`<div class="ca-2">${btn('save','고친 대로 두기')}${btn('paid','냈어요','ca-go')}</div>`:`<div class="ca-2">${edit?btn(old?'del':'drop',old?'지우기':'적지 않기'):btn('edit','고치기')}${btn('save',old?'고친 대로 두기':d?'이대로 두기':'이대로 적기','ca-go')}</div>`}
 ${old&&d?`<div class="ca-2">${edit?'':btn('edit','고치기')}${btn('del','지우기')}</div>`:old&&!edit?btn('del','지우기','ca-t'):!old&&!edit?btn('drop','적지 않기','ca-t'):''}</div></div>`]},
 gone(){return ['지우기','check',`<div class="ca-g one"><div class="ca-c">${oni('ledger','정말 지울까요?')}<div class="ca-big">${esc(item.t||'이름 없음')} ${item.n?won(item.n):''}</div><p class="ca-s">${item.due?'나갈 날에서만 지워져요. 이미 적은 돈은 그대로예요.':'지우면 되돌릴 수 없어요. 합계도 함께 바뀌어요.'}</p>${alertLine()}<div class="ca-2">${btn('nodel','그대로 두기')}${btn('dodel','지우기','ca-go')}</div></div></div>`]},
 all(){const l=order(rowsOf(month,pocket));return [`${mm(month)} 모두`,'home',`<div class="ca-g one"><div>${tabs(pocket,true,'pocket')}</div><div class="ca-c">${l.map(row).join('')||'<p class="ca-s">적은 것이 없어요.</p>'}</div></div>`]},
 month(){const s=[0,1,2].map(i=>{const l=rowsOf(month,i);return [sum(l,'in'),sum(l,'out'),l]}),max=Math.max(1,...s.flatMap(x=>[x[0],x[1]])),no=s[tax][2].filter(r=>r.k==='out'&&!r.r).length,w=n=>hide?0:Math.round(n/max*100);
  return [`${mm(month)} 한 장`,'home',`<div class="ca-g">${three(month,-1)}<div class="ca-c"><h2>주머니마다</h2>${s.map(([a,b],i)=>`<div class="ca-k"><h3>${esc(pname(i))}<span>${!a&&!b?'적은 것이 없어요':'남은 돈 '+(hide?won(0):(a-b<0?'-':'')+won(Math.abs(a-b)))}</span></h3><p>들어온 돈<i style="--w:${w(a)}%"></i><b>${won(a)}</b></p><p class="ot">나간 돈<i style="--w:${w(b)}%"></i><b>${won(b)}</b></p></div>`).join('')}</div>
 <div class="ca-c">${oni('receipt','세무사님께 드릴 자료를 모아 둘게요')}<p class="ca-s">고르신 주머니만 엑셀에서 열리는 파일로 받아요. 보내는 일은 대표님이 하시고, 세금 계산과 신고는 세무사님이 하세요.</p>${tabs(tax,false,'tax')}<p class="ca-s">${s[tax][2].length?`${s[tax][2].length}건이 들어가요. ${no?`나간 돈 가운데 영수증 사진이 없는 것이 ${no}건 있어요.`:'나간 돈에 영수증 사진이 모두 있어요.'} 사진은 파일에 들어가지 않아요.`:'이 주머니에는 적은 것이 없어요.'}</p>${alertLine()}<button type="button" class="ca-go wide" data-ca="file"${s[tax][2].length?'':' disabled'}>${esc(pname(tax))} 파일 받기</button></div></div>`]}
};
const shift=n=>{const d=new Date(+month.slice(0,4),+month.slice(5)-1+n,1);return iso(d).slice(0,7)};
let box=null,shown='';
function draw(focus){if(!box)return;const [h,b,body]=V[view](),y=shown===view?box.scrollTop:0;box.innerHTML=`<header class="ca-top">${btn('up',view==='home'?'‹ 나만의 방':view==='gone'?'‹ 돌아가기':'‹ 장부','ca-b')}<h1 tabindex="-1">${h}</h1>${btn('hide',hide?'금액 보기':'금액 가리기','ca-b')}</header>${body}<p class="ca-x">연습 화면이에요. 이 창을 닫으면 사라지니 실제 금액은 아직 적지 마세요.</p>`;box.scrollTop=y;if(shown!==view||focus)(focus&&$(focus,box)||$('h1',box)).focus({preventScroll:true});shown=view}
const go=(v,f)=>{view=v;err='';draw(f)};
async function open(v='home'){await load();month=month||today().slice(0,7);if(!box){box=document.createElement('dialog');box.className='cash';box.setAttribute('aria-label','장부');box.addEventListener('cancel',e=>{e.preventDefault();up()});document.body.append(box);box.showModal();shown=''}go(v)}
function close(){box?.remove();box=null;line='';view='';said='';err='';queue=[];item=null;month='';pocket=-1;R.my?.cash?.()}
function up(){if(view==='home')return close();if(view==='gone')return go('check');if(view==='check'||view==='names'){queue=[];item=null;again=''}go('home')}
/* 적기: 온이가 나누고, 대표님이 확인하셔야 적힌다 */
async function start(s){await load();err='';said='';line=s;const t=s.trim();if(!t)return '쓰신 돈이나 들어온 돈을 적어 주세요.';if(secret(t))return NOSECRET;
 const l=read(t);if(!l.length){const q=asked(t);if(q)return q();return '얼마인지 찾지 못했어요. "점심 2만 3천원"처럼 금액을 함께 적어 주세요.'}
 queue=l;total=l.length;if(!D.named){again='check';await open('names');return ''}next();await open('check');return ''}
function next(){item=queue.shift()||null;edit=!!item&&(!item.t);if(item&&item.p===null)item.p=-1}
/* 금액이 없는 말은 묻는 말로 본다. 적힌 것만 세어 답한다 */
function asked(t){const m=today().slice(0,7),to=(v,w)=>async()=>{line='';month=m;pocket=-1;await open(v);said=w||'';draw();return ''};
 if(/월말|정리|한\s?장|세무|세금\s?자료/.test(t))return to('month');const l=rowsOf(m);
 if(/새는\s?돈|중복|두\s?번/.test(t)){const n=twice(m,-1).length;return to('home',n?`같은 구독료가 두 번 나간 것이 ${n}가지 있어요. 아래에서 봐 주세요`:'이번 달에 두 번 나간 구독료는 찾지 못했어요')}
 if(/나갈|언제/.test(t)){const n=near().length;return to('home',n?`이레 안에 나갈 돈이 ${n}건 있어요`:'이레 안에 나갈 돈은 적힌 것이 없어요')}
 if(/얼마|남은|썼|들어온|나간/.test(t))return to('home',/들어온|수입/.test(t)?`이번 달 들어온 돈은 ${won(sum(l,'in'))}이에요`:/남은/.test(t)?`이번 달 남은 돈은 ${won(sum(l,'in')-sum(l,'out'))}이에요`:`이번 달 나간 돈은 ${won(sum(l,'out'))}이에요`);return null}
function grab(){for(const e of box?.querySelectorAll('[data-f]')||[]){const k=e.dataset.f;item[k]=k==='n'?value(e.value.replace(/[^\d,십백천만억.]/g,'')):e.value.trim()}}
function wrong(){const x=item;if(secret(x.t))return NOSECRET;if(!x.due&&!(x.n>0))return '금액을 적어 주세요.';if(x.n>=1e12)return '금액을 다시 봐 주세요.';if(x.due&&!x.t)return '무엇이 나가는지 적어 주세요.';if(!/^\d{4}-\d\d-\d\d$/.test(x.d))return '날짜를 골라 주세요.';if(!x.due&&gap(x.d)>0)return '아직 오지 않은 날이에요. 나갈 돈이면 "나갈 날 더하기"로 적어 주세요.';if(!(x.p>=0))return '주머니를 골라 주세요.';return ''}
async function save(){grab();err=wrong();if(err)return draw('.ca-e');const x=item,nw=!x.id;
 const ok=await keep(()=>{if(x.due){const o={id:x.id||id(),t:x.t,n:x.n||0,d:x.d,p:x.p,cyc:x.cyc,on:+x.d.slice(8)};const old=D.due.find(y=>y.id===x.id);if(old&&old.d===x.d)o.on=old.on;D.due=[...D.due.filter(y=>y.id!==o.id),o]}
  else{const o={id:x.id||id(),k:x.k,t:x.t,n:x.n,d:x.d,p:x.p,r:x.r||''},i=D.rows.findIndex(y=>y.id===o.id);i<0?D.rows.push(o):D.rows[i]=o;if(x.from){const u=D.due.find(y=>y.id===x.from);if(u)roll(u)}}});
 if(!ok)return draw('.ca-e');month=x.due?month:x.d.slice(0,7);line='';const t=`${x.t||'이름 없는 것'} ${x.n?won(x.n):''}`.trim();
 if(queue.length){next();return go('check')}item=null;go('home');said=nw?`${t}, 적어 두었어요`:`${t}, 고쳐 두었어요`;draw()}
/* 낸 뒤에는 한 번이면 목록에서 빠지고, 되풀이는 다음 날짜로 넘어간다 */
function roll(u){if(u.cyc==='once'){D.due=D.due.filter(y=>y!==u);return}const y=+u.d.slice(0,4),m=+u.d.slice(5,7)-1;u.d=u.cyc==='month'?put(y,m+1,u.on):put(y+1,m,u.on)}
/* 영수증: 줄여서 담고, 사진에 든 찍은 곳 정보는 남기지 않는다 */
async function receipt(f){try{const b=await createImageBitmap(f),k=Math.min(1,1100/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();return c.toDataURL('image/jpeg',.72)}catch{throw Error('사진을 읽지 못했어요. 다른 사진으로 해 주세요.')}}
function file(){const l=order(rowsOf(month,tax)).reverse(),q=v=>{let s=String(v);if(/^[=+\-@\t\r]/.test(s)&&typeof v!=='number')s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s},a=[['날짜','구분','내용','들어온 돈','나간 돈','영수증 사진'],...l.map(r=>[r.d,r.k==='in'?'들어온 돈':'나간 돈',r.t,r.k==='in'?r.n:'',r.k==='out'?r.n:'',r.r?'있음':'없음']),['합계','','',sum(l,'in'),sum(l,'out'),'']];
 const u=URL.createObjectURL(new Blob(['\ufeff'+a.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),e=document.createElement('a');e.href=u;e.download=`장부_${month}_${pname(tax).replace(/[\\/:*?"<>|]/g,'')}.csv`;document.body.append(e);e.click();e.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3)}
/* 지어낸 예시. 실제 기록이 하나라도 있으면 채우지 않는다 */
function sample(){const T=today(),b=n=>{const v=move(T,-n);return v.slice(0,7)===T.slice(0,7)?v:T},r=(k,t,n,d,p)=>({id:id(),k,t,n,d,p,r:''});D.rows=[r('in','일한 값',4000000,b(9),0),r('in','이자',1200000,b(8),1),r('out','월세',1592000,b(7),0),r('out','장보기',1107000,b(6),1),r('out','책값',400000,b(5),2),r('out','프로그램 구독료',29000,b(4),0),r('out','프로그램 구독료',29000,b(2),0),r('out','점심',23000,b(0),1)];
 const u=(t,n,k,p,cyc)=>{const d=move(T,k);return {id:id(),t,n,d,p,cyc,on:+d.slice(8)}};D.due=[u('카드값',620000,4,1,'month'),u('보험료',310000,10,1,'month'),u('세금',0,15,0,'once')]}
const ACT={up,hide(){hide=!hide;said='';draw()},prev(){month=shift(-1);said='';draw()},next(){month=shift(1);said='';draw()},pocket(v){pocket=+v;said='';draw(`[data-ca="pocket:${v}"]`)},tax(v){tax=+v;draw(`[data-ca="tax:${v}"]`)},all:()=>go('all'),month:()=>go('month'),names:()=>{again='';typed=null;go('names')},
 async write(){err=await start($('.ca-in',box).value);if(err)draw('.ca-in')},
 async savenames(){const v=[...box.querySelectorAll('[data-n]')].map(e=>e.value.trim());typed=v;if(v.some(secret)){err=NOSECRET;return draw()}const s=v.filter(Boolean);if(new Set(s).size<s.length){err='같은 이름이 있어요. 서로 다르게 붙여 주세요.';return draw()}if(await keep(()=>{D.names=v;D.named=true})){typed=null;after()}else draw()},
 async skipnames(){typed=null;if(D.named||await keep(()=>{D.named=true}))after();else draw()},
 row(v){const r=D.rows.find(x=>x.id===v);if(!r)return;item={...r};edit=false;total=1;queue=[];go('check')},due(v){const r=D.due.find(x=>x.id===v);if(!r)return;item={...r,due:true};edit=false;total=1;queue=[];go('check')},
 newdue(){item={due:true,k:'out',t:'',n:0,d:move(today(),1),p:-1,cyc:'month',r:''};edit=true;total=1;queue=[];go('check')},
 set(k,v){grab();item[k]=k==='p'?+v:v;if(k==='p')item.guess=false;err='';draw(`[data-ca="set:${k}:${v}"]`)},edit(){edit=true;draw('[data-f=n]')},save,drop(){line='';if(queue.length){next();return go('check')}item=null;go('home')},
 paid(){grab();err=wrong();if(err)return draw('.ca-e');const u=item;item={k:'out',t:u.t,n:u.n,d:today(),p:u.p,r:'',from:u.id,due:false};edit=!u.n;go('check',u.n?'':'[data-f=n]')},
 del:()=>go('gone'),nodel:()=>go('check'),async dodel(){const x=item;if(!await keep(()=>{if(x.due)D.due=D.due.filter(y=>y.id!==x.id);else D.rows=D.rows.filter(y=>y.id!==x.id)}))return draw();item=null;go('home');said='지웠어요';draw()},
 rcx(){grab();item.r='';draw()},file,async okdup(v){await keep(()=>D.ok.push(decodeURIComponent(v)));draw()},async sample(){if(D.rows.length||D.due.length)return;await keep(sample);said='지어낸 숫자로 채웠어요';draw()}};
function after(){if(again==='check'){again='';next();return go('check')}go('home')}
addEventListener('click',e=>{const b=e.target.closest?.('[data-ca]');if(!b||busy)return;e.preventDefault();e.stopImmediatePropagation();const [k,...v]=b.dataset.ca.split(':');
 if(k==='desk')return void(async()=>{const m=await start($('.my-paper .ca-in')?.value||'');if(m){const n=$('.my-paper .my-note');if(n){n.textContent=m;n.classList.add('bad')}$('.my-paper .ca-in')?.focus({preventScroll:true})}})();if(k==='open')return void open();void ACT[k]?.(...v)},true);
/* Esc는 장부 안에서 한 칸만 물러난다. 뒤에 있는 방까지 닫히지 않게 한다 */
addEventListener('keydown',e=>{if(e.key==='Escape'&&box){e.preventDefault();e.stopImmediatePropagation();return up()}if(e.key!=='Enter'||e.isComposing||!e.target.closest?.('.cash input,.my-paper .ca-in'))return;const t=e.target;if(t.type==='file')return;e.preventDefault();if(t.matches('.ca-in'))t.parentElement.querySelector('button').click();else $('.ca-go',box)?.click()},true);
addEventListener('input',e=>{if(e.target.matches?.('.ca-in'))line=e.target.value});
addEventListener('change',e=>{if(!e.target.matches?.('[data-rc]'))return;const f=e.target.files[0];if(!f)return;grab();const me=item;void receipt(f).then(r=>{if(item===me){item.r=r;err='';draw()}},x=>{if(item===me){err=x.message;draw()}})});
const wipe=()=>{box?.remove();box=null;D=blank();ready=false;line='';item=null;queue=[];said='';err='';month='';pocket=-1;typed=null};
addEventListener('ielink-out',wipe);
/* 방의 흰 카드. 금액은 보이지 않고 나갈 날이 몇 건인지만 말한다 */
R.cash=Object.freeze({load,desk(){const l=near(),a=l[0],n=l.length;return `<p class="s">쓰신 돈이나 들어온 돈을 적어 주세요.</p><div class="ca-w"><input class="ca-in" type="text" maxlength="200" autocomplete="off" enterkeyhint="done" aria-label="쓰신 돈이나 들어온 돈" placeholder="점심 2만 3천원" value="${esc(line)}"><button type="button" class="ca-go" data-ca="desk">적기</button></div><span class="my-note" role="status"></span>${a?`<p class="my-none ca-near">${gap(a.d)<0?'날짜가 지난 나갈 돈이 있어요.':`${soon(a.d)}에 나갈 돈이 있어요.`}${n>1?` 모두 ${n}건이에요.`:''}</p>`:''}<div class="my-foot"><button type="button" data-ca="open">장부 열기 ›</button></div>`},read:s=>read(s),secret});
})();
