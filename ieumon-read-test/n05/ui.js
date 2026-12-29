(()=>{'use strict';
const $=s=>document.querySelector(s),B=N05BOOK,{esc}=B,KEY='ieumon:n05-v1',LIST=N05DATA.list(),MM=794;
const DEF={vol:1,theme:'bold',cover:'',items:B.ITEMS.map(x=>x[0]).filter(k=>k!=='memo'),items2:B.ITEMS2.map(x=>x[0])};
let S={...DEF};try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');if([1,2,3].includes(v.vol))S.vol=v.vol;if(B.THEMES[v.theme])S.theme=v.theme;if(B.THEMES[v.cover])S.cover=v.cover;for(const [k,l] of [['items',B.ITEMS],['items2',B.ITEMS2]])if(Array.isArray(v[k]))S[k]=l.map(x=>x[0]).filter(x=>v[k].includes(x))}catch{}
let c=LIST[0],files={},state={},sets=[],busy=false,z=0,flat=[];
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const say=(t,bad)=>{$('#msg').textContent=t;$('#msg').className=bad?'bad':''};
const opt=vol=>({vol,theme:S.theme,cover:S.cover||S.theme,items:new Set(vol===2?S.items2:S.items),memo:$('#memo').value,advisor:{name:$('#an').value.trim(),phone:$('#ap').value.trim()},certs:Object.fromEntries(c.policies.map(p=>[p.id,files[p.id]?'attached':cst(p)]))});
const put=(box,pg)=>{pg.style.transform=`scale(${box.clientWidth/MM})`};
const fit=()=>{for(const b of document.querySelectorAll('.th,.mini'))if(b.clientWidth)put(b,b.firstElementChild)};
const H=N05HOW,cst=p=>state[p.id]||(p.cert==='unknown'?H.find(p.insurer)?.st:'')||p.cert;
const has=k=>k==='change'?!!c.before:k==='how2'?c.policies.some(p=>!files[p.id]&&H.find(p.insurer)):true;
function build(){const {e,w}=B.check(c);sets=[];$('#stage').textContent='';let bad=[...e];
 if(!e.length)for(const vol of S.vol===3?[1,2]:[S.vol]){const o=opt(vol),pages=B.build($('#stage'),c,o);bad.push(...B.verify(pages,c,o));const f=vol===2?c.policies.filter(p=>files[p.id]).map(p=>({p,...files[p.id]})):[];
  if(vol===2){let n=pages.length+1;for(const x of f){for(const pg of pages){const t=[...pg.querySelectorAll('[data-cert]')].find(t=>t.dataset.cert===x.p.id);if(t)t.textContent=n}x.at=n;n+=x.pages}}
  sets.push({vol,name:vol===2?'2권 증권 책자':'1권 보험수첩',pages:pages.map(p=>p.cloneNode(true)),files:f})}
 $('#stage').textContent='';sets.bad=bad;
 $('#chk').innerHTML=(bad.length?`<div class="bad">출력을 막았어요.${bad.map(x=>`<br>${esc(x)}`).join('')}</div>`:'<p class="ok">자료 확인을 마쳤어요.</p>')+w.map(x=>`<p>${esc(x)}</p>`).join('');
 paint()}
function paint(){const box=$('#pages');box.textContent='';flat=[];const total=sets.reduce((a,s)=>a+s.pages.length+s.files.reduce((x,f)=>x+f.pages,0),0),ok=!sets.bad.length&&total>0;
 for(const s of ok?sets:[]){if(sets.length>1){const h=document.createElement('h3');h.textContent=s.name;box.append(h)}s.pages.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='th';b.dataset.i=flat.length;b.setAttribute('aria-label',s.name+' '+(i+1)+'쪽 크게 보기');flat.push({s,i,p});b.append(p.cloneNode(true));box.append(b)});for(const f of s.files)box.insertAdjacentHTML('beforeend',`<div class="orig"><div><b>${esc(f.p.insurer)}</b><br>원본 PDF ${f.pages}쪽<br>${f.at}쪽부터</div></div>`)}
 $('#cnt').textContent=ok?`모두 ${total}쪽`:sets.bad.length?'출력할 수 없어요':'담을 내용을 골라 주세요';for(const b of [$('#print'),$('#save')])b.disabled=!ok||busy;fit();
 const cnt=k=>sets.reduce((a,s)=>a+s.pages.filter(p=>p.dataset.k===k).length,0);
 const row=([k,n],l)=>`<li><label><input type="checkbox" data-k="${k}" data-l="${l}"${S[l].includes(k)&&has(k)?' checked':''}${has(k)?'':' disabled'}>${n}</label><span>${!has(k)?k==='how2'?'안내할 보험사 없음':'비교할 이전 자료 없음':cnt(k)?cnt(k)+'쪽':''}</span><button type="button" data-see="${k}" data-l="${l}" aria-label="${n} 크게 보기"${has(k)?'':' disabled'}>🔍</button></li>`;
 const a=document.activeElement?.dataset?.k;$('#items').innerHTML=(S.vol!==2?(S.vol===3?'<li class="cap">1권 보험수첩</li>':'')+B.ITEMS.map(x=>row(x,'items')).join(''):'')+(S.vol!==1?(S.vol===3?'<li class="cap">2권 증권 책자</li>':'')+B.ITEMS2.map(x=>row(x,'items2')).join(''):'');if(a)$(`#items [data-k="${a}"]`)?.focus();
 for(const b of $('#vol').children)b.setAttribute('aria-pressed',+b.dataset.v===S.vol);for(const b of $('#theme').children)b.setAttribute('aria-pressed',b.dataset.t===S.theme);$('#cover').value=S.cover;$('#certs').hidden=S.vol===1}
