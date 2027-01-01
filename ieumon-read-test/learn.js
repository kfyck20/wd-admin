/* 온이 학습함: 온이가 모르는 질문을 담아 두고, 답을 적어 시험해 보고, 지점장님이 승인한 답만 다음부터 말한다.
   마이온 온이의 집 56개 기능 가운데 8~14번의 순서(담기, 중복 거르기, 함께 검토, 시험, 승인, 다시 쓰기)를 따른다.
   이 브라우저에 두고, 로그인하셨으면 이음온 기록에도 저장한다(pen.js KQ). 외부 AI를 쓰지 않는다. 고객님 이름과 번호가 있으면 담지 않는다. 지우지 않고 빼 둔다. */
const LEARN=({$,esc,C,win,copy,toast,shut})=>{
const KEY='learn',KEEP=HUB.t.KEEP,OLD=90,MAX=300;
const pad=n=>String(n).padStart(2,'0'),day=()=>{const d=new Date;return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`},kd=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?`${m[1]}년 ${+m[2]}월 ${+m[3]}일`:''},age=s=>Math.floor((new Date(day()+'T12:00')-new Date(s+'T12:00'))/864e5);
const all=(kk=KEY)=>{const a=KEEP.get(kk);return Array.isArray(a)?a.filter(x=>x&&x.id&&typeof x.q==='string'):[]};
/* 띄어쓰기, 문장부호, 끝맺음 말만 다르면 같은 질문이다. 뜻을 짐작해 넓히지 않는다 */
const key=t=>String(t||'').toLowerCase().replace(/^\s*(온이야|온이)[,\s]+/,'').replace(/[\s?!.,~"'“”‘’·]/g,'').replace(/(좀)?(알려|가르쳐|말해|설명해)(줘요?|주세요|줄래요?)$/,'').replace(/(이에요|예요|에요|인가요|이야|야|요)$/,'');
const alts=x=>String(x.also||'').split(/[,\n]/).map(s=>s.trim()).filter(Boolean),keys=x=>[x.q,...alts(x)].map(key).filter(Boolean);
const same=(a,k,id)=>a.find(x=>x.id!==id&&x.st!=='off'&&keys(x).includes(k));
/* 고객님 이름과 번호 막기. 이름은 불러온 고객 목록과 "○○님" 모양으로 본다 */
const WHO=/(고객|대표|지점장|총무|매니저|설계사|팀장|실장|과장|부장|원장|선생|의사|담당자|상담사|상담원|직원|부모|어머|아버|할머|할아버|배우자|수익자|사장|회장|소장|국장|점장|회원|가입자|환자|남편|아내|이용자|계약자|피보험자|가족|자녀|손|주인|기사|교수|변호사|세무사|손해사정사)님/g;
const bad=(...t)=>{const s=t.join('\n'),n=Object.keys(C).map(k=>C[k]?.n).find(n=>n&&n.length>1&&s.includes(n));if(n||/[가-힣]{2,4}\s?님/.test(s.replace(WHO,' ')))return '고객님 이름은 담지 않습니다. 이름을 빼고 누구에게나 맞는 질문과 답으로 적어 주세요.';if(NOFULL.clean(s)!==s||/\*{4,}/.test(s)||/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}|\d{6}[-\s]?[1-8]\d{6}/.test(s))return '전화번호, 주민번호, 계좌번호 같은 번호는 담지 않습니다. 번호를 빼 주세요.';return ''};
/* 저장한 뒤 다시 읽어 확인한다. 다른 창에서 먼저 바꿨으면 덮어쓰지 않는다 */
const put=(x,v,kk=KEY)=>{const a=all(kk),i=a.findIndex(y=>y.id===x.id);if(i>=0&&a[i].v!==v)return '다른 창에서 먼저 바뀌었습니다. 닫았다가 다시 열어 주세요.';if(i<0&&a.length>=MAX)return `${MAX}개까지 담습니다.`;const n={...x,v:(v||0)+1};if(i>=0)a[i]=n;else a.unshift(n);KEEP.set(kk,a);const r=all(kk).find(y=>y.id===x.id);if(!r||r.v!==n.v||r.a!==n.a||r.q!==n.q||r.st!==n.st)return '저장하지 못했습니다. 브라우저의 저장 공간을 확인해 주세요.';Object.assign(x,n);return ''};
const get=id=>all().find(x=>x.id===id);
let asked='',T=null;
const add=q=>{const e=q?bad(q):'질문을 적어 주세요.';if(e)return {e};const a=all(),k=key(q);if(k.length<2)return {e:'질문을 조금 더 길게 적어 주세요.'};const o=same(a,k);if(o){o.n=(o.n||1)+1;const e=put(o,o.v);return e?{e}:{x:o,dup:1}}const x={id:'q'+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),q,a:'',src:'',also:'',st:'wait',n:1,on:day(),ok:''},r=put(x,0);return r?{e:r}:{x}};
/* 온이의 답에 붙는 것 */
const say1=x=>`<div class="ans"><p class="aw lrna">${esc(x.a)}</p><p class="fr">${x.ok?'지점장님이 확인하신 답입니다. '+kd(x.ok):'아직 승인 전입니다.'}${x.src?`<br>근거: ${esc(x.src)}`:''}</p>${x.ok&&age(x.ok)>=OLD?`<p class="ck"><small>다시 확인할 때</small>확인하신 지 ${age(x.ok)}일이 지났습니다. 바뀐 내용이 없는지 봐 주세요.</p>`:''}</div>`;
const hit=q=>{const k=key(q),x=k&&all().find(x=>x.st==='on'&&x.a&&keys(x).includes(k));return x?say1(x)+`<div class="ac"><button data-a="lrno:${x.id}">답 고치기</button></div>`:''};
const btn=(q,soft)=>{asked=q;return soft?'<p class="lrnb"><button class="tx" data-a="lrnq">찾던 답이 아니면 학습함에 담기</button></p>':'<button class="go" data-a="lrnq">학습함에 담기</button> '+(HUB.more?.btn(q)||'')};
const err=t=>{const e=$('#lrne');if(e)e.textContent=t};
const N={wait:'답을 기다림',on:'온이가 말함',off:'빼 둠'},stat=x=>(x.st==='wait'&&x.a?'승인 전':N[x.st])+(x.st==='wait'&&x.rv?' · 검토 부탁함 '+kd(x.rv).replace(/^\d+년 /,''):'');
const list=(t='wait')=>{const a=all(),c=k=>a.filter(x=>x.st===k).length,r=a.filter(x=>x.st===t);win('온이 학습함','모르는 질문을 담고, 승인하신 답만 온이가 말합니다',`<div class="ch cw">${[['wait','기다리는 질문'],['on','온이가 말하는 답'],...(c('off')?[['off','빼 둔 질문']]:[])].map(([k,n])=>`<button data-a="lrn:${k}" aria-pressed="${k===t}">${n} ${c(k)}</button>`).join('')}${HUB.more?`<button data-a="wrd">내 말 ${HUB.more.words()}</button>`:''}</div>
 ${r.map(x=>`<button class="brr" data-a="lrno:${x.id}"><small>${stat(x)}${x.n>1?` · ${x.n}번 물으심`:''}${x.st==='on'&&age(x.ok)>=OLD?' · 다시 확인할 때':''}</small><p>${esc(x.q)}</p></button>`).join('')||`<p class="aw">${t==='wait'?'기다리는 질문이 없습니다.':t==='on'?'아직 승인하신 답이 없습니다.':'빼 둔 질문이 없습니다.'}</p>`}
 <div class="ac">${t==='wait'&&r.length?'<button data-a="lrnc">질문 모아 복사</button>':''}<button class="go" data-a="lrnn">질문 직접 담기</button></div><p class="mt">${window.IELINK&&!window.IELINK.qa?'로그인하신 계정에 저장되어 다른 기기에서도 보입니다.':'이 브라우저에만 저장됩니다. 다른 기기에서는 보이지 않습니다.'} 고객님 이름과 사연은 적지 않습니다.</p>`)};
const added=r=>win(r.dup?'이미 있는 질문입니다':'학습함에 담았습니다',stat(r.x),`<p class="aw">${esc(r.x.q)}</p><p class="mt">${r.dup?`${r.x.n}번째 물으셨습니다. 새로 만들지 않고 그 질문에 표시했습니다.`:'답을 적고 승인하시면 다음부터 온이가 말합니다.'}</p><div class="ac"><button data-a="shut">나중에</button><button class="go" data-a="lrno:${r.x.id}">${r.x.a?'답 보기':'지금 답 적기'}</button></div>`);
const form=(q,e='')=>{win('질문 담기','온이에게 가르칠 질문',`<label for="lrnt">질문</label><textarea id="lrnt" rows="3" maxlength="120">${esc(q)}</textarea><p class="mt">고객님 이름과 사연 없이, 누구에게나 맞는 질문으로 적어 주세요.</p><p class="er lrnf" id="lrne" role="alert">${esc(e)}</p><div class="ac"><button data-a="lrn:">학습함</button><button class="go" data-a="lrns">담기</button></div>`)};
const edit=(x,e='')=>{T={...x};win('답 적기',stat(x),`<label for="lrn_q">질문</label><textarea id="lrn_q" rows="2" maxlength="120">${esc(x.q)}</textarea>
 <label for="lrn_a">온이가 할 답</label><textarea id="lrn_a" rows="5" maxlength="800">${esc(x.a)}</textarea>
 <label for="lrn_s">어디에서 확인하셨습니까?</label><input id="lrn_s" maxlength="200" placeholder="예: 보험사 고객센터, 약관 제12조" value="${esc(x.src)}">
 <label for="lrn_l">이렇게 물어도 같은 답 (쉼표로 나누기)</label><input id="lrn_l" maxlength="300" value="${esc(x.also)}">
 ${x.st==='on'?'<p class="mt">고치시면 다시 승인하실 때까지 온이가 이 답을 말하지 않습니다.</p>':''}<p class="er lrnf" id="lrne" role="alert">${esc(e)}</p>
 <div class="ac"><button data-a="lrnx">${x.st==='off'?'다시 넣기':'빼 두기'}</button>${x.st==='on'?'<button data-a="lrnu">승인 취소</button>':''}${x.st==='wait'?'<button data-a="lrnr">협업방에 검토 부탁할 글</button>':''}<button data-a="lrnk">저장</button><button class="go" data-a="lrnp">시험해 보기</button></div>`)};
const read=()=>{const v=i=>($('#'+i)?.value||'').trim();return {q:v('lrn_q').replace(/\s+/g,' '),a:v('lrn_a'),src:v('lrn_s'),also:v('lrn_l')}};
/* 적으신 것을 살피고 저장한다. 내용이 바뀌면 승인은 풀린다 */
const keep=need=>{if(!T)return null;const f=read(),e=!f.q||key(f.q).length<2?'질문을 적어 주세요.':bad(f.q,f.a,f.src,f.also)||(need&&!f.a?'온이가 할 답을 적어 주세요.':need&&!f.src?'어디에서 확인하셨는지 적어 주세요.':'');if(e){err(e);return null}
 const a=all(),d=keys(f).map(k=>same(a,k,T.id)).find(Boolean);if(d){err(`같은 질문이 이미 있습니다: ${d.q}`);return null}
 const ch=['q','a','src','also'].some(k=>f[k]!==T[k]),x={...T,...f};if(ch&&x.st==='on'){x.st='wait';x.ok=''}if(ch)x.rv='';if(ch){const r=put(x,T.v);if(r){err(r);return null}}T={...x};return x};
const view=x=>{win('시험해 보기','온이가 이렇게 답합니다',`${[x.q,...alts(x)].map(q=>`<p class="ie6-oni-asked">${esc(q)}</p>`).join('')}${say1({...x,ok:''})}<p class="er lrnf" id="lrne" role="alert"></p><div class="ac"><button data-a="lrno:${x.id}">고치기</button>${x.st==='on'?'<button class="go" data-a="lrn:on">확인</button>':`<button class="go" data-a="lrny:${x.id}.${x.v}">이 답으로 승인</button>`}</div>${x.st==='on'?'':'<p class="mt">승인하시면 이 브라우저의 온이가 다음부터 이 답을 말합니다.</p>'}`)};
return {all,put,bad,day,hit,btn,say:q=>{if(!/학습함|학습할\s*질문|(모르는|못\s*찾은)\s*질문/.test(q)||/(적어|기록|메모)/.test(q))return false;list(/승인|말하는/.test(q)?'on':'wait');return true},count:()=>all().filter(x=>x.st==='wait').length,X:{
 lrn(t){list(N[t]?t:'wait')},lrnn(){form('')},
 lrnq(){const q=NOFULL.clean(asked).replace(/^\s*(온이야|온이)[,\s]+/,'').trim(),r=add(q);r.e?form(q,r.e):added(r)},
 lrns(){const r=add(($('#lrnt')?.value||'').replace(/\s+/g,' ').trim());r.e?err(r.e):added(r)},
 lrno(id){const x=get(id);x?edit(x):list()},
 lrnk(){const x=keep();if(x){toast('저장했습니다.');list(x.st)}},
 /* 다른 온이나 직원에게 물어볼 글만 만든다. 보내거나 함께 보게 하지 않는다 */
 lrnr(){const x=keep();if(!x)return;x.rv=day();const e=put(x,T.v);if(e)return err(e);T={...x};copy(`온이 학습함의 답을 검토해 주세요. 아직 승인 전입니다.\n\n질문: ${x.q}\n지금 적은 답: ${x.a||'아직 없음'}\n확인한 곳: ${x.src||'아직 없음'}\n\n답이 맞는지, 근거가 되는 공식 주소와 기준일이 무엇인지 알려 주세요. 확인하지 못한 것은 확인 불가로 적어 주세요.`)},
 lrnp(){const x=keep(1);if(x)view(x)},
 /* 시험해 본 바로 그 내용만 승인된다 */
 lrny(s){const [id,v]=s.split('.'),x=get(id);if(!x||String(x.v)!==v||!x.a||!x.src)return err('시험하신 뒤에 내용이 바뀌었습니다. 다시 시험해 주세요.');x.st='on';x.ok=day();const e=put(x,x.v);if(e)return err(e);T=null;toast('다음부터 온이가 이 답을 말합니다.');list('on')},
 lrnu(){const x=T&&get(T.id);if(!x)return list();x.st='wait';x.ok='';const e=put(x,T.v);e?err(e):(toast('승인을 취소했습니다. 온이가 이 답을 말하지 않습니다.'),list('wait'))},
 lrnx(){const x=T&&get(T.id);if(!x)return list();const b=x.st==='off';if(b&&same(all(),key(x.q),x.id))return err('같은 질문이 이미 있습니다.');x.st=b?'wait':'off';x.ok='';const e=put(x,T.v);e?err(e):(toast(b?'다시 넣었습니다.':'빼 두었습니다. 지우지 않고 빼 둔 질문에 있습니다.'),list(x.st))},
 lrnc(){copy('이음온 온이가 답하지 못한 질문입니다. 질문마다 답, 확인한 곳(공식 주소), 기준일을 적어 주세요. 확인하지 못한 것은 확인 불가로 적어 주세요.\n\n'+all().filter(x=>x.st==='wait').map((x,i)=>`${i+1}. ${x.q}`).join('\n'))}}}};
