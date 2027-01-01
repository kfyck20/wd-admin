"use strict";
/* F31-5R1: KST policy clock; retain source date/time, normalize for comparisons. */
const F31Effect=(()=>{
const validDate=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T00:00:00Z"))&&new Date(d+"T00:00:00Z").toISOString().slice(0,10)===d;
const validTime=t=>typeof t==="string"&&/^(?:[01]\d:[0-5]\d|2[0-3]:[0-5]\d|24:00)$/.test(t);
function normalize(date,time){
 if(!validDate(date)||!validTime(time))return null;
 let d=date,t=time;
 if(t==="24:00"){d=new Date(Date.parse(d+"T00:00:00Z")+86400000).toISOString().slice(0,10);t="00:00";if(!validDate(d))return null;}
 const ms=Date.parse(d+"T"+t+":00+09:00");if(!Number.isFinite(ms))return null;
 return {date:d,time:t,ms,sourceDate:date,sourceTime:time,rolled:time==="24:00"};
}
const ms=(d,t)=>normalize(d,t)?.ms??NaN;
const describe=n=>!n?"미확인":n.rolled?n.sourceDate+" 24:00 = "+n.date+" 00:00 (KST)":n.date+" "+n.time+" (KST)";
const expiryDate=(date,time)=>normalize(date,time)?.date||(validDate(date)?date:"");
function continuity(oldDate,oldTime,newDate,newTime){
 const end=normalize(oldDate,oldTime),start=normalize(newDate,newTime);
 if(!end||!start)return {ok:false,kind:"unknown",label:"종료·개시 시각 미확인",end,start};
 const diff=start.ms-end.ms,mins= Math.abs(diff)/60000;
 return {ok:diff===0,kind:diff>0?"gap":diff<0?"overlap":"same",diffMinutes:diff/60000,end,start,label:diff>0?"효력 공백 "+mins+"분":diff<0?"효력 중복 "+mins+"분 · 종료·개시 재확인":"종료·개시 시각 일치"};
}
const boundaryText=(...items)=>items.filter(n=>n?.rolled).map(describe).join(" / ");
return {validDate,validTime,normalize,ms,describe,expiryDate,continuity,boundaryText};
})();
if(typeof module!=="undefined")module.exports=F31Effect;
