/* 접은 PC 메뉴: 방 단추에 마우스를 올리거나 키보드로 오면 그 방의 업무를 옆에 펼친다.
   메뉴에 있는 단추를 그대로 복사해 보이므로 권한과 여는 길은 같다. */
(()=>{const box=document.createElement('div');box.id='navfly';box.hidden=true;box.setAttribute('role','group');document.body.append(box);
let at=null,t=0,touch=false;const nav=()=>document.querySelector('aside.iehome-nav.is-folded'),fc=()=>document.body.classList.contains('role-fc'),wide=()=>innerWidth>820;
const items=b=>{const n=nav();if(!n||!b)return [];if(b.dataset.a==='oall')return [b,...(fc()?[]:n.querySelectorAll('.ie-nav-utilities>a.ie-nav-link'))];
 const s=b.closest('.ie-nav-room[data-r]');return s&&b.classList.contains('ie-nav-room-name')?[...s.querySelectorAll('.ie-nav-child')].filter(x=>!(fc()&&x.dataset.a==='privateRoom')):[]};
const hide=()=>{clearTimeout(t);if(at)at.classList.remove('fly');at=null;box.hidden=true};
const show=b=>{clearTimeout(t);const l=items(b);if(!l.length||!wide())return hide();if(at===b&&!box.hidden)return;hide();at=b;b.classList.add('fly');box.replaceChildren();
 const h=document.createElement('b');h.textContent=b.dataset.a==='oall'?'바로가기':b.title;box.setAttribute('aria-label',h.textContent);box.append(h);
 for(const x of l){const c=document.createElement(x.localName);if(x.localName==='a'){c.href=x.href;if(x.target){c.target=x.target;c.rel='noopener noreferrer'}c.textContent=x.textContent.trim()+(x.target?' ↗':'')}else{c.type='button';c.dataset.a=x.dataset.a;c.textContent=x.dataset.a==='oall'?'모든 업무 찾기':x.title}if(x!==b&&x.classList.contains('on')){c.className='on';c.setAttribute('aria-current','page')}box.append(c)}
 box.hidden=false;const r=b.getBoundingClientRect();box.style.top=Math.max(8,Math.min(r.top-6,innerHeight-box.offsetHeight-8))+'px'};
const btn=e=>{const b=e.target.closest?.('aside.iehome-nav.is-folded button[data-a]');return b&&!b.classList.contains('ie-nav-toggle')?b:null},later=()=>{clearTimeout(t);t=setTimeout(hide,260)};
document.addEventListener('pointerdown',e=>{touch=e.pointerType==='touch';if(!e.target.closest?.('#navfly,aside.iehome-nav'))hide()},true);
document.addEventListener('mouseover',e=>{if(touch)return;const b=btn(e);if(b)return show(b);if(e.target.closest?.('#navfly'))return clearTimeout(t);if(at&&!box.contains(document.activeElement))later()});
document.addEventListener('focusin',e=>{const b=btn(e);if(b){if(b.matches(':focus-visible'))show(b)}else if(at&&!box.contains(e.target))hide()});
/* 손가락으로는 처음 누르면 업무가 펼쳐지고, 한 번 더 누르면 그 방으로 간다 */
document.addEventListener('click',e=>{const b=btn(e);if(b&&touch&&at!==b&&items(b).length){e.preventDefault();e.stopImmediatePropagation();return show(b)}if(b||e.target.closest?.('#navfly :is(button,a)')||e.target.closest?.('.ie-nav-toggle'))setTimeout(hide)},true);
document.addEventListener('keydown',e=>{if(box.hidden||!at)return;const l=[...box.querySelectorAll('button,a')],i=l.indexOf(document.activeElement);
 if(e.key==='Escape'){const b=at;e.stopPropagation();if(i>=0)b.focus();hide()}
 else if(i<0&&e.key==='ArrowRight'&&document.activeElement===at){e.preventDefault();l[0].focus()}
 else if(i>=0&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();l[(i+(e.key==='ArrowDown'?1:l.length-1))%l.length].focus()}
 else if(i>=0&&(e.key==='ArrowLeft'||e.key==='Tab')){e.preventDefault();at.focus();hide()}},true);
addEventListener('resize',hide)})();
