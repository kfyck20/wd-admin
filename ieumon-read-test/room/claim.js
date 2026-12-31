/* 보험금 청구를 끝까지(대표님, 2026-12-31 "보험금청구도 찐짜로 이음온 안에서", "우리웹팩스로 보내게 가능토록해줘", "가능한걸찾아줘").
   원래 있던 청구 프로그램 위에 얹는다. 꾸러미 원본은 그대로 두고 여는 순간에만 고친다.
   1) 저장은 됐는데 "저장 결과를 다시 확인해 주세요"로 멈추던 것: 서버가 적은 시각과 화면이 적은 시각을 글자로 견주던 자리를 고친다
   2) 300KB가 넘는 청구 PDF가 저장되지 않던 것: 이미 쓰는 비공개 보관함(고객님 서류함 자리)에 넣는다(pen.js)
   3) 팩스번호마다 언제 어디서 확인했는지 보이고, 확인 전 번호는 보내기 전에 전화로 맞춰 보게 한다
   4) 저장한 뒤에는 PDF 받기, 번호 복사, 웹팩스 열기를 단추 하나로. 보낸 결과도 그 자리에서 적는다
   팩스를 저절로 보내지 않는다. 보내기는 웹팩스 화면에서 사람이 누른다 */
window.IECLAIM=(()=>{
/* 확인: 보험사가 스스로 공개한 화면이나 서식에서 읽은 것만 ok. 나머지는 코드에 있던 번호이고 공식 화면을 열어 보지 못했다 */
const FX={
'예별손해보험':{ok:'2026-12-31',lim:'300만원 미만'},
'AIA생명':{ok:'2026-12-31'},
'삼성화재':{ok:'2026-12-31',lim:'개인보험, 의료비 100만원 이하만',fax:'0505-161-1166',src:'https://www.samsungfire.com/m2/customer/paper/paper00_t2_02.html',note:'개인보험은 의료비 100만원 이하만 팩스로 받습니다. 100만원이 넘으면 우편이나 방문으로 접수합니다. 단체보험은 번호가 다릅니다(0505-161-5040).'},
'DB생명':{lim:'사고보험금만'},'KB손해보험':{lim:'100만원 미만'},'롯데손해보험':{lim:'300만원 미만'},'현대해상':{lim:'1,000만원 이하'}};
const FIX=[
["now.rec.wdTest59!==at","String(now.rec.status||'')!==String(rec.status||'')||JSON.stringify(now.rec.faxResults||[])!==JSON.stringify(rec.faxResults||[])"],
["if(!f.bytes)return bad(403,'no content');","if(!f.bytes&&f.box&&P.wr?.box)try{f.bytes=await P.wr.box(f)}catch{}if(!f.bytes)return bad(403,'no content');"],
["const html=prepare(raw);\n   return html.replace(","const html=(window.parent.IECLAIM?.add||(h=>h))(prepare(raw));\n   return html.replace("]];
/* 청구 상세 맨 위: 어디까지 왔는지와 지금 하실 일 하나. 저장은 원래 청구 기록의 처리상태 칸에 그대로 한다 */
const WAY='<style>#ieway{background:#fff;border-radius:16px;padding:18px 20px;margin:0 0 14px;border:1px solid #dce2ed}#ieway ol{list-style:none;display:flex;margin:0 0 14px;padding:0}#ieway li{flex:1;text-align:center;font-size:16px;font-weight:700;color:#5a6376;position:relative}#ieway li i{font-style:normal;display:grid;place-items:center;width:34px;height:34px;margin:0 auto 6px;border-radius:50%;background:#e3e7ee;color:#414b60;position:relative;z-index:1}#ieway li+li::before{content:"";position:absolute;top:16px;left:-50%;width:100%;height:3px;background:#e3e7ee}#ieway li.on,#ieway li.now{color:#14294a}#ieway li.on i{background:#1f7a4d;color:#fff}#ieway li.on+li::before{background:#1f7a4d}#ieway li.now i{background:linear-gradient(100deg,#34206f,#7b3191);color:#fff}#ieway p{margin:0 0 12px;font-size:17px;line-height:1.5;color:#14294a}#ieway button{width:100%;min-height:52px;border:0;border-radius:12px;background:linear-gradient(100deg,#34206f,#7b3191);color:#fff;font-size:18px;font-weight:800;cursor:pointer}#ieway button:disabled{opacity:.6}#ieway .er{color:#a3341c;margin:10px 0 0}#modal-claim-detail [data-wd-claim-future]{display:none}@media(max-width:600px){#ieway{padding:16px 12px}#ieway li{font-size:14.5px}}</style>';
const way=FX=>{
 const $=s=>document.querySelector(s),box=$('#wd-claim-fax-results'),body=$('#modal-claim-detail .wd09-entry-body');if(!box||!body)return;
 const mk=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
 const now=()=>{const s=claimDetailSelection;return s&&{...s,r:window.wd09CustomerFiles?.rows(s.custId,'claims').find(x=>String(x.id)===String(s.id))}};
 const draw=er=>{$('#ieway')?.remove();const s=now(),r=s?.r;if(!r)return;
  const cos=[...new Set(claimInsurancePolicies(r).map(p=>p.insCompany).filter(Boolean))],pdf=claimAttachments(r).some(a=>a.file_category==='완성 청구 PDF'),ok=(r.faxResults||[]).filter(f=>f.outcome==='성공'&&cos.includes(f.company)).length,st=claimStatusChoice(r.status),n=st==='지급완료'?4:st==='접수완료'||st==='진행중'?3:cos.length&&ok>=cos.length?2:1;
  if(!pdf&&n<3)return;const e=mk('section');e.id='ieway';e.setAttribute('aria-label','청구 진행');const o=mk('ol');['서류 저장','팩스 보냄','접수 확인','지급 확인'].forEach((t,i)=>{const l=mk('li',null,i<n?'on':i===n?'now':'');/* 팩스 말고 다른 길로 접수한 청구도 있다 */l.append(mk('i',i<n&&!(i===1&&!ok)?'✓':i===1&&i<n?'·':i+1),mk('span',i===1&&i<n&&!ok?'팩스 기록 없음':t));o.append(l)});e.append(o);
  const say=[,`${cos.length>1&&ok?`${cos.length}곳 가운데 ${ok}곳에 보냈습니다. `:''}이제 보험사에 팩스로 보내시면 됩니다.`,'팩스를 보냈습니다. 보험사 접수 문자나 전화로 접수를 확인하셨으면 눌러 주세요.','접수됐습니다. 보험금이 들어오면 금액을 적고 지급완료로 바꿔 주세요.','✓ 지급까지 확인한 청구입니다.'][n];e.append(mk('p',say));
  if(n<4){const b=mk('button',[,'팩스 보내러 가기','보험사 접수 확인했어요','지급된 금액 적기'][n]);b.type='button';b.onclick=async()=>{if(n===1)return box.scrollIntoView({behavior:'smooth',block:'center'});if(n===3)return claimDetailEdit();b.disabled=true;try{const D=window.wd09CustomerFiles,v=await D.save(s.custId,'claims',{...r,status:'접수완료',updated:new Date().toISOString()},()=>window.wd09CustomerFiles===D&&claimDetailSelection?.id===s.id&&String(claimDetailSelection.custId)===String(s.custId));$('#cld-status').innerHTML=clmStatusBadge(v.status);window.wdRenderClaimFaxResults?.(v,s.custId);draw();if($('#pg-claim')?.classList.contains('on'))void wd09RefreshClaimOverview();else renderClaimList()}catch(x){draw(x.message)}};e.append(b)}
  if(er)e.append(mk('p',er,'er'));body.prepend(e)};
 const num=()=>{for(const row of box.querySelectorAll('.wd09-fax-result-row')){const l=row.querySelector('label'),i=l?.querySelector('input');if(!i||row.dataset.ie)continue;row.dataset.ie=1;const n=row.querySelector('p').textContent.split(' · ')[0],f=FX[n]||{};if(/^\d+$/.test(i.value))i.value=i.value.replace(/^(02|0507|0505|0\d{2})(\d{3,4})(\d{4})$/,'$1-$2-$3');l.before(mk('p',f.ok?'✓ 받는 번호는 '+f.ok.replace(/-/g,'.')+' 보험사 공식 안내에서 확인했습니다.'+(f.lim?' ('+f.lim+')':''):'받는 번호는 최근에 다시 확인하지 못했습니다. 보내기 전에 고객센터에 한 번 맞춰 봐 주세요.'));for(const p of row.querySelectorAll('p'))if(p.textContent.startsWith('고객 Drive'))p.textContent='저장해 둔 청구 PDF를 받고 웹팩스를 엽니다. 번호와 장수를 보시고 직접 보내 주세요.'}};
 let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;try{num();draw()}catch(e){console.warn('way',e.message)}})}).observe(box,{childList:true});
};
const tail=h=>{const i=h.lastIndexOf('</body>');return i<0?h:h.slice(0,i)+WAY+'<script>('+way+')('+JSON.stringify(FX)+')<\/script>'+h.slice(i)};
const fix=h=>FIX.every(([a])=>h.split(a).length===2)?tail(FIX.reduce((h,[a,b])=>h.replace(a,()=>b),h)):h;
const CSS=`
:root{--iep:linear-gradient(100deg,#34206f,#7b3191)}
body{background:#eaecf0!important}
.top,.trail,.preview{display:none!important}
.head{margin-top:18px}
.steps li.active{background:var(--iep)!important;color:#fff!important}.steps li.done{background:#d9efe2!important;color:#17573f!important}
.primary,.primary:not(:disabled):hover{background:var(--iep)!important;border-color:transparent!important;color:#fff!important}
.iefx{display:inline-flex;align-items:center;font-size:12.5px;font-weight:750;line-height:1.3;border-radius:6px;padding:2px 7px}
.iefx.ok{background:#dff3e7;color:#14573a}.iefx.wait{background:#fdf0cf;color:#6a4700}.iefx.none{background:#e6e9ef;color:#414b60}
.iefw{border-radius:12px;padding:12px 14px;margin:10px 0;font-size:16px;line-height:1.55}.iefw.ok{background:#e8f6ee;color:#123f2c}.iefw.wait{background:#fdf3da;color:#4e3500}
.iefw b{font-weight:800}.iefw a{display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:800;white-space:nowrap}
#wd59-saved-packet>.iehd{display:flex;gap:12px;align-items:center;margin:0 0 6px}
#wd59-saved-packet>.iehd h3{font-size:25px!important;margin:0!important}
#wd59-saved-packet .ie3{list-style:none;display:grid;gap:8px;margin:12px 0;padding:0;font-size:16.5px;line-height:1.5}
#wd59-saved-packet .ie3 li{display:grid;grid-template-columns:30px 1fr;gap:9px;align-items:start}
#wd59-saved-packet .ie3 i{font-style:normal;font-weight:800;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#14294a;color:#fff;font-size:15px}
#wd59-saved-packet .actions{gap:8px;margin-top:12px}
#wd59-saved-packet input[type=tel]::placeholder{font-size:17px;font-weight:500}
#wd59-saved-packet .sectionpad>a.link{margin-top:10px}
#claimDialog.wd59-after-save>.row:first-child,#claimDialog.wd59-after-save>.between:first-child{display:none}
#wd59-saved-packet .actions a.link{order:-1;flex:1 1 100%;justify-content:center;background:var(--iep);color:#fff;border-color:transparent;font-size:18px!important;font-weight:800;min-height:54px!important;border-radius:12px}
#wd59-saved-packet .actions a.link[aria-disabled=true]{background:#c9ced8;color:#4a5364;opacity:1}
#wd59-saved-packet .actions button{flex:1;min-height:46px!important}
#wd59-saved-packet input[type=tel]{font-size:22px!important;font-weight:800;letter-spacing:.01em}
#claimDialog.wd59-after-save{width:min(780px,calc(100vw - 20px));max-width:none}
#claimDialog.wd59-after-save :is(#wdClaimFaxConfirmation,#wd59-saved-packet){padding:0;border:0;box-shadow:none;margin:0}
.ieres{border-top:1px solid #dce2ed;margin-top:14px;padding-top:12px}.ieres p{margin:0 0 8px;font-size:16.5px;font-weight:750}.ieres div{display:flex;gap:8px;flex-wrap:wrap}.ieres button{flex:1 1 150px;min-height:48px;font-size:16px}
.ieres.done{background:#e8f6ee;border:0;border-radius:12px;padding:14px}.ieres.bad{background:#fdebe6;border:0;border-radius:12px;padding:14px}
`;
/* 청구 창 안에서 도는 것. 이 창의 이름(directories, selected, channel)은 원래 프로그램의 것이다 */
const inner=FX=>{try{
 const day=d=>d.slice(0,4)+'년 '+ +d.slice(5,7)+'월 '+ +d.slice(8)+'일';
 for(const d of directories){const f=FX[d.name];if(f?.fax&&d.mode==='check')Object.assign(d,{mode:'fixed',fax:f.fax,source:f.src,note:f.note})}
 const mk=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
 const info=x=>{const r=channel(x),f=FX[r.d?.name]||{};return {r,f,tel:r.d?.tel||'',k:r.mode==='fixed'?(f.ok?'ok':'wait'):r.mode}};
 const say1=x=>{const {r,f,tel,k}=info(x),p=mk('div',null,'iefw '+(k==='ok'?'ok':'wait')),call=t=>{if(!tel)return;const a=mk('a',t+' '+tel);a.href='tel:'+tel.replace(/\D/g,'');p.append(' ',a)};
  if(k==='ok')p.append(mk('b','✓ 번호 확인함. '),day(f.ok)+', 보험사 공식 안내에서 확인했습니다.'+(f.lim?' '+f.lim+' 받습니다.':''));
  else if(k==='wait'){p.append(mk('b','보내기 전에 번호를 한 번 맞춰 봐 주세요. '),'전부터 쓰던 번호이고 최근에 다시 확인하지는 못했습니다.'+(f.lim?' ('+f.lim+')':''));call('고객센터')}
  else if(k==='virtual'){p.append(mk('b','청구할 때마다 새 번호를 받습니다. '),'고객센터에서 이번 건 번호를 받아 아래에 적어 주세요.');call('고객센터')}
  else{p.append(mk('b','받는 번호를 물어봐 주세요. '),'이 보험사는 확인된 팩스번호가 없습니다.');call('고객센터')}return p};
 const LB={ok:'✓ 팩스번호 확인함',wait:'팩스번호 있음, 확인 전',check:'번호 물어보기',customer:'고객님이 직접 접수'};
 /* 1. 보험사 고르는 칸에 번호 상태 */
 const chips=()=>{for(const b of document.querySelectorAll('#options .company')){if(b.querySelector('.iefx'))continue;const n=b.querySelector('.company-name')?.textContent.trim(),o=catalog[activeCategory].find(c=>c.name===n);if(!o)continue;const x={...o,category:categoryName(activeCategory)};const k=info(x).k;if(!LB[k])continue;let f=b.querySelector('.company-flags');if(!f){f=mk('span',null,'company-flags');b.append(f)}f.prepend(mk('span',LB[k],'iefx '+(k==='ok'?'ok':k==='wait'?'wait':'none')))}};
 /* 2. 보내기 전 확인 창 */
 const before=()=>{for(const s of document.querySelectorAll('#wdClaimFaxConfirmation>section.packet')){if(s.querySelector('.iefw'))continue;const n=s.querySelector('h3')?.textContent.split(' · ')[0],x=selected.find(c=>c.name===n);if(!x)continue;s.querySelector('h3').textContent=n+' 받는 팩스번호';s.querySelector('h3').after(say1(x))}};
 /* 3. 저장한 뒤: 한 보험사에 단추 하나 */
 const desk=()=>window.parent.wd09CustomerFiles,rec=co=>{const l=(desk()?.rows(window.__ieCust,'claims')||[]).filter(r=>(r.attachments||[]).some(a=>a.company===co));return l.sort((a,b)=>b.id-a.id)[0]};
 const result=(item,co)=>{const box=mk('div',null,'ieres');box.setAttribute('role','status');const ask=m=>{box.className='ieres';box.replaceChildren(mk('p',m||'웹팩스에서 보내셨으면 보낸 팩스함을 보고 눌러 주세요.'));const d=mk('div'),mkb=(t,v)=>{const b=mk('button',t);b.type='button';b.onclick=async()=>{for(const q of d.children)q.disabled=true;try{const r=rec(co),D=desk(),who=window.__ieCust;if(!r)throw Error('저장한 청구를 찾지 못했습니다. 청구 목록에서 열어 주세요.');const at=new Date().toISOString();await D.save(who,'claims',{...r,updated:at,faxResults:[...(r.faxResults||[]).filter(y=>y.company!==co),{company:co,outcome:v,confirmedAt:at}]},()=>window.__ieCust===who&&desk()===D);
   box.className='ieres '+(v==='성공'?'done':'bad');box.replaceChildren(mk('p',v==='성공'?'✓ 보냄으로 적었습니다. 보험사에서 접수 문자가 오면 청구 목록에서 접수완료로 바꿔 주세요.':'보내지 못한 것으로 적었습니다. 번호를 확인하고 위 단추로 다시 보내실 수 있습니다.'));const e=mk('button','고치기');e.type='button';e.onclick=()=>ask();const w=mk('div');w.append(e);box.append(w)}catch(e){ask(e.message)}};return b};d.append(mkb('보낸 것 확인함','성공'),mkb('못 보냄','실패'));box.append(d)};ask();item.append(box)};
 const after=()=>{const p=document.getElementById('wd59-saved-packet');if(!p||p.dataset.ie)return;p.dataset.ie=1;
  const k=[...p.children],items=k.filter(e=>e.classList.contains('sectionpad')),batch=k.find(e=>e.tagName==='SECTION');
  const hd=mk('div',null,'iehd');hd.append(mk('h3','저장했습니다. 이제 팩스로 보내세요.'));
  k[0].hidden=true;p.querySelector(':scope>h3')?.remove();const intro=p.querySelector(':scope>p.hint')||k[2];intro.textContent='아직 보험사로 가지 않았습니다. 보내기는 웹팩스 화면에서 직접 누르십니다.';p.prepend(hd,intro);
  k.at(-1).hidden=true;const cl=document.getElementById('correctClaim');if(cl){const t=cl.textContent;cl.textContent='닫기';document.getElementById('claimDialog').addEventListener('close',()=>{cl.textContent=t},{once:true})}if(items.length<2&&batch)batch.hidden=true;
  items.forEach((it,i)=>{const x=selected[i];if(!x)return;const lb=it.querySelector('label'),ck=lb.querySelector('input');if(items.length<2)ck.hidden=true;lb.lastChild.textContent=lb.lastChild.textContent.replace(' · 전송 대기','');
   lb.after(say1(x));const go=it.querySelector('.actions a.link');if(go){go.textContent='PDF 받고 웹팩스 열기';const dl=it.querySelector('.actions button');dl.textContent='PDF만 받기';const cp=it.querySelectorAll('.actions button')[1];if(cp)cp.textContent='수신번호 복사';const nb=it.querySelector('input[type=tel]');if(nb?.value&&typeof faxFormat==='function')nb.value=faxFormat(nb.value)||nb.value;
    const o=mk('ol',null,'ie3');for(const [n,t] of [['1','위 단추를 누르시면 PDF를 받고, 번호가 복사되고, 웹팩스가 열립니다.'],['2','웹팩스에서 받는 번호를 붙여 넣고, 받은 PDF를 붙입니다.'],['3','번호와 장수를 보시고 직접 보내기를 누르십니다.']]){const l=mk('li');l.append(mk('i',n),mk('span',t));o.append(l)}it.querySelector('.actions').after(o);
    const g=[...it.querySelectorAll('a.link')].find(a=>a!==go);const st=[...it.querySelectorAll('p.hint')].at(-1);if(st)st.textContent='';result(it,x.name)}})};
 /* 까닭을 모르는 영어 한 마디로 끝나던 저장 실패를 우리말로 */
 const plain=()=>{for(const i of ['wdClaimFaxSaveStatus','wdClaimSaveStatus']){const e=document.getElementById(i),v=e?.textContent.trim();if(v&&!/[가-힣]/.test(v))e.textContent='저장하지 못했습니다. 인터넷과 로그인을 확인하시고 다시 눌러 주세요. 사진이 많아 6MB를 넘으면 저장되지 않으니 사진 수를 줄여 주세요. 급하시면 위에서 PDF를 먼저 받아 두실 수 있습니다.'}};
 let q=0;const run=()=>{q=0;for(const f of [chips,before,after,plain])try{f()}catch(e){console.warn('claim',e.message)}};
 new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(document.body,{childList:true,subtree:true});run();
}catch(e){console.warn('claim',e.message)}};
const add=h0=>{const h=window.IESIGN?IESIGN.add(h0):h0;return add1(h)};
const add1=h=>h.includes('<\/style><\/head><body>')||/<\/body>/i.test(h)?h.replace(/<\/head>/i,()=>'<style>'+CSS+'<\/style><\/head>').replace(/<\/body>/i,()=>'<script>('+inner+')('+JSON.stringify(FX)+')<\/script><\/body>'):h;
return {fix,add,FX}})();
