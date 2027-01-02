/* 자료실 강의실(대표님, 2027-01-01 "1:1과외로 ... 온이가 찾아오고 지점장이 상황별로"). room/lib.js가 부르면 글을 내주고, 누르는 일은 여기서 받는다.
   배우는 사람은 이음온 설계사 그림(대표님, 2027-01-02 "설계사 남여 그림있지 그걸루하구"). 글은 한 장에 짧게, 나머지는 누를 때만.
   적은 말은 이 기기에만 계정마다 따로 둔다. 서버와 바깥 AI를 쓰지 않는다 */
(()=>{'use strict';
const LESSON=window.TALKDATA,A='img/class/',IMG={pc:A+'pc.webp',ph:A+'ph.webp',sb:A+'boss.webp',me:A+'me.webp',g:A+'g.webp',o:'img/oni.webp',carry:A+'carry.webp',get sp(){return A+(sx()==='m'?'m':'f')+'.webp'},get you(){return A+(sx()==='m'?'m':'f')+'-h.webp'}};
const sx=()=>{try{return document.body.classList.contains('role-fc')?localStorage.getItem('ieumon:fc-look-1'):''}catch{return ''}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),KEY=()=>'ie-talkclass:'+(window.IELINK?.who?.uid||'me');
let sv={},own='';const load=()=>{const k=KEY();if(k===own)return;own=k;M=L=null;S=0;P=[];note='';bk=0;try{sv=JSON.parse(localStorage.getItem(k))||{}}catch{sv={}}};
const keep=()=>{try{localStorage.setItem(KEY(),JSON.stringify(sv));return true}catch{return false}};
const MT=window.TALKMEET;let M=null,L=null,S=0,P=[],note='',bk=0;const pal=l=>bk?`<section class="tc-kd tc-bk"><h3>${esc(l.b.t)} <small>화법 책장의 책</small></h3><p><b>이렇게 말씀드려요</b>${esc(l.b.say)}</p>${l.b.ask?`<p><b>여쭤보세요</b>${esc(l.b.ask)}</p>`:''}<button data-tc="k">책 덮고 수업으로</button></section>`:'';
const ST=['상황','말하기','까닭','해 보기','내 말로'],av=(k)=>`<span class="tc-av${k==='o'?' o':''}"><img src="${IMG[k]}" alt=""></span>`;
const ln=([w,t],role)=>`<div class="${w==='나'?'m':''}">${av(w==='나'?'you':'g')}<div class="tc-bu"><small>${w==='나'?(role?'나':'설계사 (예시)'):'가상 고객님'}</small>${esc(t)}</div></div>`;
const next=()=>{const n=LESSON.length,b=sv.last==null?0:sv.last+1;for(let k=0;k<n;k++)if(!sv[(b+k)%n]?.d)return (b+k)%n;return 0};
const home=()=>{const n=LESSON.filter((_,i)=>sv[i]?.d).length,x=next();const last=sv.last!=null&&sv[sv.last]?.m?sv.last:null;return `<div class="tcl"><button class="tc-ex" data-a="tcx">‹ 자료실</button><div class="tc-sc"><picture><source media="(max-width:820px)" srcset="${IMG.ph}"><img class="bg" src="${IMG.pc}" alt=""></picture><p>사람들이 나를<br>좋아하게<br>만들어야 합니다.</p><img class="a" src="${IMG.sb}" alt="가르치는 지점장님"><img class="b" src="${IMG.sp}" alt="배우는 설계사"></div>
<section class="tc-kd"><div class="tc-tp"><h2>어떤 고객님을 만나러 가세요?</h2></div><div class="tc-mg">${MT.map((m,i)=>`<button data-tc="m:${i}"><b>${m.t}</b><small>${m.s}</small>${sv.m?.[i]?.d?'<em>준비 한 장 있음</em>':''}</button>`).join('')}</div>${sv.lm!=null&&sv.m?.[sv.lm]?.w?`<div class="tc-tw"><b>지난번 준비 (${MT[sv.lm].t})</b>${esc(sv.m[sv.lm].w)}</div>`:''}</section><details class="tc-kd tc-dt"><summary>시간 날 때 익히는 기본기 ${LESSON.length}가지</summary><div class="tc-tp"><h2>시간 날 때 익히는 기본기 <small>${LESSON.length}번 가운데 ${n}번 마침, 한 번에 3분쯤</small></h2><button data-tc="l:${x}">${n?'이어서 배우기':'1과부터'}</button></div><div class="tc-bar" role="img" aria-label="${LESSON.length}번 가운데 ${n}번 마침">${LESSON.map((_,i)=>`<i class="${sv[i]?.d?'f':''}"></i>`).join('')}</div><div class="tc-ls">${LESSON.map((l,i)=>`${i&&LESSON[i-1].g===l.g?"":`<h3>${l.g}</h3>`}<button data-tc="l:${i}" class="${sv[i]?.d?'dn':i===x?'nx':''}"><i>${i+1}</i><span><b>${l.t}</b><small>${l.s}</small></span><em>${sv[i]?.d?'마침':''}</em></button>`).join('')}</div></details></div>`};
const play=l=>{let h='<h3>미리 한번 해 볼까요</h3><div class="tc-tk">';const k=P.length,open=k&&!P[k-1].go;
  l.try.forEach((q,i)=>{if(i>k-(open?1:0))return;const p=P[i];h+=ln(['고객',q.c],1);if(p)h+=ln(['나',q.o[p.i][0]],1)});h+='</div>';
  const i=open?k-1:k,q=l.try[i];if(!q)return h+'<div class="tc-fb"><b>잘 마치셨어요.</b>이제 내 말로 준비할 차례예요.</div>';const p=P[i];
  h+=`<p class="tc-hint">${p?'고른 말':'어떻게 말씀하시겠어요?'}</p><div class="tc-op">${q.o.map((o,j)=>`<button data-tc="p:${j}"${p?' disabled':''} class="${p&&p.i===j?(o[1]?'g':'s'):''}">${esc(o[0])}</button>`).join('')}</div>`;
  if(p)h+=`<div class="tc-fb${q.o[p.i][1]?'':' s'}" role="status"><b>${q.o[p.i][1]?'마음이 열려요':'조금 아쉬워요'}</b>${q.o[p.i][2]}</div>`;return h};
const playF=(l,end)=>{const p=P[P.length-1],q=p&&!p.go&&l.try[P.length-1].o[p.i],done=P.length===l.try.length&&p?.go;return done?`<button class="go" data-tc="n">${end} ›</button>`:q?(q[1]?'':`<button data-tc="r">다시 골라 보기</button>`)+`<button class="go" data-tc="c">계속 ›</button>`:''};
const body=l=>{
 if(S===5)return `<h3>잘하셨어요. 이제 내 말이 생겼어요</h3><div class="tc-tk"><div class="m">${av('you')}<div class="tc-bu"><small>내가 적은 말</small>${esc(sv[L].m)}</div></div></div><p>혼자 정하기 어려우면 지점장님께 여쭤 보세요. 글을 복사해서 TALK에 붙이면 됩니다.</p>${note?`<p class="tc-hint" role="status"><b>${note}</b></p>`:''}`;
 if(S===0)return `<h3>이런 날이 있어요</h3><p class="tc-big">${l.sit}</p><div class="tc-tk"><div>${av("me")}<div class="tc-bu"><small>지점장님의 가르침</small>${l.say}</div></div></div>`;
 if(S===1)return `<h3>이렇게 말해요</h3><div class="tc-tk">${l.talk.map(x=>ln(x)).join('')}</div>`;
 if(S===2)return `<h3>왜 좋아하게 될까요</h3><ul class="tc-wy">${l.why.map((w,i)=>`<li><i>${i+1}</i><span>${w}</span></li>`).join('')}</ul><details class="tc-no"><summary>이렇게는 하지 않아요</summary>${l.no}</details>`;
 if(S===3)return play(l);
 return `<h3>내 말로 적어 보세요</h3><p class="tc-big">${l.my}</p><textarea aria-label="내 말로 적기" placeholder="똑같이 외우지 않아도 돼요. 내가 편하게 할 수 있는 말이면 됩니다.">${esc(sv[L]?.m||'')}</textarea><p class="tc-hint">고객님 이름이나 병력은 적지 마세요. 적은 말은 이 기기에만 남습니다.</p>${note?`<p class="tc-hint" role="status"><b>${note}</b></p>`:''}`};
const lesson=()=>{const l=LESSON[L],p=P[P.length-1],q=p&&!p.go&&l.try[P.length-1].o[p.i],done=P.length===l.try.length&&p?.go;
 let f=`<button data-tc="b">‹ 이전</button>`;
 if(S<3)f+=`<button class="go" data-tc="n">다음 ›</button>`;
 else if(S===3)f+=done?`<button class="go" data-tc="n">내 말로 적기 ›</button>`:q?(q[1]?'':`<button data-tc="r">다시 골라 보기</button>`)+`<button class="go" data-tc="c">계속 ›</button>`:'';
 else if(S===4)f+=`<button class="go" data-tc="d">적고 수업 마치기</button>`;
 else f=`<button data-tc="y">지점장님께 여쭐 글 복사</button><button class="go" data-tc="h">강의실로 ›</button>`;
 return `<div class="tcl"><div class="tc-kd"><div class="tc-tp"><button data-tc="h">‹ 수업 목록</button><h2>${L+1}과. ${l.t}</h2>${S===5?'':`<button data-tc="k" aria-expanded="${!!bk}">이 수업의 책</button>`}</div><ol class="tc-st">${ST.map((s,i)=>`<li class="${i===S?'on':i<S?'ok':''}"${i===S?' aria-current="step"':''}>${s}</li>`).join('')}</ol></div>${pal(l)}<section class="tc-kd tc-pg">${body(l)}<div class="tc-ft">${f}</div></section></div>`};

/* 만나기 전 1:1: 온이는 자료를 찾아오고, 지점장님은 상황별로 가르친다. 끝은 준비 한 장 */
const MS=['만남','자료','가르침','해 보기','준비 한 장'],mk=()=>{sv.m=sv.m||{};return sv.m[M]=sv.m[M]||{c:{},w:''}},
 mats=m=>[...m.b.map(b=>['책 '+b.t,'화법 책장',b]),...m.r.map(x=>[x[0],x[1]]),...m.c.map(x=>[x,'고객님마다 달라요. 고객상담실에서 확인'])],
 sheet=()=>{const m=MT[M],k=mk(),l=LESSON[m.l],z=mats(m).filter((_,i)=>k.c[i]).map(x=>x[0]);return {m,w:k.w,ask:m.b.map(b=>b.ask).filter(Boolean).slice(0,2),z,no:l.no}};
const meet=()=>{const m=MT[M],l=LESSON[m.l],k=mk();let h,f=`<button data-tc="b">‹ 이전</button>`;
 if(S===0){h=`<h3>${m.t}을 만나러 가시는군요</h3><p class="tc-big">${m.sit}</p>`.replace('날을 만나러 가시는군요','날이군요');f+=`<button class="go" data-tc="n">온이에게 자료 부탁하기 ›</button>`}
 else if(S===1){h=`<div class="tc-on"><img src="${IMG.carry}" alt="책을 안고 온 온이"><div class="tc-bu"><small>온이</small>자료실에서 찾아왔어요. 가져가실 것을 골라 주세요.</div></div><div class="tc-mt">${mats(m).map((x,i)=>`<button data-tc="c1:${i}" aria-pressed="${!!k.c[i]}"><i>${k.c[i]?'✓':''}</i><span><b>${esc(x[0])}</b><small>${esc(x[1])}</small>${x[2]&&k.c[i]?`<em>“${esc(x[2].say)}”</em>`:''}</span></button>`).join('')}</div>${m.x.length?`<p class="tc-nx"><b>자료실에 아직 없어요</b>${m.x.map(esc).join(', ')}</p>`:''}`;f+=`<button class="go" data-tc="n">지점장님께 배우기 ›</button>`}
 else if(S===2){h=`<h3>지점장님과 1:1</h3><div class="tc-tk"><div>${av('me')}<div class="tc-bu"><small>지점장님의 가르침</small>${l.say}</div></div></div><h3>예를 들면</h3><div class="tc-tk">${l.talk.map(x=>ln(x)).join('')}</div><details class="tc-no"><summary>이렇게는 하지 않아요</summary>${l.no}</details>`;f+=`<button class="go" data-tc="n">미리 해 보기 ›</button>`}
 else if(S===3){h=play(l);f+=playF(l,'준비 한 장 만들기')}
 else{const z=sheet();h=`<div class="tc-sh"><h3>이번 만남 준비 한 장</h3><p class="tc-hint">${esc(m.t)}</p><label for="tcw">내가 드릴 첫마디</label><textarea id="tcw" placeholder="내가 편하게 할 수 있는 말로 적어 보세요.">${esc(k.w)}</textarea><h4>여쭤볼 것</h4><ul>${z.ask.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>챙길 자료</h4>${z.z.length?`<ul>${z.z.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p>아직 고르지 않으셨어요. ‘자료’에서 골라 주세요.</p>'}<h4>하지 않을 말</h4><p>${z.no}</p></div><p class="tc-hint">고객님 이름이나 병력은 적지 마세요. 적은 말은 이 기기에만 남습니다.</p>${note?`<p role="status"><b>${note}</b></p>`:''}`;f+=`<button data-tc="z">한 장 복사</button><button class="go" data-tc="e">준비 마치기</button>`}
 return `<div class="tcl"><div class="tc-kd"><div class="tc-tp"><button data-tc="h">‹ 강의실</button><h2>${m.t}</h2></div><ol class="tc-st">${MS.map((s,i)=>`<li class="${i===S?'on':i<S?'ok':''}"${i===S?' aria-current="step"':''}>${s}</li>`).join('')}</ol></div><section class="tc-kd tc-pg">${h}<div class="tc-ft">${f}</div></section></div>`};
const page=()=>{load();return M!=null?meet():L==null?home():lesson()};let root=null;const draw=()=>{root=document.querySelector('#tcr');if(root)root.innerHTML=page()};
const act=a=>{root=document.querySelector('#tcr');if(!root)return;const [k,v]=a.split(':');note='';const t=root.querySelector('textarea');if(M!=null){if(t){mk().w=t.value;keep()}if(k==='c1'){const c=mk().c;c[v]=c[v]?0:1;keep();draw();return root.querySelector(`[data-tc="c1:${v}"]`)?.focus({preventScroll:true})}if(k==='z'){const z=sheet(),g=`[이번 만남 준비 한 장] ${z.m.t}\n\n첫마디: ${z.w||'(아직 안 적음)'}\n\n여쭤볼 것\n${z.ask.map(x=>'- '+x).join('\n')}\n\n챙길 자료\n${z.z.map(x=>'- '+x).join('\n')||'- (아직 안 고름)'}`;const e=x=>{note=x;draw()};(navigator.clipboard?.writeText(g)||Promise.reject()).then(()=>e('복사했어요. 지점장님께 여쭐 때는 TALK에 붙여 보내세요.'),()=>e('복사하지 못했어요. 화면을 보고 옮겨 적어 주세요.'));return}if(k==='e'){const w=mk();if(!w.w.trim()){note='첫마디를 한 줄만 적어 주세요.';return draw()}w.d=1;sv.lm=M;keep();M=null;L=null;draw();return root.scrollIntoView?.({block:'start'})}}
 if(t&&L!=null){sv[L]={...sv[L],m:t.value};keep()}
 if(k==='k'){bk=!bk;draw();return}if(k==='y'){const g=`[강의실 ${L+1}과. ${LESSON[L].t}]\n${sv[L].m}\n지점장님, 이렇게 말해도 괜찮을까요?`;const end=x=>{note=x;draw()};(navigator.clipboard?.writeText(g)||Promise.reject()).then(()=>end('복사했어요. TALK에 붙여 보내세요.'),()=>end('복사하지 못했어요. 적은 말을 길게 눌러 복사해 주세요.'));return}bk=0;
 if(k==='m'){M=+v;L=null;S=0;P=[]}else if(k==='l'){L=+v;S=0;P=[]}else if(k==='h'){L=null;M=null}else if(k==='b'){if(S)S--;else{L=null;M=null}}else if(k==='n'){S++;if(S===3)P=[]}
 else if(k==='p')P.push({i:+v});else if(k==='r')P.pop();else if(k==='c')P[P.length-1].go=1;
 else if(k==='d'){if(!t.value.trim()){note='한 줄이라도 적으시면 마칠 수 있어요.'}else{sv[L]={m:t.value,d:1};sv.last=L;if(keep())S=5;else note='이 기기에 저장하지 못했어요. 적은 말을 따로 옮겨 두세요.'}}
 draw();if(k!=='p'&&k!=='c'&&k!=='r')root.scrollIntoView?.({block:'start'});else root.querySelector(k==='p'?'.tc-fb':'.tc-op,.tc-fb')?.scrollIntoView({block:'nearest'})};
document.addEventListener('click',e=>{const b=e.target.closest?.('#tcr [data-tc]');if(b&&!b.disabled){e.preventDefault();e.stopPropagation();act(b.dataset.tc)}},true);
/* 적던 말은 다른 곳을 눌러 나가도 남는다 */
document.addEventListener('input',e=>{if(!e.target.matches?.('#tcr textarea'))return;if(M!=null)mk().w=e.target.value;else if(L!=null)sv[L]={...sv[L],m:e.target.value};keep()},true);
/* page: 자료실에 끼울 글. open: 책 제목에 맞는 수업부터, 없으면 첫 화면. of: 그 책으로 하는 수업이 있는지 */
const of=t=>LESSON.findIndex(l=>l.b.t===t);
window.IECLASS=Object.freeze({page,of,open(t){load();const i=of(t);M=null;L=i<0?null:i;S=0;P=[];note='';bk=0}})})();
