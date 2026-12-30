(()=>{
'use strict';
const $=id=>document.getElementById(id),day=(time=Date.now())=>new Date(time+32400000).toISOString().slice(0,10);
const read=(k,def)=>{try{return JSON.parse(window.MYON30Storage.getItem(k))??def}catch{return def}};
function save(k,v){try{const s=JSON.stringify(v);window.MYON30Storage.setItem(k,s);return window.MYON30Storage.getItem(k)===s}catch{return false}}
const money=n=>Math.round(n).toLocaleString('ko-KR')+'원',avg=(a,n)=>n?money(a/n):'—';
const dialog=$('radar31'),key='myon.joy.trial.fares31';
document.body.append(dialog);
let enabled=read('joy.sound31',false),ac;
function ping(){
 if(!enabled)return;
 try{
 ac??=new AudioContext();if(ac.state==='suspended')ac.resume().catch(()=>{});
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
 o.type='sine';o.frequency.setValueAtTime(410,t);o.frequency.exponentialRampToValueAtTime(925,t+.09);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.065,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+.18);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.19);
 }catch{}
}
function sound(){const b=$('sound31');b.setAttribute('aria-pressed',String(enabled));b.textContent=enabled?'소리 끄기':'소리 켜기'}
sound();$('sound31').onclick=()=>{enabled=!enabled;save('joy.sound31',enabled);sound()};
const periods=['아침','점심','오후','저녁','야간'];
let company='배민',period='점심',fare=4000,last='';
function prices(){
 const d=day(),db=read('myon.rider32.trial.v1',{}).days||{},r=db[d]||{};
 const value=(x,k)=>Number(x[k]||0)+(x[k+'plus']?Number(x[k+'p']||0):0);
 let gross=0,count=0;
 const week=Object.entries(db).filter(([date])=>date<=d&&date>=day(Date.now()-6*86400000)).map(([,v])=>v);
 const lines=['최근 7일 · 건당 평균'];
 for(const [k,title,id] of [['a','배민','ba'],['b','쿠팡이츠','cp']]){
 const n=+r[k+'c']||0,v=value(r,k);gross+=v;count+=n;
 $(id+'31').textContent=avg(v,n);$(id+'c31').textContent=n?n+'건 · '+money(v):'기록 불러오기';
 const total=week.reduce((a,x)=>x[k+'c']>0?[a[0]+value(x,k),a[1]+Number(x[k+'c'])]:a,[0,0]);
 lines.push(title+'　'+avg(...total)+'  ('+total[1]+'건)');
 }
 $('results31').textContent=lines.join('\n');
 const goal=read('myon.joy.trial.shift.'+d,{}).amount||0;
 $('progress31').hidden=!goal;
 if(goal){const left=Math.max(0,goal-gross);
 $('goal31').textContent=left?'목표까지 '+money(left)+(count&&gross?' · 오늘 평균으로 약 '+Math.ceil(left*count/gross)+'건':''):'오늘의 수입 목표 달성!';
 $('progress31').querySelector('progress').value=Math.min(100,gross/goal*100)}
}
function choose(id,text){for(const b of $(id).children)b.setAttribute('aria-pressed',String(b.textContent===text))}
function rank(){
 const rows=read(key,[]).filter(x=>x.company===company&&x.day>=day(Date.now()-27*86400000)&&x.day<=day());
 const groups=periods.map(p=>{const a=rows.filter(x=>x.period===p);return [p,a.length,a.reduce((s,x)=>s+x.fare,0)/(a.length||1)]}).filter(x=>x[1]).sort((a,b)=>b[2]-a[2]);
 $('rank31').textContent=company+' · 최근 28일 메모 평균\n'+(groups.map(([p,n,v])=>p+'　'+money(v)+'  ('+n+'건)').join('\n')||'아직 메모가 없어요.');
}
$('company31').onclick=e=>{if(e.target.matches('button')){company=e.target.textContent;choose('company31',company);rank()}};
$('period31').onclick=e=>{if(e.target.matches('button')){period=e.target.textContent;choose('period31',period)}};
$('price31').onclick=e=>{if(e.target.dataset.change){fare=Math.max(500,Math.min(100000,fare+Number(e.target.dataset.change)));$('fare31').textContent=money(fare)}};
$('save31').onclick=()=>{
 const item={id:crypto.randomUUID(),day:day(),company,period,fare};
 if(!save(key,[item,...read(key,[])])){$('notice31').textContent='저장하지 못했어요.';return}
 last=item.id;$('notice31').textContent=company+' '+period+' '+money(fare)+' 기록 완료';$('undo31').hidden=false;rank()
};
$('undo31').onclick=()=>{if(last&&save(key,read(key,[]).filter(x=>x.id!==last))){last='';$('undo31').hidden=true;$('notice31').textContent='방금 기록을 취소했어요.';rank()}};
const templates={'쉽게 설명':'아래 내용을 쉬운 말로 세 줄로 풀어 줘. 내가 할 일은 마지막에 알려 줘.','단가 계산':'배달 건수와 총수입으로 플랫폼별 건당 평균을 비교해 줘. 추가 수당이 이미 포함됐는지 확인하고 부족한 수치는 물어봐 줘.','공지 요약':'라이더에게 적용되는 지역과 기간, 조건, 추가 수입을 구분해 세 줄로 정리해 줘.','답장 작성':'아래 글에 자연스럽고 짧게 답장 하나 써 줘. 확인되지 않은 약속은 넣지 마.','게임 공략':'게임에서 막힌 곳을 무과금으로 깨고 싶어. 게임 이름이나 화면을 먼저 물어보고 다음 행동 세 가지만 알려 줘.','영어 번역':'아래 영어를 자연스러운 한국어로 옮기고 중요한 표현을 짚어 줘.'};
let task='쉽게 설명',session=0;
function prompt(){
 const v=$('input31').value.trim();choose('tasks31',task);
 $('prompt31').textContent=templates[task]+(v?'\n\n참고할 내용\n'+v:'');$('feedback31').textContent='';
 const rows=v.split(/\n|(?=배민|쿠팡이츠)/).flatMap(line=>{
 const n=[...line.matchAll(/([0-9][0-9,]*)\s*건/g)],a=[...line.matchAll(/([0-9][0-9,]*)\s*원/g)];
 if(task!=='단가 계산'||n.length!==1||a.length!==1||/[.만천%-]/.test(line))return [];
 const N=Number(n[0][1].replaceAll(',','')),A=Number(a[0][1].replaceAll(',',''));
 return N&&A&&N<=999&&A<1e9?[(line.match(/배민|쿠팡이츠/)?.[0]||'입력값')+' '+money(A)+' ÷ '+N+'건 = '+money(A/N)]:[]});
 $('instant31').textContent=rows.length?'총액으로 가정한 건당 평균\n'+rows.join('\n'):'';
}
$('input31').oninput=prompt;
$('tasks31').onclick=e=>{if(e.target.matches('button')){task=e.target.textContent;prompt()}};
$('clear31').onclick=()=>{session++;$('input31').value='';prompt()};
$('paste31').onclick=async()=>{const id=++session;try{const v=await navigator.clipboard.readText();if(!dialog.open||id!==session)return;
 if(!v||v.length>8000){$('feedback31').textContent='복사한 글을 8,000자 이내로 준비해 주세요.';return}
 $('input31').value=v;task=/건/.test(v)&&/원/.test(v)?'단가 계산':/공지|프로모션/.test(v)?'공지 요약':task;prompt();
 }catch{if(id===session){$('input31').focus();$('feedback31').textContent='입력 칸을 길게 누르거나 Ctrl+V로 붙여넣어 주세요.'}}};