function certs(){$('#cl').innerHTML=c.policies.map((p,i)=>{const f=files[p.id];return `<li><div class="n">${i+1}. ${esc(p.insurer)}<br>${esc(p.product)}</div>${f?`<div class="got">${esc(f.name)} · ${f.pages}쪽</div><button type="button" data-drop="${esc(p.id)}">원본 빼기</button>`:`<div class="f"><select data-st="${esc(p.id)}" aria-label="${esc(p.insurer)} 증권 상태">${Object.entries(B.CERT).filter(([k])=>k!=='attached').map(([k,n])=>`<option value="${k}"${cst(p)===k?' selected':''}>${n}${k==='advisor_available'?' (동의·권한 확인함)':''}</option>`).join('')}</select><label class="pick">원본 PDF 넣기<input type="file" accept="application/pdf,.pdf" data-up="${esc(p.id)}"></label></div>${H.find(p.insurer)?`<button type="button" data-how="${esc(H.find(p.insurer).name)}">${esc(H.find(p.insurer).name)} 증권 받는 방법</button>`:''}`}</li>`}).join('')}
/* 보험사별 증권 받는 방법(N09). 글만 복사하고 보내지는 않는다 */
function how(name,go){const r=H.list.find(x=>x.name===name),b=$('#hx');$('#hc').value=r?r.name:'';b.innerHTML=!r?'<p class="hint">보험사를 고르면 고객님이 증권을 받는 길을 보여 드려요.</p>':`<p class="tel"><b>${esc(r.tel)}</b> ${esc(r.hours||'상담 시간은 전화로 확인')}</p>${r.ways.length?`<dl>${r.ways.map(([a,t])=>`<dt>${esc(a)}</dt><dd>${esc(t)}</dd>`).join('')}</dl>`:'<p>고객센터에 전화해 보험증권 재발급을 신청해야 해요.</p>'}${r.notes.length?`<ul>${r.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}<p class="sure s${r.sure}">${H.SURE[r.sure]} (${H.SEEN})</p><div class="acts"><button type="button" data-copy>고객 안내문 복사</button><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">공식 누리집</a></div><p id="cpm" role="status"></p>`;if(go)$('#how').scrollIntoView({block:'start'})}
async function copy(){const r=H.list.find(x=>x.name===$('#hc').value);if(!r)return;const t=H.text(r);let ok=true;try{await navigator.clipboard.writeText(t)}catch{ok=false}
 if(!ok){let a=$('#hx textarea');if(!a){a=document.createElement('textarea');a.rows=8;a.readOnly=true;a.setAttribute('aria-label','고객 안내문');$('#cpm').after(a)}a.value=t;a.select()}$('#cpm').textContent=ok?'복사했어요. 카카오톡이나 문자에 붙여 넣으세요. 아직 보내지 않았어요.':'자동으로 복사하지 못했어요. 아래 글을 길게 눌러 복사해 주세요.'}
/* 디자인 고르기: 그림이 아니라 실제 첫 내용 쪽을 줄여서 보여 준다 */
function minis(){const one=LIST.find(x=>x.id==='V1');$('#theme').innerHTML=Object.entries(B.THEMES).map(([k,n])=>`<button type="button" data-t="${k}"><span class="mini"></span>${n}</button>`).join('');for(const b of $('#theme').children){const p=B.build($('#stage'),one,{vol:1,theme:b.dataset.t,cover:b.dataset.t,items:new Set(['topics']),certs:{}});b.firstElementChild.append(p[0].cloneNode(true))}$('#stage').textContent='';$('#cover').innerHTML='<option value="">디자인과 같게</option>'+Object.entries(B.THEMES).map(([k,n])=>`<option value="${k}">${n} 표지</option>`).join('')}
const zoom=i=>{z=Math.max(0,Math.min(flat.length-1,i));const f=flat[z];if(!f)return;if(!$('#zoom').open)$('#zoom').showModal();$('#zt').textContent=`${f.s.name} ${f.i+1}쪽`;const d=document.createElement('div'),pg=f.p.cloneNode(true),w=Math.min($('#zp').clientWidth-24,MM);d.style.width=w+'px';d.style.height=w*297/210+'px';pg.style.transform=`scale(${w/MM})`;d.append(pg);$('#zp').replaceChildren(d);$('#zp').scrollTop=0;$('[data-z="-1"]').disabled=!z;$('[data-z="1"]').disabled=z===flat.length-1};
$('#zp').onclick=e=>{const d=e.target.closest('#zp>div');if(!d)return;const w=d.offsetWidth>$('#zp').clientWidth?Math.min($('#zp').clientWidth-24,MM):Math.max(MM,$('#zp').clientWidth*1.6);d.style.width=w+'px';d.style.height=w*297/210+'px';d.firstElementChild.style.transform=`scale(${w/MM})`};
const pick=x=>{c=x;files={};state={};$('#who').value=x.id;certs();build();say('')};
let t=0;const later=()=>{clearTimeout(t);t=setTimeout(build,350)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset;
 if('copy' in d)copy();else if(d.how)how(d.how,true);else if(d.v){S.vol=+d.v;keep();build()}else if(d.t){S.theme=d.t;keep();build()}else if(d.p){const f=(l,k)=>S[k]=d.p==='none'?[]:l.map(x=>x[0]).filter(x=>d.p==='all'?x!=='memo'||$('#memo').value.trim():k==='items2'||B.EASY.includes(x));if(S.vol!==2)f(B.ITEMS,'items');if(S.vol!==1)f(B.ITEMS2,'items2');keep();build()}
 else if(d.see){if(sets.bad.length)return say('자료가 맞지 않아 볼 수 없어요.',true);if(!S[d.l].includes(d.see)){S[d.l].push(d.see);keep();build();say('이 내용을 담고 보여 드려요.')}zoom(flat.findIndex(f=>f.p.dataset.k===d.see))}
 else if(d.i)zoom(+d.i);else if(d.z)+d.z?zoom(z+ +d.z):$('#zoom').close();else if(d.drop){delete files[d.drop];certs();build()}});
