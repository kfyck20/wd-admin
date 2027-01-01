/* 곁에서 먼저 묻는 온이(대표님 "옆에서 오지랖넓게 뭐가 궁굼해요 뭐가 필요해요?", 2026-12-31).
   - 적힌 자료로 알 수 있는 것만 말하고, 되는 일만 권한다. 외부 AI는 쓰지 않는다
   - 글이나 단추를 덮지 않게 화면 흐름 안에 한 줄로 둔다. 닫으면 이번에는 다시 말 걸지 않는다 */
(window.IEROOM=window.IEROOM||{}).oni=({$,esc,C,view,X,get,render,toast})=>{
const flat=s=>String(s||'').replace(/\s/g,''),lost=t=>!!window.IEHUB?.lost?.(t),eng=()=>document.body.classList.contains('engo'),TD=()=>new Date(Date.now()+324e5).toISOString().slice(0,10);
const cur=()=>{const s=eng()?window.IEHUB?.seat?.():null,k=s||(view.who&&C[view.who]?view.who:null);return k&&C[k]?k:null};
const kd=d=>`${+d.slice(5,7)}월 ${+d.slice(8,10)}일`,won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
/* 먼저 건네는 말: 적힌 것 가운데 가장 가까운 일 하나 */
const talk=id=>{const {CUX}=get(),x=CUX.g(id),n=C[id].n+'님',b=String(x.birth||'').slice(5,10),t=TD(),y=+t.slice(0,4);
 if(/^\d\d-\d\d$/.test(b)){const d=[y,y+1].map(v=>Math.round((Date.parse(`${v}-${b}`)-Date.parse(t))/864e5)).find(v=>v>=0);if(d<=7)return [`${n} 생일이 ${d?d+'일 뒤':'오늘'}이에요. 뭘 도와 드릴까요?`,[['상담 기록 쓰기','cron:'+id]]]}
 if(!lost('wd_partners_contracts')){if(!x.ins.length)return ['가입보험이 아직 없어요. 보장분석 PDF 가지고 계세요?',[['네, 넣을게요','eng:bulk.'+id]]];
  const s=CUX.famDs(id);if(s.a.length&&!s.n)return ['보험금을 대신 청구할 분은 정해 두셨어요?',[['확인할게요','zo:b']]]}
 if(!CUX.famN(id))return ['가족분은 적어 둔 게 없어요. 아시는 분 있으세요?',[['가족 더하기','onif:'+id]]];
 return ['오늘은 뭐가 필요하세요?',[['상담 기록 쓰기','cron:'+id]]]};
const bar=id=>{if(view.ox)return `<div class="zo x"><button data-a="onix"><img src="img/oni.webp" alt=""> 온이에게 묻기</button></div>`;const [t,c]=view.oa?.id===id?[view.oa.t,view.oa.c||[]]:talk(id),B=[...(window.IEROOM.tokv?.live?.(id)?.length?[['보낼 톡 보기','tkpm:'+id]]:[]),...c,window.IEROOM.prepv?.left(id)?.n?['청구 서류 챙기기','cpr:'+id]:['수술 소식이 있어요','op:'+id],...(view.zo==='d'?[]:[['다른 일 찾기','zo:d']])].slice(0,3);
 return `<section class="zo" aria-label="온이"><img src="img/of_oni.webp" alt="온이"><div><p role="status">${t}</p><div class="zoc">${B.map(([n,a])=>`<button data-a="${a}">${n}</button>`).join('')}</div><form class="zoi" data-oni="${id}"><input maxlength="80" autocomplete="off" placeholder="말로 하셔도 돼요. 예: 보장분석 열어줘" aria-label="온이에게 말하기"><button>말하기</button></form></div><button class="zox" data-a="onix" aria-label="온이 말 접기">×</button></section>`};
/* 알아듣는 말: [찾는 말, 여는 일]. 짧은 부탁만 받고 긴 이야기는 원래 길로 보낸다 */
const GO=[[/하이패스/,k=>'eng:pass.'+k],[/브리핑/,k=>'br:'+k],[/(고객)?수첩/,k=>'eng:nb.'+k,/보험수첩/],[/보장분석.*(넣|올리|등록|저장)/,k=>'eng:bulk.'+k],[/보장분석/,k=>'eng:anal.'+k],[/보장(내역|내용|한눈)?|담보/,k=>'cva:'+k],[/(상담)?기록.*(보여|보기|볼|찾|열)|지난(이야기|상담)|상담기록$/,k=>'dro:'+k+'.기록'],[/(상담|통화|만남).*(기록|남기|남길|적)|기록(할|하기|해|남)/,k=>'cron:'+k],[/설계.*(요청|의뢰)/,k=>'design:'+k],[/(제안|설계)(서)?/,k=>'dro:'+k+'.설계'],[/수납|계좌|카드납/,k=>'eng:payc.'+k],
 [/대리(청구)?인|대리청구|대신청구/,k=>'onid:'+k],[/가족.*(고치|고쳐|수정|바꾸|바꿔|더하|추가|넣)/,k=>'onif:'+k],[/가족/,k=>'onig:'+k],[/(가입)?보험(목록|내역)|가입보험|계약(목록|내역)/,k=>'dro:'+k+'.보험'],[/(고객)?자료|서류함|파일/,k=>'dro:'+k+'.자료'],[/기본정보|주소|직업/,k=>'dro:'+k+'.기본'],[/건강(이력|기록)|병력/,k=>'cuhe:'+k],[/제작|출력|책자|안내서/,k=>'eng:maker.'+k],[/수술.*소식|입원.*소식/,k=>'op:'+k],[/고객(님)?화면|처음화면|한눈/,k=>'dro:'+k+'.'],[/영업계획/,k=>'cusa:'+k],[/진행판/,k=>'cucw:'+k]];
const FREE=[[/고객(님)?(목록|명단)|전체명단/,'custlist'],[/자동차(보험)?/,'eng:auto']];
const ANS=[[/보험료/,(x,n,k)=>{if(lost('wd_partners_contracts'))return '계약을 읽지 못해서 말씀드릴 수 없어요.';const a=(get().CUX.one?.(k)||x.ins).filter(i=>!/실효|해지|만기/.test((i.st||'')+(i.os||''))&&!window.IEINS?.car(i)),f=a.filter(i=>+i.fee>0&&(get().CUX.due?.(k,i)??1)>0);return !a.length?'적어 둔 가입보험이 없어요.':!f.length?'보험료가 적힌 계약이 없어요.':`${n} 보험료는 적어 둔 ${f.length}건을 더해 월 ${won(f.reduce((s,i)=>s+ +i.fee,0))}이에요.${a.length>f.length?` ${a.length-f.length}건은 보험료가 적혀 있지 않아요.`:''}`}],
 [/생일|생년월일|몇살|나이/,(x,n)=>/^\d{4}-\d\d-\d\d/.test(x.birth||'')?`${n} 생년월일은 ${x.birth.slice(0,4)}년 ${kd(x.birth)}이에요.`:'생년월일이 적혀 있지 않아요.'],[/전화번호|연락처/,(x,n,k)=>/\d{3}/.test(C[k].p||'')?`${n} 연락처는 ${esc(C[k].p)}이에요.`:'연락처가 적혀 있지 않아요.'],[/보험(이)?몇(건|개)/,(x,n)=>lost('wd_partners_contracts')?'계약을 읽지 못했어요.':`${n} 가입보험은 ${x.ins.length}건 적혀 있어요.`]];
const END=/(보여|열어|알려|찾아|꺼내|해|고쳐|바꿔|만들어|넣어|더해|추가해|적어|봐|뽑아)?(줘|주세요|줄래|요|할래|할게|하기|보기|볼래|볼까|가자|가기|으로|로|좀|야|이야|이에요|얼마|언제|몇|몇살|얼마야|언제야|뭐야|\?|어디|있어|해|시작)*[?.!~]*$/;
const who=f=>{const a=Object.keys(C).filter(k=>C[k].n&&f.includes(flat(C[k].n))),L=Math.max(0,...a.map(k=>C[k].n.length)),b=a.filter(k=>C[k].n.length===L);return {b,f:b.length?f.replace(flat(C[b[0]].n),'').replace(/^(고객)?(님)?(의|은|는|이|가|께|꺼)?/,''):f}};
const press=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;document.body.append(b);b.click();b.remove()};
const say=(id,t)=>{if(!eng()&&view.who===id&&view.dr&&view.ov&&!view.op&&!view.ox){view.oa={id,t};render()}else toast(t)};
const hear=q=>{q=String(q||'').trim();const f0=flat(q).replace(/^(온이야|온아|온이|나온아)[,.]?/,'');if(!f0||f0.length>24||/(약관|특약|방법|뜻|뭔지|무엇|왜|어떻게|차이|문구|만기|청구|약속|얼마나오)/.test(f0)&&!/대리(청구)?인|대리청구|대신청구/.test(f0))return false;
 for(const [r,a] of FREE)if(r.test(f0)&&!/수술|사고/.test(f0)&&r.exec(f0).index===0&&END.test(f0.replace(r,''))){press(a);return true}
 const {b,f}=who(f0),c=cur(),ids=b.length===1?b[0]:b.length?b.includes(c)?c:null:c;
 for(const [r,fn] of ANS)if(r.test(f)&&/(얼마|알려|언제|몇|뭐|\?|야$|줘$|번호$|연락처$|보험료$|생일$)/.test(f)&&f.length<16){if(!ids){pick(k=>'onis:'+k+'|'+f);return true}const {CUX}=get();say(ids,fn(CUX.g(ids),C[ids].n+'님',ids));return true}
 for(const [r,a,no] of GO){const m=r.exec(f);if(!m||no?.test(f)||m.index>4||!END.test(f.slice(m.index+m[0].length)))continue;if(!ids){pick(a);return true}press(a(ids));return true}
 return false};
