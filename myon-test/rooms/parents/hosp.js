/* 병원 예약 한눈에: 병원에서 온 카카오톡 글을 붙이면 날짜, 시간, 과, 선생님을 읽어 이 집 달력(clinic)에 넣고, 취소 글이면 뺀다. 넣기 전에 꼭 보여 드리고 여쭙는다.
   병원 기록과 직접 이어지지 않으며, 붙인 글은 읽기만 하고 남기거나 보내지 않는다. 글 속의 성함도 남기지 않는다.
   병원과 보험회사의 이름, 번호, 카카오 채널은 기기(ParentsHouse.d.hos)에만 적는다. 이 파일에는 적지 않는다. 보험 계약 내용은 묻지도 적지도 않는다. */
window.ParentsHosp=(()=>{'use strict';const H=window.ParentsHouse,pad=n=>String(n).padStart(2,'0');
const TEL=/^[0-9+][0-9 \-]{2,18}$/,CH=/^https?:\/\/pf\.kakao\.com\/(_[A-Za-z0-9]{2,20})(?:\/.*)?$/;
// 밖에서 온 것은 모양이 맞는 것만
const clean=o=>{const t=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'',tel=v=>TEL.test(t(v,20))?t(v,20):'';o=o&&typeof o==='object'?o:{};const c=t(o.ch,80).match(CH);return {name:t(o.name,30),tel:tel(o.tel),ch:c?'https://pf.kakao.com/'+c[1]:'',of:['아버지','어머니'].includes(o.of)?o.of:'',ins:t(o.ins,20),insTel:tel(o.insTel)}};
const info=()=>H.demo?{name:'마을대학교병원',tel:'예시',ch:'예시',of:'아버지',ins:'마을화재',insTel:'예시'}:clean(H.d.hos);
/* 글 읽기. 글 하나에 예약 하나, 여러 글을 이어 붙여도 나눠 읽는다 */
const NOT=/^(환자분?|보호자|고객|회원|담당|본인)$/;
function one(s,T){const x=s.replace(/\s+/g,' ');let y=+T.slice(0,4),m,date='';
 if(m=x.match(/(20\d\d)\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/))date=[+m[1],+m[2],+m[3]];else if(m=x.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/)||x.match(/(?:^|[^\d\-])(\d{1,2})\s*[/.]\s*(\d{1,2})(?=\s*[(\s])/))date=[y,+m[1],+m[2]];if(!date)return null;
 const iso=(a,b,c)=>{const d=new Date(Date.UTC(a,b-1,c));return d.getUTCMonth()===b-1&&d.getUTCDate()===c?d.toISOString().slice(0,10):''};let d=iso(...date);if(!d)return null;
 // 해가 안 적힌 글: 석 달 넘게 지난 날이면 내년으로 본다
 if(!/20\d\d\s*[-./년]/.test(x)&&Date.parse(T)-Date.parse(d)>90*864e5)d=iso(y+1,date[1],date[2]);
 const rest=x.slice(m.index+m[0].length);let time='';const q=rest.match(/(오전|오후|낮|저녁)?\s*(\d{1,2})\s*(?:시\s*(?:(\d{1,2})\s*분|(반))?|:\s*(\d{2}))/);if(q){let h=+q[2],n=q[4]?30:+(q[3]||q[5]||0);if(/오후|낮|저녁/.test(q[1]||'')&&h<12)h+=12;else if(q[1]==='오전'&&h===12)h=0;else if(!q[1]&&h>0&&h<7)h+=12;if(h<24&&n<60)time=pad(h)+':'+pad(n)}
 const hos=(x.match(/\[([^\]]*(?:병원|의원|센터|의료원)[^\]]*)\]/)||x.match(/([가-힣A-Za-z0-9]+(?:대학교병원|대병원|병원|의료원|의원))/)||[])[1]||'';
 const bare=x.replace(/\[[^\]]*\]/g,' ').replace(/[가-힣]+님/g,w=>/선생님$|교수님$/.test(w)?w:' ');
 const dept=(bare.match(/(?:^|[\s:,(\d분시])([가-힣]{1,12}(?:내과|외과|의학과|신경과|안과|치과|피부과|이비인후과|비뇨기과|비뇨의학과|부인과|산부인과|정신과|한방과|통증과|과센터|클리닉|센터|검사실|영상의학과))(?=[\s,.)\-:/]|$)/)||bare.match(/(?:진료과|과)\s*[:：]\s*([가-힣]{2,14})/)||bare.match(/(?:^|[\s:,(])(안과|치과|내과|외과|피부과|신경과|한방과)(?=[\s,.)\-:/]|$)/)||[])[1]||'';
 const doc=((bare.match(/([가-힣]{2,4})\s*(?:선생님|교수님|교수|의사|원장님?)/)||bare.match(/(?:의료진|의사|교수|담당의)\s*[:：]\s*([가-힣]{2,4})/)||[])[1]||'').replace(NOT,'');
 const tel=(x.match(/(?:0\d{1,2}-\d{3,4}-\d{4}|1\d{3}-\d{4})/)||[])[0]||'';
 return {kind:/취소/.test(x.replace(/(변경|예약)\s*[/·,및]\s*취소|취소\s*(?:는|은|를|을|하시|하려|문의|원하|가능|시\s)/g,' '))?'off':/변경(?!\s*[/·,및은는을를이]|\s*(?:문의|하시|원하|가능|시\s))/.test(x)?'move':'on',date:d,time,hos,dept,doc,tel}}