$('copy31').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt31').textContent);$('feedback31').textContent='복사했어요. ChatGPT를 열어 붙여넣으세요.'}catch{const r=document.createRange();r.selectNodeContents($('prompt31'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);$('feedback31').textContent='선택한 글을 직접 복사해 주세요.'}};
$('close31').onclick=()=>dialog.close();
dialog.onclose=()=>{session++;$('input31').value='';$('prompt31').textContent='';$('instant31').textContent='';$('feedback31').textContent=''};
function openTool(type){
 const rates=type==='rates';$('rates31').hidden=!rates;$('ask31').hidden=rates;$('head31').textContent=rates?'단가 보기':type==='ask'?'조이야, 귀찮아!':'조이의 복붙 도우미';
 if(rates){const h=(new Date().getUTCHours()+9)%24;period=h<5||h>=21?'야간':h<11?'아침':h<14?'점심':h<17?'오후':'저녁';choose('period31',period);rank();prices()}
 else{task='쉽게 설명';prompt()}
 dialog.showModal();dialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button');if(!a)return;
 if(a.matches('[data-open31]')){e.preventDefault();openTool(a.dataset.open31)}
 if(a.dataset.goal){$('start').elements.amount.value=a.dataset.goal;choose('goal-picks',a.textContent)}
 if(a.closest('#radar31,.quick31,.places,#joy-menu,#goal-picks')||a.matches('#sound31,#joy-float,[data-joy-trigger],#finish'))ping();
});
addEventListener('hashchange',()=>{dialog.close();prices()});addEventListener('pageshow',prices);addEventListener('storage',prices);prices();
})();
