(()=>{
'use strict';
const types={
 event:['일정','study/schedule',/일정|약속|예약|미팅/],
 task:['할 일','study/schedule',/할\s?일|해야|챙겨|잊지|알려줘야/],
 care:['가족 돌봄','study/care',/병원|진료|건강|돌봄|간호|약국/],
 faith:['말씀·기도','study/faith',/기도|말씀|묵상|예배|성경|은혜/],
 letter:['가족 편지 초안','study/letter',/편지|가족에게/],
 log:['업무일지','hq/director/log',/업무\s?일지|계약|실적|매출|보고|업무(?!\s?노트)/],
 work:['업무노트','hq/director/work',/업무\s?노트|작업|프로젝트/],
 plan:['사업계획','hq/director/plan',/사업\s?계획/],
 meeting:['만남과 기록','study/meetings',/만남|만났|만나서|대화|통화/],
 note:['개인 기록','study/records',/일기|개인\s?기록|메모/]
};
const clean=s=>s.replace(/[.,!?。~]/g,'').trim();
const intent=/찾아|찾기|보여|불러|읽어|들려|뭐였|조회|검색|알려\s?줘/;
const days={그제:-2,그저께:-2,어제:-1,오늘:0,내일:1,모레:2};
function parse(raw,base){
 const s=clean(raw), d=s.match(/그저께|그제|어제|오늘|내일|모레/),md=s.match(/(?:(\d{4})년\s*)?(\d{1,2})월\s*(\d{1,2})일/);
 let date=d?new Date(Date.parse(base)+days[d[0]]*86400000).toISOString().slice(0,10):'';
 const pad=n=>String(n).padStart(2,'0');
 if(md)date=(md[1]||base.slice(0,4))+'-'+pad(md[2])+'-'+pad(md[3]);
 const t=s.match(/(오전|오후|아침|저녁|밤|새벽)?\s*(\d{1,2}|열두|열한|열|아홉|여덟|일곱|여섯|다섯|네|세|두|한)\s*시(?!간)\s*(?:(\d{1,2})분|(반))?/);
 let time='';
 if(t){
 let h=Number(t[2])||'영 한 두 세 네 다섯 여섯 일곱 여덟 아홉 열 열한 열두'.split(' ').indexOf(t[2]);
 if(t[1]&&h<=12)h=h%12+(/오후|저녁|밤/.test(t[1])?12:0);
 if(h<24&&Number(t[3]||0)<60)time=pad(h)+':'+pad(t[4]?30:t[3]||0)
 }
 const find=intent.test(s);
 let type=Object.keys(types).find(k=>types[k][2].test(s));
 if(!find){
 if(/다녀왔|만났|끝났|했어/.test(s)&&type==='event')type=/병원|진료/.test(s)?'care':'meeting';
 else if((time||/내일|모레/.test(s))&&/일정|약속|예약|병원|진료|회의|미팅|만나|강의/.test(s)&&type!=='task')type='event';
 if(/편지/.test(s))type='letter';
 }
 return {type:type||(find?undefined:'note'),date,time,find,query:s.replace(md?.[0]||d?.[0]||'','').replace(t?.[0]||'','').replace(/(다시\s*)?(찾아|찾기|보여|불러|읽어|들려|뭐였|조회|검색|알려).*/,'').replace(/온이야?|전체|최근|저장한|남긴|관련|기록|내용|전부|마지막|좀|모두/g,' ').trim()}
}
function search(items,p){
 let q=p.query;
 const k=p.type;
 const generic={care:/가족\s*돌봄/,faith:/말씀·기도|신앙/,letter:/가족\s*편지|편지/,log:/업무\s*일지|업무/,work:/업무\s*노트/,plan:/사업\s*계획/,event:/일정|약속/,task:/할\s*일/,meeting:/만남과|만남/,note:/개인|메모/};
 if(k)q=q.replace(generic[k],'');
 const words=q.split(/\s+/).map(w=>w.replace(/(에서|에게|으로|에|은|는|이|가|을|를|과|와|의|도)$/,'')).filter(Boolean);
 return items.filter(r=>types[r.type]&&(!p.date||r.date===p.date)&&(!p.time||r.time===p.time)&&(!k||words.length||r.type===k)&&words.every(w=>(r.title+' '+(r.memo||'')+' '+types[r.type][0]).includes(w))).reverse().sort((a,b)=>b.date.localeCompare(a.date))
}
if(typeof module!=='undefined'&&module.exports){module.exports={parse,search};return}
const $=id=>document.getElementById(id),dlg=$('village-oni'),box=$('voice'),input=$('voice-text'),out=$('voice-out'),status=$('voice-status'),mic=$('voice-mic'),db=window.MyonStudy;
const say=s=>status.textContent=s;
function make(tag,text){let e=document.createElement(tag);e.textContent=text;return e}
function button(label,fn){let b=make('button',label);b.type='button';b.onclick=fn;return b}
function link(k){let a=make('a',types[k][0]+' 열기 ›');a.href='#'+types[k][1];a.onclick=()=>dlg.close();return a}
let rec=null;
function stop(){const old=rec;rec=null;old?.abort();mic.textContent='말하기';window.speechSynthesis?.cancel()}
function reset(){stop();out.replaceChildren();say('')}
dlg.addEventListener('close',()=>{reset();input.value=''});
input.oninput=reset;
function speak(text){
 if(!window.speechSynthesis)return say('이 기기에서는 화면으로 확인해 주세요.');
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))say('소리 재생이 제한되어 있어요. 읽어주기를 눌러 주세요.')};speechSynthesis.speak(u)
}
function run(mode){
 reset();const text=input.value.trim(),p=parse(text,db.today());
 if(!text&&mode!=='find')return say('먼저 말하거나 문장을 입력해 주세요.');
 if(mode==='find'||(mode!=='add'&&p.find)){
 let rows;try{rows=search(db.voiceRows(),p)}catch{return say('기록을 읽을 수 없어요. 브라우저 저장 설정을 확인해 주세요.')}
 say(rows.length?rows.length+'건을 찾았어요.':'일치하는 기록이 없어요. 날짜나 단어를 줄여 보세요.');
 let index=0;
 function more(){for(const r of rows.slice(index,index+5)){
 const a=make('article',''),desc=[r.date,r.time,types[r.type][0],r.title,r.memo].filter(Boolean).join(' · ');
 a.append(make('small',[r.date,r.time,types[r.type][0]].filter(Boolean).join(' · ')),make('p',r.title+(r.memo?'\n'+r.memo:'')),button('읽어주기',()=>speak(desc)),link(r.type));out.append(a);
 if(!index&&/읽어|들려/.test(text))speak(desc);
 index++
 }if(index<rows.length){const b=button('더 보기',()=>{b.remove();more()});out.append(b)}}
 more();return
 }
 say('저장할 곳과 날짜를 확인해 주세요.');
 const f=make('form',''),field=(label,tag,value,type)=>{const l=make('label',label),e=make(tag,'');if(type)e.type=type;e.value=value;l.append(e);f.append(l);return e};
 const cat=field('저장할 곳','select','');for(const [k,[name]] of Object.entries(types))cat.add(new Option(name,k));cat.value=p.type||'note';
 const date=field('날짜','input',p.date||db.today(),'date'),time=field('시간','input',p.time,'time');date.required=true;
 const body=field('내용','textarea',text);body.required=true;body.maxLength=1000;
 const save=make('button','확인하고 저장');save.className='primary';save.type='submit';
 f.append(make('small','검수본에만 저장됩니다. 발송·알림은 실행되지 않아요.'),save,button('취소',()=>{input.value='';reset()}));out.append(f);
 f.onsubmit=e=>{e.preventDefault();if(save.disabled||!body.value.trim())return;save.disabled=true;
 try{const k=cat.value;db.voiceSave(k,body.value.trim(),date.value,time.value);out.replaceChildren(link(k));input.value='';say(types[k][0]+'에 저장하고 다시 확인했어요.')}catch(err){save.disabled=false;say(err.message==='duplicate'?'같은 기록이 이미 있어요.':'저장을 확인하지 못했어요. 기록을 먼저 찾아보세요.')}
 }
}
$('voice-add').onclick=()=>run('add');$('voice-find').onclick=()=>run('find');
input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();run()}};
mic.onclick=()=>{
 if(rec){stop();return say('듣기를 취소했어요.')}
 reset();const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR)return say('브라우저 음성 인식이 없어요. 키보드 마이크로 입력한 뒤 기록 또는 찾기를 눌러 주세요.');
 try{const r=rec=new SR();r.lang='ko-KR';r.continuous=false;r.interimResults=false;
 r.onresult=e=>{if(rec!==r)return;input.value=e.results[0][0].transcript;run()};
 r.onerror=()=>{if(rec!==r)return;stop();say('인식하지 못했어요. 마이크 권한을 확인하거나 키보드로 입력해 주세요.')};
 r.onend=()=>{if(rec===r){rec=null;mic.textContent='말하기';say('음성이 들리지 않았어요. 다시 말해 주세요.')}};
 r.start();mic.textContent='듣기 취소';say('듣고 있어요…')
 }catch{stop();say('마이크를 시작하지 못했어요. 키보드로 입력해 주세요.')}
};
})();