const pick=to=>window.HUBNAV?.('어느 고객님이세요?','',to);
Object.assign(X,{zo(k){view.zo=view.zo===k?null:k;render();if(view.zo)requestAnimationFrame(()=>$('#zp1')?.scrollIntoView({block:'nearest'}))},onix(){view.ox=!view.ox;view.oa=null;render();tip()},
 onig(id){front(id,'b')},onif(id){view.fe=id;view.ff=null;front(id,'b');$('#fvn')?.focus()},onid(id){front(id,'b');requestAnimationFrame(()=>$('.dg')?.scrollIntoView({block:'nearest'}))},onis(a){const [k,...f]=a.split('|');say(k,(ANS.find(r=>r[0].test(f.join('|')))||[])[1]?.(get().CUX.g(k),C[k].n+'님',k)||'');},onit(){tx=1;tip()}});
const front=(id,k)=>{X.dro(id+'.');view.ov=1;view.zo=k;view.fe=k==='b'&&view.fe===id?id:null;render()};
document.addEventListener('submit',e=>{const id=e.target.dataset?.oni;if(!id)return;e.preventDefault();const i=e.target.querySelector('input'),q=i.value.trim();if(!q)return i.focus();i.value='';view.oa=null;if(!window.HUBSAY?.(q))X.hask(q)});
/* 업무 화면 위쪽 한 줄 */
let tx=0;const tip=()=>{const g=$('#eng'),h=g?.querySelector('header');if(!h)return;let t=$('#ontip');const id=window.IEHUB?.seat?.(),k=window.IEHUB?.cur?.();if(tx||view.ox||!eng()||/^(nb|pass)$/.test(k||'')){t?.remove();return}
 const {line}=get(),ln=id&&C[id]?line?.(id):null,html=`<img src="img/oni.webp" alt=""><p>${ln?`${esc(C[id].n)}님은 ${ln.a[0].replace(/\.$/,'')}<span class="otq">. 도와 드릴까요?</span>`:'뭐가 궁금하세요? 말로 하셔도 돼요.'}</p>${ln?`<button data-a="${ln.a[2]}">${ln.a[1]}</button>`:''}<button data-a="hask">온이에게 묻기</button><button class="x" data-a="onit" aria-label="온이 말 닫기">×</button>`;
 if(!t){t=document.createElement('div');t.id='ontip';h.after(t)}if(t.dataset.k!==html){t.dataset.k=html;t.innerHTML=html}};
window.IEROOM.oniv={bar,hear,tip,clear(){view.oa=view.ox=view.zo=view.fe=view.ff=view.dgo=view.dgn=null;tx=0}};
};