function read(text,T){let P=String(text).slice(0,8000).split(/(?=\[[^\]\n]*(?:병원|의원|센터|의료원)[^\]\n]*\])/);P=P.flatMap(p=>{const n=(p.match(/\d{1,2}\s*월\s*\d{1,2}\s*일/g)||[]).length;return n>1?p.split(/\n\s*\n/).length>=n?p.split(/\n\s*\n/):p.split(/(?=(?:20\d\d\s*년\s*)?\d{1,2}\s*월\s*\d{1,2}\s*일)/).filter(s=>/\d\s*월/.test(s)):[p]});
 const L=[];for(const p of P){const r=one(p,T);if(r&&!L.some(x=>x.kind===r.kind&&x.date===r.date&&x.time===r.time&&x.dept===r.dept))L.push(r)}return L}
/* 지금 달력과 견주어 무엇을 할지 정한다. 뒤에 온 글이 앞 글을 고친다 */
const same=(c,r)=>c.date===r.date&&(!c.time||!r.time||c.time===r.time)&&(!c.dept||!r.dept||c.dept===r.dept);
function plan(L,clinic,T,of){let now=[...clinic];const out=[];for(const r of L){const hit=now.filter(c=>!c.done&&same(c,r)),x={r,kind:r.kind,why:''};if(r.kind==='off'){const k=hit.length>1?hit.filter(c=>c.dept===r.dept&&c.time===r.time):hit;x.drop=k.length===1?k:[];if(!x.drop.length)x.why='적어 둔 예약이 없어서 뺄 것이 없어요';now=now.filter(c=>!x.drop.includes(c))}
  else if(r.date<T)x.why='지난 날이라 넣지 않아요';else if(hit.length){x.why='이미 적혀 있어요'}
  else{x.add={id:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),person:'챙길 사람',of,place:(r.hos||info().name||r.dept||'병원').slice(0,40),dept:r.dept.slice(0,20),doc:r.doc.slice(0,10),date:r.date,time:r.time,phone:r.tel||(!r.hos||r.hos===info().name?info().tel:''),ride:'직접 이동',with:''};x.drop=r.kind==='move'&&r.dept?now.filter(c=>!c.done&&c.date>=T&&c.dept===r.dept):[];if(x.drop.length!==1)x.drop=[];now=[...now.filter(c=>!x.drop.includes(c)),x.add]}
  out.push(x)}return {out,now,changed:out.some(x=>x.add||x.drop?.length)}}
