// 견본 열기: 원래 앱 파일은 고치지 않고 읽기만 해서, 공동체 이름과 그림을 바꿔 연다. 앱이 새 판이 되면 견본도 저절로 새 판이다.
(async()=>{'use strict';const here=new URL('.',document.currentScript.src).href,rooms=new URL('..',here).href,at=p=>new URL(p,rooms).href,app=new URLSearchParams(location.search).get('app');
const V='?v=s1',get=async u=>{const r=await fetch(u,{credentials:'omit'});if(!r.ok)throw Error(u);return r},swap=(t,a,b)=>{if(!t.includes(a))throw Error('swap '+a);return t.split(a).join(b)};
const show=(t,path)=>{history.replaceState(null,'',at(path));document.open();document.write(t);document.close()};
try{
 if(window.top===window)throw Error('alone');
 if(app==='church'){let t=await (await get(at('church/index.html'))).text();
  /* 마을 안에 끼운 것이 아니라 혼자 여는 모습으로 */
  t=swap(t,'<script src="../scope.js"></script>','<script>window.parent=window</script><script src="'+here+'scope.js'+V+'"></script>');return show(t,'church/')}
 const set=JSON.parse(sessionStorage.getItem('MYON:SALES:NAME')||'{}'),name=(String(set.name||'').replace(/[^\p{L}\p{N} ]/gu,'').trim()||'우리 공동체').slice(0,14),pic=({flower:'flower.jpg',garden:'garden.webp',gate:'gate.webp'})[set.pic]||'flower.jpg';
 const c=name.charCodeAt(name.length-1),open=c>=44032&&c<=55203?(c-44032)%28===0:false;
 const named=t=>t.replace(/신양교회_7여전도회/g,()=>'신양교회_'+name.replace(/ /g,'_')).replace(/7여전도회가 되/g,()=>name+(open?'가':'이')+' 되').replace(/7여전도회/g,()=>name).replace(/우리 여전도회/g,'우리 모임').replace(/여전도회 (카카오톡|직책|공지)/g,'공동체 $1');
 const src=await (await get(at('grace-member/index.html'))).text(),parts=JSON.parse(src.match(/const parts=(\[[^\]]+\])/)[1]),ver=src.match(/version="(\w+)"/)[1],Q=src.match(/const Q="([^"]+)"/)[1];
 /* 회원용 앱의 여는 글에서 색 바꾸는 방법만 빌려 쓴다 */
 const tone=src.slice(src.indexOf('const tone='),src.indexOf('html=recolor(html)')),lend=document.createElement('script');lend.textContent='window.SalesTone=(()=>{'+tone+';return recolor})()';document.head.append(lend);const recolor=window.SalesTone;
 const buf=await Promise.all(parts.map(async p=>(await get(at('grace/'+p+'?v='+ver))).arrayBuffer()));let t=new TextDecoder().decode(await new Blob(buf).arrayBuffer());
 t=swap(t,'src="../scope.js"','src="'+here+'scope.js'+V+'"');t=named(recolor(t));
 let m=await (await get(at('grace-member/member.js'+Q))).text();m=swap(m,'document.currentScript?.src||location.href',JSON.stringify(at('grace-member/member.js')));m=swap(m,"art('flower.jpg')","art('"+pic+"')");
 m=swap(m,"'text gmOffice'))};","'text gmOffice')+'<p class=\"mkBy\">마이온에서 만들었어요</p>')};");
 m=swap(m,"if(!entrance.hidden)gateScreen();render();","const mk0=gateScreen;gateScreen=function(c){mk0(c);const b=document.createElement('button');b.type='button';b.className='gmBtn mkIn';b.textContent='들어가 보기';b.onclick=testMemberEntry;const n=document.createElement('p');n.className='mkBy';n.textContent='마이온에서 만들었어요';entrance.querySelector('.gateWrap').append(b,n)};if(!entrance.hidden)gateScreen();render();");
 if(/<\/script/i.test(m))throw Error('script');
 const css='.gm #gateForm,.gm .gmFoot,.gm .gmHelpBox{display:none!important}.gm .gateWrap .mkIn{width:100%;margin:6px 0 0}.gm #gardenEntry .gateWrap .mkBy,.gm .mkBy{display:block!important;margin:22px 0 4px!important;text-align:center;font-size:15px!important;color:#756f72!important}';
 const end=t.lastIndexOf('</body>');t=t.slice(0,end)+'<link rel="stylesheet" href="font/font.css'+Q+'"><link rel="stylesheet" href="member.css'+Q+'"><style>'+css+'</style><script>'+named(m)+'</script>'+t.slice(end);
 show(t,'grace-member/')
}catch(e){console.warn(String(e));document.getElementById('say').textContent=e.message==='alone'?'견본은 분양관에서 열어 주세요.':'견본을 불러오지 못했어요. 나갔다가 다시 열어 주세요.'}})();
