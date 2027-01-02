/* 마을의 온이. 갈 곳은 마을의 길(testRoutes)을 그대로 쓰고, 일정은 나의 집과 같은 기록함을 읽고 넣는다 */
(()=>{'use strict';if(!window.MyonOni||typeof testRoutes!=='object')return;const $=s=>document.querySelector(s),HOME='../rooms/merge-review/test73.html',P='WD:MYON:TEST30:',KEY='myon-test31-study-v1',say=(t,f)=>[t,()=>window.MyonOni.ask(t)],to=(t,h)=>[t,()=>{location.href=HOME+h}];
const load=()=>{const r=localStorage.getItem(P+KEY);if(!r)return {agenda:[],people:[],records:[],days:{}};const d=JSON.parse(r);if(!Array.isArray(d.agenda)||!Array.isArray(d.people)||!Array.isArray(d.records)||!d.days)throw Error('invalid');return d},save=d=>{localStorage.setItem(P+KEY,JSON.stringify(d));dispatchEvent(new Event('storage'))};
const go=k=>{location.href=testRoutes[k]};
window.MyonOni.start({here:'',night:()=>document.documentElement.dataset.p==='night',agenda:()=>{try{return load().agenda}catch{return []}},add(r){const d=load();d.agenda.push({id:crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2),...r});save(d)},done(x){const d=load(),r=d.agenda.find(y=>y.id===x.id);if(!r)return false;r.done=true;save(d)},
 agendaLink:()=>to('일정 열기','#study/schedule'),go,mail(){let n=false;try{n=localStorage.getItem(P+'myon-test27-home-mailbox-v1:welcome-read')!=='1'}catch{}return {act:'give',t:n?'대표님, 새 편지 왔어요! 얼른 열어 보세요.':'아직 새 편지는 없어요. 받으신 편지, 다시 읽어 보실래요?',a:[to('우편함 열기','#door/mail')]}},
 light(n){$('.zone [data-phase='+(n?'night':'day')+']')?.click();setTimeout(()=>$('.oni-live')?.classList.toggle('night',n),0)},
 rest:()=>[['나의 집에서 쉬기',()=>go('myhome')],to('기도실로','#prayer')],miss:()=>[['부모님 집으로',()=>go('parents')]],meal:()=>[to('식탁으로','#table')],pray:()=>[to('기도실로','#prayer'),['예수나무교회',()=>go('church')]],
 find(k){const r=[[/거실/,'거실','#living'],[/식탁/,'가족 식탁','#table'],[/서재/,'서재','#study'],[/침실/,'침실','#bed'],[/취미방|피아노/,'취미방','#hobby'],[/기도실/,'기도실','#prayer'],[/앨범|사진/,'앨범이 있는 거실','#living']].find(x=>x[0].test(k));return r&&{t:`네, ${r[1]}로 같이 가요.`.replace('실로','실로').replace('탁로','탁으로').replace('방로','방으로'),go:()=>{location.href=HOME+r[2]}}},
 tips:()=>[say('오늘 일정 알려 줘'),say('민주 집 가자'),say('오늘 좀 지쳤어')],allName:'공간 모두 보기',all(){const b=$('.vp-now');if(!b)return window.MyonOniOld?.();if($('.vp-rooms')?.hidden)setTimeout(()=>b.click(),30)}});
/* 지도의 말풍선을 눌러도 온이가 온다 */
document.addEventListener('click',e=>{if(e.target.closest('.m2say')&&!e.target.closest('a'))window.MyonOni.open()})})();
