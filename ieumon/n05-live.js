/* 로그인하는 실제 화면(index.html)의 고객자료 제작실에서 보험수첩과 증권 책자(n05/)를 연다.
   고른 고객 한 분의 계약과 보장분석을 화면 메모리로만 건넨다. 서버, 브라우저 저장 자리, 주소에는 적지 않는다.
   원본은 읽기만 하고, 모르는 값은 만들지 않고 확인 필요로 둔다 */
(()=>{'use strict';
/* 인쇄와 PDF 저장. 대표님이 2026-12-31에 켜기로 하셨다. 단추를 누르실 때만 기기에 저장되고 어디로도 보내지 않는다 */
const OUT=true;
const $=s=>document.querySelector(s),str=v=>String(v??'').normalize('NFC').trim(),flat=s=>str(s).replace(/\s+/g,'');
const won=v=>{if(typeof v==='number')return Number.isSafeInteger(v)&&v>=0?v:null;const s=str(v).replace(/[,\s]|원$/g,'');return /^\d+$/.test(s)&&Number.isSafeInteger(+s)?+s:null};
/* 1억 2,000만원, 3천만원, 50,000원처럼 적힌 금액만 읽는다. 다른 글이 섞이면 읽지 않는다 */
const amount=v=>{const s=str(v).replace(/[,\s]/g,'');let m=/^(\d+)원$/.exec(s);if(m)return Number.isSafeInteger(+m[1])?+m[1]:null;m=/^(?:(\d+(?:\.\d+)?)억)?(?:(\d+(?:\.\d+)?)(천|백)?만)?원?$/.exec(s);if(!m||!m[1]&&!m[2])return null;const n=Math.round((+m[1]||0)*1e8+(+m[2]||0)*({천:1e3,백:100}[m[3]]||1)*1e4);return Number.isSafeInteger(n)?n:null};
const co=s=>flat(s).replace(/손보$/,'손해보험'),day=s=>(/^\d{4}-\d\d-\d\d/.exec(str(s))||[''])[0],key=(i,p,s)=>[co(i),flat(p),day(s)].join('|');
/* 보장 글 한 줄: "1. 암 진단비 · 3,000만원 (3쪽)". 금액을 못 읽은 줄도 버리지 않고 확인 필요로 둔다 */
const kind=n=>/실손|의료비|배상|벌금|처리\s*지원|변호사/.test(n)?'실손':'정액';
const line=(n,v)=>({name:n,sub:'',amount:v,kind:kind(n),key:'',unit:/일당/.test(n)?'일':''});
function rows(t){const cov=[];let left=0;for(const l of str(t).split('\n')){if(!l.trim()||/^\s*\[.*\]\s*$/.test(l))continue;const m=/^\s*\d+\.\s*(.+)\s·\s(.+?)\s*(?:\(\d+쪽\))?\s*$/.exec(l);if(m)cov.push(line(m[1].trim(),amount(m[2])));else left++}return {cov,left}}
const STOP=/해지|만기|소멸|취소|철회/,LIVE=/^(정상|정상\s?유지|유지|유지\s?중|계약완료|유효)$/;
function extract(db,id,X){const xx=r=>X?.get(String(r.id));const me=String(id),own=r=>String(r.customer_id)===me,c=(db.wd_partners_customers||[]).filter(r=>String(r.id)===me);if(c.length!==1)throw Error('고객 번호를 정확히 확인해 주세요.');
 const all=(db.wd_partners_contracts||[]).filter(own),st=r=>str(r.status??r.data?.status),keep=all.filter(r=>!STOP.test(st(r))&&!/해지|만기/.test(xx(r)?.st||'')),use=keep.filter(r=>!xx(r)?.off),notes=[];if(keep.length>use.length)notes.push(`같은 계약으로 고르신 ${keep.length-use.length}건은 한 번만 넣었어요.`);
 const H=(db.wd_partners_coverage_history||[]).filter(r=>own(r)&&Array.isArray(r.snapshot?.contracts)&&day(r.issued||r.snapshot.issued)).sort((a,b)=>day(b.issued||b.snapshot.issued).localeCompare(day(a.issued||a.snapshot.issued))||str(b.created_at).localeCompare(str(a.created_at)))[0],when=H?day(H.issued||H.snapshot.issued):'';
 const h=new Map;for(const x of H?.snapshot.contracts||[]){const k=key(x.insurer,x.product,x.start);h.set(k,[...(h.get(k)||[]),x])}
 const twin=new Map;for(const r of use){const d=r.data||{},k=key(r.insurer??d.insurer,r.product??d.product,d.contract_date);twin.set(k,(twin.get(k)||0)+1)}
 /* 상태 칸이 비어 있으면 이음온 화면과 같이 유지 중으로 세고, 그렇게 센 건수를 함께 알린다 */let blank=0;
 const seen=new Set,policies=use.map(r=>{const d=r.data||{},insurer=str(r.insurer??d.insurer).slice(0,60),product=str(r.product??d.product).slice(0,120),s=st(r),k=key(insurer,product,d.contract_date),x=twin.get(k)===1&&h.get(k)?.length===1?h.get(k)[0]:null;if(x)seen.add(k);
  let {cov,left}=rows(x?.coverage||'');if(!cov.length){const a=rows(d.cov_summary);if(a.cov.length)({cov,left}=a);else{cov=(window.IEF21Coverage?.contractRows({id:String(r.id)},d)||[]).map(v=>line(v.label,v.before));left=1}}
  /* 글 모양이 달라 못 읽은 줄이 있으면 상담실 화면과 같은 읽기를 쓴다 */
  const q=xx(r);if((left||!cov.length)&&q?.rows.length>=cov.length&&q?.rows.some(v=>amount(v.v)!==null)){cov=q.rows.map(v=>({...line(v.n,amount(v.v)),...(v.k?{kind:v.k}:{})}));left=0}
  const period=str(d.ins_period||x?.period),e=/~\s*(\d{4}-\d\d)/.exec(period)||/^(\d{4}-\d\d)(-\d\d)?$/.exec(period),pay=str(d.pay_period||x?.pay).slice(0,24),done=/납입\s*완료|완납/.test(pay)||!!q?.paid;
  return {owner:me,id:String(r.id),insurer:insurer||'보험사 확인 필요',product:product||'상품명 확인 필요',role:'가입하신 보험',premium:q?.paid?0:won(d.fee),...(window.IEINS?.car({pr:product})?{yearly:1}:{}),state:LIVE.test(s)?'유지 중':/실효/.test(s)||q?.st==='실효'?'실효':s?s.slice(0,14)+' (확인 필요)':q?.st==='유지'?(blank++,'유지 중'):'상태 확인 필요',renewal:str(d.renewal_type).slice(0,24)||'갱신 여부 확인 필요',start:day(d.contract_date).slice(0,7),payEnd:'',end:/종신/.test(period)?'종신':e?e[1]:period.length<=12?period:'',payTerm:pay,paidUp:done,phone:'',cert:'unknown',partial:left>0||!cov.length,cov,covCount:cov.length,...(q?{docs:q.docs}:{}),...(q?.save?{save:q.save}:{})}});
 if(blank)notes.push(`상태가 적혀 있지 않은 계약 ${blank}건은 유지 중으로 보고 넣었어요. 실효된 것이 없는지 봐 주세요.`);
 const gone=all.length-keep.length,lost=[...h.keys()].filter(k=>!seen.has(k)).length;if(gone)notes.push(`해지·만기로 적힌 계약 ${gone}건은 넣지 않았어요.`);if(lost)notes.push(`${when.replaceAll('-','.')} 보장분석에는 있지만 지금 계약과 짝을 찾지 못한 보험이 ${lost}건 있어요. 원본에서 확인해 주세요.`);if(!H)notes.push('등록된 보장분석이 없어 계약에 적힌 보장만 담았어요.');
 const A=policies.filter(p=>p.state!=='실효'&&!p.yearly);if(policies.some(p=>p.yearly))notes.push('자동차보험은 한 해 보험료라 월 보험료 합계에서 뺐어요.');
 return {id:me,name:str(c[0].name??c[0].data?.name).slice(0,60)||'이름 확인 필요',live:true,note:'계약 '+policies.length+'건',notes,date:new Date(Date.now()+324e5).toISOString().slice(0,10).replaceAll('-','.'),advisor:{name:'담당 설계사',phone:''},premium:A.every(p=>p.premium!==null)?A.reduce((a,p)=>a+p.premium,0):null,count:policies.length,policies,before:null,source:when?'등록된 계약과 '+when.replaceAll('-','.')+' 보장분석':'등록된 계약'}}
/* ---- 화면 ---- */
const session=()=>!!window.IELINK?.has?.()&&!!window.IELINK?.same?.(),HB=()=>window.IEHUB;let box=null,data=null,mine=null,turn=0,timer=0;
const css=document.createElement('style');css.textContent='#bkl{flex:1;min-height:0;width:100%;border:0;background:#f7f5f9}#eng.bkon>#engf,#eng.bkon>#engw,#eng:not(.bkon)>#bkl{display:none!important}#eng.bkon .ep{visibility:hidden}';document.head.append(css);
const press=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;document.body.append(b);b.click();b.remove()};
/* 닫을 때는 건넨 고객 자료를 창과 함께 버린다 */
const drop=()=>{clearInterval(timer);box?.remove();box=data=mine=null;$('#eng')?.classList.remove('bkon')},close=()=>{turn++;if(!box)return;drop();HB()?.bar?.()};
const give=()=>{if(box&&data&&session())box.contentWindow.postMessage({type:'n05-customer',customer:data,out:OUT},location.origin)};
/* 다른 업무나 다른 고객으로 넘어가시거나 로그인이 끝나면 책 화면도 치운다 */
const stay=()=>session()&&!!$('#eng')?.contains(box)&&document.body.classList.contains('engo')&&HB().cur()==='maker'&&HB().seat()===mine;
function show(d,k){const e=$('#eng');drop();data=d;mine=k;box=document.createElement('iframe');box.id='bkl';box.title='보험수첩과 증권 책자';box.referrerPolicy='no-referrer';box.src='n05/index.html?in=owner&live=1';e.append(box);e.classList.add('bkon');const b=$('#engb');if(b)b.textContent='제작·출력';timer=setInterval(()=>{if(stay())return;/* 위에서 다른 고객을 찾으시면 그분의 책으로 바꾼다 */const k=HB().seat(),same=session()&&document.body.classList.contains('engo')&&HB().cur()==='maker'&&k&&k!==mine;close();if(same)press('mkbookyes:'+k)},300)}
const choose=()=>HUB.nav.ask('보험수첩과 증권 책자, 어느 고객님께 드리나요?','',k=>'mkbookyes:'+k);
const wait=async(f,n=60)=>{while(n--){if(f())return true;await new Promise(r=>setTimeout(r,100))}return false};
/* 위에 이미 앉아 계신 고객이 있으면 다시 묻지 않는다 */
async function open(o){const {C,H,shut,toast,advisor}=o,k=o.confirmed?o.key:H.seat?.();if(!session())return toast('보험 계정 로그인 후 이용해 주세요.');if(!k||!C[k])return choose();
 const id=H.idOf(k),me=++turn;if(!id)return toast('고객 번호를 확인해 주세요.');shut();if(box)drop();
 if(H.cur()!=='maker'||H.seat()!==k||!document.body.classList.contains('engo'))press('eng:maker.'+k);
 try{if(!await wait(()=>me!==turn||document.body.classList.contains('engo')&&H.cur()==='maker'&&H.seat()===k))throw Error('제작·출력 화면을 열지 못했습니다. 다시 눌러 주세요.');if(me!==turn)return;
  await H.need?.(id);if(me!==turn)return;/* 한 분씩 읽는 연결이면 읽었는지, 한꺼번에 읽는 연결이면 계약을 읽었는지 본다 */if(!session()||H.has&&!H.has(id)||H.lost?.('wd_partners_contracts'))throw Error('가입보험 원본을 읽지 못했습니다. 다시 눌러 주세요.');if(H.cur()!=='maker'||H.seat()!==k)return;let X=null;try{X=window.IEBKX?.(k)||null}catch(e){console.error(e)}let talk={};try{talk=window.IEBKX?.talk?.(k)||{}}catch(e){console.error(e)}show({...extract(H.db,id,X),talk,...(o.kit?{kit:o.kit}:{}),...(advisor?{advisor}:{})},k)}catch(e){if(me===turn)toast(e.message||'자료를 읽을 수 없습니다.')}}
addEventListener('message',e=>{if(!box||e.origin!==location.origin||e.source!==box.contentWindow||e.data?.type!=='room')return;if(e.data.ready)give();/* 맨 앞 한마디만 그 고객님 기록에 남긴다. 가진 보험 정리의 설계사 한마디와 같은 칸이다 */if(typeof e.data.word==='string'&&mine&&stay())window.IEBKX?.word?.(mine,e.data.word.slice(0,200))});
addEventListener('ielink-out',close);addEventListener('pagehide',close);
/* 온이에게 "보험수첩 만들어줘"라고 하셔도 열린다. 적어 달라는 말은 예전처럼 온이가 한다 */
const old=HUB.say;HUB.say=q=>{const t=str(q);if(!/보험\s*수첩|증권\s*(책|모음)/.test(t)||!/만들|출력|인쇄|뽑|디자인|표지|보여|열어/.test(t)||/적어|등록|할\s*일|기록|메모|일정|예약|알려\s*드|부탁|보내/.test(t))return old(q);const C=HB().C,l=Object.keys(C).filter(k=>C[k]?.n&&t.includes(C[k].n));press(l.length===1?'mkbookyes:'+l[0]:'mkbook');return true};
window.IEBOOK=Object.freeze({open,extract,amount,close,on:()=>!!box});
})();