const left=d=>Math.round((Date.parse(d)-Date.parse(H.today()))/864e5);
function mount({VIEW,el,btn,esc,page,go,say,note,ring,day,clock,ico,ok}){const sheet=document.querySelector('#sheet'),out=u=>{location.href=u};
 const card=(c,tag='')=>{const n=left(c.date),W='일월화수목금토'[new Date(c.date+'T00:00:00Z').getUTCDay()];return el('article',tag,'<div><small>'+(+c.date.slice(5,7))+'월</small><b>'+(+c.date.slice(8))+'</b><small>'+W+'요일</small></div><p><b>'+esc(c.dept||c.place)+'</b><span>'+(c.time?esc(clock(c.time)):'시간은 아직')+'</span>'+(c.doc?'<span>'+esc(c.doc)+' 선생님</span>':'')+(c.dept&&c.place!==info().name?'<span>'+esc(c.place)+'</span>':'')+(c.with?'<span>'+esc(c.with)+' 함께</span>':'')+'</p>'+(tag?'':'<em>'+(n<1?'오늘':n===1?'내일':n+'일 뒤')+'</em>'))};
 const coming=()=>H.d.clinic.filter(c=>H.mine(c)&&!c.done&&c.date>=H.today()&&!(c.date===H.today()&&c.time&&+c.time.slice(0,2)+2<new Date().getHours())).sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99')));
 const kakao=()=>{const i=info();if(H.demo)return say('예시 화면이라 열지 않아요.');out(i.ch+'/chat')};
 VIEW.hosp=()=>{const i=info(),L=coming(),b=page('병원 예약',L.length?'앞으로 '+L.length+'번 가세요.':'잡힌 예약이 없어요.',{back:'care',spoken:L.length?'앞으로 병원에 '+L.length+'번 가세요. 가장 먼저 '+day(L[0].date)+' '+(L[0].dept||L[0].place)+'예요.':'잡힌 병원 예약이 없어요.'});
  const g=el('div','hosps');for(const c of L)g.append(card(c));b.append(g,btn(ico('ask')+'<span>병원 카톡 넣기</span>',()=>go('talkin'),'go'));
  const k=el('div','list two');if(i.ch)k.append(btn('<b>병원 카카오톡</b><small>예약하고 바꾸기</small>',kakao));if(i.tel)k.append(btn('<b>병원에 전화</b><small>'+esc(i.tel)+'</small>',()=>ring({title:(i.name||'병원')+'에 전화할까요?',num:i.tel,yes:'네, 전화할래요',back:'hosp'})));k.append(btn('<b>실손보험 청구</b><small>병원 다녀오신 뒤에</small>',()=>go('silson')),btn('<b>날짜 고치기</b><small>누가 모시고 갈지도</small>',()=>go('cal')));b.append(k,btn('병원과 보험회사 번호 적기',()=>go('hosset'),'no plain'))};
 /* 카카오톡 글 넣기 */
 VIEW.talkin=()=>{const b=page('병원에서 온 글 넣기','카카오톡 글을 길게 눌러 "복사"하고, 아래 단추를 누르세요.',{back:'hosp'}),f=el('form','talkin','<label>여기에 붙여 넣으셔도 돼요<textarea name="t" rows="4" maxlength="8000"></textarea></label>'),res=el('div','found'),A=f.elements.t;res.setAttribute('role','status');f.onsubmit=e=>e.preventDefault();let who=H.d.of||info().of;
  const show=()=>{res.replaceChildren();if(!A.value.trim())return;const T=H.today(),L=read(A.value,T);if(!L.length){res.append(el('p','sub2','날짜를 찾지 못했어요. 병원에서 온 글을 모두 복사하셨는지 봐 주세요.'));return}
   const P=plan(L,H.d.clinic,T,who);res.append(el('h3','',P.changed?'이렇게 알아들었어요':'바꿀 것이 없어요'));for(const x of P.out){const c=x.add||{...x.r,place:x.r.hos||'병원'},a=card(c,x.add?'new':x.drop?.length?'off':'same');a.prepend(el('strong','',x.add?(x.drop.length?'날짜 바꾸기':'새 예약'):x.drop?.length?'취소된 예약, 뺄게요':esc(x.why)));if(x.add&&x.drop.length)a.append(el('p','was',esc('전에 적은 '+day(x.drop[0].date)+' 예약은 뺄게요')));res.append(a)}
   if(P.out.some(x=>x.add)&&!H.d.of){const w=el('div','who','<span>누구 예약인가요?</span>');for(const o of ['아버지','어머니']){const k=btn(o,()=>{who=o;show()});k.setAttribute('aria-pressed',who===o);w.append(k)}res.append(w)}
   if(P.changed)res.append(btn('맞아요, 이대로 할게요',()=>{if(P.out.some(x=>x.add)&&!who)return say('누구 예약인지 눌러 주세요.'),note('누구 예약인지 눌러 주세요.');const was=H.d.clinic;if(!H.save({clinic:P.now}))return note('남기지 못했어요. 저장 자리가 가득 찼을 수 있어요.');go('hosp');setTimeout(()=>note('예약을 고쳤어요.',()=>{H.save({clinic:was});VIEW.hosp();note('되돌렸어요.')}),120)},'go'));res.scrollIntoView({block:'nearest',behavior:'smooth'})};
  const take=btn(ico('ask')+'<span>복사한 글 넣기</span>',async()=>{if(H.demo){A.value='[마을대학교병원]\n홍길동님'+(+H.today().slice(5,7))+'월28일(목)\n10시40분 심장내과\n김하늘선생님 예약완료.\n02-000-0000';return show()}try{const t=await navigator.clipboard.readText();if(!t.trim())throw 0;A.value=t;show()}catch{A.focus();note('아래 칸을 길게 눌러 "붙여넣기"를 눌러 주세요.')}},'go');
  A.oninput=show;b.append(take,f,res)};
 /* 실손보험: 청구는 실손24나 보험회사에서 하고, 여기서는 길만 열어 드린다 */
 // 2027-01-02 확인: 실손24 앱 설명(보험개발원), 금융위원회 2025-10-23 보도자료의 "제3자 청구"
 VIEW.silson=()=>{const i=info(),b=page('실손보험 청구','영수증을 떼지 않고 휴대폰으로 보내는 "실손24"예요. 자녀가 도와 드릴 수 있어요.',{back:'hosp'});b.append(btn(ico('next')+'<span>실손24 열기</span>',()=>out('https://silson24.or.kr/claim/app/install'),'go'),el('div','script steps','<small>자녀가 도와 드릴 때</small><ol><li>자녀 휴대폰에서 실손24를 여세요</li><li>"나의부모/제3자 청구"를 누르세요</li><li>병원과 다녀온 날을 고르세요</li><li>동의와 마지막 보내기는 부모님이 직접 눌러 주세요</li></ol>'));
  const k=el('div','list two');k.append(btn('<b>실손24에 전화</b><small>1811-3000</small>',()=>ring({title:'실손24에 전화할까요?',num:'1811-3000',yes:'네, 전화할래요',back:'silson'})));if(i.insTel)k.append(btn('<b>'+esc(i.ins||'보험회사')+'에 전화</b><small>'+esc(i.insTel)+'</small>',()=>ring({title:(i.ins||'보험회사')+'에 전화할까요?',num:i.insTel,yes:'네, 전화할래요',back:'silson'})));b.append(k,el('p','sub2','주민번호, 계약 번호, 비밀번호는 여기에 적지 않아요. 실손24나 보험회사 앱에서만 적으세요.'))};
 /* 병원과 보험회사 적기. 받은 주소(#hos/...)로 한 번에 넣을 수도 있다 */
 VIEW.hosset=()=>{const i=clean(H.d.hos),b=page('병원과 보험회사','여기 적은 것은 이 휴대폰과, 부모님께 보내는 주소에만 담겨요.',{back:'hosp',spoken:'가족이 적는 곳이에요.'}),s=el('section'),f=el('form','',[['name','병원 이름','예: 마을대학교병원',30],['tel','병원 전화','예: 02-000-0000',20],['ch','병원 카카오 채널 주소','예: https://pf.kakao.com/_abc',80],['ins','실손보험 회사','예: 마을화재',20],['insTel','보험회사 전화','예: 1500-0000',20]].map(([k,t,h,n])=>'<label>'+t+'<input name="'+k+'" maxlength="'+n+'" placeholder="'+h+'" value="'+esc(i[k])+'"></label>').join('')+'<button>남기기</button>');sheet.className='fam';
  f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(['name','tel','ch','ins','insTel'].map(k=>[k,f.elements[k].value.trim()])),c=clean({...v,of:i.of});if(['tel','ch','insTel'].some(k=>v[k]&&!c[k]))return note('번호나 채널 주소를 다시 봐 주세요.');if(!H.save({hos:c}))return note('남기지 못했어요.');go('hosp')};s.append(f);b.append(s)};
 VIEW.hos=raw=>{let c=null;try{c=clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)))))}catch{}if(!c||!c.name&&!c.ins){page('주소가 다 오지 않았어요','받은 주소를 한 번 더 눌러 주세요.');return}
  const b=page('이 병원과 보험회사를 넣을까요?','');b.append(el('div','script',[c.name,c.tel,c.ch?'카카오 채널':'',c.ins,c.insTel].filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('')),btn('네, 넣을게요',()=>{if(!H.save({hos:c}))return note('남기지 못했어요. 다시 눌러 주세요.');history.replaceState(null,'',location.pathname+location.search+'#hosp');dispatchEvent(new HashChangeEvent('hashchange'))},'go'),btn('아니요',()=>go(''),'no'))}}
return {read,plan,clean,info,mount}})();
