/* F21-3: read-only facts from existing contract records; never infer payout. */
(() => {
'use strict';
const str=v=>typeof v==='string'?v.trim():'';
const array=v=>Array.isArray(v)?v:[];
const candidate=/암|종양|뇌|심장|심근|순환계|진단비|치료비|항암|수술|간병|입원|골절|질병|상해|실손|후유장해/;
const category=s=>/수술|간병|입원|일당|골절|상해|후유장해|실손/.test(s)?'surgery':'diagnosis';
const validLabel=s=>s.length>=2&&s.length<=65&&candidate.test(s)&&/^[가-힣A-Za-z0-9·ㆍ\s()\/＋+\-]+$/.test(s)&&!/(?:\d{6}|주민|전화|계좌|주소|생년|고객명|계약자|피보험자)/.test(s);
function amount(s){const m=/^([\d,]+(?:\.\d+)?)\s*(만원|원)$/.exec(s);if(!m)return null;const n=Number(m[1].replace(/,/g,''))*(m[2]==='만원'?10000:1);return Number.isSafeInteger(n)&&n>=0?n:null}
function parseLine(s){s=str(s);const m=/^(.{2,65}?)[：:=\s]+([\d,]+(?:\.\d+)?\s*(?:만원|원))$/.exec(s);if(m&&validLabel(m[1].trim()))return {label:m[1].trim(),value:amount(m[2].trim())};if(validLabel(s))return {label:s,value:null};return null}
function contractRows(c,d){
 const rows=new Map;for(const v of [...str(d.cov_summary).split(/[\n;；]/),...array(d.coverageTags)]){
  const p=parseLine(v);if(!p)continue;const old=rows.get(p.label);
  if(old){if(old.conflict)continue;if(old.before!==null&&p.value!==null&&old.before!==p.value){old.before=null;old.conflict=true;old.conditions='동일 담보명에 서로 다른 원문 금액 · 원수사 확인 필요'}else if(old.before===null&&p.value!==null){old.before=p.value;old.conditions='원본 기재 가입금액 · 지급조건·갱신 등 확인 필요'}continue}
  rows.set(p.label,{group:category(p.label),label:p.label,contract:c.id,before:p.value,after:null,conditions:p.value===null?'원본 보장명 · 가입금액·지급조건 확인 필요':'원본 기재 가입금액 · 지급조건·갱신 등 확인 필요'});
 }return [...rows.values()]
}
function requestRows(req){const d=req.data||{},names=[...array(d.covs),...array(d.consultCovs)];const seen=new Set;return names.map(parseLine).filter(x=>x&&!seen.has(x.label)&&seen.add(x.label)).map(x=>({group:category(x.label),label:x.label,contract:'new-source',before:null,after:null,conditions:'설계 의뢰 항목(원수사 산출서·약관 미검증)'}))}
function update(rows,contracts){const map=new Map(contracts.map(c=>[c.id,c]));return rows.filter(r=>map.has(r.contract)).map(r=>{const c=map.get(r.contract);return {...r,after:r.before!==null&&c.action==='유지'?r.before:r.before!==null&&c.action==='해지 예정'?0:null}})}
window.IEF21Coverage=Object.freeze({contractRows,requestRows,update,parseLine});
})();
