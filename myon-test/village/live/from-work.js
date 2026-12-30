/* 이음온에서 퇴근하고 오면 대문이 아니라 사옥 문에서 나온다. 받는 것은 "이음온에서 왔다"는 표시 하나뿐이다. */
(()=>{'use strict';
const u=new URL(location.href);if(u.searchParams.get('from')!=='ieumon')return;
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,calm?Math.min(t,250):t));
u.searchParams.delete('from');history.replaceState(null,'',u.pathname+u.search+u.hash); // 새로고침하면 다시 나오지 않는다
const o=document.createElement('section');o.id='out31';o.setAttribute('aria-label','사옥에서 마을로 나오는 길');
o.innerHTML=`<div class="st"><img class="bg" src="live/work-front.webp" alt="바다 앞 사옥의 정문"><div class="in"><img class="hall" src="live/work-in.webp" alt=""></div><div class="glow"></div><div class="o" data-pose="smile"><i><img class="smile" src="live/oni-smile.webp" alt="온이"><img class="blink" src="live/oni-blink.webp" alt=""><img class="open" src="live/oni-welcome.webp" alt=""></i></div><div class="in"><img class="lf dl" src="live/work-dl.webp" alt=""><img class="lf dr" src="live/work-dr.webp" alt=""></div><div class="tn"></div></div><div class="talk" role="status"></div><button class="skip" type="button">바로 마을로</button>`;
document.body.append(o);root.classList.add('out31a');
const oni=o.querySelector('.o'),talk=o.querySelector('.talk');let done=false;
async function village(){if(done)return;done=true;root.classList.add('out31b');root.classList.remove('out31a');o.classList.add('gone');
 const say=document.querySelector('.say31');if(say){say.querySelector('strong').textContent='오늘도 수고하셨어요.';window.myon31Base?.('이제 집에서 편히 쉬어요.');const a=document.createElement('a');a.className='home31';a.href='../rooms/merge-review/test73.html#door';a.textContent='나의 집으로 가기';say.append(a);root.classList.add('cared31')}
 await wait(1300);o.remove();await wait(2600);root.classList.remove('out31b')}
o.querySelector('.skip').onclick=village;
(async()=>{await Promise.all([...o.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));await wait(500);if(done)return;
 o.classList.add('open','near');await wait(1700);if(done)return;oni.dataset.pose='open';
 talk.innerHTML='<strong>오늘도 수고하셨어요, 대표님.</strong><p>마이온 마을에 도착했어요. 이제 편히 쉬세요.</p>';o.classList.add('say');
 await wait(2300);if(done)return;oni.dataset.pose='smile';await wait(900);oni.dataset.pose='blink';await wait(170);oni.dataset.pose='smile';
 await new Promise(r=>setTimeout(r,calm?2600:900));village()})();
})();
