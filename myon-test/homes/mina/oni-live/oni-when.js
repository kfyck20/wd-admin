/* 말에서 날짜, 시각, 할 일을 알아듣는다. 마을, 나의 집, 민아 집의 온이가 함께 쓴다 */
(()=>{'use strict';
/* ---- 날짜와 시각 ---- */
const DAY=864e5,W='일월화수목금토',NUM={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12};
const seoul=()=>new Date(Date.now()+(window.MyonOniWhen?.shift?.()??324e5)),iso=d=>d.toISOString().slice(0,10),plus=n=>iso(new Date(+seoul()+n*DAY)),dow=s=>new Date(s+'T00:00:00Z').getUTCDay();
const gap=s=>Math.round((Date.parse(s)-Date.parse(plus(0)))/DAY),said=s=>{const n=gap(s),b=`${+s.slice(5,7)}월 ${+s.slice(8)}일 ${W[dow(s)]}요일`;return n===0?'오늘':n===1?'내일':n===2?'모레':b},full=s=>{const n=gap(s),b=`${+s.slice(5,7)}월 ${+s.slice(8)}일 ${W[dow(s)]}요일`;return n>=0&&n<3?['오늘','내일','모레'][n]+', '+b:b};
const clock=t=>{const h=+t.slice(0,2),m=+t.slice(3);return (h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'')};
// 말에서 날짜와 시각을 떼어 낸다. 나머지가 제목이 된다
function when(q){let s=q,date='',time='',m;const cut=x=>{s=s.replace(x,' ')};
 if(m=s.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/)){const y=seoul().getUTCFullYear(),f=y=>{const d=new Date(Date.UTC(y,m[1]-1,+m[2]));return d.getUTCMonth()===m[1]-1&&d.getUTCDate()===+m[2]?iso(d):''};date=f(y);if(date&&gap(date)<0)date=f(y+1);cut(m[0])}
 else if(m=s.match(/(오늘|내일|모레|글피)/)){date=plus({오늘:0,내일:1,모레:2,글피:3}[m[1]]);cut(m[0])}
 else if(m=s.match(/(\d{1,2})\s*일\s*(뒤|후)/)){date=plus(+m[1]);cut(m[0])}
 else if(m=s.match(/(이번\s*주|다음\s*주|담주)?\s*([월화수목금토일])요일/)){const t=seoul().getUTCDay(),w=W.indexOf(m[2]);if(m[1]){const mon=-((t+6)%7);date=plus(mon+(w+6)%7+(/이번/.test(m[1])?0:7))}else date=plus((w-t+7)%7);cut(m[0])}
 else if(m=s.match(/(?<![\d월])(\d{1,2})일(?!\s*(동안|간))/)){const d=seoul();let y=d.getUTCFullYear(),o=d.getUTCMonth();if(+m[1]<d.getUTCDate())o++;const r=new Date(Date.UTC(y,o,+m[1]));if(r.getUTCDate()===+m[1]){date=iso(r);cut(m[0])}}
 else if(/오늘밤|이따|저녁에/.test(s))date=plus(0);
 const ap=s.match(/(오전|아침|새벽|오후|낮|점심|저녁|밤)/)?.[1]||'';
 if(m=s.match(/(?:(오전|아침|새벽|오후|낮|점심|저녁|밤)에?\s*)?(\d{1,2}|열한|열두|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*시(?!간)\s*(?:(\d{1,2})\s*분|(반))?\s*(에|쯤|까지|부터)?/)||(m=s.match(/()(\d{1,2}):(\d\d)()()/))){let h=NUM[m[2]]||+m[2],n=m[4]?30:+(m[3]||0);const a=m[1]||ap;if(h<=24&&n<60){if(/오전|아침|새벽/.test(a))h=h===12?0:h;else if(/오후|점심|저녁|낮/.test(a))h=h<12?h+12:h;else if(a==='밤')h=h===12?24:h>=6&&h<12?h+12:h;else if(h>=1&&h<8)h+=12;if(h===24){h=0}time=String(h).padStart(2,'0')+':'+String(n).padStart(2,'0');cut(m[0])}}
 return {date,time,rest:s.replace(/\s+/g,' ').trim()}}
/* ---- 일정 ---- */
const ADD=/(넣어|적어|추가|등록|기록해|메모해|기억해|잡아|올려)\s*(줘|주세요|줄래|둬|놔|달라|해|요|$)|(추가|등록)해|잊지\s*(않게|말)/,LIST=/일정|할\s*일|스케줄|스케쥴|약속|계획/;
const name=s=>s.replace(ADD,' ').replace(/(나의\s*집\s*)?(일정|달력|할\s*일|스케줄)(에다가|에다|에|으로|로|을|를|도|이|좀)?(?=\s|$)/g,' ').replace(/(온이야|한나야|에스더야|있다고|있다|있어요?|가야\s*(해|돼)|잡혔어|좀|꼭|해\s*줘|줘|주세요|하게|하는\s*거|하는\s*것|이라고|라고)(?=\s|$|[.!?])/g,' ').replace(/[.!?~]/g,' ').replace(/^\s*(에|은|는|에는|까지|부터|쯤)\s+/,' ').replace(/\s+/g,' ').trim().replace(/(을|를|에|도)$/,x=>x).replace(/([가-힣]{2,})(을|를)$/,'$1');
window.MyonOniWhen={DAY,W,seoul,iso,plus,dow,gap,said,full,clock,when,ADD,LIST,name}})();
