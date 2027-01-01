/* F24-N27-04: local synthetic TEST only. No production/customer data or network submission.
   Existing F24 claim flow and matching engine unchanged. */
const assets=new URL('./f24-04-assets/',import.meta.url);
const pdfjs=await import(new URL('pdfjs/pdf.min.mjs',assets));
pdfjs.GlobalWorkerOptions.workerSrc=new URL('pdfjs/pdf.worker.min.mjs',assets).href;
const manifest=Object.freeze({
 '5ef0865c47a01a63066f0f27843bc95f6ee47e0ac4e141c607f7b63045dac0a8':{customer:'demo-a',contract:'DEMO-A-01',insurer:'가상 손해보험 A',product:'가상 실손 및 수술 담보',edition:'DEMO-2026-01'},
 '2547b35b2a02eb669ae5a89c10bc49a9cb19f6c65c1546c5a12c7672be9fa140':{customer:'demo-a',unreadable:true}
});
const FORM_HASH='b5116af4e9ebce90c7652c53aee28d0567d176f86cb0afd353bb761323ee7720';
const formUrl=new URL('../test-assets/claims-db-standard-20260731.pdf',import.meta.url);
const sha=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
const read=async url=>{const r=await fetch(url);if(!r.ok)throw Error('TEST 원본을 열 수 없습니다.');return new Uint8Array(await r.arrayBuffer())};
const open=bytes=>pdfjs.getDocument({data:bytes.slice(),cMapUrl:new URL('pdfjs/cmaps/',assets).href,cMapPacked:true,standardFontDataUrl:new URL('pdfjs/standard_fonts/',assets).href,isEvalSupported:false,disableFontFace:false,enableXfa:false}).promise;
const normalize=s=>s.normalize('NFC').replace(/\s+/g,' ').trim();
function extractRows(pages,meta,eventKinds){
 const out=[];let unmapped=0;
 for(let i=0;i<pages.length;i++){
  const t=normalize(pages[i]);if(!t){unmapped++;continue}
  const identity=['보험사: '+meta.insurer,'상품: '+meta.product,'계약식별자: '+meta.contract,'판본: '+meta.edition].every(v=>t.includes(v));
  if(!identity){unmapped++;continue}
  const rule=t.match(/(제\d+조)\s+(실손|수술비)\s+지급조건:\s*(.*?)\s+추가확인:\s*(.*)$/);
  if(!rule||!rule[3]||!rule[4]){unmapped++;continue}
  const type=rule[2], event=type==='실손'?'진료비 발생':'수술 시행';
  out.push({page:i+1,article:rule[1],type,quote:rule[3],limit:rule[4],status:eventKinds.includes(event)?'청구 검토 후보':'사고 사실 확인 필요'});
 }
 return {rows:out,unmapped};
}
async function inspect(bytes,scope,events){
 if(bytes.byteLength>15*1024*1024)throw Error('15MB 이내 가상 검수 PDF만 사용하세요.');
 const hash=await sha(bytes),meta=manifest[hash];
 if(!meta)throw Error('원본 해시/판본 불일치 · 분석 보류. 등록된 가상 원본만 사용합니다.');
 if(!scope||scope.id!==meta.customer)throw Error('선택 고객과 원본 계약이 일치하지 않습니다. 이전 원문을 사용하지 않습니다.');
 if(!meta.unreadable&&!scope.contracts.some(c=>c.id===meta.contract&&c.insurer===meta.insurer&&c.product===meta.product))throw Error('계약 식별·보험사·상품 불일치 · 검토 보류.');
 const doc=await open(bytes);try{
  if(doc.numPages>20)throw Error('가상 TEST 페이지 제한 초과');
  const pages=[];
  for(let n=1;n<=doc.numPages;n++){let page=await doc.getPage(n);let tc=await page.getTextContent();pages.push(tc.items.map(x=>x.str||'').join(' '))}
  if(!pages.some(t=>t.trim()))throw Error('텍스트 미판독 · OCR/원문 확인 필요. 지급 판단을 하지 않습니다.');
  if(meta.unreadable)throw Error('텍스트 미판독 판정용 파일입니다.');
  const result=extractRows(pages,meta,events);
  if(!result.rows.length)throw Error('판본·조항의 필수 근거가 확인되지 않았습니다.');
  return {...result,hash,edition:meta.edition,contract:meta.contract};
 }finally{await doc.destroy()}
}
/* Add transparent TEST markings to existing original PDF pages; preserve original text,
   vector content and page sequence. Source hash is verified before any output. */
function validDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
 const [y,m,d]=value.split('-').map(Number);
 if(y<1900||y>9999||m<1||m>12||d<1||d>31) return false;
 const dt=new Date(Date.UTC(y,m-1,d));
 return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
}
async function makeForm(scope,confirmed,incidentDate){
 if(!scope||!['demo-a','demo-b'].includes(scope.id)||!confirmed||!validDate(incidentDate))throw Error('가상 고객과 가상 사고일 확인이 필요합니다.');
 const bytes=await read(formUrl);if(await sha(bytes)!==FORM_HASH)throw Error('공식 서식 원본 버전 불일치. 출력 중지.');
 const {PDFDocument}=await import(new URL('pdf-lib.mjs',assets));
 const doc=await PDFDocument.load(bytes);if(doc.getPageCount()!==6)throw Error('공식 서식 원본 페이지 수 불일치.');
 for(let n=0;n<doc.getPageCount();n++){
  const page=doc.getPage(n),{width,height}=page.getSize(),scale=2,c=document.createElement('canvas');
  c.width=Math.ceil(width*scale);c.height=Math.ceil(height*scale);const ctx=c.getContext('2d');
  ctx.scale(scale,scale);ctx.fillStyle='#a32626';ctx.font='bold 11px "Noto Sans CJK KR", sans-serif';ctx.textAlign='center';ctx.fillText('가상자료 TEST · 제출 금지 · 서명/동의 미작성',width/2,14);
  if(n===0){ctx.textAlign='left';ctx.fillStyle='#1a3690';ctx.font='bold 9px "Noto Sans CJK KR", sans-serif';
   ctx.fillText(scope.id==='demo-a'?'가상 고객 A':'가상 고객 B',151,146);
   const [y,m,d]=incidentDate.split('-');ctx.fillText(y,116,373);ctx.fillText(m,162,373);ctx.fillText(d,196,373);
  }
  const overlay=await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(Error('PDF 표시 변환 실패')),'image/png'));
  const img=await doc.embedPng(await overlay.arrayBuffer());page.drawImage(img,{x:0,y:0,width,height});c.width=1;c.height=1;
 }
 return new Blob([await doc.save({updateFieldAppearances:false})],{type:'application/pdf'});
}
let scope=null,events=()=>[],readVersion=0,formVersion=0,url=null;
let status,output,formStatus,download,formDate,confirm;
const $=id=>document.getElementById(id);
function clear(){readVersion++;formVersion++;if(url){URL.revokeObjectURL(url);url=null}if(status)status.textContent='등록된 가상 PDF를 선택하세요.';output?.replaceChildren();if(formStatus)formStatus.textContent='서명·동의·주민번호·계좌는 입력하지 않습니다.';if(download){download.hidden=true;download.removeAttribute('href')}if(confirm)confirm.checked=false;if(formDate)formDate.value='';}
const panel=$('f2404Panel');
if(panel){
 status=$('f2404Status');output=$('f2404Output');formStatus=$('f2404FormStatus');download=$('f2404Download');formDate=$('f2404Date');confirm=$('f2404Confirm');
 function textRow(r){const box=document.createElement('div');box.className='prep-card';for(const [tag,txt] of [['strong',r.type+' · '+r.status],['p','PDF '+r.page+'쪽 · '+r.article],['p',r.quote],['p','추가 확인: '+r.limit]]){const node=document.createElement(tag);node.textContent=txt;box.append(node)}return box}
 async function run(bytesFn){const before=++readVersion;const selectedScope=scope;const selectedEvents=[...events()];output.replaceChildren();status.textContent='원본 식별 후 PDF 페이지를 읽는 중…';try{const b=await bytesFn();if(before!==readVersion)return;const result=await inspect(b,selectedScope,selectedEvents);if(before!==readVersion)return;status.textContent='원본 일치 · '+result.edition+' · '+result.rows.length+'개 조항 · 미판독 '+result.unmapped+'쪽 · 보험금 확정 아님';for(const r of result.rows)output.append(textRow(r));}catch(e){if(before===readVersion)status.textContent=e.message}}
 $('f2404Read').onclick=()=>run(()=>read(new URL('fixtures/DEMO-A-terms.pdf',assets)));
 $('f2404Unreadable').onclick=()=>run(()=>read(new URL('fixtures/unreadable.pdf',assets)));
 $('f2404File').onchange=e=>{const f=e.target.files?.[0];if(f)run(async()=>new Uint8Array(await f.arrayBuffer()));e.target.value=''};
 $('f2404Form').onclick=async()=>{const before=++formVersion;const selectedScope=scope;const approved=confirm.checked;const date=formDate.value;if(url)URL.revokeObjectURL(url);url=null;download.hidden=true;download.removeAttribute('href');formStatus.textContent='공식 서식 해시 확인 · 가상 필드 작성 중…';try{const pdf=await makeForm(selectedScope,approved,date);if(before!==formVersion)return;url=URL.createObjectURL(pdf);download.href=url;download.download='F24-04-DB-'+selectedScope.id+'-TEST.pdf';download.hidden=false;formStatus.textContent='공식 원본 6쪽을 보존한 가상 작성본 · 다운로드 후 인쇄 가능 · 제출 금지';}catch(e){if(before===formVersion)formStatus.textContent=e.message}};
 for(const x of [confirm,formDate])x.addEventListener('change',()=>{formVersion++;if(url)URL.revokeObjectURL(url);url=null;download.hidden=true;download.removeAttribute('href');formStatus.textContent='입력값 변경됨 · 다시 작성하세요.'});
 document.getElementById('prepEvents').addEventListener('change',()=>{readVersion++;output.replaceChildren();status.textContent='진료 사실이 바뀌었습니다. PDF를 다시 판독하세요.'});
}
window.IEF2404={bind(v,s,getEvents){scope=s;events=getEvents;clear();if(panel)panel.hidden=v!=='sample'}};
window.addEventListener('pagehide',clear);
window.dispatchEvent(new Event('ie-f2404-ready'));
export {inspect,extractRows,makeForm,sha,validDate};