document.addEventListener('change',async e=>{const d=e.target.dataset;if(e.target.id==='who')pick(LIST.find(x=>x.id===e.target.value));else if(e.target.id==='hc')how(e.target.value);else if(e.target.id==='cover'){S.cover=e.target.value;keep();build()}
 else if(d.k){const s=new Set(S[d.l]);e.target.checked?s.add(d.k):s.delete(d.k);S[d.l]=(d.l==='items'?B.ITEMS:B.ITEMS2).map(x=>x[0]).filter(k=>s.has(k));keep();build()}
 else if(d.st){state[d.st]=e.target.value;build()}
 else if(d.up){const f=e.target.files[0],who=c.id;if(!f)return;try{const r=await N05PDF.read(f);if(c.id!==who)return;const dup=Object.keys(files).find(k=>files[k].hash===r.hash);if(dup)throw Error(`${c.policies.findIndex(p=>p.id===dup)+1}번 보험에 넣은 파일과 같은 파일이에요.`);files[d.up]=r;certs();build();say(`원본 ${r.pages}쪽을 넣었어요. 이 보험의 증권이 맞는지 눈으로 확인해 주세요.`)}catch(x){e.target.value='';say(x.message,true)}}});
for(const i of ['#memo','#an','#ap'])$(i).addEventListener('input',()=>{if(i==='#memo'&&$('#memo').value.trim()&&!S.items.includes('memo'))S.items=B.ITEMS.map(x=>x[0]).filter(k=>k==='memo'||S.items.includes(k));later()});
$('#zoom').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')zoom(z-1);if(e.key==='ArrowRight')zoom(z+1)});
const stamp=()=>c.name.replace(/\s+/g,'')+'_'+c.date.replaceAll('.','');
async function save(){busy=true;$('#save').disabled=$('#print').disabled=true;let done=[];try{for(const s of sets){const r=await N05PDF.make([s],s.name+' '+c.name,(i,n)=>say(`${s.name} 만드는 중 (${i}/${n}쪽)`)),u=URL.createObjectURL(new Blob([r.bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=u;a.download=(s.vol===2?'2권_증권책자_':'1권_보험수첩_')+stamp()+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);done.push(`${s.name} ${r.pages}쪽`)}say('PDF를 저장했어요. '+done.join(', '));tell({done:'save',say:'PDF를 저장했어요'})}catch(e){say(e.message,true)}finally{busy=false;paint()}}
$('#save').onclick=save;
$('#print').onclick=async()=>{if(sets.some(s=>s.files.length))return say('증권 원본이 들어 있어요. PDF 저장을 누른 뒤 그 파일을 인쇄해 주세요.',true);$('#out').replaceChildren(...sets.flatMap(s=>s.pages.map(p=>p.cloneNode(true))));await Promise.all([...$('#out').querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));print()};
addEventListener('afterprint',()=>$('#out').textContent='');new ResizeObserver(fit).observe($('#pages'));new ResizeObserver(fit).observe($('#theme'));
/* 이음온 방 안에서 열렸을 때: 온이에게 한 말을 화면 조작으로 옮긴다. 고객에게 보내는 일은 하지 않는다 */
const IN=new URLSearchParams(location.search).has('in')&&parent!==window,tell=v=>{if(IN)parent.postMessage({type:'room',...v},location.origin)};
if(IN)document.body.classList.add('embed');
function ask(q){if(/동의서/.test(q)){N05CONSENT.open();tell({done:'ask'});return}
 if(/증권/.test(q)&&/받|발급|떼|신청/.test(q)&&!/만들|책|수첩/.test(q)){const r=H.find(q),h=r?[]:H.half(q);how(r?.name||'',true);say(r?`${r.name} 증권 받는 방법이에요.`:h.length?`${h.map(x=>x.name).join(', ')} 가운데 어디인지 골라 주세요.`:'보험사를 골라 주세요.');tell({done:'ask'});return}
 let did=[];const v=/두\s*권|1\s*권.*2\s*권|수첩.*증권/.test(q)?3:/2\s*권|증권\s*(책|모음)/.test(q)?2:/1\s*권|보험\s*수첩/.test(q)?1:0;if(v){S.vol=v;did.push(['','1권 보험수첩','2권 증권 책자','두 권 모두'][v])}
 const th=/자연|풍경/.test(q)?'nature':/표\s*(중심|로|형)/.test(q)?'table':/그림/.test(q)?'picture':/직관|기본\s*디자인/.test(q)?'bold':'';if(th){S.theme=th;did.push(B.THEMES[th])}
 if(/간편|간단|얇게|짧게/.test(q)){S.items=B.ITEMS.map(x=>x[0]).filter(k=>B.EASY.includes(k));did.push('간편하게')}else if(/전부|모두\s*담|전체/.test(q)){S.items=[...DEF.items];did.push('모두 담기')}
 keep();build();say(did.length?`${c.name}님 책을 ${did.join(', ')}로 맞췄어요. 확인하고 PDF 저장을 눌러 주세요.`:'고객과 디자인을 고르고 PDF 저장을 눌러 주세요.');tell({done:'ask'})}
addEventListener('message',e=>{if(IN&&e.origin===location.origin&&e.source===parent&&e.data?.type==='room-ask')ready.then(()=>ask(String(e.data.text||'').slice(0,240)))});
$('#hc').innerHTML='<option value="">보험사 고르기</option>'+['손해보험','생명보험'].map((g,i)=>`<optgroup label="${g}">${H.list.slice(i*13,i?30:13).map(r=>`<option>${esc(r.name)}</option>`).join('')}</optgroup>`).join('');how('');
$('#who').innerHTML=LIST.map(x=>`<option value="${esc(x.id)}">${esc(x.name)} (${esc(x.note)})</option>`).join('');
/* 글꼴이 와야 줄 수와 쪽 수가 맞는다 */
const ready=Promise.all([document.fonts.load('400 16px B','가'),document.fonts.load('800 16px B','가')]).catch(()=>{}).then(()=>{minis();pick(c);tell({ready:true})});
})();
