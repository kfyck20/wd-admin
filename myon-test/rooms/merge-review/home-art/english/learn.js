// 카카오톡에서 받은 주소를 누르면 여기로 온다. 누구인지 한 번만 묻고, 민주의 한마디를 이 기기에 넣은 뒤 에스더의 하루 10분을 연다.
(()=>{'use strict';const G=window.EstherGift,root=document.querySelector('.gift'),pane=root.querySelector('.ee-pane'),bubble=root.querySelector('.ee-say'),ua=navigator.userAgent,el=(n,c,t)=>{const x=document.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x},btn=(t,f,c)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b},say=s=>bubble.textContent=s;
let g,stay=false;const card=()=>{const c=el('div','card');c.append(el('small','','민주 선생님의 오늘 한마디'),Object.assign(el('b','',g.en),{lang:'en'}),el('span','',g.ko));return c};
let load=null;const lesson=w=>load??=new Promise((ok,no)=>{const s=el('script');s.src='english.js?v=7';s.dataset.who=w;s.dataset.bg=w==='mina'?'../../../13/mina47/live/live.webp':'';s.onload=ok;s.onerror=()=>{load=null;s.remove();no()};document.body.append(s)});
function draw(){const w=G.who();if(!g){say('주소가 다 오지 않았어요.');pane.replaceChildren(el('p','ee-sub','카카오톡에서 받은 주소를 한 번 더 눌러 주세요.'));return}
 if(/KAKAOTALK/i.test(ua)&&!stay){say('민주가 새 말을 보냈어요!');pane.replaceChildren(card(),btn('인터넷으로 열기',()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href)},'ee-main'),el('p','tip','카카오톡 안에서는 에스더가 말을 잘 못 들어요. 안 열리면 오른쪽 아래 점 세 개를 누르고 "다른 브라우저로 열기"를 눌러 주세요.'),btn('여기서 그냥 하기',()=>{stay=true;draw()},'ee-link'));return}
 if(!w){say('민주가 새 말을 보냈어요! 누구세요?');const r=el('div','ee-you');for(const [k,t] of [['mom','민주 엄마예요'],['mina','민아예요']]){const b=btn('',()=>{G.iam(k);start(k)});b.append(el('b','',t));r.append(b)}pane.replaceChildren(card(),r);return}
 const seen=G.list(w).find(x=>x.i===g.i)?.done,m=w==='mom';lesson(w).catch(()=>{});say(seen?(m?'이 말은 벌써 배우셨어요. 정말 잘하셨어요!':'이 말은 벌써 배웠어. 정말 잘했어!'):(m?'대표님, 민주가 새 말을 보냈어요!':'민아야, 언니가 새 말을 보냈어!'));
 pane.replaceChildren(card(),btn(seen?(m?'다음 이야기 배우기':'다음 이야기 배우기'):(m?'에스더와 시작하기':'에스더랑 시작하기'),()=>start(w),'ee-main'),btn(m?'민주 엄마가 아니에요':'민아가 아니에요',()=>{G.iam('');location.reload()},'ee-link'))}
async function start(w){if(!G.put(w,g)){say('이 휴대폰에 적지 못했어요. 저장 자리를 확인해 주세요.');return}try{await lesson(w)}catch{say('연결이 잠깐 끊겼어요. 한 번 더 눌러 주세요.');return}draw();window.EstherEnglish10.open()}
addEventListener('popstate',()=>setTimeout(draw,0));addEventListener('hashchange',()=>{g=G.open(location.hash.slice(1));draw()});
g=G.open(location.hash.slice(1));draw()})();
