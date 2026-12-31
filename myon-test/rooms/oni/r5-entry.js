/* TEST 전용. 인증은 기존 Google 웹앱에서 수행한다. 공개 소스에는 소유자 주소를 넣지 않는다. */
(()=>{'use strict';
const nav=document.querySelector('nav.loop');if(!nav||document.getElementById('oni-r5-entry'))return;
const key='myon-test:oni:r5-entry:v1';
const valid=v=>typeof v==='string'&&v.length<=260&&/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{12,180}\/exec$/.test(v);
const el=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);n.textContent=text;return n};
let url='';try{const v=localStorage.getItem(key);if(valid(v))url=v}catch(_){}
const css=el('style',{},`
.loop .oni-r5-wrap{display:flex;align-items:center;flex:0 0 auto;gap:0;min-width:0}
.loop .oni-r5-live{min-height:44px;padding:0 11px;background:#e7f1e4;color:#245034;font-size:15px;white-space:nowrap}
.loop .oni-r5-settings{min-width:36px;min-height:44px;font-size:19px;border-radius:99px;color:#245034}
#oni-r5-dialog{width:min(440px,calc(100% - 32px));max-width:none;border:1px solid #d9e1d3;border-radius:18px;background:#fffdf4;color:#2b3d31;padding:20px;box-shadow:0 12px 42px #18281950}
#oni-r5-dialog::backdrop{background:#12291d89}#oni-r5-dialog h2{font-size:21px;line-height:1.3;margin:0 0 10px}
#oni-r5-dialog p{font-size:14px;margin:0 0 14px}#oni-r5-dialog label{display:block;font-size:14px;font-weight:700}
#oni-r5-dialog input{width:100%;border:1px solid #9daf9e;border-radius:9px;padding:10px;font:inherit;margin:6px 0 10px}
#oni-r5-dialog .r5-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:9px}
#oni-r5-dialog button{padding:9px 12px;border:1px solid #aebdaf;border-radius:9px;font-weight:650;min-height:44px}
#oni-r5-dialog button[type=submit]{background:#2c5a40;color:white;border-color:#2c5a40}
#oni-r5-status{min-height:1.5em;color:#923b25}
@media(max-width:720px){.loop .oni-r5-live{padding:0 5px;font-size:14px;min-height:48px}.loop .oni-r5-settings{min-width:32px;min-height:48px}.loop .oni-r5-wrap{flex:0 0 auto}.loop>a{font-size:15px;padding:0 3px;min-width:0}.loop i{display:none}}
@media(max-width:340px){.loop .oni-r5-live{font-size:13px;padding:0 4px}.loop .oni-r5-settings{min-width:29px}.loop>a{font-size:14px}}
`);document.head.append(css);
const wrap=el('span',{id:'oni-r5-entry',class:'oni-r5-wrap'});
const link=el('a',{id:'oni-r5-open',class:'oni-r5-live',href:'#r5',title:'온이 본부 실시간 원장 R5'},'실시간 원장');
const settings=el('button',{type:'button',class:'oni-r5-settings','aria-label':'실시간 원장 연결 설정',title:'연결 설정'},'⚙');wrap.append(link,settings);nav.append(wrap);
const dlg=el('dialog',{id:'oni-r5-dialog','aria-labelledby':'oni-r5-heading'});
const form=el('form');const title=el('h2',{id:'oni-r5-heading'},'실시간 원장 연결');
const hint=el('p',{},'대표님 전용 R5 웹앱 주소를 이 브라우저에 한 번만 저장합니다. Google 로그인과 읽기 권한은 그대로 유지됩니다.');
const label=el('label',{for:'oni-r5-url'},'비공개 R5 웹앱 주소');
const input=el('input',{id:'oni-r5-url',type:'url',autocomplete:'off',spellcheck:'false',placeholder:'https://script.google.com/macros/s/…/exec'});
const status=el('p',{id:'oni-r5-status',role:'status','aria-live':'polite'});
const actions=el('div',{class:'r5-actions'}),remove=el('button',{type:'button'},'연결 해제'),cancel=el('button',{type:'button'},'취소'),save=el('button',{type:'submit'},'연결 저장');
actions.append(remove,cancel,save);form.append(title,hint,label,input,status,actions);dlg.append(form);document.body.append(dlg);
function sync(){if(valid(url)){link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.referrerPolicy='no-referrer';link.title='대표님 전용 R5 실시간 원장 열기'}else{link.href='#r5';link.removeAttribute('target');link.removeAttribute('rel');link.title='실시간 원장 연결 설정'}remove.disabled=!url}
function configure(){input.value=url;status.textContent='';dlg.showModal();input.focus()}
link.addEventListener('click',e=>{if(!valid(url)){e.preventDefault();configure()}});
settings.addEventListener('click',configure);
cancel.addEventListener('click',()=>dlg.close());
remove.addEventListener('click',()=>{url='';try{localStorage.removeItem(key)}catch(_){}sync();input.value='';status.textContent='연결을 해제했습니다.'});
form.addEventListener('submit',e=>{e.preventDefault();const v=input.value.trim();if(!valid(v)){status.textContent='Google Apps Script의 정확한 /exec 주소만 연결할 수 있습니다.';input.focus();return}url=v;try{localStorage.setItem(key,v)}catch(_){/* 이 탭에서는 연결 가능 */}sync();dlg.close();link.focus()});
sync();
})();
