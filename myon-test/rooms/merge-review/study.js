/* TEST31: 서재의 개인 일상 시험 기록. 오늘·일정은 같은 저장소를 읽는다. */
(()=>{
'use strict';
const KEY='myon-test31-study-v1',routes=['study/care','study/letter','study/faith','study/editor','hq/director','hq/director/work','hq/director/log','hq/director/plan','hq/director/desk','hq/director/tools','study','study/today','study/schedule','study/people','study/records','study/library','study/books','study/work','study/meetings'];
const original={today:'https://myon.wdwave.kr/#today',schedule:'https://myon.wdwave.kr/#today//schedule',people:'https://myon.wdwave.kr/#people',library:'https://myon.wdwave.kr/?village-room=library#book-library',document:'https://myon.wdwave.kr/?village-room=document#book-library'};
let model={agenda:[],people:[],records:[],days:{}},active='study',selected='',notice='',failure='';
try {const raw=window.MYON30Storage.getItem(KEY);if(raw){const data=JSON.parse(raw);if(!Array.isArray(data.agenda)||!Array.isArray(data.people)||!Array.isArray(data.records)||!data.days)throw Error('invalid');model=data}}catch{failure='기록함을 읽을 수 없어요. 기록을 덮어쓰지 않습니다.'}
const host=()=>active.startsWith('hq/')?document.getElementById('director-content'):document.getElementById('study-actions');
function el(tag,attrs={},...children){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='click')n.onclick=v;else if(v!==null&&v!==undefined)n.setAttribute(k,String(v))}for(const c of children.flat())if(c!==null&&c!==undefined)n.append(c instanceof Node?c:document.createTextNode(String(c)));return n}
const btn=(t,fn,kind='study-secondary')=>el('button',{type:'button',class:kind,click:fn},t);
const note=t=>el('p',{class:'study-note'},t);
const nav=(t,desc,path)=>el('a',{class:'study-nav',href:'#'+path},el('strong',{},t),el('span',{},desc));
const external=(t,url)=>el('a',{href:url,target:'_blank',rel:'noopener noreferrer',class:'study-external'},t);
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dateLabel=d=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'full'}).format(new Date(d+'T12:00:00+09:00'));
const id=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
const day=d=>model.days[d]||{routine:{},review:''};
function transact(fn,msg='저장했어요.'){if(failure){render(active);return false}let next;try{next=readVoice()}catch{notice='기록함을 읽지 못해 저장하지 않았어요.';render(active);return false}fn(next);try{window.MYON30Storage.setItem(KEY,JSON.stringify(next));model=next;notice=msg;render(active);return true}catch{notice='저장하지 못했어요. 브라우저 저장공간을 확인해 주세요.';render(active);return false}}
function update(collection,r){return transact(m=>{const i=m[collection].findIndex(v=>v.id===r.id);if(i<0)m[collection].push(r);else m[collection][i]=r})}
function field(f,label,tag,attrs={},value=''){const n=el(tag,attrs);n.value=value||'';f.append(el('label',{class:'study-field'},el('span',{},label),n));return n}
function choose(f,label,items,value){const n=el('select',{},...items.map(([v,t])=>el('option',{value:v},t)));n.value=value;f.append(el('label',{class:'study-field'},label,n));return n}
function dialog(title,build){const d=el('dialog',{class:'study-dialog','aria-label':title}),f=el('form');d.append(el('h2',{},title),f);const apply=build(f);const msg=el('p',{class:'study-error',role:'alert'});f.append(note('여기 적으신 것은 이 기기에만 담겨요.'),msg,el('div',{class:'study-buttons'},btn('취소',()=>d.close()),el('button',{type:'submit',class:'study-primary'},'저장')));f.onsubmit=e=>{e.preventDefault();try{if(apply())d.close();else msg.textContent='저장 실패: 브라우저 저장소를 확인해 주세요.'}catch(err){msg.textContent=err.message||'입력을 확인해 주세요.'}};d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
function editAgenda(r=null,kind='event'){dialog(r?'일정·할 일 수정':kind==='task'?'할 일 추가':'일정 추가',f=>{
 const type=choose(f,'구분',[['event','일정'],['task','할 일']],r?.type||kind);
 const name=field(f,'제목','input',{required:'',maxlength:120},r?.title);
 const date=field(f,'날짜','input',{type:'date',required:''},r?.date||selected||today());
 const time=field(f,'시간 (선택)','input',{type:'time'},r?.time);
 const memo=field(f,'메모','textarea',{rows:3,maxlength:1000},r?.memo);
 return ()=>{if(!name.value.trim())throw Error('제목을 입력해 주세요.');return update('agenda',{id:r?.id||id(),type:type.value,title:name.value.trim(),date:date.value,time:time.value,memo:memo.value.trim(),done:type.value==='task'&&r?.done===true})}
})}
function editPerson(r=null){dialog(r?'사람 기록 수정':'나의 사람 추가',f=>{
 const name=field(f,'이름','input',{required:'',maxlength:70},r?.name);
 const rel=field(f,'관계','input',{maxlength:70,placeholder:'가족, 친구 등'},r?.relation);
 const phone=field(f,'전화번호','input',{type:'tel',maxlength:45},r?.phone);
 const memo=field(f,'기억할 내용','textarea',{rows:4,maxlength:1500},r?.memo);
 return ()=>{if(!name.value.trim())throw Error('이름을 입력해 주세요.');return update('people',{id:r?.id||id(),name:name.value.trim(),relation:rel.value.trim(),phone:phone.value.trim(),memo:memo.value.trim()})}
})}
function editRecord(r=null,type='note'){dialog(r?'기록 수정':({editor:'문서 작성',log:'업무일지 쓰기',plan:'사업계획 작성',desk:'책상 메모 작성',document:'자료 추가',work:'업무노트 작성',book:'새 책 쓰기',meeting:'만남 기록'})[type]||'개인 기록 추가',f=>{
 const title=field(f,'제목','input',{required:'',maxlength:120},r?.title);
 const memo=field(f,'내용 · 메모','textarea',{rows:5,maxlength:5000},r?.memo);
 const date=field(f,'날짜','input',{type:'date',required:''},r?.date||today());
 const url=type==='document'?field(f,'자료 링크 (선택)','input',{type:'url',placeholder:'https://'},r?.url):null;
 return ()=>{if(!title.value.trim())throw Error('제목을 입력해 주세요.');let safe='';if(url?.value.trim()){const u=new URL(url.value.trim());if(u.protocol!=='https:'||u.username||u.password)throw Error('HTTPS 링크만 저장할 수 있어요.');safe=u.href}
  return update('records',{id:r?.id||id(),type,title:title.value.trim(),memo:memo.value.trim(),date:date.value,url:safe})}
})}
function items(d){return model.agenda.filter(x=>x.date===d).sort((a,b)=> (a.type===b.type?0:a.type==='event'?-1:1)||(a.time||'99').localeCompare(b.time||'99')||a.title.localeCompare(b.title))}
function agendaRow(r){const box=el('article',{class:'study-record'});const title=el('div',{class:'study-record-head'},el('strong',{},r.title),el('small',{},r.type==='task'?(r.done?'완료':'할 일'):(r.time||'시간 미정')));
 if(r.type==='task'){const check=el('input',{type:'checkbox','aria-label':r.title+' 완료'});check.checked=r.done;check.onchange=()=>update('agenda',{...r,done:check.checked});title.prepend(check)}
 box.append(title);if(r.memo)box.append(el('p',{},r.memo));box.append(btn('수정',()=>editAgenda(r)));return box}
function summary(d){const arr=items(d);return el('div',{class:'study-summary'},el('div',{},el('span',{},'일정'),el('strong',{},String(arr.filter(x=>x.type==='event').length))),el('div',{},el('span',{},'남은 할 일'),el('strong',{},String(arr.filter(x=>x.type==='task'&&!x.done).length))),el('div',{},el('span',{},'완료'),el('strong',{},String(arr.filter(x=>x.type==='task'&&x.done).length))))}
function routine(d){const v=day(d);const section=el('section',{class:'study-card'},el('h3',{},'아침에 하루 열기'));for(const [key,label] of [['bible','성경 읽기'],['prayer','10분 기도'],['service','새벽예배']]){const check=el('input',{type:'checkbox','aria-label':label+' 완료'});check.checked=!!v.routine[key];check.onchange=()=>transact(m=>{const n=m.days[d]||{routine:{},review:''};n.routine[key]=check.checked;m.days[d]=n},'아침 루틴을 기록했어요.');section.append(el('label',{class:'study-check'},check,label))}section.append(el('a',{href:'#prayer',class:'study-mini-link'},'은혜의 기도실으로'));return section}
function review(d){const section=el('section',{class:'study-card'},el('h3',{},'저녁에 하루 돌아보기')),f=el('form');const text=field(f,'하루를 돌아보며','textarea',{rows:3,maxlength:3000,placeholder:'오늘 감사했던 일, 내일의 마음'},day(d).review);f.append(el('button',{class:'study-primary',type:'submit'},'하루 정리 저장'));f.onsubmit=e=>{e.preventDefault();transact(m=>{const n=m.days[d]||{routine:{},review:''};n.review=text.value.trim();m.days[d]=n})};section.append(f);return section}
function searchable(records,renderRow,placeholder){const s=el('input',{type:'search',placeholder,'aria-label':placeholder,class:'study-search'}),list=el('div',{class:'study-list'});function draw(){const q=s.value.trim().toLowerCase();const f=records.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));list.replaceChildren(...(f.length?f.map(renderRow):[note(q?'검색 결과가 없어요.':'아직 기록이 없어요.')]))}s.oninput=draw;draw();return [s,list]}
function personalRow(r){const a=el('article',{class:'study-record'},el('strong',{},r.name||r.title),el('small',{},r.relation||r.date||''));if(r.phone)a.append(el('p',{},r.phone));if(r.memo)a.append(el('p',{},r.memo));if(r.url)a.append(external('자료 링크 열기',r.url));a.append(btn('수정',()=>r.name?editPerson(r):editRecord(r,r.type)));return a}
function addActions(){return el('div',{class:'study-buttons'},btn('일정 추가',()=>editAgenda(null,'event'),'study-primary'),btn('할 일 추가',()=>editAgenda(null,'task')))}
const showTest={};
function render(route='study'){active=routes.includes(route)?route:'study';const root=host();if(!root)return;root.replaceChildren();
 if(active==='study'){
  root.append(el('nav',{class:'study-menu','aria-label':'서재 메뉴'},nav('개인 기록','일기와 빠른 메모','study/records'),nav('나의 자료실','개인 자료와 링크','study/library'),nav('마이온 도서관','책과 원고','study/books'),nav('문서 편집기','글 작성과 수정','study/editor')));
 }else if(active==='hq/director'){
 root.append(el('nav',{class:'study-menu'},nav('나의 책상','메모와 자주 쓰는 문구','hq/director/desk'),nav('업무노트','진행 중인 작업','hq/director/work'),nav('업무일지','날짜별 업무 기록','hq/director/log'),nav('사업계획','목표와 실행 계획','hq/director/plan'),nav('업무도구','업무 가방과 AI 제작실','hq/director/tools')));
 }else if(active==='hq/director/tools'){
 root.append(el('h2',{},'업무도구'),nav('업무 가방','오늘 업무 마감','hq/test/bag'),nav('AI 제작실','제작 도구 열기','hq/test/studio'));
 }else{

  function testBox(title){
    const panel=el('details',{class:'study-test'},el('summary',{},title),note('여기 적으신 것은 이 기기에만 담겨요.'));
    panel.open=showTest[active]!==false;
    panel.ontoggle=()=>{showTest[route]=panel.open};
    return panel;
  }
  if(active==='study/today'){
   const d=today();selected=d;
   const box=el('section',{class:'qa-day'});
   root.append(el('p',{class:'study-date'},dateLabel(d)),el('h3',{},'하루 정리'),box);
   box.append(summary(d),el('h3',{},'오늘 일정과 할 일'),addActions(),
     ...(items(d).length?items(d).map(agendaRow):[note('오늘 예정된 일정이나 할 일이 없어요.')]),
     nav('다른 날짜 보기','같은 기록을 일정에서 이어서 보기','study/schedule'),btn('빠른 메모',()=>editRecord(null,'note'),'study-primary'),nav('오늘의 말씀', ['시편 23편 1절 · 나를 돌보시는 목자','잠언 3장 5절 · 마음을 다한 신뢰','마태복음 5장 9절 · 평화를 이루는 사람'][Math.floor(Date.parse(d)/86400000)%3],'prayer/read'),el('details',{},el('summary',{},'아침 기도와 예배'),routine(d)),review(d),note('여기 적으신 것은 이 기기에만 담겨요.'));
  }else if(active==='study/schedule'){
   if(!selected)selected=today();
   const date=el('input',{type:'date',value:selected,'aria-label':'볼 날짜',class:'study-search'});date.onchange=()=>{if(date.value){selected=date.value;render(active)}};const box=testBox('일정과 할 일');
   root.append(el('h2',{},'일정과 할 일'),el('a',{class:'study-back',href:'#study/today'},'나의 오늘'),box);
   box.append(el('div',{class:'study-date-tools'},date,btn('오늘',()=>{selected=today();render(active)})),summary(selected),addActions(),...((items(selected).length)?items(selected).map(agendaRow):[note('이 날짜에 기록된 일정과 할 일이 없어요.')]));
  }else if(active==='study/people'){
   root.append(el('h2',{},'나의 사람들'),btn('사람 추가',()=>editPerson(),'study-primary'),...searchable(model.people,personalRow,'이름과 관계 검색'),note('Google 주소록은 원본으로 유지하며, 실제 가져오기는 연결하지 않았어요.'));
  }else{
   const [type,title,add]=({'study/care':['care','가족 돌봄','돌봄 기록 쓰기'],'study/letter':['letter','가족 편지 초안','편지 쓰기'],'study/faith':['faith','말씀·기도','묵상 쓰기'],'study/editor':['editor','문서 편집기','문서 작성'],'hq/director/desk':['desk','나의 책상','책상 메모 작성'],'hq/director/log':['log','업무일지','업무일지 쓰기'],'hq/director/plan':['plan','사업계획','사업계획 작성'],'study/library':['document','나의 자료실','자료 추가'],'hq/director/work':['work','업무노트','업무 기록 쓰기'],'study/books':['book','마이온 도서관','새 책 쓰기'],'study/meetings':['meeting','만남과 기록','만남 기록 쓰기']})[active]||['note','개인 기록','기록 쓰기'];
   root.append(el('h2',{},title),btn(add,()=>editRecord(null,type),'study-primary'),...searchable(model.records.filter(r=>r.type===type).sort((a,b)=>b.date.localeCompare(a.date)),personalRow,'제목과 내용 검색'));
   

  }
 }
 if(active==='study/records')root.append(el('nav',{class:'study-menu'},nav('가족 돌봄','진료와 돌봄 기록','study/care'),nav('가족 편지 초안','보내기 전 글','study/letter'),nav('말씀·기도','묵상과 감사','study/faith')));
 if(notice){root.append(el('p',{class:'study-status',role:'status'},notice));notice=''}if(failure)root.append(el('p',{class:'study-error',role:'alert'},failure));
 if(!['study/today','study/schedule'].includes(active))root.append(note(active==='study/people'?'이 기기에만 담겨요. 구글 일정과 주소록에는 아직 이어져 있지 않아요.':'이 기기에만 담겨요.'))
}
function readVoice(){
 if(failure)throw Error('storage');
 const raw=window.MYON30Storage.getItem(KEY);
 const data=raw?JSON.parse(raw):{agenda:[],records:[],people:[],days:{}};
 if(!Array.isArray(data.agenda)||!Array.isArray(data.records)||!Array.isArray(data.people)||!data.days)throw Error('storage');
 return data
}
function voiceRows(){const m=readVoice();return [...m.agenda,...m.records]}
function voiceSave(type,text,date,time){
 const data=readVoice(),agenda=['task','event'].includes(type),list=agenda?data.agenda:data.records;
 const title=text.slice(0,120),memo=text.slice(120);
 if(list.some(r=>r.type===type&&r.title===title&&(r.memo||'')===memo&&r.date===date&&(r.time||'')===time))throw Error('duplicate');
 const row={id:id(),type,title,memo,date,time,done:false};
 list.push(row);window.MYON30Storage.setItem(KEY,JSON.stringify(data));model=readVoice();
 if(!voiceRows().some(r=>r.id===row.id&&r.title===title&&r.type===type))throw Error('verify');
 if(agenda)selected=date;
 if(location.hash==='#'+active&&host())render(active)
}
window.MyonStudy={rows:k=>k==='meeting'?model.records.filter(r=>r.type==='meeting').sort((a,b)=>b.date.localeCompare(a.date)):model[k].slice().reverse(),put:(c,r)=>{if(!update(c,{id:id(),...r}))throw Error('save')},today,voiceRows,voiceSave,render,backRoute:()=>['study/people','study/meetings'].includes(active)?'living':active==='study/today'?'map':active==='study/schedule'?'study/today':active==='study'?'home':'study'};
})();
