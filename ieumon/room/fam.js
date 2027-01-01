/* 가족 칸(대표님, 2026-12-31): 조회한 고객님 본인 쪽 가족만 나온다. 부모, 자녀, 형제자매, 본인 쪽 친척까지이고 배우자와 배우자 쪽은 나오지 않는다.
   - 저장된 가족대표 묶음(famRel)은 읽기만 한다. 보험료 합계와 보고서가 쓰는 자료라 여기서 바꾸지 않는다
   - 자료만으로 알 수 없는 사이는 짐작하지 않고 내지 않는다. 필요한 분은 그 칸에서 직접 더하신다
   - 고치신 것은 보시는 고객님의 이음온 기록 칸(fv)에만 적는다. 다른 가족의 화면은 그대로다 */
/* 얼굴 고르기 규칙: 앉은 고객님 그림도 같은 규칙을 쓰므로 가족 칸이 열리기 전에도 있어야 한다 */
(()=>{const sexOf=r=>/아버지|장인|시아버|아들|손자|^형$|오빠|남동생|삼촌|사위|남자/.test(r)?'남':/어머니|장모|딸|손녀|누나|언니|여동생|고모|이모|며느리|할머니|여자/.test(r)?'여':'';
const face=(a,s,r)=>{const x={남:'m',여:'f'}[s||(/할아버지/.test(r)?'남':sexOf(r))]||'';if(a==null)a=/할아버지|할머니|조부모/.test(r)?75:/아버지|어머니|부모님|장인|장모|삼촌|고모|이모/.test(r)?55:/손자|손녀|손주/.test(r)?10:null;return a==null?'neutral':a<20?x?(a<=3?'baby':a<=7?'child':a<=13?'school':'teen')+'-'+x:'child':x?(a>=60?'senior':a>=40?'middle':'young')+'-'+x:'neutral'};window.IEFACE=face;window.IESEXOF=sexOf})();
window.IEFAM=({$,esc,C,g,X,view,render,toast,age,root})=>{
const RELS=['아버지','어머니','할아버지','할머니','외할아버지','외할머니','아들','딸','손자','손녀','형','오빠','누나','언니','남동생','여동생','삼촌','외삼촌','고모','이모','조카','사촌','배우자','시아버지','시어머니','장인어른','장모님','며느리','사위','친척','기타'];
const H=()=>window.IEHUB,num=k=>{const h=H();try{return String(h?.idOf?.(k)??k)}catch{return k}},kOf=n=>C[n]?n:Object.keys(C).find(k=>num(k)===String(n))||'';
/* 저장된 관계 말을 갈래로. b=1은 배우자 쪽 */
const cls=r=>{r=String(r||'').replace(/\s/g,'');let b=0;const m=/^(배우자|남편|아내)의(.+)$/.exec(r);if(m){b=1;r=m[2]}if(/^(시|장인|장모|처)/.test(r)){b=1;r=/부모|아버지|어머니|장인|장모/.test(r)?'부모':r.replace(/^(시|처)/,'')}
 const k=/^(배우자|남편|아내|처)$/.test(r)?'M':/조부모|할아버지|할머니/.test(r)?'G':/손자|손녀|손주/.test(r)?'GC':/부모|^부$|^모$|아버지|어머니/.test(r)?'P':/자녀|아들|^딸$/.test(r)?'C':/형제|자매|남매|^형$|오빠|누나|언니|동생/.test(r)?'S':/조카/.test(r)?'N':/삼촌|숙부|고모|이모|백부|외숙/.test(r)?'U':/사촌/.test(r)?'K':/친인척|친척/.test(r)?'X':'';return {b,k,r}};
/* 보시는 분(줄)에게 상대(칸)가 무엇인지. 없으면 알 수 없는 사이 */
const T={E:{P:'P',C:'C',S:'S',G:'G',U:'U',N:'N',K:'K',GC:'GC',X:'X'},C:{E:'P',C:'S',P:'G',S:'U'},P:{E:'C',S:'C',C:'GC'},S:{E:'S',P:'P',S:'S',C:'N',G:'G',U:'U',K:'K'},U:{E:'N',S:'N'},G:{E:'GC',S:'GC'},GC:{E:'G'},N:{E:'U'},K:{E:'K'}};
const mf=(s,a,b,c)=>s==='남'?a:s==='여'?b:c;
/* 갈래를 부르는 말로. 성별이나 생년월일이 없으면 넓은 말로 둔다 */
const word=(k,me,you,via,raw)=>{const s=you.sex;if(k==='P')return mf(s,'아버지','어머니','부모님');if(k==='C')return mf(s,'아들','딸','자녀');if(k==='GC')return mf(s,'손자','손녀','손주');if(k==='N')return '조카';if(k==='K')return '사촌';if(k==='X')return '친척';
 if(k==='G')return mf(s,'할아버지','할머니','조부모님');if(k==='U')return raw&&/고모|이모|삼촌/.test(raw)?raw:via==='여'?mf(s,'외삼촌','이모','어머니 쪽 친척'):via==='남'?mf(s,'삼촌','고모','아버지 쪽 친척'):mf(s,'삼촌','고모·이모','친척');
 if(k==='S'){if(!me.birth||!you.birth||me.birth===you.birth||!s)return mf(s,'남자 형제','여자 형제','형제자매');return you.birth>me.birth?mf(s,'남동생','여동생'):me.sex==='남'?mf(s,'형','누나'):me.sex==='여'?mf(s,'오빠','언니'):mf(s,'남자 형제','여자 형제')}return ''};
/* 같이 사는지: 처음 저장된 값에 없으면 없다고 둔다 */
const coh=(k,l)=>{if(k)try{const r=(H()?.db?.wd_partners_customers||[]).find(r=>String(r.id)===num(k));if(r?.data&&!r.data.famCohabitation)return ''}catch{}return /같이/.test(l||'')?1:/따로/.test(l||'')?0:''};
const sexOf=window.IESEXOF,face=window.IEFACE;
const O=['P','G','C','GC','S','U','N','K','X',''],ordOf=r=>O.indexOf(cls(r).k)<0?9:O.indexOf(cls(r).k);
const list=(id,all)=>{const R=root(id),fam=g(R).fam,fv=g(id).fv||{},me=g(id),mine=fam.find(f=>f.k===id),V=id===R?{b:0,k:'E'}:cls(mine?.r),spouse=V.k==='M'&&!V.b,vb=spouse?1:V.b,vk=spouse?'E':V.k,out=[],seen=new Set,
 myL=id===R?1:coh(id,mine?.l),put=(k,n,q,auto,l,at)=>{const key=k?num(k):'이름 '+n,o=fv[key];seen.add(key);if(o?.h&&!all)return;const v=k?g(k):{},r=o?.r||auto;if(!r)return;const a=age(v.birth);out.push({k,n:k?C[k].n:n,key,r,l:o&&o.l!==undefined&&o.l!==''?o.l:l,age:a,b:v.birth||'9999',h:!!o?.h,at,pic:face(a,v.sex,r)})};
 const near=(b,k,you,raw)=>{if(b!==vb)return '';const q=T[vk]?.[k];return q?word(q,me,you,(vk==='C'&&k==='S')?(vb?'':g(R).sex):'',vk==='E'||vk==='S'?raw:''):''};
 if(R!==id)put(R,'',0,vb?'':near(0,'E',g(R)),myL===''?'':myL?1:0,-1);
 fam.forEach((f,i)=>{if(f.k===id)return;const c=cls(f.r),k=C[f.k]?f.k:'',sp=c.k==='M'&&!c.b,l=coh(k,f.l);put(k,f.n,0,near(sp?1:c.b,sp?'E':c.k,k?g(k):{},c.r),l===''||myL===''?'':l&&myL?1:l||myL?0:'',i)});
 for(const key in fv){if(seen.has(key))continue;const nm=/^이름 /.test(key),k=nm?'':kOf(key);if(!nm&&!k)continue;put(k,nm?key.slice(3):'',0,'',fv[key].l??'',-2)}
 return {R,p:out.sort((a,b)=>ordOf(a.r)-ordOf(b.r)||a.b.localeCompare(b.b))}};
const lt=l=>l===1?'같이 살아요':l===0?'따로 살아요':'';
const pic=v=>`<span class="fma" data-v="${v}" aria-hidden="true"></span>`;
const tile=(x,R)=>{const t=`${pic(x.pic)}<span><em>${esc(x.r)}</em><strong>${esc(x.n)}</strong><small>${[x.age===null?'':'만 '+x.age+'세',lt(x.l)].filter(Boolean).join(' · ')||'&nbsp;'}</small></span>`,a=x.k?`dro:${x.k}.`:x.at>=0?`cufn:${R}.${x.at}`:'';return a?`<button class="fvt" data-a="${a}" aria-label="${esc(x.r)} ${esc(x.n)}님, ${x.k?'고객 화면 열기':'고객으로 등록'}">${t}</button>`:`<div class="fvt">${t}</div>`};
const sel=(id,v,nm,a='')=>`<select ${id?`id="${id}" `:''}aria-label="${esc(nm)}" ${a}>${v?'':'<option value="">관계 고르기</option>'}${(v&&!RELS.includes(v)?[v]:[]).concat(RELS).map(r=>`<option${r===v?' selected':''}>${r}</option>`).join('')}</select>`;
const two=(a,l)=>`<span class="fvl" role="group" aria-label="사는 곳"><button data-a="${a}1" aria-pressed="${l===1}">같이</button><button data-a="${a}0" aria-pressed="${l===0}">따로</button></span>`;
const edit=(id,p)=>{const f=view.ff||{},in_=new Set(p.map(x=>x.k));return `${p.map((x,i)=>`<div class="fve">${pic(x.pic)}<b>${esc(x.n)}</b>${sel('',x.r,x.n+'님과의 관계',`data-fvr="${id}.${i}"`)}${two(`fvl:${id}.${i}.`,x.l)}<button class="fvx" data-a="fvh:${id}.${i}">빼기</button></div>`).join('')}
 <div class="fva"><h4>가족 더하기</h4><input id="fvn" list="fvd" autocomplete="off" placeholder="이름" aria-label="더할 가족 이름" value="${esc(f.n||'')}"><datalist id="fvd">${Object.keys(C).filter(k=>k!==id&&!in_.has(k)).map(k=>`<option value="${esc(C[k].n)}">`).join('')}</datalist>${sel('fvq',f.r||'','더할 가족의 관계')}${two('fvw:'+id+'.',f.l)}<button class="fvs" data-a="fvadd:${id}">더하기</button><p id="fvm" role="status"></p></div>`};
const box=(id,k='')=>{const {R,p}=list(id),on=view.fe===id;return `<section class="fv ${k}" aria-label="가족"><h3>가족${p.length?` ${p.length}명`:''} <button data-a="fvo:${id}" aria-expanded="${on}">${on?'다 고쳤어요':p.length?'고치기':'＋ 가족 더하기'}</button></h3>${on?edit(id,p):p.length?`<div class="fvg">${p.map(x=>tile(x,R)).join('')}</div>`:'<p class="z0">적어 둔 가족이 없습니다.</p>'}</section>`};
const at=a=>{const [id,i,v]=a.split('.');return {id,v,x:list(id).p[+i]}},set=(id,key,o)=>{const x=g(id);x.fv={...(x.fv||{}),[key]:{...(x.fv?.[key]||{}),...o}}},keep=()=>{const f=view.ff??={};if($('#fvn'))f.n=$('#fvn').value;if($('#fvq'))f.r=$('#fvq').value;return f};
Object.assign(X,{fvo(id){view.ff=null;if(view.fe===id)view.fe=null;else{view.fe=id}render()},
 fvl(a){const {id,v,x}=at(a);if(!x)return;keep();set(id,x.key,{r:x.r,l:+v});render()},
 fvh(a){const {id,x}=at(a);if(!x)return;keep();if(x.at===-2){const q={...g(id).fv};delete q[x.key];g(id).fv=q}else set(id,x.key,{h:1});render();toast(`${esc(x.n)}님을 이 화면에서 뺐습니다. 고객 자료는 그대로 있습니다.`)},
 fvw(a){keep().l=+a.split('.')[1];render()},
 fvadd(id){const f=keep(),n=String(f.n||'').trim().replace(/님$/,''),no=t=>{$('#fvm').textContent=t};if(!n)return no('이름을 적어 주세요.');if(!f.r)return no('관계를 골라 주세요.');const a=Object.keys(C).filter(k=>k!==id&&C[k].n===n);if(a.length>1&&!f.k)return no('같은 이름의 고객님이 여러 분이세요. 고객 목록에서 확인해 주세요.');if(C[id].n===n&&!a.length)return no('보고 계신 고객님 본인이에요.');
  set(id,a[0]?num(a[0]):'이름 '+n.slice(0,20),{r:f.r,l:f.l??'',h:0});view.ff=null;render();toast('가족을 더했습니다.')}});
document.addEventListener('change',e=>{const a=e.target.dataset?.fvr;if(!a)return;const {id,x}=at(a);if(!x||!e.target.value)return;keep();set(id,x.key,{r:e.target.value});render()});
/* 지정대리청구인(대표님, 2026-12-31): 계약마다 누구를 정해 두셨는지와 신청 진행만 적어 둔다. 신청과 접수는 보험사에서 한다.
   범위와 서류 근거: 삼성화재 공식 안내(배우자, 3촌 이내 친족, 최대 2인, 신분증 사본, 가족관계증명서나 주민등록등본), 금융감독원 2026.6.29. 개선 방안(이름 없이 정하는 방식).
   그 계약의 이음온 기록 칸(da)에만 적는다. 원본 계약 줄은 바꾸지 않는다 */
const DS=['확인 필요','지정 안 됨','서류 준비 중','보험사에 신청함','지정됨'],DM=['이름을 정해서','이름 없이 가족으로'],DD=['신청서','계약자 신분증 사본','가족관계증명서 또는 주민등록등본'],DC={지정됨:'g','보험사에 신청함':'b','서류 준비 중':'b','지정 안 됨':'o'};
const live=x=>x.k!=='자동차보험'&&!/실효|해지|만기|소멸/.test((x.st||'')+(x.os||'')),dl=id=>g(id).ins.map((x,i)=>({x,i,d:x.da||{}})).filter(q=>live(q.x)),dst=d=>d.st||DS[0];
/* 고를 분: 가족 칸의 분과 가족 묶음의 분(배우자 포함). 배우자는 가족 칸에는 없어도 여기서는 고를 수 있다 */
const pick=id=>{const R=root(id),m=new Map;for(const x of list(id).p)m.set(x.n,x.r);if(R!==id&&!m.has(C[R].n))m.set(C[R].n,'');for(const f of g(R).fam)if(f.k!==id&&!m.has(f.n))m.set(C[f.k]?.n||f.n,'');return [...m]};
const dsum=id=>{const a=dl(id),n=a.filter(q=>dst(q.d)==='지정됨').length;return {a,n,t:a.length?`계약 ${a.length}건 중 ${n}건 지정됨`:'살아 있는 계약이 없어요'}};
const dform=(id,q)=>{const d=q.d,a=d.w||[],o=pick(id),s=n=>`<select data-dgw="${id}.${q.i}.${n}" aria-label="${n?'둘째 분':'대신 청구할 분'}"><option value="">${n?'없음':'고르기'}</option>${(a[n]&&!o.some(p=>p[0]===a[n])?[[a[n],'']]:[]).concat(o).map(([m,r])=>`<option value="${esc(m)}"${a[n]===m?' selected':''}>${esc(m)}${r?' ('+esc(r)+')':''}</option>`).join('')}<option value="+">다른 분 이름 적기</option></select>`,seg=(k,L,v,h)=>`<div class="dgr"><b>${h}</b><span class="fvl fvm">${L.map((t,i)=>`<button data-a="dgs:${id}.${q.i}.${k}.${i}" aria-pressed="${v===t}">${t}</button>`).join('')}</span></div>`;
 return `<div class="dgf">${seg('st',DS,dst(d),'지금')}${seg('m',DM,d.m||'','방식')}${d.m===DM[1]?'<p>배우자와 직계 가족(부모, 자녀 등)이면 누구나 청구할 수 있는 방식이에요. 되는 계약인지 보험사에 확인해 주세요.</p>':`<div class="dgr"><b>누구</b><span class="dgw">${s(0)}${s(1)}</span></div>${view.dgn===q.i+'.0'||view.dgn===q.i+'.1'?`<div class="dgr"><b>이름</b><span class="dgw"><input id="dgn" maxlength="20" placeholder="이름" aria-label="대신 청구할 분 이름"><button data-a="dgn:${id}.${view.dgn}">적기</button></span></div>`:''}`}<div class="dgr"><b>서류</b><span class="fvl fvm">${DD.map((t,i)=>`<button data-a="dgd:${id}.${q.i}.${i}" aria-pressed="${!!(d.dc||[]).includes(t)}">${(d.dc||[]).includes(t)?'✓ ':''}${t}</button>`).join('')}</span></div></div>`};
const dg=id=>{const {a,t}=dsum(id),lost=H()?.lost?.('wd_partners_contracts'),op=view.dgo;if(lost)return `<section class="fv dg"><h3>대신 청구할 분</h3><p class="z0">계약을 읽지 못했습니다. 새로고침해 주세요.</p></section>`;
 return `<section class="fv dg" aria-label="지정대리청구인"><h3>대신 청구할 분 <small>${t}</small></h3>${a.map(q=>{const on=op===id+'.'+q.i,s=dst(q.d);return `<button class="dgb" data-a="dgo:${id}.${q.i}" aria-expanded="${on}"><span><b>${esc(q.x.co||'보험사 확인')}</b><small>${esc(q.x.pr||q.x.k||'')}</small></span><i class="pill ${DC[s]||''}">${s}</i>${(w=>w?`<em>${w}</em>`:'')(q.d.m===DM[1]?'이름 없이 가족으로':(q.d.w||[]).filter(Boolean).map(esc).join(', '))}</button>${on?dform(id,q):''}`}).join('')}
 <details class="dgh"><summary>누구를 정할 수 있나요?</summary><p>보통 배우자와 3촌 이내 친족 가운데 두 분까지예요. 계약자, 피보험자, 수익자가 모두 본인인 계약이어야 해요. 회사와 약관마다 다르니 신청 전에 보험사에 확인해 주세요.</p><p>2026년 7월부터 치매보험에는 이름 없이 가족으로 정하는 방식이 생겼고, 암, 뇌, 심장 보험은 차례로 넓어지는 중이에요.</p><p>신청은 보험사에서 하고, 여기는 진행만 적어 둡니다.</p><p><a href="https://www.samsungfire.com/mysf/P_P01_05_15_002.html" target="_blank" rel="noopener noreferrer">삼성화재 안내 ↗</a> <a href="https://www.ajunews.com/view/20260629102820405" target="_blank" rel="noopener noreferrer">금융감독원 발표 기사 ↗</a></p></details></section>`};
const da=(a,f)=>{const [id,i,k,v]=a.split('.'),x=g(id).ins[+i];if(!x)return;const d={...(x.da||{})};f(d,k,v,id);d.at=new Date(Date.now()+324e5).toISOString().slice(0,10);x.da=d;render()};
Object.assign(X,{dgo(a){view.dgo=view.dgo===a?null:a;view.dgn=null;render()},
 dgs(a){da(a,(d,k,v)=>{d[k]=(k==='st'?DS:DM)[+v];if(k==='m'&&+v===1)d.w=[]})},
 dgd(a){da(a,(d,k)=>{const t=DD[+k],s=new Set(d.dc||[]);s.has(t)?s.delete(t):s.add(t);d.dc=[...s]})},
 dgn(a){const v=$('#dgn')?.value.trim();if(!v)return $('#dgn')?.focus();view.dgn=null;da(a,(d,k)=>{const w=[...(d.w||[])];w[+k]=v;d.w=w})}});
document.addEventListener('change',e=>{const a=e.target.dataset?.dgw;if(!a)return;const v=e.target.value,[,i,n]=a.split('.');if(v==='+'){view.dgn=i+'.'+n;render();$('#dgn')?.focus();return}view.dgn=null;da(a,(d,k)=>{const w=[...(d.w||[])];w[+k]=v;d.w=w.some(Boolean)?w:[]})});
return {face:id=>{const x=g(id),v=face(age(x.birth),x.sex,'');return pic(/-[mf]$/.test(v)?v:'ask')},list,box,dg,dsum,count:id=>list(id).p.length}};
