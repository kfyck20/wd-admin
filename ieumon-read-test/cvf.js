/* 고객 고르기(N01)와 드라이브의 최신 보장분석 찾기(N02·F09·F10).
   찾기와 읽기만 한다. 등록은 원래 있던 '보장분석 일괄등록' 창에 파일을 건네고, 저장은 거기서 대표님이 누르신 뒤에만 된다. */
(()=>{'use strict';
const flat=s=>String(s??'').normalize('NFC').replace(/\s+/g,''),CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',cho=s=>[...flat(s)].map(c=>{const k=c.charCodeAt(0)-44032;return k>=0&&k<11172?CHO[k/588|0]:c}).join('');
/* ---- 파일 이름 읽기. 이름이 딱 맞는 것만 고르고, 날짜가 없으면 짐작하지 않는다 ---- */
const dayOf=(n,today)=>{for(const m of flat(n).matchAll(/(?<!\d)(20\d\d)[.\-_년]?(\d\d)[.\-_월]?(\d\d)(?!\d)/g)){const d=m[1]+'-'+m[2]+'-'+m[3],t=new Date(d+'T00:00:00Z');if(!isNaN(t)&&t.toISOString().slice(0,10)===d&&d<=today)return d}return ''};
const mine=(n,name)=>String(n).normalize('NFC').split(/[^가-힣A-Za-z]+/).some(t=>t.replace(/(고객)?님$/,'')===flat(name));
/* 같은 파일이 여러 폴더에 있으면 한 줄로 묶는다. 내용이 다르면 날짜가 같아도 따로 보인다 */
function sort(files,name,today){const m=new Map;let other=0;for(const f of files){if(!mine(f.n,name)){other++;continue}const k=f.h?f.h+'|'+f.z:'id:'+f.id,d=dayOf(f.n,today),o=m.get(k);if(o){o.same++;if(d>o.d)Object.assign(o,{...f,d,same:o.same})}else m.set(k,{...f,d,same:1})}
 const a=[...m.values()].sort((x,y)=>y.d.localeCompare(x.d)||String(y.m).localeCompare(String(x.m)));for(const x of a)x.twin=!!x.d&&a.some(y=>y!==x&&y.d===x.d);return {list:a,other}}
window.IECVF=Object.freeze({sort,dayOf,mine,cho});
const MAX=30*1024*1024,pdf=f=>f.k==='application/pdf';
/* 연습 화면의 가상 파일. 가상 고객 별하 한 분의 것뿐이고 드라이브에는 연결하지 않는다 */
const DEMO=['20261102','20261215','20261215'];
const load=()=>window.IECOVDEMO?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='cov/demo.js?v=1';s.onload=ok;s.onerror=()=>no(Error('연습 파일을 읽지 못했습니다.'));document.head.append(s)});
const demo=Object.freeze({demo:true,goo:()=>true,async cover(n){return {items:n==='별하'?DEMO.map((d,i)=>({id:'demo'+i,n:d+'_별하님_보장분석.pdf',k:'application/pdf',m:d,z:1,h:d})):[],far:0,part:false}},async driveFile(id){await load();const d=DEMO[+id.slice(4)],b=atob(window.IECOVDEMO[d]);return {name:d+'_별하님_보장분석.pdf',blob:new Blob([Uint8Array.from(b,c=>c.charCodeAt(0))],{type:'application/pdf'})}}});
window.CVF=({$,esc,C,X,EG,win,toast,job,g})=>{
const L=window.IELINK||demo,nm=k=>esc(C[k].n)+'님',kst=()=>new Date(Date.now()+324e5).toISOString().slice(0,10),kd=d=>d.replace(/-0?(\d+)-0?(\d+)$/,'년 $1월 $2일');let turn=0,cur=null;
const twin=k=>Object.keys(C).filter(x=>flat(C[x].n)===flat(C[k].n)).length;
const had=k=>{const i=String(EG.id(k)),s=new Set;for(const r of EG.db?.wd_partners_coverage_history||[])if(String(r.customer_id)===i){const d=String(r.issued||r.snapshot?.issued||'').slice(0,10);if(d)s.add(d)}return s};
const row=(f,i,old)=>`<li class="cvr${i||!f.d?'':' top'}"><div><b>${f.d?kd(f.d):'날짜 확인 필요'}</b>${!i&&f.d?'<em>가장 최신</em>':''}${f.d&&old.has(f.d)?'<em class="ok">같은 날짜의 분석이 등록되어 있음</em>':''}${f.twin?'<em class="q">같은 날짜의 다른 파일이 있음</em>':''}<small>${esc(f.n)}${f.same>1?` · 같은 파일 ${f.same}곳`:''}</small></div><div class="cvb">${f.u?`<button class="soft" data-a="cvo:${i}">원본 보기</button>`:''}${pdf(f)?`<button class="${i||!f.d?'soft':'go'}" data-a="cvg:${i}">등록 준비</button>`:''}</div></li>`;
const show=(k,body)=>win('최신 보장분석 찾기',nm(k),body);
const paint=()=>{const {k,r,at}=cur,old=had(k),a=r.list,t=twin(k),nt=a.filter(f=>f.d).length;
 show(k,`${t>1?`<p class="cvw" role="alert">같은 이름의 고객님이 ${t}분 계십니다. 파일 이름만으로는 어느 분 것인지 알 수 없으니 원본의 나이와 성별을 꼭 확인해 주세요. 등록은 막아 두었습니다.</p>`:''}
 ${a.length?`<ul class="cvl">${a.slice(0,1).map((f,i)=>row(f,i,old)).join('')}</ul>${a.length>1?`<h3>${nt>1?'이전 분석':'다른 파일'} ${a.length-1}건</h3><ul class="cvl">${a.slice(1).map((f,i)=>row(f,i+1,old)).join('')}</ul>`:''}`:`<p class="aw">보험 폴더에서 이 고객님 이름이 적힌 보장분석 파일을 찾지 못했습니다.</p>`}
 ${at.part?'<p class="cvw">일부 폴더를 확인하지 못했습니다. 목록이 다 나오지 않았을 수 있으니 다시 찾아 주세요.</p>':''}${at.far?`<p class="mt">보험 폴더 밖에 있는 파일 ${at.far}건은 보여 드리지 않았습니다.</p>`:''}
 <p class="mt">파일 이름에 ‘보장분석’과 고객님 이름이 있는 것만 찾았고, 날짜도 파일 이름에서 읽었습니다. 아직 아무것도 저장하지 않았습니다.${L.demo?' 연습 화면이라 드라이브에 연결하지 않고 가상 파일을 보여 드립니다.':''}</p><div class="ac"><button data-a="cvf:${k}">다시 찾기</button><button data-a="shut">닫기</button></div>`)};
const err=(k,e)=>show(k,`<p class="aw">${esc(e?.message||'찾지 못했습니다.')}</p><div class="ac"><button data-a="shut">닫기</button><button class="go" data-a="${e?.code==='GOO'?'cvl':'cvf'}:${k}">${e?.code==='GOO'?'구글 잇기':'다시 찾기'}</button></div>`);
async function find(k){k=String(k||'').split('.')[0];if(!C[k])return;if(!L.cover)return toast('이 화면에서는 드라이브를 찾지 않습니다.');const me=++turn;cur=null;
 if(!L.goo())return show(k,'<p class="aw">대표님 구글 드라이브를 먼저 이어 주세요.</p><p class="mt">보험 폴더를 읽기만 하고, 파일을 옮기거나 고치지 않습니다.</p><div class="ac"><button data-a="shut">닫기</button><button class="go" data-a="cvl:'+k+'">구글 잇고 찾기</button></div>');
 show(k,'<p class="aw" role="status">보험 폴더에서 찾고 있습니다.</p>');const box=$('#sheet .nbb');
 try{const at=await L.cover(C[k].n);if(me!==turn||!C[k]||!box?.isConnected||$('#sheet').hidden)return;cur={k,at,r:sort(at.items,C[k].n,kst())};job?.('cov',k).done();paint()}catch(e){if(me===turn&&C[k]&&box?.isConnected)err(k,e)}}
async function link(k){const me=++turn;try{await L.google();if(me!==turn)return;toast('구글을 이었습니다.');await find(k)}catch(e){if(me===turn&&C[k])err(k,e)}}
/* 등록 준비: 고른 파일 하나를 원래 있던 등록 창에 건넨다. 고객 이름, 나이, 성별, 작성일, 겹치는 계약은 그 창이 원문에서 다시 확인한다 */
async function give(i){const o=cur,f=o?.r.list[+i];if(!f||!pdf(f))return;const {k}=o;if(twin(k)>1)return toast('같은 이름의 고객님이 계셔서 여기서는 등록하지 않습니다. 고객님 가입보험에서 원본을 보고 등록해 주세요.');if(f.z>MAX)return toast('30MB가 넘는 파일입니다. 원본 보기로 확인해 주세요.');
 const me=++turn;show(k,'<p class="aw" role="status">파일을 읽고 있습니다. 저장하지 않습니다.</p>');
 try{const {name,blob}=await L.driveFile(f.id);if(me!==turn||!C[k])return;if(await blob.slice(0,5).text()!=='%PDF-')throw Error('PDF 파일이 아닙니다. 원본을 확인해 주세요.');
  X.eng('bulk.'+k);for(let n=0;n<200;n++){await new Promise(r=>setTimeout(r,150));if(me!==turn||!C[k]||EG.current()!=='bulk')return;const w=EG.W(),q=w?.document.querySelector('#bulk81[open] input[type=file]');if(!q||w.__ieAt!=='bulk')continue;const d=new w.DataTransfer;d.items.add(new w.File([await blob.arrayBuffer()],name,{type:'application/pdf'}));q.files=d.files;q.dispatchEvent(new w.Event('change'));return}
  toast('등록 창을 열지 못했습니다. 보장분석 일괄등록을 열어 파일을 골라 주세요.')}catch(e){if(me===turn&&C[k])err(k,e)}}
/* ---- 고객 고르기 창: 이름, 초성, 전화 끝번호로 찾고 같은 이름은 생년과 끝번호로 나눈다 ---- */
const keyOf=b=>String(b.dataset.a||'').split(/[:.]/).slice(1).find(t=>Object.hasOwn(C,t))||'';
const hit=(k,q)=>{q=flat(q);if(!q)return true;const n=flat(C[k].n),d=String(C[k].p||'').replace(/\D/g,'');return n.includes(q)||/^[ㄱ-ㅎ]+$/.test(q)&&cho(n).includes(q)||/^\d{2,}$/.test(q)&&d.endsWith(q)};
const tell=k=>{const b=g(k).birth,p=String(C[k].p||'').replace(/\D/g,'');return [b?b.slice(0,4)+'년생':'생년월일 모름',p?'전화 끝 '+p.slice(-4):'전화번호 없음'].join(', ')};
const box=()=>{const i=document.createElement('input');i.className='lv-pick';i.type='search';i.autocomplete='off';i.placeholder='이름, 초성, 전화 끝번호';i.setAttribute('aria-label','고객 찾기');return i};
const none=()=>{const p=document.createElement('p');p.className='lv-none';p.setAttribute('role','status');p.hidden=true;p.textContent='찾는 고객님이 없습니다.';return p};
function lists(root){for(const l of root.querySelectorAll('.ft,.ops,.brl')){if(l.dataset.pick||l.matches('.one'))continue;const bs=[...l.children].filter(b=>b.matches('button[data-a]')),ks=bs.map(keyOf);if(bs.length<2||bs.length!==l.children.length||ks.some(k=>!k)||new Set(ks).size!==ks.length)continue;l.dataset.pick='1';
 const cnt={};for(const k of ks)cnt[flat(C[k].n)]=(cnt[flat(C[k].n)]||0)+1;bs.forEach((b,i)=>{if(cnt[flat(C[ks[i]].n)]>1){const s=document.createElement('small');s.className='lv-who';s.textContent=tell(ks[i]);b.append(s)}});
 const i=box(),p=none();l.before(i);l.after(p);i.oninput=()=>{let n=0;bs.forEach((b,x)=>{b.hidden=!hit(ks[x],i.value);n+=!b.hidden});p.hidden=n>0};if(innerWidth>820&&bs.length>8)i.focus()}}
function selects(root){for(const s of root.querySelectorAll('select')){if(s.dataset.pick||s.options.length<9)continue;const os=[...s.options],ks=os.map(o=>o.value).filter(Boolean);if(!ks.length||ks.some(k=>!Object.hasOwn(C,k)))continue;s.dataset.pick='1';const cnt={};for(const k of ks)cnt[flat(C[k].n)]=(cnt[flat(C[k].n)]||0)+1;for(const o of os)if(o.value&&cnt[flat(C[o.value].n)]>1)o.textContent+=' ('+tell(o.value)+')';
 const i=box();i.classList.add('sel');s.before(i);i.oninput=e=>{e.stopPropagation();const v=s.value,a=os.filter(o=>!o.value||o.value===v||hit(o.value,i.value));s.replaceChildren(...a);s.value=v}}}
let due=0;const scan=()=>{due=0;for(const q of ['#sheet:not([hidden])','#win','#side']){const r=$(q);if(r){lists(r);selects(r)}}};new MutationObserver(()=>{due||=requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
const css=document.createElement('style');css.textContent='.lv-pick{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:16px;min-height:46px;margin:4px 0 10px;padding:9px 14px;border:2px solid #1f3769;border-radius:10px;background:#fff;color:#1f2a44}.lv-pick.sel{border-width:1px;margin:0 0 6px}.lv-who{display:block;font-size:14px;color:#53617a}.lv-none{padding:14px 4px;font-size:16px;color:#53617a}.ft>[hidden],.ops>[hidden]{display:none!important}.cvl{list-style:none;margin:0 0 8px;padding:0}.cvr{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid #dce1ec;border-radius:12px;padding:12px 14px;margin:0 0 8px;background:#fff}.cvr.top{border:2px solid #1f3769;background:#f7f9fd}.cvr>div:first-child{min-width:0}.cvr b{font-size:18px;color:#1f3769;margin-right:8px}.cvr em{font-style:normal;font-size:14px;font-weight:650;background:#1f3769;color:#fff;border-radius:6px;padding:2px 8px;margin-right:6px;display:inline-block}.cvr em.ok{background:#e3f1e8;color:#1d5c39}.cvr em.q{background:#fdeed3;color:#7a4a00}.cvr small{display:block;font-size:14px;color:#53617a;overflow-wrap:anywhere;margin-top:4px}.cvb{display:flex;gap:8px;flex:none}.cvb button{min-height:44px;white-space:nowrap}.cvw{background:#fdf3e0;color:#6b4300;border-radius:10px;padding:10px 14px;font-size:15px}@media(max-width:820px){.cvr{display:block}.cvb{margin-top:10px}.cvb button{flex:1}}';document.head.append(css);
/* 온이에게 하는 말: '○○님 최신 보장분석 찾아줘' */
const say=q=>{if(!/보장\s*분석/.test(q)||!/(최신|최근|마지막|드라이브|파일|찾아)/.test(q)||/(만들|작성|비교|저장|지워|삭제|보내)/.test(q))return null;const f=flat(q),a=Object.keys(C).filter(k=>f.includes(flat(C[k].n))),n=Math.max(0,...a.map(k=>flat(C[k].n).length));return a.filter(k=>flat(C[k].n).length===n)};
return {say,X:{cvf:find,cvl:link,cvg:give,cvo(i){const f=cur?.r.list[+i];if(f?.u)window.open(f.u,'_blank','noopener,noreferrer')}}}};
})();
