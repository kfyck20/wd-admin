/* F24-N27-03: preparation only; no network, persistence, signature or submission. */
(function(root){
'use strict';
const clean=(x,n=2000)=>String(x??'').trim().slice(0,n);
const kinds={'실손':'진료비 발생','진단비':'진단 확정','수술비':'수술 시행','입원비':'입원','간병비':'간병 이용'};
const guideDocs={'실손':['진료비 계산서·영수증','진료비 세부내역서','해당 시 처방전·약제비 영수증'],'진단비':['진단서','검사결과지 (해당 담보에 따라)'],'수술비':['수술확인서','수술기록지 (추가 확인 시)'],'입원비':['입퇴원확인서'],'간병비':['간병 이용·비용 증빙 (담보별 확인)']};
const refs={
 '삼성화재':{url:'https://www.samsungfire.com/v2/html/customer/13/G_030_010_010.html',note:'공식 필요서류 안내 · 진료 영수증은 법정 표준서식, 사고별 추가 자료 요청 가능. 온라인 청구 시 청구서·동의서 처리 방식 확인.'},
 'KB손해보험':{url:'https://www.kbinsure.co.kr/hompy/62/CG604010304.ec',note:'공식 질병 청구 서식·구비서류 안내 · 청구인 신분증 사본(미성년자 생략), 대리청구 동의 서식 별도. 급여·비급여 및 입원·통원에 따라 제출서류 확인.'}
};
const fixture={
 'DEMO-A-01':[
  {type:'실손',ref:'가상 약관 A 제1조 (연습 전용)',quote:'보장기간 중 발생한 가상 치료의 실제 진료비를 조건에 따라 보상합니다. 제외항목 및 자기부담금은 별도 확인합니다.',event:'진료비 발생',proof:'가상 진료비 증빙',limit:'제외항목·자기부담금·보장기간 확인'},
  {type:'수술비',ref:'가상 약관 A 제2조 (연습 전용)',quote:'보장기간 중 약관에서 정한 수술을 받은 때 수술비 지급 대상이 될 수 있습니다. 수술 정의와 제외수술을 확인합니다.',event:'수술 시행',proof:'가상 수술확인서',limit:'수술 정의·제외수술·보장기간 확인'}
 ]
};
function verifiedSource(source,contractId){return (source.contracts||[]).find(c=>c.id===contractId)}
function rows(source,events,edits={},sample=false){
 return (source.contracts||[]).flatMap(c=>{
  const list=root.IEF24Core.candidates({contracts:[c]});
  return list.map(item=>{
   const f=sample&&(fixture[c.id]||[]).find(t=>t.type===item.type);
   const v=edits[c.id+'|'+item.type];
   const linked=(c.termRefs||[]).some(t=>t.linked&&t.digest===v?.digest);
   const manual=(!sample&&v&&linked&&v.ref&&v.quote&&v.limit&&v.verified===true&&v.event===kinds[item.type])?v:null;
   const evidence=f||manual||null;
   const event=kinds[item.type];
   const occurred=event&&events.includes(event);
   return {...item,event:event||'사고 유형 확인',evidence,status:!evidence?'약관 원문 확인 필요':!occurred?'사고·진료 사실 확인 필요':'청구 검토 후보',why:!evidence?'담보명 또는 연결 제목만으로 지급조건을 확정하지 않습니다.':!occurred?'선택된 진료 사실과 지급조건 대조 필요':'원문 근거와 입력된 사건 유형이 일치합니다. 추가 조건과 보험사 심사 확인 필요'};
  });
 });
}
function prepare(source,events,input,car,edits={},sample=false){
 const date=clean(input.date,10),summary=clean(input.summary,500),analysed=rows(source,events,edits,sample);
 const relevant=analysed.filter(r=>events.includes(r.event));
 const groups=[...new Set(relevant.map(r=>r.insurer))].map(insurer=>{
  const items=relevant.filter(r=>r.insurer===insurer),confirmed=items.filter(r=>r.status==='청구 검토 후보');
  const official=car.find(c=>c.name===insurer);
  const rel=refs[insurer]||null;
  const docs=[...new Set(['보험금 청구서·개인정보 동의서 (접수 경로별 확인)',...items.flatMap(r=>guideDocs[r.type]||[])])];
  return {insurer,items,confirmed,docs,official:rel|| (official?{url:official.claim||official.homepage,note:'기존 보험사 공식 링크 · 해당 회사의 최신 구비서류와 양식 별도 확인'}:null),phone:official?.phone||'',draft:{customer:source.name,insurer,date:date||'미입력',summary:summary||'미입력',coverage:confirmed.map(r=>r.type),unverified:items.filter(r=>r.status!=='청구 검토 후보').map(r=>r.type),policy:items.map(r=>r.product),unknown:['청구인·수익자 본인 확인','증권번호·수익계좌 원본 확인','신분증·동의·서명 및 추가서류','보험사별 적용 조건·지급 여부'],sample}};
 });
 return {rows:analysed,groups,date,summary};
}
const api={kinds,fixture,refs,guideDocs,rows,prepare,verifiedSource};
if(typeof module!=='undefined')module.exports=api;else root.IEF24Prep=Object.freeze(api);
})(globalThis);
