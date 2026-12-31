/* 모바일 명함 새 모습(대표님, 2026-12-31 "이대로 만들어 TEST에 올리기").
   - 원본 허브의 명함 화면이 그려 놓은 단추와 글을 옮기고 크게 할 뿐, 지우거나 저장 방식을 바꾸지 않는다
   - 새로 더한 것은 보험사 전화 찾기(n05/how.js의 30곳)와 보내기 전 안내 하나
   - 고객이 여는 실제 명함은 운영 화면이라 여기서 바뀌지 않는다. 그 사실을 화면에도 적는다 */
window.IECARD=(()=>{
const CSS=`
.mc{--p:linear-gradient(100deg,#34206f,#7b3191);background:#eaecf0!important;padding-bottom:0!important}
.mc .hero{background:var(--p)!important;display:grid!important;grid-template-columns:auto 1fr;column-gap:14px;align-items:center;text-align:left!important;padding:22px 20px 46px!important;min-height:0!important}
.mc .hero::before,.mc .hero::after,.mc .halo{display:none!important}
.mc .hero .portrait{grid-row:1/3;width:80px!important;height:80px!important;margin:0!important;border-radius:50%!important;border:3px solid #f0c95a!important;object-fit:cover;position:static!important}
.mc .hero .mc-ph{display:grid;place-items:center;background:#fff;color:#5b2c83;font:800 22px/1 sans-serif;font-family:inherit;font-style:normal}
.mc .heroName{display:block!important;text-align:left!important;align-self:end;margin:0!important;grid-column:2}.mc .heroName h2{display:inline;font-size:28px!important;letter-spacing:-.04em!important;color:#fff!important;margin:0 7px 0 0!important}.mc .heroName span{font-size:16px!important;color:#fff!important;white-space:nowrap}
.mc .hero .brand{grid-column:2;align-self:start;text-align:left!important;font-size:16px!important;color:#fff!important;margin:3px 0 0!important}
.mc .hero .intro{grid-column:1/3;text-align:left!important;font-size:19px!important;font-weight:700;line-height:1.45!important;color:#fff!important;margin:14px 0 0!important;white-space:pre-line;max-width:none!important}
.mc-top{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:9px;margin:-30px 14px 14px;position:relative;z-index:2}
.mc-big{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:5px;background:#fff!important;border:0!important;border-radius:16px!important;min-height:92px;padding:10px 4px!important;color:#1c2433!important;text-decoration:none;box-shadow:0 3px 10px #0002!important;cursor:pointer;font-family:inherit}
.mc-big b{font-size:17px;font-weight:800;white-space:nowrap}.mc-big.on{background:#f6c744!important}.mc-em{width:40px;height:40px;object-fit:contain;flex:none}
.mc-top :focus-visible,.mc-act :focus-visible,#mcTel :focus-visible{outline:3px solid #7b3191;outline-offset:2px}
.mc .inside{margin:0!important;padding:0 14px 14px!important;background:none!important;display:flex!important;flex-direction:column;gap:11px}.mc .inside>*{margin:0!important}
.mc .inside h3{font-size:19px;color:#1c2433;margin:4px 2px 0!important}
.mc .services{display:grid!important;gap:9px!important;padding:0!important}
.mc .service,.mc .service.claim{display:flex!important;align-items:center;gap:13px!important;background:#fff!important;color:#1c2433!important;border:0!important;border-radius:15px!important;min-height:66px!important;padding:10px 14px!important;box-shadow:0 1px 4px #0001!important;text-align:left;width:100%;font-family:inherit;cursor:pointer}
.mc .service strong{flex:1;font-size:19px!important;font-weight:800;color:#1c2433!important;line-height:1.3}.mc .service strong small{display:block;font-size:15.5px;font-weight:500;color:#4d576b}.mc .service>span{color:#7b3191!important;font-size:26px!important}.mc .service .tile{width:40px!important;height:40px!important;flex:none}
.mc .surface{box-shadow:0 1px 4px #0001!important;border:0!important;border-radius:15px!important}
.mc .info .inforow{font-size:17px!important;color:#1c2433!important}.mc .certChip{background:#eaecf0!important;border:0!important;color:#1c2433!important;font-size:15.5px!important;min-height:40px}
.mc .social span{font-size:15px!important;color:#1c2433!important}
.mc .cardfoot{display:block!important;background:none!important;border:0!important;padding:0 14px 16px!important}.mc .cardfoot button{width:100%;min-height:52px;font-size:18px!important;background:#fff!important;color:#5b2c83!important;border:1.5px solid #c5cbd8!important;border-radius:14px!important;font-weight:800}
.mc .cardstatus:empty{display:none}.mc .cardstatus{font-size:16px!important;color:#1c2433!important;padding:0 16px 14px!important;margin:0!important}
#mcTel{width:min(440px,100vw);max-width:100vw;height:min(860px,100dvh);max-height:100dvh;margin:auto;border:0;border-radius:18px;padding:0 0 20px;background:#eaecf0;color:#1c2433;overflow:auto}#mcTel::backdrop,#mcAsk::backdrop{background:#1c2433aa}
#mcTel header{position:sticky;top:0;z-index:1;background:#fff;display:flex;align-items:center;gap:10px;padding:8px 14px}#mcTel h2{font-size:21px;margin:0}.mc-x{border:0;background:none;font:700 17px/1 sans-serif;font-family:inherit;color:#5b2c83;min-height:44px;padding:0 8px;cursor:pointer}
#mcTel input{display:block;width:calc(100% - 28px);box-sizing:border-box;margin:12px 14px;border:2px solid #7b3191;border-radius:13px;min-height:50px;padding:0 14px;font:500 18px/1.3 sans-serif;font-family:inherit;background:#fff;color:#1c2433}
.mc-list{display:grid;gap:9px;margin:0 14px}.mc-list a{display:flex;align-items:center;gap:13px;background:#fff;border-radius:15px;padding:10px 14px;min-height:62px;box-sizing:border-box;text-decoration:none;color:#1c2433}.mc-list span{flex:1;min-width:0}.mc-list b{display:block;font-size:19px}.mc-list small{font-size:16px;color:#4d576b}.mc-list u{text-decoration:none;background:#1b7a50;color:#fff;font-weight:800;font-size:17px;border-radius:11px;padding:10px 15px}
.mc-list .icl{width:44px;height:44px;flex:none;object-fit:contain;border-radius:12px;display:grid;place-items:center;background:#eaecf0;font:800 13px/1.1 sans-serif;font-family:inherit;color:#1c2433;text-align:center}
#mcTel p{margin:14px 18px 0;font-size:15.5px;line-height:1.5;color:#4d576b}
body.embedded{background:#eaecf0!important}
.wrap[data-profile-mode=view] .cardEditorBar{display:none!important}
.wrap[data-profile-mode=view] .paneltitle{display:none!important}
body.embedded .wrap[data-profile-mode=view] .grid{background:none!important}
body.embedded .wrap[data-profile-mode=edit] .cardEditorBar{background:#eaecf0!important}
.wrap[data-profile-mode=edit] #save{background:linear-gradient(100deg,#34206f,#7b3191)!important;color:#fff!important}
.photoEdit{background:#fff!important}.switch{background:#eaecf0!important}
.mc-act{background:#fff;border-radius:18px;padding:16px;color:#1c2433;min-width:0}
.mc-st{margin:0 0 11px;font-size:16px;line-height:1.45;font-weight:700;color:#4d576b}.mc-st[data-on=true]{color:#125c3a}
.mc-send{display:block;width:100%;min-height:58px;border:0;border-radius:15px;background:linear-gradient(100deg,#34206f,#7b3191)!important;color:#fff!important;font:800 20px/1.2 sans-serif;font-family:inherit;cursor:pointer}.mc-act button:disabled{background:#d5d9e2!important;color:#5a6375!important;cursor:default;border-color:#d5d9e2!important}
.mc-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:9px 0 16px}.mc-3 button{min-height:50px;border:1.5px solid #c5cbd8;border-radius:12px;background:#fff;color:#1c2433;font:800 16px/1.2 sans-serif;font-family:inherit;padding:4px;cursor:pointer}
.mc-act h3{font-size:18px;margin:0 0 9px}.mc-ck{display:flex;flex-wrap:wrap;gap:7px}.mc-ck button{min-height:44px;border:0;border-radius:11px;padding:0 13px;font:800 16px/1 sans-serif;font-family:inherit;background:#dff3e8;color:#125c3a;cursor:pointer}.mc-ck [data-s=off]{background:#eaecf0;color:#4d576b}.mc-ck [data-s=no]{background:#fff3cf;color:#6b4a00}
.mc-fold,.mc-g{display:none}
#mcAsk{width:min(400px,calc(100vw - 28px));box-sizing:border-box;border:0;border-radius:18px;padding:22px;color:#1c2433}#mcAsk h2{font-size:22px;margin:0 0 9px}#mcAsk p{font-size:17px;line-height:1.5;margin:0 0 14px}#mcAsk a,.mc-no{display:grid;place-items:center;min-height:52px;box-sizing:border-box;width:100%;border:1.5px solid #c5cbd8;border-radius:14px;background:#fff;color:#5b2c83;font:800 18px/1 sans-serif;font-family:inherit;text-decoration:none;margin:9px 0;cursor:pointer}#mcAsk small{display:block;font-size:16px;color:#125c3a;font-weight:700}
#profileQrDialog[open]{width:min(440px,100vw);max-width:100vw!important;height:min(760px,100dvh);max-height:100dvh;border:0!important;border-radius:20px!important;text-align:center;color:#1c2433!important;background:#fff}
#profileQrDialog header{display:block!important;position:relative;padding-top:52px}#profileQrDialog header button{position:absolute;right:0;top:0;min-height:44px;font-size:16px;padding:0 16px}#profileQrDialog h2{font-size:18px!important;color:#4d576b;font-weight:600}.mc-qn{font-size:30px;font-weight:800;margin:4px 0 0}#profileQrDialog canvas{width:min(290px,74vw)!important;margin:18px auto!important}.mc-qt{display:block;font-size:26px;line-height:1.35}#profileQrDialog small{display:block;font-size:16px;color:#4d576b;margin-top:8px}
@media(max-width:700px){
body.embedded .wrap[data-profile-mode=view] .grid{grid-template-areas:"preview" "act" "ga" "basic" "brand" "gb" "jumps" "pref"!important;gap:11px!important;padding:0!important}
.mc-act{grid-area:act}.mc-ga{grid-area:ga}.mc-gb{grid-area:gb}#jumps29{grid-area:jumps}
.wrap[data-profile-mode=view] .mc-fold{display:block;width:100%;min-height:46px;border:0;background:none;color:#5b2c83;font:800 17px/1 sans-serif;font-family:inherit;cursor:pointer;margin:2px 0 -6px}
.wrap[data-profile-mode=view]:not(.mc-all) #preview .mc-more{display:none}
.wrap[data-profile-mode=view] .mc-g{display:flex;align-items:center;gap:10px;text-align:left;background:#fff;border:0;border-radius:15px;padding:12px 16px;min-height:66px;color:#1c2433;font-family:inherit;cursor:pointer}.mc-g span{flex:1}.mc-g b{display:block;font-size:19px}.mc-g small{font-size:15.5px;color:#4d576b}.mc-g i{font-style:normal;font-size:24px;color:#7b3191;transition:transform .2s}.mc-g[aria-expanded=true] i{transform:rotate(180deg)}
.wrap[data-profile-mode=view]:not(.mc-oa) :is(.base27,.brand27),.wrap[data-profile-mode=view]:not(.mc-ob) :is(#jumps29,.pref27){display:none!important}
#mcTel,#profileQrDialog[open]{height:100dvh;width:100vw;border-radius:0!important;margin:0}
}
@media(prefers-reduced-motion:reduce){.mc-g i{transition:none}}
`;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 원본 화면은 바깥 그림 주소를 막아 두어 그림을 글자로 바꿔 넣는다 */
const PIC={},pic=async u=>PIC[u]??=new Promise(y=>{const i=new Image;i.onload=()=>{try{const c=document.createElement('canvas'),k=Math.min(1,120/i.naturalWidth);c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);y(c.toDataURL('image/png'))}catch{y('')}};i.onerror=()=>y('');i.src=u});
const fill=root=>root.querySelectorAll('img[data-p]').forEach(i=>{const u=i.dataset.p;i.removeAttribute('data-p');pic(u).then(d=>d?i.src=d:i.remove())});
const em=n=>`<img class="mc-em" alt="" data-p="n05/img/${n}.webp">`;
const how=()=>window.N05HOW?Promise.resolve(window.N05HOW):new Promise((y,n)=>{const s=document.createElement('script');s.src='n05/how.js?v=1';s.onload=()=>y(window.N05HOW);s.onerror=n;document.head.append(s)});
const list=h=>h.LIST||h.list||h.R||h.ALL||[];
const own=()=>{try{return !!window.IELINK?.same?.()}catch{return false}};

const phones=async d=>{let m=d.getElementById('mcTel');if(!m){m=d.createElement('dialog');m.id='mcTel';m.setAttribute('aria-label','보험사 전화 찾기');m.innerHTML='<header><button type="button" class="mc-x">‹ 명함</button><h2>보험사 전화 찾기</h2></header><input type="search" placeholder="보험사 이름 (예: 삼성)" aria-label="보험사 이름"><div class="mc-list"></div><p>번호와 상담 시간은 2026년 12월 28일에 살펴본 것이에요. 보험사가 바꿀 수 있어요.</p>';d.body.append(m);
 m.querySelector('.mc-x').onclick=()=>m.close();const box=m.querySelector('.mc-list');let L=[];try{L=list(await how())}catch{}
 if(!L.length)box.innerHTML='<p>보험사 전화를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>';
 const put=q=>{const k=q.replace(/\s/g,'').toUpperCase(),o=L.filter(x=>!k||[x.name,...(x.alias||[])].some(n=>n.replace(/\s/g,'').toUpperCase().includes(k)));box.innerHTML=o.map(x=>`<a href="tel:${x.tel.replace(/[^0-9]/g,'')}">${(window.IELOGO?.(x.name)||'').replace(/ src="/,' data-p="')}<span><b>${esc(x.name)}</b><small>${esc(x.tel)}</small></span><u>전화</u></a>`).join('')||(L.length?'<p>찾는 이름이 없어요. 짧게 적어 보세요.</p>':box.innerHTML);fill(box)};if(L.length)put('');m.querySelector('input').oninput=e=>L.length&&put(e.target.value)}
 m.querySelector('input').value='';m.querySelector('input').dispatchEvent(new d.defaultView.Event('input'));m.showModal();m.scrollTop=0};

/* 고객이 보는 명함 한 장 */
const dress=(d,card)=>{if(!card||card.classList.contains('mc'))return;card.classList.add('mc');
 const hero=card.querySelector('.hero'),ins=card.querySelector('.inside'),sv=card.querySelector('.services'),foot=card.querySelector('.cardfoot');if(!hero||!ins||!sv||!foot)return;
 const name=hero.querySelector('h2')?.textContent.trim()||'';if(!hero.querySelector('.portrait')&&name){const p=d.createElement('i');p.className='portrait mc-ph';p.setAttribute('aria-hidden','true');p.textContent=name.slice(0,2);hero.prepend(p)}
 const top=d.createElement('div');top.className='mc-top';
 const big=(e,i,t)=>{e.className='mc-big';e.innerHTML=em(i)+'<b>'+t+'</b>';top.append(e)};
 const tel=card.querySelector('.info a[href^="tel:"]');if(tel){const a=d.createElement('a');a.href=tel.href;big(a,'phone','전화하기')}
 const talk=[...sv.querySelectorAll('a.service')].find(a=>a.querySelector('strong')?.textContent==='카카오톡 상담');if(talk)big(talk,'mobile','카톡 상담');
 const vc=foot.querySelector('[data-action=vcard]');if(vc)big(vc,'card','연락처 저장');
 top.firstElementChild?.classList.add('on');hero.after(top);
 const more=d.createElement('div');more.className='mc-more';ins.before(more);more.append(ins,foot);
 const h=d.createElement('h3');h.textContent='무엇이 필요하세요?';sv.before(h);ins.prepend(h,sv);
 const row=(e,i,sub)=>{const t=e.querySelector('.tile');if(i&&t)t.outerHTML=em(i);if(sub)e.querySelector('strong').insertAdjacentHTML('beforeend',`<small>${sub}</small>`)};
 const f=d.createElement('button');f.type='button';f.className='service mc-tel';f.innerHTML=em('ins-car')+'<strong>보험사 전화 찾기<small>사고 접수, 청구, 고객센터</small></strong><span aria-hidden="true">›</span>';f.onclick=e=>{e.stopPropagation();phones(d)};
 const cl=sv.querySelector('.claim'),bd=sv.querySelector('[data-board]');if(cl){row(cl,'hospital','실손24에서 청구해요');cl.after(f)}else sv.prepend(f);
 for(const s of sv.querySelectorAll('a.service:not(.claim)'))if(/예약/.test(s.textContent))row(s,'calendar');
 if(bd){row(bd,'note','새 소식과 안내');sv.append(bd)}
 const so=ins.querySelector('.socials'),inf=ins.querySelector('.info'),de=ins.querySelector('.designs');for(const e of [so,inf,de])if(e)ins.append(e);
 const sh=foot.querySelector('[data-action=share]');if(sh&&sh.lastChild)sh.lastChild.textContent='이 명함 보내기';
 fill(card)};

const app=f=>{const d=f.contentDocument,w=f.contentWindow;if(!d||d.__mc||!d.getElementById('editProfile')||!d.getElementById('summary27'))return;d.__mc=1;
 const $=i=>d.getElementById(i),wrap=d.querySelector('.wrap'),grid=d.querySelector('.grid');
 const l=d.createElement('style');l.id='ie-card';l.textContent=CSS;d.head.append(l);
 const live=()=>{if(!own())return '';try{return w.publicAddress('WD90001')}catch{return ''}};
 /* 원래 주소를 알 수 있으면 원래 것을 쓴다. 이음온에서는 명함 서버에 이어져 있지 않아, 로그인하신 대표님께만 이미 공개된 실제 명함 주소를 쓴다 */
 const was=w.editorShareUrl;w.editorShareUrl=()=>{let u='';try{u=was()}catch{}return u||live()};
 const act=d.createElement('section');act.className='mc-act';act.innerHTML=`<p class="mc-st" role="status"></p><button type="button" class="mc-send">고객님께 명함 보내기</button><div class="mc-3"><button type="button" data-m="qr">QR 보기</button><button type="button" data-m="copy">링크 복사</button><button type="button" data-m="edit">명함 고치기</button></div><h3>고객님께 보이는 것</h3><div class="mc-ck"></div>`;
 $('summary27').prepend(act);
 const st=act.querySelector('.mc-st'),send=act.querySelector('.mc-send'),B=k=>act.querySelector(`[data-m=${k}]`);
 const see=()=>{const u=w.editorShareUrl(),on=!!u;send.disabled=B('qr').disabled=B('copy').disabled=!on;st.dataset.on=on;st.textContent=on?(live()===u&&!$('copyCard').matches(':enabled')?'고객님은 지금 쓰시는 실제 명함을 보세요. 여기서 고친 것은 이 기기에만 남아요.':'고객님께 보이는 중이에요.'):'연습 화면이라 보내기는 쉬어요. 로그인하신 화면에서 보낼 수 있어요.'};
 const ck=act.querySelector('.mc-ck'),chips=()=>{const v={photo:!$('portrait27').hidden,phone:$('phone27').textContent!=='미등록',email:$('email27').textContent!=='미등록',kakao:!!d.querySelector('[data-key=kakao]')?.value,intro:$('intro27').textContent!=='미등록'},n={photo:'사진',phone:'전화',kakao:'카톡',email:'이메일',intro:'소개말'};ck.innerHTML='';for(const k in n){const on=d.querySelector(`[data-vis27=${k}]`)?.checked!==false,b=d.createElement('button');b.type='button';b.dataset.s=!v[k]?'no':on?'on':'off';b.textContent=!v[k]?n[k]+' 넣기':on?'✓ '+n[k]:n[k]+' 숨김';b.onclick=()=>{(v[k]?$('privacy27'):d.querySelector('[data-go27=profile]')).click();const i=k==='photo'?null:d.querySelector(`[data-key=${k}]`);if(!v[k]&&i)setTimeout(()=>i.focus(),60)};ck.append(b)}};
 /* 보내기 전에 어떤 명함이 가는지 한 번 보여 드린다 */
 const ask=d.createElement('dialog');ask.id='mcAsk';ask.innerHTML='<h2>고객님께 명함 보내기</h2><p>고객님이 여는 실제 명함 주소를 보내요. 여기서 새로 고친 모습은 아직 실제 명함에 들어가 있지 않아요.</p><a target="_blank" rel="noopener">먼저 열어 보기 ↗</a><button type="button" class="mc-send">보내기</button><button type="button" class="mc-no">닫기</button><small role="status"></small>';d.body.append(ask);
 const say=t=>{ask.querySelector('small').textContent=t},copy=async u=>{try{await w.navigator.clipboard.writeText(u);return true}catch{const t=d.createElement('textarea');t.value=u;(ask.open?ask:d.body).append(t);t.select();const r=d.execCommand('copy');t.remove();return r}};
 send.onclick=()=>{const u=w.editorShareUrl();if(!u)return see();ask.querySelector('a').href=u;say('');ask.showModal()};
 ask.querySelector('.mc-send').onclick=async()=>{const u=w.editorShareUrl();if(w.navigator.share)try{await w.navigator.share({title:'모바일 명함',url:u});ask.close();return}catch(e){if(e.name==='AbortError')return}say(await copy(u)?'주소를 복사했어요. 카톡이나 문자에 붙여 넣으세요.':'복사하지 못했어요. 먼저 열어 보기에서 주소를 복사해 주세요.')};
 ask.querySelector('.mc-no').onclick=()=>ask.close();
 B('copy').onclick=async()=>{const u=w.editorShareUrl();if(!u)return see();st.textContent=await copy(u)?'주소를 복사했어요. 카톡이나 문자에 붙여 넣으세요.':'복사하지 못했어요. 다시 눌러 주세요.';setTimeout(see,5000)};
 B('edit').onclick=()=>$('editProfile').click();
 const qm=$('profileQrDialog');if(qm){qm.querySelector('h2').insertAdjacentHTML('afterend','<p class="mc-qn"></p>');qm.insertAdjacentHTML('beforeend','<strong class="mc-qt">휴대폰 카메라로<br>비춰 주세요</strong><small>명함이 바로 열려요</small>')}
 B('qr').onclick=()=>{if(!w.editorShareUrl())return see();if(qm)qm.querySelector('.mc-qn').textContent=$('name27').textContent;const q=$('qrProfile'),x=q.disabled;q.disabled=false;q.click();q.disabled=x};
 /* 휴대폰: 명함은 위쪽만, 나머지 내 정보는 두 줄로 접는다. PC는 모두 펼쳐 둔다 */
 const fold=d.createElement('button');fold.type='button';fold.className='mc-fold';fold.onclick=()=>{const o=wrap.classList.toggle('mc-all');fold.textContent=o?'접기':'고객님 화면 전체 보기';fold.setAttribute('aria-expanded',o)};fold.textContent='고객님 화면 전체 보기';fold.setAttribute('aria-expanded','false');$('preview').after(fold);
 [['a','내 정보와 브랜딩','사무실, 설계사 번호, 경력, 채널'],['b','내 바로가기와 설정','순서 편집, Drive, 알림']].forEach(([k,t,s])=>{const b=d.createElement('button');b.type='button';b.className='mc-g mc-g'+k;b.innerHTML=`<span><b>${t}</b><small>${s}</small></span><i aria-hidden="true">⌄</i>`;b.setAttribute('aria-expanded','false');b.onclick=()=>b.setAttribute('aria-expanded',wrap.classList.toggle('mc-o'+k));$('summary27').append(b)});
 const all=()=>{dress(d,d.querySelector('#preview .card'));dress(d,d.querySelector('#large .card'));chips();see()};
 new w.MutationObserver(all).observe($('preview'),{childList:true});if($('large'))new w.MutationObserver(all).observe($('large'),{childList:true});
 d.querySelectorAll('[data-vis27]').forEach(e=>e.addEventListener('change',()=>setTimeout(chips)));new w.MutationObserver(see).observe($('copyCard'),{attributes:true});new w.MutationObserver(()=>setTimeout(chips)).observe(wrap,{attributes:true,attributeFilter:['data-profile-mode']});
 all()};
/* 명함 화면이 옛 머리 높이만큼 짧아 아래가 비던 것 */
const hook=w=>{const s=w.document.createElement('style');s.textContent='#app #pg-mypage.on #wdnav-account-panel #wk-card>iframe,#app #pg-mypage.on.on #wdnav-account-panel #wk-card>iframe{height:calc(100dvh - 12px)!important}#pg-mypage.on{padding-bottom:0!important}';w.document.head.append(s);
 const go=f=>{try{if(f.closest('#wk-card'))app(f)}catch(e){console.error(e)}};w.document.addEventListener('load',e=>{if(e.target.tagName==='IFRAME')go(e.target)},true);w.document.querySelectorAll('#wk-card iframe').forEach(go)};
return hook})();
