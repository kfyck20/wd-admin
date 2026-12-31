/* 대표님 모습 바꾸기의 그림 도구: 업무센터 옷장(wd-work-center.html)의 그리는 부분을 그대로 옮긴 것. 업무센터 파일은 고치지 않는다 */
window.IEWEARART=(()=>{const officeBg153=0,headArt153=new Image(),garmentArt153=new Image(),avatarMoodOptions168=[['normal','평소'],['smile','웃음'],['focus','집중'],['tired','지침'],['fire','열정']];
const winter27=[['fleece','양털 더플','ivory'],['snow','눈꽃 가디건','navy'],['berry','체리 니트','rose'],['braid','배색 케이블','navy'],['argyle','아가일 리본','sage'],['pearl','진주 부클','purple']];
const executive27=[['atelier','배색 트위드','navy'],['camel','캐멀 재킷','ivory'],['silk','스카프 블라우스','ivory'],['button','진주 카디건','black'],['wrap','랩 니트','red'],['line','숄칼라 재킷','sage']];
const all27=winter27.concat(executive27);
const hair27=[['ribbon27','리본 웨이브'],['bun27','로우 번'],['pin27','진주 단발'],['roll27','볼륨 레이어']];
const hairBase27=(id,boss)=>({satin28:boss?'bob_c':'pony',ribbon27:boss?'bob_s':'wave',bun27:boss?'bob_short':'bob',pin27:boss?'bob_c':'bob',roll27:boss?'bob_c':'half'})[id]||id;
const colors27=['#f6e1c4','#839fc5','#ecacb7','#263453','#815043','#b49bcb','#263450','#bc845c','#f8eed7','#393444','#8d3049','#597775'];
function fabric27(k,c){let i=all27.findIndex(a=>a[0]===k&&a[2]===c);return i<0?wardrobeColor149(c):colors27[i]}
function accent27(c,h,side,back){
 const oval=(x,y,a,b,f,s)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill();if(s){c.lineWidth=.45;c.strokeStyle=s;c.stroke()}};
 if(h==='bun27'&&(side||back)){let x=side?-13:0,y=back?-6:-5;oval(x,y,6,5.5,'#563430','#312026');oval(x-1,y-2,3.8,1.6,'#855445');for(let i=-1;i<=1;i++)oval(x+i*1.8,y-4,.87,.86,'#fff0cb','#ac815a')}
 if(h==='ribbon27'){let x=side?-10:back?0:11,y=back?-18:-21;for(let k of [-1,1])oval(x+k*2.5,y,2.2,2.85,'#fff0cf','#9d6744');oval(x,y,1.1,1.25,'#e8b575','#865040')}
 if(h==='satin28'){oval(side?-9:back?0:10,-19,4,1.6,'#784250','#502f44');oval(side?-9:back?0:10,-19,1.15,1.2,'#edc68d')}if(h==='pin27')for(let i=0;i<4;i++)oval((side?-7:10)+i*1.35,-20+i,1,1,'#fffbe8','#b78455');
 if(h==='roll27'&&!side&&!back){for(const k of side?[-1]:[-1,1]){c.save();c.scale(k,1);c.beginPath();c.moveTo(13,-18);c.bezierCurveTo(18,-11,11,-7,17,-1);c.bezierCurveTo(12,0,11,-5,13,-10);c.fillStyle='#613930';c.fill();c.strokeStyle='#3e2630';c.lineWidth=.55;c.stroke();c.restore()}}
}

const officeHair146=[...hair27,['half','반묶음'],['pony','포니테일'],['straight','긴 생머리'],['wave','긴 웨이브'],['bob','단발']];
const ownerHair161=[...hair27,['bob','클래식 단발'],['bob_c','볼륨 C컬'],['bob_short','레이어드 숏단발'],['bob_line','일자 단발'],['bob_s','내추럴 S컬']];
const ownerHeads161=new Map();
function ownerHead161(hair){
 if(ownerHeads161.has(hair))return ownerHeads161.get(hair);
 const [index,ax,ay,drop]=({bob_c:[6,602,723,0],bob_short:[7,987,729,0],bob_line:[2,993,291,35],bob_s:[3,1383,291,49]})[hair]||[5,218,728,0];
 const [x,y,w,h]=headFrames153[index];
 const cv=document.createElement('canvas');cv.width=370;cv.height=370;
 const g=cv.getContext('2d'),dx=185+x-ax,dy=300+y-ay;
 if(!drop)g.drawImage(headArt153,x,y,w,h,dx,dy,w,h);
 else{
  // Keep the jaw line fixed. Finish the longer tips just above the shoulders.
  const split=ay-y;
  g.drawImage(headArt153,x,y,w,split,dx,dy,w,split);
  g.drawImage(headArt153,x,y+split,w,h-split,dx,300,w,drop);
  const px=g.getImageData(0,0,370,370),d=px.data;
  for(let i=0;i<d.length;i+=4){
   if(!d[i+3]||d[i]>186)continue;
   const light=(d[i]*.54+d[i+1]*.32+d[i+2]*.14);
   if(d[i+2]<d[i+1]-6||d[i]-d[i+1]>61)continue;
   d[i]=Math.min(207,light*1.47+2);d[i+1]=light*.93;d[i+2]=light*.75;
  }
  g.putImageData(px,0,0);
 }
 ownerHeads161.set(hair,cv);return cv;
}
const officeOutfits146=[['cream','아이보리 정장','#eee1cd','#d3b99b','#c7b5a2'],['navy','네이비 정장','#43536c','#65778f','#354158'],['rose','로즈 정장','#c18e99','#e2b5bf','#865a70'],['sage','세이지 캐주얼','#91a892','#c4d2b9','#687b66'],['whitejeans','흰 블라우스 · 청바지','#f8f4ec','#ffffff','#5479a5'],['knit','베이지 니트','#cfb798','#eaddc9','#645a53'],['skirt','블라우스 · 보라 스커트','#f8f3ed','#ffffff','#8d75b5'],['dress','차분한 원피스','#a58ab8','#cbb9da','#a58ab8'],['lavender','라벤더 캐주얼','#ae94cd','#d4c6e8','#566d9b']];
const wardrobeColors149=[['ivory','아이보리','#f4eee1'],['rose','로즈','#c9859c'],['navy','네이비','#354c73'],['sage','세이지','#91ad98'],['purple','보라','#a18acb'],['black','블랙','#34313d'],['red','레드','#b74355']];
const wardrobeTops149=[...winter27,['hoodie','후드티'],['sweat','맨투맨'],['cable','니트'],['blouse','블라우스'],['tweed','트위드 재킷'],['long','긴팔'],['jacket','정장 재킷'],['cardigan','카디건'],['shirt','셔츠'],['tee','반팔']];
const wardrobeBossTops153=[...executive27,['jacket','정장 재킷'],['tweed','트위드 재킷'],['blouse','블라우스'],['cable','니트'],['cardigan','카디건'],['shirt','셔츠'],['sweat','맨투맨'],['hoodie','후드티']];
const wardrobeShoes153=[['sneakers','운동화'],['loafers','로퍼'],['pumps','구두']];
const wardrobeBottoms149=[['slacks','슬랙스'],['jeans','청바지'],['skirt','짧은 치마'],['longskirt','긴 치마'],['wide','와이드 팬츠'],['shorts','반바지']];
const wardrobeDresses149=[['dress','원피스'],['pleat','플리츠 원피스']];
const wardrobeLegacy149={cream:['jacket','ivory','slacks','ivory'],navy:['jacket','navy','slacks','navy'],rose:['jacket','rose','skirt','rose'],sage:['long','sage','slacks','black'],whitejeans:['blouse','ivory','jeans','navy'],knit:['cable','ivory','slacks','black'],skirt:['blouse','ivory','skirt','purple'],dress:['dress','purple','none','purple'],lavender:['long','purple','jeans','navy']};
const wardrobePattern149=/^v2:(?:(?:blouse|knit|heart|cable|tee|long|hoodie|jacket):(?:ivory|rose|navy|sage|purple|black|red):(?:slacks|jeans|shorts|skirt):(?:ivory|rose|navy|sage|purple|black|red)|(?:dress|pleat):(?:ivory|rose|navy|sage|purple|black|red):none:(?:ivory|rose|navy|sage|purple|black|red))$/;
const wardrobePattern153=/^v3:(((atelier|camel|silk|button|wrap|line|fleece|snow|berry|braid|argyle|pearl|blouse|knit|heart|cable|tee|long|hoodie|jacket|sweat|tweed|cardigan|shirt):(ivory|rose|navy|sage|purple|black|red):(slacks|jeans|shorts|skirt|wide|longskirt):(ivory|rose|navy|sage|purple|black|red))|((dress|pleat):(ivory|rose|navy|sage|purple|black|red):none:(ivory|rose|navy|sage|purple|black|red))):(sneakers|loafers|pumps):(ivory|rose|navy|sage|purple|black|red)$/;
function validOutfit149(v){return typeof v==='string'&&(Object.hasOwn(wardrobeLegacy149,v)||wardrobePattern149.test(v)||wardrobePattern153.test(v));}
function decodeOutfit149(v){const [top,tc,bottom,bc,shoe='loafers',sc='black']=(wardrobePattern149.test(v)||wardrobePattern153.test(v))?v.split(':').slice(1):wardrobeLegacy149[v]||wardrobeLegacy149.whitejeans;return {top,tc,bottom,bc,shoe,sc};}
function encodeOutfit149(o){return 'v3:'+o.top+':'+o.tc+':'+o.bottom+':'+o.bc+':'+(o.shoe||'loafers')+':'+(o.sc||'black');}
function wardrobeColor149(id){return wardrobeColors149.find(x=>x[0]===id)?.[2]||'#f4eee1';}
function avatarDefault146(who,boss){return {hair:boss?'bob':who==='박수진'?'half':who==='김민아'?'pony':'straight',outfit:boss?'v3:jacket:navy:slacks:navy:loafers:black':who==='김민아'?'v3:cable:sage:slacks:navy:sneakers:ivory':'v3:cable:ivory:slacks:navy:sneakers:ivory'}}
const headFrames153=[[60,18,310,370,222,291],[465,20,320,350,589,301],[850,40,310,345,1000,293],[1203,30,350,365,1381,296],[1618,44,305,278,1777,304],[58,430,310,310,217,728],[430,432,345,318,612,734],[835,436,326,315,995,731],[1210,430,350,325,1356,724],[1622,442,320,320,1774,740]];
function paintHead153(c,boss,look){
 if(!headArt153.complete||!headArt153.naturalWidth)return false;
 if(boss&&!look.guest){
  const cv=ownerHead161(look.hair);
  const scale=(look.hair==='bob_line'||look.hair==='bob_s') ? .13 : .115;
  c.drawImage(cv,-185*scale,-300*scale-23,370*scale,370*scale);return true;
 }
 const index=look.guest?9:(look.who==='김민아'&&look.hair==='pony'?8:Math.max(0,['half','pony','straight','wave','bob'].indexOf(look.hair)));
 const [sx,sy,sw,sh,ax,ay]=headFrames153[index],k=.115;
 c.drawImage(headArt153,sx,sy,sw,sh,(sx-ax)*k,(sy-ay)*k-23,sw*k,sh*k);return true;
}
const garmentIndex153={hoodie:0,sweat:1,cable:2,knit:2,heart:2,blouse:3,tweed:4,long:5,jacket:6,cardigan:7,shirt:8,tee:9,slacks:10,jeans:11,wide:12,skirt:13,longskirt:13,shorts:14,dress:15,pleat:16,sneakers:17,loafers:18,pumps:19};
const garmentCache153=new Map();
function garmentSprite153(id,color){
 if(!garmentArt153.complete||!garmentArt153.naturalWidth)return null;
 const key=id+color;if(garmentCache153.has(key))return garmentCache153.get(key);
 const idx=garmentIndex153[id]??2,iw=garmentArt153.naturalWidth/5,ih=garmentArt153.naturalHeight/4,cv=document.createElement('canvas');cv.width=64;cv.height=60;
 const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(garmentArt153,(idx%5)*iw,Math.floor(idx/5)*ih,iw,ih,0,0,64,60);
 const im=c.getImageData(0,0,64,60),d=im.data,target=color.match(/\w\w/g).map(x=>parseInt(x,16));
 const maxLum=[6,10,11,13,18].includes(idx)?190:236;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<35){d[i+3]=0;continue;}let lum=(d[i]*.30+d[i+1]*.59+d[i+2]*.11);const gain=Math.min(1.20,lum/maxLum),h=Math.max(0,(gain-.8)*.35);for(let j=0;j<3;j++)d[i+j]=Math.min(255,Math.round(target[j]*gain+(255-target[j])*h));}
 c.putImageData(im,0,0);if(garmentCache153.size>100)garmentCache153.clear();garmentCache153.set(key,cv);return cv;
}
const slot28=['top','pants','skirt','dress','shoe','acc','hair','mood'],titles28=['상의','바지','치마','원피스','신발','액세서리','헤어','표정'];
const sw28=['#faf2dc','#db91a0','#81354c','#a490cb','#9cbfdb','#293955','#6b9181','#bd875d','#624239','#3b3845'];
const picks28=(names,colors)=>names.split('|').map((name,i)=>({name,col:'#'+colors.split(' ')[i]}));
const wardrobe28=[false,true].map(b=>{
const t=b?wardrobeBossTops153:wardrobeTops149;
let top=t.map(([id,name],i)=>({id,name,col:i<6?fabric27(id,t[i][2]):sw28[[5,8,0,4,3,6,2,1,5,0][i-6]]}));
top.push(...(b?[['silktie','실크 타이','f1dac3'],['double','더블 재킷','6b5252'],['boat','보트넥 니트','45706e'],['hound','체크 코트','b99b7b'],['jewel','비즈 니트','9e4d69'],['vest','롱 베스트','535973']]:[['tie','타이 블라우스','f9f3e9'],['vest','셔츠 베스트','8794af'],['sailor','세일러 니트','42547b'],['double','크롭 재킷','987862']]).map(([id,name,x])=>({id,name,col:'#'+x})));
const pants=picks28(b?'정장 슬랙스|더블 핀턱|세미 부츠컷|린넨 와이드|테이퍼드|벨트 슬랙스|센터 프레스|체크 팬츠|스트레이트 진|워싱 와이드|흑청 부츠컷|생지 데님|코듀로이|카브라 팬츠|벨벳 플레어|크롭 슬랙스|치노 팬츠|조거 팬츠|니트 팬츠|버뮤다':'슬랙스|투턱 슬랙스|부츠컷|와이드 팬츠|배기 팬츠|벨트 팬츠|핀스트라이프|체크 팬츠|일자 청바지|워싱 와이드|워싱 부츠컷|생지 데님|코듀로이|롤업 데님|플레어 팬츠|크롭 팬츠|카고 팬츠|조거 팬츠|골지 팬츠|반바지',b?'303849 c1a58b 53404b eee1c8 7e9390 4c3842 45546e 927b68 426185 6793ba 484659 273c5e 926346 7f968b 843e52 e0d3bc b39570 6c7577 c0b0a5 565266':'37405a 8b8493 363448 e7d8c2 998f82 714f48 3e516b b69990 4474a2 83aace 4f7ea6 273b61 c58258 557da8 905171 bab5cc 79836c 8f9da3 f9e9db 68829e');
const skirt=picks28(b?'슬릿 펜슬|롱 플리츠|새틴 미디|사선 랩|새틴 맥시|데님 미디|맞주름 A라인|울 스트레이트|소프트 플레어|바이어스 롱':'클린 미니|롱 플리츠|새틴 미디|랩 미디|새틴 롱|슬릿 데님|핀턱 미니|H라인 롱|코튼 플레어|머메이드 롱',b?'433b42 947764 b29a85 405865 805263 556880 aaa090 323c53 d6ccc0 435358':'443e49 c2b4a7 b69290 827875 babbc4 4b6885 454454 302e37 f3ecdf 705662');
const dress=picks28(b?'보트넥 니트|핀턱 셔츠|실크 랩|트위드 미디|새틴 드레이프':'골지 니트 롱|셔츠 플레어|저지 랩|뷔스티에|슬립 레이어드',b?'37455a c3a58c 805265 536057 52536a':'635359 a8bccb 834456 383540 758089');
const shoe=picks28(b?'가죽 로퍼|미들힐|가죽 스니커즈|앵클부츠|롱부츠|실내 슬리퍼|버클 플랫|슬링백|퍼 뮬|메리제인':'스웨이드 로퍼|슬링백 힐|레트로 러너|첼시 부츠|라이딩 부츠|니트 뮬|발레 플랫|새틴 스트랩|시어링 부츠|메리제인',b?'63392c 2e2735 f1e5cf 614035 352938 bba590 7c3542 b48164 d6bd99 464253':'583c33 512937 e5e2da 322f36 473531 d7b49c 8c4352 b69a8d c99261 322b36');
const acc=picks28(b?'골드 안경|진주 이어링|실크 스카프|브로치|가죽 토트|숄더백|체인 목걸이|헤어핀|실크 방도|클러치':'라운드 안경|하트 이어링|니트 머플러|진주 브로치|미니 토트|크로스백|펜던트|새틴 리본|슬림 헤어밴드|호보백',b?'967340 fffff0 a04d66 d0a055 825439 3a3546 e6c286 d6b96e 465778 853d51':'593947 e28699 8daecb f3cc68 c09469 4f547d dfbe84 df9fb4 ab95d5 97506e');
return {top,pants,skirt,dress,shoe,acc,hair:(b?ownerHair161:officeHair146).concat([['satin28',b?'새틴 단발':'새틴 포니']]).map(([id,name])=>({id,name})),mood:[...avatarMoodOptions168.slice(0,8),['wink','윙크'],['wow','놀람']].map(([id,name])=>({id,name}))}
});
function initial28(b,l){
 if(l.style28)return JSON.parse(JSON.stringify(l.style28));
 const w=wardrobe28[+b],o=decodeOutfit149(l.outfit),ix=(g,id)=>Math.max(0,w[g].findIndex(x=>x.id===id));
 const d={b,top:ix('top',o.top),pants:({jeans:8,wide:3,shorts:19})[o.bottom]||0,skirt:o.bottom==='skirt'?0:o.bottom==='longskirt'?1:-1,dress:o.bottom==='none'?+(o.top==='pleat'):-1,shoe:({sneakers:2,pumps:1})[o.shoe]||0,acc:-1,hair:ix('hair',l.hair),mood:ix('mood',l.mood),colors:{}};
 d.colors.top=fabric27(o.top,o.tc);d.colors.shoe=wardrobeColor149(o.sc);if(d.dress>=0)d.colors.dress=d.colors.top;
 if(o.bottom!=='jeans')d.colors[d.skirt>=0?'skirt':'pants']=wardrobeColor149(o.bc);return d
}
function item28(d,k){return wardrobe28[+d.b][k][d[k]]}
function color28(d,k){return d.colors[k]||item28(d,k)?.col||'#453744'}
function wear28(d,k,i){d[k]=i;delete d.colors[k];if(k==='pants')d.skirt=-1;if(['skirt','pants','top'].includes(k))d.dress=-1}
function model28(d,l){return {...l,style28:d,hair:item28(d,'hair').id,mood:item28(d,'mood').id,mood168:item28(d,'mood').id}}
function shade29(col,f){
 return 'rgb('+col.slice(1).match(/../g).map(h=>Math.round(parseInt(h,16)*(1-Math.abs(f))+Math.max(0,f)*255)).join(',')+')'
}
function pen28(c){
 const fill=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.lineWidth=w||.48;c.strokeStyle=s;c.stroke()}};
 const L=(f,w,...a)=>{c.beginPath();c.lineCap='round';c.lineJoin='round';for(let i=0;i<a.length;i+=2)i?c.lineTo(a[i],a[i+1]):c.moveTo(a[i],a[i+1]);fill(null,f,w)};
 const P=(f,s,...a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)i?c.lineTo(a[i],a[i+1]):c.moveTo(a[i],a[i+1]);c.closePath();fill(f,s)};
 const R=(x,y,w,h,r,f,s)=>{c.beginPath();c.roundRect(x,y,w,h,r);fill(f,s)};
 const O=(x,y,w,h,f,s)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,7);fill(f,s)};
 const G=(col,x,w)=>{const g=c.createLinearGradient(x,0,x+w,0);for(let [k,v] of [[0,-40],[.27,25],[.53,0],[.86,-18],[1,-47]])g.addColorStop(k,'rgb('+col.slice(1).match(/../g).map(a=>Math.min(255,Math.max(0,parseInt(a,16)+v))).join(',')+')');return g};
 return {L,P,R,O,G}
}
function shoe28(c,d,side,back){
 const {L,P,R,O,G}=pen28(c),i=d.shoe,f=color28(d,'shoe'),ink='#392735',g=G(f,-3.6,8),gold='#f9d692',white='#fff5db';
 const boot=i===3||i===4||i===8,h=i===4?11:i===3||i===8?6:3.6;
 if(boot){R(-3.05,-h,6.1,h-1,.9,g,ink);L('#fff6',.54,-1.9,-h+.9,-1.9,-3);R(-3.3,-h,6.6,1.45,.4,i===8?white:f,ink);if(i===3)R(-2,-5,2.1,3,.6,'#32293788')}
 const heel=i===1||i===7,slip=i===5;
 if(heel)R(-3,-2,1.6,2.4,.3,ink);
 if(!boot)R(-2.85,-4,5.7,3.6,.9,i===2||i===9?'#fff7ed':'#efbc9c');
 const end=side?5.45:3.68;
 const ankle=boot?-4.5:slip?-1.9:heel?-2.35:-3.55;
 c.beginPath();c.moveTo(-3.05,-.44);c.lineTo(-3.03,ankle);
 if(!boot&&i!==2&&!side)c.quadraticCurveTo(0,ankle+2.5,2.88,ankle);
 else c.lineTo(2.37,ankle);
 c.bezierCurveTo(end-.7,-3,end+.42,-1.65,end-.23,-.55);
 c.quadraticCurveTo(.2,.09,-3.05,-.44);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle=ink;c.lineWidth=.37;c.stroke();
 L(i===2?'#dbd6d2':shade29(f,-.52),heel?.43:.65,-2.98,-.38,0,-.18,end-.34,-.5);
 L('#ffffff80',.36,1,-1.5,2.35,-1.73);
 if(!back){
 if(i===0||i===6){R(-2,-3.15,4.7,1.25,.4,shade29(f,-.27));R(-.95,-3.12,2.2,1.2,.27,gold);if(i===6&&!d.b)for(let k of [-1,1])O(.2+k*1.28,-3.22,1.22,.8,f,ink)}
 if(i===2){L('#746759',.64,side?-2.6:-2,-2.5,0,-1.1,2,-2.6);for(let j of [0,1])L('#807c87',.42,-1,-3+j*.88,1.6,-3+j*.88);L('#698abb',.79,-2.7,-2,-1.8,-1.35)}
 if(i===5||i===8)for(let j=-2;j<=2;j++)O(j*1.23,-h+.7,.87,.76,white);
 if(i===7||i===9){L(f,1.1,-2.7,-3.3,2.6,-3.4);O(2,-3.4,.6,.6,gold,ink)}
 if(i===4){L('#4c2d28',1,-2.8,-5,3,-4);O(1.5,-4.1,.72,.72,gold)}}
}
function lower28(c,d,side,back,step,phase,walk,sit,neck,only=''){
 const {L,P,R,O,G}=pen28(c),i=d.pants,dr=d.dress>=0,sk=dr||d.skirt>=0,f=color28(d,dr?'dress':sk?'skirt':'pants'),ink='#382b3a',hi='#fff9',lo='#2112285e',skin='#ffcfb6';
 const widths=[[3.9,3.8],[4.1,4.5],[3.1,5.4],[4.85,5.12],[4.55,3.2],[4,3.7],[3.7,3.9],[4,4.3],[3.9,3.9],[4.8,5.4],[3.35,5.7],[4,3.6],[4.1,4.65],[4,3.8],[3.2,6],[3.65,3.5],[4.6,4.2],[4.7,2.95],[4.15,4.48],[4.35,4.35]];
 function leg(k,far){
 const swing=walk?k*step:0,up=walk?Math.max(0,k*Math.cos(phase)):0,x=side?0:k*4.26,dx=side?swing*7.5:swing*.72,ax=x+dx,knee=x+dx*.45+(side?up*2.2:0),foot=only?32:-neck-up*(side?3.4:3.7)+(side?0:(back?-1:1)*swing*1.8);
 if(!only&&(sk||i===19)){P(skin,ink,x-2.45,14,x+2.45,14,knee+2.15,21,ax+2.16,foot-1,ax-2.16,foot-1,knee-2.1,21)}
 if(!only){c.save();c.translate(ax,foot);if(!side)c.scale(k,1);else c.rotate(up*.22);shoe28(c,d,side,back);c.restore()}
 if(sk)return;
 const [w,v]=widths[i],h=i===19?(d.b?21:19):foot-(i===15||i===13?5:i===17?4:[3,9,10,14].includes(i)?2.3:3.22),end=i===19?knee:ax,ky=Math.min(21,h-1);
 c.save();P(G(f,x-4+dx*.35,8),ink,x-4.15,12,x+4.15,12,knee+w,ky,end+v,h-.25,end,h+.25,end-v,h,knee-w,ky);c.clip();
 if([8,9,10,11,13].includes(i)){
 for(let j=0;j<6;j++){let m=16+j*1.58;L(i===11?'#ffffff18':'#ffffff35',1.15,x-3+j*dx*.1,m,x+1.6+j*dx*.1,m-.6)}
 L('#ffdb9e',.42,x+k*3.5,13,knee+k*(w-.7),ky,end+k*(v-.75),h);
 R(x-2.7,13.9,5.4,back?3.75:1.95,.7,'#17274b30','#dce6ed88');
 if(i===9||i===10){L('#eaf7ff77',1.1,knee-2,ky-2,end-1,h-2);L('#22375166',.55,end-v,h-2,end+v,h-1)}}
 if(i===6||i===7||i===12||i===18)for(let a=-6;a<7;a+=i===7?3:i===6?2:1.22)L(i===12?lo:hi,i===12?.47:.29,x+a,12,end+a,h);
 if(i===7)for(let j=14;j<h;j+=3)L(lo,.6,x-6,j,x+6,j);
 if([0,1,2,4,5,14,15].includes(i)){L(lo,.48,x,13,knee,ky,end,h);L('#fff5',.42,x+.6,13,knee+.6,ky,end+.6,h)}
 if(i===1||i===4||i===16&&d.b)for(let a of [-2,2])L(lo,.75,x+a,13,x+a*.7,17.8);
 if(i===16&&!d.b){R(knee-2.9,18,6,5,.5,f,ink);L(ink,.55,knee-3,19,knee,20,knee+3,19);O(knee,19.6,.45,.4,'#efdda1')}
 if(i===13||i===17||i===19)R(end-v,h-2.15,2*v,2.15,.3,i===13?'#adc6df':'#201c293d',lo);
 L(lo,.48,end-v,h-.6,end+v,h-.6);if(far)R(-20,12,40,23,0,'#0d112b42');c.restore()
 }
 if(!sit&&only!=="overlay"&&(!sk||!only)){let k=!side&&walk&&step*(back?-1:1)<0?1:-1;leg(k,side);leg(-k,false)}
 if(sk){
 if(!only)return;
 const j=dr?[7,8,3,d.b?0:6,4][d.dress]:d.skirt,h=sit?21:dr?[27,26,25,d.b?24:22,27][d.dress]:hem29(d,j);
 const w=side?4.65:6.69,b=side?5.3:7.52,v=(side?.72:1)*[7.6,10.7,8.2,8.8,9.6,8,10,7.85,11.1,10.1][j],a=walk?step*(side?1.6:.58):0;
 const silk=[2,4,9].includes(j),y=11.55;
 c.save();c.beginPath();c.moveTo(-w,y);c.lineTo(w,y);
 for(let k of [1,-1]){
  const x=k*b,z=a+k*v;
  if(k===1){
   c.quadraticCurveTo(x,14,x,16);
   c.bezierCurveTo(x,18,x+(j===9?-1:0),h-3,z,h-.52);
   c.quadraticCurveTo(a,h+.62,a-v,h-.52)
  }else{
   c.bezierCurveTo(x-(j===9?-1:0),h-3,x,18,x,16);c.quadraticCurveTo(x,14,-w,y)
  }
 }
 c.closePath();c.fillStyle=G(f,-v,v*2);c.fill();c.strokeStyle=ink;c.lineWidth=.4;c.stroke();c.clip();
 if(j===1||j===6||j===8)for(let k=-3;k<=3;k++){
  let x=k*(j===1?1.85:2.48),u=a+x*v/w;
  P(j===8?'#201a331c':'#180f2f46',null,x,13,u-.72,h,u+.3,h);
  L('#ffffff60',.36,x+.46,13,u+.49,h)
 }
 if(silk)for(let k of [-1,1]){
  c.beginPath();c.moveTo(k*5,13);c.bezierCurveTo(k*2,18,k*6,h-4,k*4+a,h);c.lineTo(k*6+a,h);c.quadraticCurveTo(k*4,19,k*5,13);c.fillStyle='#fff4';c.fill();
  L('#fff5',.35,k*3.3,14,k*4.4,18,k*5+a,h)
 }
 if(j===3){P('#26152e22',null,-7,y,6,y,-3+a,h,-10,h);L(lo,.44,5.8,12,-3+a,h);O(5.3,13,.57,.57,'#f1cea2')}
 if(j===5){L('#ead0a0',.42,0,12,a,h);for(let k of [-1,1])L('#ffe2ae',.4,k*3,13,k*4,15,k*8,16)}
 if((j===0||j===5||j===7)&&!side)P(ink,null,a+3,h-4,a+3.9,h,a+2.8,h);
 if(dr&&d.b&&j===0)for(let m=-9;m<26;m+=2.5){L(hi,.31,m,y,m,h);L(lo,.4,-10,m,10,m)}
 L('#fffcf466',.35,a-v,h-1.4,a,h-.85,a+v,h-1.4);
 if(!dr||[1,2].includes(d.dress)){R(-w-.2,y,w*2+.4,1.25,.27,shade29(f,-.11),lo);if(dr&&!side&&!back)R(-1,y,2,1.15,.18,f,'#efd49e')}
 c.restore();return
 }
 if(!sit&&i===5)R(side?-5:-7.2,12,side?10:14.4,1.6,.38,'#533835',ink);
}
function hem29(d,j){return [d.b?24:20,27,24,24,27,25,d.b?25:21,27,26,27][j]}
function detail28(c,id,f,side,back,sleeve,boss){
 const {L,P,R,O,G}=pen28(c),cream='#fff7e3',ink='#392e41',gold='#f8d294',lo='#19122c66',hi='#ffffff85';
 c.save();c.clip();
 if(boss&&id==='checkdress'){for(let j=-9;j<18;j+=2.5){L(hi,.31,j,0,j,16);L(lo,.4,-10,j,10,j)}c.restore();return}
 if(boss&&id==='flowerdress'){if(!side&&!sleeve&&!back)for(let j=0;j<3;j++)L(hi,.47,-6,1+j,0,4+j,6,1+j);c.restore();return}
 if(id.endsWith('dress')){
  if(id==='ribdress')for(let a=-9;a<=9;a+=1.36)L('#ffffff40',.29,a,0,a,15);
  if((id==='checkdress'||id==='flowerdress')&&!sleeve&&!back&&!side){
   P(cream,null,-7,0,7,0,6,4,3,5,0,6,-3,5,-6,4);
   for(let a of [-1,1])L(f,.86,a*4,1,a*4,6);
   L(lo,.43,-5,4,0,6,5,4)
  }
  if(sleeve&&['flowerdress','checkdress'].includes(id))R(-6,-1,14,20,0,'#fffaf2');
  if(id==='shirtdress'&&!side&&!back&&!sleeve){
   for(let k of [-1,1])P(shade29(f,.38),lo,k*4,0,0,2,k*2,5,k*5,2);
   L(lo,.4,0,3,0,12);for(let y of [5,7.7,10.4])O(0,y,.49,.49,cream,lo)
  }
  if(id==='wrapdress'&&!side&&!back&&!sleeve){
   P(cream,null,-4,0,4,0,0,5);L(lo,.78,5,0,-6,12);L(hi,.42,5.5,0,-5.5,12);L(hi,.62,-4,0,0,5)
  }
  c.restore();return
 }
 if(['cable','boat','knit','jewel','cardigan','wrapdress'].includes(id))for(let x=-10;x<12;x+=2){L(hi,.45,x,1,x,17);L(lo,.41,x+.52,1,x+.52,17)}
 if(['hound','long','sailor','tee','checkdress'].includes(id))for(let y=1;y<17;y+=id==='tee'?1.7:3){L(cream,.69,-12,y,12,y);if(['hound','checkdress'].includes(id)){L(lo,1.15,y-9,0,y-9,17);L(lo,.71,-12,y+.68,12,y+.68)}}
 if(id==='sweat'||id==='hoodie')L(lo,2.5,-11,14.9,11,14.9);
 if(id==='flowerdress')for(let n=0;n<16;n++){let x=n*4.77%14-7,y=n*3.7%13+2;O(x,y,.76,.68,cream);O(x+.55,y,.52,.48,'#eea19c')}
 if(id==='vest'&&sleeve)R(-4,-2,12,19,0,cream);
 if(id==='sailor'||id==='double'||id==='hound')L(gold,.74,-8,13,9,13);
 c.restore();
 if(sleeve||side||back)return;
 const collar=['shirt','tie','silktie','blouse','cardigan','vest','sailor','shirtdress','ribdress','checkdress'].includes(id);
 if(collar){for(let k of [-1,1])P(cream,lo,0,2,k*3.7,.4,k*5.8,3,k*2.5,5)}
 if(['cardigan','vest','wrapdress'].includes(id))P(cream,lo,-3.5,1,3.5,1,0,8);
 if(['shirt','blouse','cardigan','hound','checkdress','shirtdress'].includes(id)){
 L(lo,.43,0,3,0,16);for(let y=4;y<16;y+=3)O(0,y,.68,.68,cream,lo);L(hi,.7,2.3,7.25,6,7.25)}
 if(['tie','silktie','ribdress','blouse'].includes(id)){const tone=id==='silktie'?'#904f65':id==='blouse'?'#f9e1d5':'#313552';
 for(let k of [-1,1]){P(tone,lo,0,3,k*3,9,k*1,8);O(k*1.8,3.2,2.06,1.33,tone,lo)}O(0,3.4,.94,.91,gold,lo)}
 if(id==='double'||id==='hound'){P(cream,lo,-3,1,3,1,0,7);for(let k of [-1,1]){P(f,ink,k*3,.5,k*6,3,k*4,4,k*5,6,0,9);for(let y of [8.2,11,13.7])O(k*2.42,y,.75,.75,gold,ink);L(ink,.63,k*4,11.7,k*6.7,11)}}
 if(id==='cable'||id==='vest')for(let y=5;y<14;y+=2.72)L(cream,1.23,-1.55,y,0,y+1.56,1.55,y);
 if(['knit','jewel','boat','long','tee','sweat'].includes(id)){L(lo,1.5,-5,1.5,0,3.1,5,1.5);L(cream,.7,-5,1.7,0,3.35,5,1.7)}
 if(id==='boat'||id==='sailor')L(cream,1.16,-7,3,0,id==='boat'?4:7,7,3);
 if(id==='jewel')for(let i=-5;i<=5;i++)O(i,5-.082*i*i,.55,.53,cream,lo);
 if(id==='sweat')L(cream,1.25,-3.2,6.5,-1.6,10.5,0,8.1,1.6,10.5,3.2,6.5);
 if(id==='hoodie'){R(-4,9,8,4.8,1.45,lo);for(let k of [-1,1]){O(k*3,2.25,3.7,1.9,f,lo);L(cream,.71,k*1.5,3,k*1.7,8)}}
 if(id==='wrapdress'){L(cream,.74,4.5,.8,-6,12);L(hi,.62,-4,.9,1,6)}
}
function accessory28(c,d,side=false,back=false,icon=false,step=0,sit=false){
 const {L,P,R,O,G}=pen28(c),i=d.acc,f=color28(d,'acc'),ink='#472d36',gold='#ffd989',white='#fff9eb';
 if(i<0)return;
 const centers=[[0,-10], [0,-6],[0,3],[5,6],[10,16],[0,11],[0,4],[10,-20],[0,-22],[10,16]];
 c.save();if(icon)c.translate(-centers[i][0],-centers[i][1]);
 if(i===0&&!back){let y=d.b?-10.1:-9.2;if(!side)L(f,.79,-2.2,y,2.2,y);else L(f,.72,-2,y-1,6,y);
 for(let k of side?[1]:[-1,1])O(side?9.4:k*5.15,y,side?2.88:3.94,3.45,'#c6edff22',f,.85)}
 if(i===1&&!back)for(let k of side?[1]:[-1,1]){let x=side?-1.6:k*10.7;L(gold,.65,x,-7,x,-4);if(d.b)O(x,-4,1.16,1.4,f,ink);else{O(x-.62,-4.5,.89,.8,f);O(x+.62,-4.5,.89,.8,f);P(f,null,x-1.41,-4.3,x+1.41,-4.3,x,-2.44)}O(x-.25,-4.6,.4,.41,white)}
 if(i===2){R(-7,.4,14,3,1.42,f,ink);L(white,.58,-6,1,6,2);if(!back){P(f,ink,1,1,4,1,6,10,3,9);for(let y of [4,6,8])L(white,.51,2+y*.2,y,4.1+y*.18,y);O(2.5,2.45,1.7,1.52,f,ink)}}
 if(i===3&&!back){for(let j=0;j<5;j++)O(5+Math.cos(j*1.257)*1.32,6+Math.sin(j*1.257)*1.32,.87,.92,f,ink);O(5,6,.8,.8,gold)}
 if([4,5,9].includes(i)){
 const hand=i===4||i===9&&d.b,mirror=back?-1:1;
 c.save();c.scale(mirror,1);
 const x=side?(hand?-step*6.75:-3):hand?9.7-step*1.6:8.2,y=icon?15:sit?13:hand?17.5:13.8;
 if(!hand){
  const from=side?-1:i===5&&!d.b?-6:6;
  L(ink,1.16,from,2,x-2,y+1);L(f,.78,from,2,x-2,y+1);
  if(i===9||d.b)L(f,1.13,from,2,x+3,y+.6)
 }
 const w=i===9?4.7:3.95;
 if(i===4)R(x-2.1,y-1.25,4.2,4,1.5,null,f);
 if(i===9&&!d.b){O(x,y+2.5,w,3.1,G(f,x-w,w*2),ink);L('#39223277',.57,x-w,y+.5,x,y+1.5,x+w,y+.5)}
 else{R(x-w,y,w*2,i===4?5.7:4.8,i===4?.78:1.45,G(f,x-w,w*2),ink);
 L('#fff7',.37,x-w+.5,y+1,x,y+2,x+w-.5,y+1);R(x-.75,y+1.5,1.5,1.13,.24,gold,ink)}
 if(hand&&!icon)O(x,y-.48,1.42,1.17,'#ffd1b1','#ce916a');
 c.restore()}
 if(i===6&&!back){for(let k=-6;k<=6;k++)O(k,6-.11*k*k,.63,.62,f,ink);O(0,7.2,1.12,1.25,white,ink)}
 if(i===7){let x=side?-8:back?0:10;for(let k of [-1,1])O(x+k*2.2,-20,2.2,1.62,f,ink);O(x,-20,1.15,1.13,gold,ink)}
 if(i===8){c.beginPath();c.arc(0,-13,13.8,3.42,6.02);c.strokeStyle=f;c.lineWidth=1.18;c.stroke();O(-8,-24,1.65,1.54,gold,ink)}
 c.restore()
}
function icon28(cv,d,key,index,who){
 const g=cv.getContext('2d'),m=JSON.parse(JSON.stringify(d));wear28(m,key,index);
 if(d[key]===index&&d.colors[key])m.colors[key]=d.colors[key];
 const pose=model28(m,{who,outfit:'navy'});g.clearRect(0,0,cv.width,cv.height);
 const z=Math.min(cv.width/180,cv.height/144);g.save();g.translate(cv.width/2,cv.height/2);g.scale(z,z);
 if(key==='top'){paintAvatar146(g,0,131,0,m.b,{...pose,card:true},false,false,0,false,5.94)}
 if(key==='pants'||key==='skirt'){let height=key==='skirt'?hem29(d,index):index===19?20:30;let f=height<23?6.54:5.72;g.scale(f,f);g.translate(0,-(height+12)/2);lower28(g,m,false,false,0,0,false,false,-32,'swatch')}
 if(key==='dress'){g.beginPath();g.rect(-80,-63,160,132);g.clip();paintAvatar146(g,0,76,0,m.b,{...pose,card:true},false,false,0,false,4.49);g.translate(0,-63.2);g.scale(4.49,4.49);lower28(g,m,false,false,0,0,false,false,-32,'swatch')}
 if(key==='shoe'){let high=[3,4,8].includes(index);g.scale(high?8:9,high?8:9);for(let k of [0,1]){g.save();g.translate(-4+k*6,(high?4:1)+k*2);shoe28(g,m,true,false);g.restore()}}
 if(key==='acc'){let f=[6,6.65,7,18,9,5.65,9,12,5,11][index];g.scale(f,f);accessory28(g,m,false,false,true)}
 if(key==='hair'||key==='mood'){let f=m.mood===6?2.75:3.82;paintAvatar146(g,0,44*f,1.45,m.b,pose,false,false,0,false,f)}
 g.restore()
}

function paintAvatarSource151(c,x,y,t,boss,look,walk=false,sit=false,dir=0,sleep=false,zoom=1){
 const hairExtra=look.hair;look={...look,hair:hairBase27(hairExtra,boss)};
 const clothes=decodeOutfit149(look.outfit),hairStyle=boss?'bob':look.hair;
 const hair=boss?'#724735':'#302833',highlight=boss?'#b1815e':'#5d5059',edge=boss?'#422b28':'#211e27',skin='#fbd2ae',shade='#d99779',ink='#443038';
 const d28=look.style28;
 if(d28)clothes.top=d28.dress>=0?['ribdress','shirtdress','wrapdress','checkdress','flowerdress'][d28.dress]:item28(d28,'top').id;
 const top=d28?color28(d28,d28.dress>=0?'dress':'top'):fabric27(clothes.top,clothes.tc),bottom=d28?color28(d28,'pants'):wardrobeColor149(clothes.bc),dress=d28?false:clothes.bottom==='none',short=clothes.top==='tee',skirt=d28?false:['skirt','longskirt'].includes(clothes.bottom)||dress,shorts=!d28&&clothes.bottom==='shorts';
 c.save();c.translate(x,y);c.scale(zoom*(dir===-1?-1:1),zoom);
 const ell=(x,y,rx,ry,fill,stroke=null,lw=.7)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}};
 const rr=(x,y,w,h,r,fill,stroke=null,lw=.7)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}};
 const shape=(fill,stroke,draw,lw=.7)=>{c.beginPath();draw(c);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}};
 const line=(color,width,draw)=>{c.beginPath();draw(c);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();};
 const phase=walk?(Number.isFinite(look.stride)?look.stride*Math.PI/24:t*16):0;
 const step=Math.sin(phase),bob=walk?1.14*Math.cos(phase)**2:0;
 const side=!sit&&Math.abs(dir)===1,back=dir===2||look.guest;
 if(!sit&&!look.card)ell(0,0,walk?9:11,1.7,'#54343030');
 const mood=look.mood168||'normal',expressive=['wink','wow','smile','cry','tired','wild','focus','fire','angry'].includes(mood)&&!sleep&&!look.rest168;
 const moodAura181=(ox,oy)=>{
  if(!expressive||mood!=='fire')return;
  c.save();c.translate(ox,oy);
  const flame=(px,py,w,h,phase)=>{const flicker=Math.sin(t*7+phase)*2;
   const g=c.createLinearGradient(0,py-h,0,py+5);g.addColorStop(0,'#ffe075');g.addColorStop(.28,'#ffae31');g.addColorStop(.72,'#ee4b27');g.addColorStop(1,'#c62c24');
   shape(g,'#b43c26',p=>{p.moveTo(px-w*.5,py);p.quadraticCurveTo(px-w,py-h*.32,px-w*.25,py-h*.56);p.quadraticCurveTo(px-w*.28,py-h*.76,px+w*.12,py-h+flicker);p.quadraticCurveTo(px+w*.02,py-h*.5,px+w*.48,py-h*.62);p.quadraticCurveTo(px+w,py-h*.28,px+w*.48,py);p.quadraticCurveTo(px,py+3,px-w*.5,py);},.35);
   shape('#ffe36f',null,p=>{p.moveTo(px-w*.26,py);p.quadraticCurveTo(px-w*.34,py-h*.17,px+.4,py-h*.46);p.quadraticCurveTo(px+w*.08,py-h*.18,px+w*.28,py-h*.23);p.quadraticCurveTo(px+w*.39,py-1,px+w*.15,py+1);});
  };
  // Animated fire around the entire silhouette, rather than the focused-eye effect.
  for(const [i,v] of [[0,[-16,13,7,34]],[1,[16,13,7,32]],[2,[-14,-7,7,29]],[3,[14,-7,7,31]],[4,[-8,-20,7,22]],[5,[8,-20,7,24]],[6,[0,-22,7,23]]])flame(...v,i*1.3);
  for(let i=0;i<8;i++){const phase=(t*1.8+i*.31)%1,side=i%2?1:-1;ell(side*(15+3*Math.sin(i*2.3)),6-phase*42,.6+(.25*(i%3)),.95,'#ffcb58');}
  c.restore();
 };
 const moodFace181=(cx,cy,gap)=>{
  if(!expressive)return;
  const stroke=(col,w,...points)=>line(col,w,p=>points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y)));
  const face='#ffdfc8',brown='#512d37',mouth=cy+(generatedHead&&!boss?5.35:6.25);
  for(const k of [-1,1]){
   const ex=cx+k*gap;
   ell(ex,cy,3.05,3.45,face);
   if(mood==='wink'||mood==='wow'){
    if(mood==='wink'&&k===1)stroke(brown,1.08,[ex-2,cy+.4],[ex,cy-.7],[ex+2,cy+.4]);
    else {ell(ex,cy,2.46,2.73,'#fff',brown,.39);ell(ex,cy,1.76,2.29,brown);ell(ex+.46,cy-.8,.67,.67,'#fff')}
    ell(ex,cy+2.7,2,.75,'#fe9f99')
   }else if(mood==='smile'){
    line(brown,1.12,p=>{p.moveTo(ex-2.05,cy+.4);p.quadraticCurveTo(ex,cy-2.25,ex+2.05,cy+.4);});
    ell(ex,cy+2.9,2.2,1.1,'#f5a2a4');
   }else if(mood==='cry'){
    line(brown,.9,p=>{p.moveTo(ex-2,cy-2.7+k*.5);p.quadraticCurveTo(ex,cy-4.5,ex+2,cy-2.7-k*.5);});
    line(brown,1.05,p=>{p.moveTo(ex-1.9,cy+.2);p.quadraticCurveTo(ex,cy+1.6,ex+1.9,cy);});
    const tx=ex+k*.8;line('#5c9de5',1.55,p=>{p.moveTo(tx,cy+1);p.quadraticCurveTo(tx+k*.7,cy+3.6,tx+k*.9,cy+5.5);});
    ell(tx+k*.9,cy+5.5,1.15,1.75,'#78c8ff','#4f9cd7',.38);ell(tx+k*.7,cy+4.9,.31,.65,'#e8f8ff');
   }else if(mood==='tired'){
    ell(ex,cy+2.0,2.65,1.65,'#bc99aa');ell(ex,cy+.8,2.2,1.45,'#f8f0e7','#997482',.42);ell(ex,cy+1,.95,1.0,'#624452');
    stroke('#674956',1.05,[ex-2.05,cy-.15],[ex+2.05,cy+.2]);stroke('#876674',.67,[ex-1.8,cy+2.7],[ex,cy+3.1],[ex+1.8,cy+2.7]);
    stroke('#805764',.85,[ex-1.8,cy-2.9+k*.55],[ex+1.8,cy-2.9-k*.55]);
   }else if(mood==='wild'){
    const rx=k<0?2.9:2.35,ry=k<0?3.15:2.55;
    ell(ex,cy,rx,ry,'#fffaf4','#47303c',.55);line('#4f2c65',.62,p=>{for(let i=0;i<=36;i++){const a=i*.36,rad=i/36*1.75,x=ex+Math.cos(a)*rad,y=cy+Math.sin(a)*rad;i?p.lineTo(x,y):p.moveTo(x,y);}});
    ell(ex+.8,cy-.9,.42,.45,'#fff');stroke('#65416c',.9,[ex-2,cy-3.8+k*.45],[ex+1.8,cy-3.6-k*.9]);
   }else if(mood==='angry'){
    ell(ex,cy+.4,2.55,1.8,'#ffede5','#8c413e',.52);ell(ex,cy+.2,1.12,1.35,'#5a292e');stroke('#5b212a',1.3,[ex-2.5,cy-3.0-k*.95],[ex+2.5,cy-3.0+k*.95]);ell(ex+k*.35,cy+2.7,2.3,.9,'#e88b85');
   }else{
    const fire=mood==='fire';ell(ex,cy,2.35,2.35,'#fff6e8','#9d7666',.46);ell(ex,cy,1.25,1.65,fire?'#c54b14':'#422833');ell(ex-.37,cy-.55,.42,.48,fire?'#fff09b':'#fff9eb');stroke(fire?'#702824':brown,.92,[ex-2.1,cy-3.1-k*.62],[ex+2.1,cy-3.1+k*.62]);
   }
  }
  if(mood==='wow'||mood==='wink'){ell(cx,mouth,3,1.86,face);if(mood==='wow')ell(cx,mouth,1.21,1.49,'#9f4b53');else stroke('#994451',.76,[cx-1.6,mouth-.32],[cx,mouth+.57],[cx+1.6,mouth-.4]);return}
  if(mood==='focus'){rr(cx-2.6,mouth-1.2,5.2,2.4,1.1,face);stroke('#a1575a',.8,[cx-1.6,mouth],[cx+1.6,mouth]);return;}
  rr(cx-3.25,mouth-2.1,6.5,4.1,1.5,face);
  if(mood==='smile'||mood==='wild'||mood==='fire'){
   shape('#71313f','#8d3c43',p=>{p.moveTo(cx-2.8,mouth-.9);p.quadraticCurveTo(cx,mouth+.05,cx+2.8,mouth-(mood==='wild'?1.5:.9));p.quadraticCurveTo(cx+2.4,mouth+2.3,cx,mouth+2.3);p.quadraticCurveTo(cx-2.5,mouth+2,cx-2.8,mouth-.9);},.32);
   stroke('#fff5e9',.8,[cx-1.85,mouth-.45],[cx+1.85,mouth-.45]);
   if(mood==='wild'){c.save();c.translate(cx+11,cy-10);stroke('#76529f',.9,[-3,-3],[-.1,0],[-2.2,1.1],[.5,3]);c.restore();}
  }else if(mood==='cry'){
   ell(cx,mouth+.25,1.7,1.8,'#8d4652');ell(cx,mouth+.8,1.0,.6,'#e89396');
  }else if(mood==='tired'){
   line('#98606b',.9,p=>{p.moveTo(cx-2.2,mouth+.6);p.quadraticCurveTo(cx-1,mouth-.8,cx,mouth+.1);p.quadraticCurveTo(cx+1,mouth+.9,cx+2.2,mouth-.3);});
   line('#74b8dd',.9,p=>{p.moveTo(cx+9.2,cy-4.5);p.quadraticCurveTo(cx+11,cy-2.3,cx+9.4,cy-.8);});
  }else if(mood==='angry'){
   rr(cx-2.5,mouth-1.25,5,2.5,.6,'#fff4e7','#9d4448',.75);stroke('#c67e79',.5,[cx,mouth-1],[cx,mouth+1]);
   c.save();c.translate(cx+11,cy-10);for(const k of [0,1,2,3]){c.save();c.rotate(k*Math.PI/2);stroke('#c53e49',1.15,[-3.2,-1.0],[-1.2,-1.0],[-1.2,-3.2]);c.restore();}c.restore();
  }
 };
 const generatedHead=headArt153.complete&&headArt153.naturalWidth&&garmentArt153.complete&&garmentArt153.naturalWidth;
 if(generatedHead||look.card){
  const part=(id,col,px,py,w,h)=>{const g=garmentSprite153(id,col);if(!g)return;const key=id+col;let bounds=g.bounds153;if(!bounds){const d=g.getContext('2d').getImageData(0,0,g.width,g.height).data;let l=g.width,r=0,t=g.height,b=0;for(let yy=0;yy<g.height;yy++)for(let xx=0;xx<g.width;xx++)if(d[(yy*g.width+xx)*4+3]>95){l=Math.min(l,xx);r=Math.max(r,xx);t=Math.min(t,yy);b=Math.max(b,yy);}bounds=[l,t,Math.max(1,r-l+1),Math.max(1,b-t+1)];g.bounds153=bounds;}c.drawImage(g,...bounds,px,py,w,h);};
  const kind=clothes.top,tw=kind==='tweed',suit=kind==='jacket',shoe=wardrobeColor149(clothes.sc);
  const grad=(x,w,col,light=.15)=>{
   const v=c.createLinearGradient(x,0,x+w,0),mix=a=>'rgb('+col.match(/\w\w/g).map(z=>Math.round(parseInt(z,16)*(1-Math.abs(a))+255*Math.max(0,a))).join(',')+')';
   for(const [n,a] of [[0,-.36],[.21,light],[.55,0],[.8,-.12],[1,-.36]])v.addColorStop(n,mix(a));
   return v;
  };
  const poly=(fill,outline,points,lw=.48)=>shape(fill,outline,p=>points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y)),lw);
  const stroke=(col,w,...points)=>line(col,w,p=>points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y)));
  const weave=()=>{
   c.save();c.clip();
   for(let i=-12;i<20;i+=2.4){
    c.fillStyle='#20192e53';c.fillRect(i,0,.67,19);c.fillRect(-13,i,26,.6);
    c.fillStyle='#fff5dbad';c.fillRect(i+.67,0,.33,19);c.fillRect(-13,i+.65,26,.42);
    for(let j=0;j<18;j+=2.4){c.fillStyle=(Math.sin(i*23+j*4)>.45?'#fff1ae':'#fffcf577');c.fillRect(i+.6,j,.67,.56);}
   }
   c.restore();
  };
  const neck=sit?-(look.guest?32:25.6):-31-bob;
  c.translate(0,neck);
  const resting=sit&&sleep,eating=sit&&look.eating,breathe=Math.sin(t*2.25);
  if(resting){c.translate(0,16);c.rotate(-.245+.013*breathe);c.translate(0,-14+breathe*.72);}
  if(!side&&!back&&!look.card)moodAura181(0,0);

  function limb(k,far=false){
   const swing=walk?step*k:0;
   const flex=side?swing:0;
   const x=side?-.5:k*4.25,dx=side?flex*7.5:swing*.72,up=walk?Math.max(0,k*Math.cos(phase)):0;
   const foot=-neck-up*(side?3.4:3.9)+(side?0:(back?-1:1)*swing*2.3),wide=clothes.bottom==='wide',w=skirt||shorts?2.15:wide?4.55:3.65;
   const knee=x+dx*.4+up*2.6*(side?1:0),ax=x+dx;
   const cloth=clothes.bottom==='jeans'&&clothes.bc==='navy'?'#46618a':bottom;
   const mid=skirt||shorts?skin:grad(x-w,2*w,cloth),outline=skirt||shorts?shade:'#31283e';
   poly(mid,outline,[[x-w,13],[x+w,13],[knee+w,21],[ax+w,foot-2],[ax-w,foot-2],[knee-w,21]]);
   if(!skirt&&!shorts)stroke('#ffffff36',.42,[x-1,16],[knee-.7,21],[ax-.75,foot-3]);
   const trainer=clothes.shoe==='sneakers',heel=clothes.shoe==='pumps',sw=side?8:7.4;
   c.save();c.translate(ax,foot);if(!side)c.scale(k,1);
   if(side&&up)c.rotate(.22*up);
   const leather=grad(-3.4,sw,shoe,.19);
   if(heel)rr(-3,-3.8,5.8,2.4,.6,skin);
   shape(leather,'#332634',p=>{p.moveTo(-3.3,-.4);p.lineTo(-3.3,-2.65);p.quadraticCurveTo(-2.8,heel?-1.1:-4.2,.5,heel?-2.1:-3.65);p.lineTo(3,-2.65);p.quadraticCurveTo(sw-2.6,-2,sw-3.2,-.55);p.quadraticCurveTo(.6,.35,-3.3,-.4)},.5);
   stroke(trainer?'#fff9ec':'#261f2c',trainer?.85:.5,[-3,-.5],[sw-3.4,-.5]);
   stroke(trainer?'#b6b0af':heel?'#ffffff78':'#d5b584',.45,[-1.6,-2.25],[1.8,-2.25]);
   if(trainer)stroke('#b6b0af',.42,[-1,-3],[1,-3]);
   c.restore();
   if(far){c.save();c.globalAlpha=.20;poly('#171424',null,[[x-w,15],[x+w,15],[ax+w,foot-1],[ax-w,foot-1]]);c.restore();}
  }
  if(d28&&!look.card)lower28(c,d28,side,back,step,phase,walk,sit,neck);else if(!sit&&!look.card){const first=!side&&walk&&step*(back?-1:1)<0?1:-1;limb(first,side);limb(-first);}
  if(!d28&&sit&&look.lounge155){
   for(const k of [-1,1]){
    const px=k*4.1;
    rr(px-3.6,14,7.2,13,2.1,skirt||shorts?skin:grad(px-3.6,7.2,bottom),skirt||shorts?shade:ink,.55);
    rr(px-3.5,25.4,7,3.1,1.1,shoe,ink,.5);
   }
   if(skirt||shorts)rr(-8,13,16,clothes.bottom==='longskirt'?12:8,2,grad(-8,16,dress?top:bottom),ink,.52);
  }
  if(!look.card&&!dress&&(skirt||shorts)&&!sit&&!side)part(clothes.bottom,bottom,-9.3,13.9,18.6,clothes.bottom==='longskirt'?14.4:shorts?7:9.1);
  const fabric=grad(-8,16,top,suit?.24:.12);
  function pattern27(sleeve=false){
   c.save();c.clip();
   const light='#fff5dd',choc='#69413c',navy=shade29(top,-.33),band=(y,h,col)=>{c.fillStyle=col;c.fillRect(-15,y,30,h)};
   const shift=sleeve?1:0;
   c.translate(shift,sleeve?-2:0);
   if(executive27.some(v=>v[0]===kind)){
    if(kind==='atelier'||kind==='line'){
     for(let i=-12;i<18;i+=2.4){band(i,.32,'#ffe8b682');c.fillStyle='#fff8e661';c.fillRect(i,0,.36,20)}
    }
    if(kind==='button')for(let i=-12;i<18;i+=1.6){c.fillStyle='#ffffff25';c.fillRect(i,0,.35,20)}
    const edge=kind==='wrap'?'#f2bac7':kind==='camel'?'#754833':kind==='silk'?'#425574':'#fff2cf';
    band(14.3,1,edge);band(15.7,.45,'#c79356');
    c.restore();if(side||back||sleeve)return;
    if(kind==='silk'){
     stroke('#293958',2,[-5,1],[0,4.8],[5,1]);stroke('#b16844',1,[-4,1],[0,3.5],[4,1]);
     poly('#2e4167',choc,[[0,4],[3,4],[6,12],[3,10]]);stroke('#d6a954',.78,[2,5],[4,10]);ell(1.5,4,1.3,1.3,'#d49d55');
    }else if(kind==='wrap'){
     poly('#fff3de',choc,[[-3,1],[3,1],[0,5]]);
     stroke(edge,.86,[-4,1],[5,9],[7,10]);stroke(edge,1.1,[4,1],[-6,11]);stroke('#553041',1.65,[-6,12],[6,12]);ell(3,12,1,.95,'#edbd81');
    }else if(['camel','line'].includes(kind)){
     poly('#fff4e4',choc,[[-3.5,1],[3.5,1],[0,10]]);
     for(let k of [-1,1]){c.save();c.scale(k,1);poly(shade29(top,-.22),'#342434',[[3,0],[6,3],[4,4],[5,5],[0,11]]);stroke('#efd6ae',.53,[3,1],[0,10]);stroke('#47383d',.8,[2.8,12],[6,11.5]);c.restore()}
     ell(0,11,1,1,'#dca661',choc);ell(4.2,4,.98,.98,'#ffeab2',choc);
    }else{
     stroke(edge,1.2,[-5,.8],[-2,3],[0,3.4],[2,3],[5,.8]);stroke(edge,.8,[0,3],[0,15]);
     for(let y of [4.5,7.6,10.7,13.8])ell(0,y,.82,.82,kind==='button'?'#fffde8':'#e8b958','#694637',.32);
     for(let k of [-1,1])stroke(edge,1.1,[k*2.7,8.2],[k*6.3,8.2]);
     if(kind==='button')for(let x=-3;x<=3;x++)ell(x,4.5-.21*x*x,.52,.52,'#fff7ed')
    }
    return
   }
   if(kind==='snow'){
    band(4.2,6.3,navy);for(let j of [3,11])band(j,.7,light);
    for(let x=-12;x<=12;x+=6){for(let i=0;i<4;i++){let a=i*Math.PI/4,u=Math.cos(a)*(i%2?1.95:2.5),v=Math.sin(a)*(i%2?1.95:2.5);stroke(light,.82,[x-u,7.3-v],[x+u,7.3+v])}ell(x+3,7.3,.5,.5,light)}
   }else if(kind==='argyle'){
    for(let y=0;y<3;y++)for(let i=-3;i<=3;i++){let x=i*7+3.5*(y%2),a=3+y*5;poly(shade29(top,y%2?.42:-.24),'#ffebc9',[[x,a-4],[x+3.4,a],[x,a+4],[x-3.4,a]],.39)}
   }else if(kind==='berry'){
    for(let x of (sleeve?[0]:[-4,4]))for(let y of [6,13]){stroke('#47654d',.65,[x-1,y],[x,y-2],[x+1,y]);ell(x+1,y-2,.95,.5,'#456a4e');for(let k of [-1,1])ell(x+k,y,1.02,1.12,'#b32142','#712239',.3)}
   }else if(kind==='braid'){
    for(let x of (sleeve?[0]:[-5,0,5]))for(let y=3;y<16;y+=2.8)stroke(x===0?light:shade29(top,.39),1.25,[x-1.3,y],[x,y+1.5],[x+1.3,y])
   }else{
    for(let i=0;i<128;i++){let x=i*7.37%23-11,y=(i*3.39)%18;ell(x,y,.65,.56,i%2?'#ffffff72':'#6c403326')}
    band(14.2,2,'#fff3de');
   }
   c.restore();
   if(sleeve||side||back)return;
   if(kind!=='braid'){
    stroke('#56373699',.66,[0,3],[0,16]);
    for(let y of [6,10.3,14.3]){if(kind==='fleece'){stroke(choc,1.55,[-2.35,y],[2.35,y]);stroke('#e09a51',.8,[-1,y],[1,y])}else ell(0,y,.82,.82,'#fff5ce','#8c5e46',.34)}
   }
   for(let k of [-1,1]){c.save();c.scale(k,1);poly(light,'#ab856a',[[0,2],[4.3,.4],[6,2.8],[2.4,4.9]],.35);
    if(kind==='fleece'||kind==='pearl')for(let j=1;j<6;j++)ell(j,3.3-j*.23,1.25,1.58,'#fff3dc');
    if(kind==='argyle'||kind==='pearl'){ell(1.72,4,1.9,1.23,light,'#ad8765',.35);stroke(light,1.1,[0,4],[1.6,8])}
    c.restore()}
  }
  const winter=all27.some(v=>v[0]===kind);
  function arm(k,near){
   c.save();c.translate(side?0:k*6.8,2.1);if(side)c.rotate((near?1:-1)*step*.49);else {c.scale(k,1);if(walk){const swing=k*step*(back?-1:1);c.rotate(.115*swing);c.scale(1,1-.17*swing)}}
   const cuff=short?5:dress?9.8:13.8,dx=side?0:2.65;
   if(!look.card&&!eating){
    const hx=side?0:2.9,hy=sit?14+(look.typing166?Math.sin(t*14+k*2.8)*.9:0):15.1;
    stroke(shade,3.95,[dx,cuff-2],[hx,hy]);stroke(skin,3.14,[dx,cuff-2],[hx,hy]);
    rr(hx-1.65,hy-1.05,3.35,2.85,1.14,skin,shade,.42);
   }
   const a=grad(-1,6,top,.16);
   shape(a,'#383043',p=>{p.moveTo(-1.55,0);p.quadraticCurveTo(1.5,-1.5,2.2,1.2);p.lineTo(dx+1.95,cuff-1.2);p.quadraticCurveTo(dx+2.2,cuff+.6,dx+1.3,cuff+.6);p.lineTo(dx-2,cuff+.3);p.quadraticCurveTo(dx-2.65,cuff-1,dx-2,5);p.lineTo(-1.6,1)},.5);
   if(tw)weave();else if(winter)pattern27(true);else if(d28&&!suit)detail28(c,kind,top,side,back,true,boss);
   if(kind==='fleece'||kind==='pearl')for(let j=0;j<6;j++){let xx=side?2:2.1+j*.46;ell(xx,2+j*2.15,1.2,1.43,j%2?'#fff1da':top,'#72535260',.28)}
   stroke(tw?'#ffedc6':'#231e342f',tw?.8:.55,[dx-1.7,cuff-1],[dx+1.7,cuff-.8]);
   if(suit||tw)ell(dx+1,cuff-1.8,.42,.42,'#f3da9b');
   c.restore();
  }
  if(!look.card)rr(-2.85,-3.4,5.7,7,1.3,skin,shade,.5);
  if(d28||side||suit||tw||back||winter){
   if(side)arm(-1,false);else{arm(-1);arm(1);}
   if(side&&(dress||skirt||shorts))poly(grad(-7,14,dress?top:bottom),'#44303f',[[-5,12],[5,12],[8,shorts?21:clothes.bottom==='longskirt'?28:24],[-8,shorts?21:clothes.bottom==='longskirt'?28:24]]);
   const w=side?5.5:7.75;
   c.save();
   if(d28&&(d28.skirt>=0||d28.dress>=0)){c.beginPath();c.rect(-12,-1,24,13.6);c.clip()}
   shape(fabric,'#31293b',p=>{p.moveTo(-w,3);p.quadraticCurveTo(-w,1,-3,.4);p.quadraticCurveTo(0,2.9,3,.4);p.quadraticCurveTo(w,1,w,3);p.lineTo(w-1,11);p.lineTo(w,tw?14.4:16.5);p.quadraticCurveTo(0,tw?15.5:17.4,-w,tw?14.4:16.5);p.lineTo(1-w,11);},.5);
   if(tw)weave();else if(winter)pattern27();else if(d28&&!suit)detail28(c,kind,top,side,back,false,boss);
   if(!winter&&!back&&!side&&(suit||tw)){
    if(suit){
     poly('#fffaf0','#d8cbbf',[[-3.3,.85],[0,2],[3.3,.85],[.25,9.7]]);
     for(const k of [-1,1]){
      c.save();c.scale(k,1);
      poly(grad(0,6,top,.37),'#201e31',[[3,0],[5.7,2.3],[4.2,3.2],[5.65,4.2],[-.5,11.8]],.4);
      stroke('#fffcec70',.31,[3.3,.65],[.1,10.2]);stroke('#1e1b3390',.72,[3.5,11.7],[6.5,11.2]);c.restore();
     }
     stroke('#211f38',.46,[0,10.6],[-.25,13.6],[-2,16.8]);ell(.25,11.4,.65,.65,'#d9bc79','#493643',.31);
    }else{
     const gold='#f3d299';
     stroke('#3d2d48',1.55,[-3.8,.7],[-2.2,2.5],[0,3.2],[2.2,2.5],[3.8,.7]);
     stroke('#fff9ee',.85,[-3.8,.7],[-2.2,2.5],[0,3.2],[2.2,2.5],[3.8,.7]);
     stroke('#413245',1.2,[0,3.5],[0,14.8]);stroke(gold,.5,[.55,3.5],[.55,14.8]);
     for(let i=4.5;i<15;i+=2.9)ell(-.1,i,.64,.64,'#fffbda','#9a6940',.32);
     for(const k of [-1,1]){stroke('#423242',1.6,[k*2.5,9.6],[k*6.4,9.6]);stroke(gold,.62,[k*2.5,9.35],[k*6.4,9.35]);ell(k*4.45,10,.52,.52,'#fff6ce');}
     stroke(gold,.76,[-7,14],[7,14]);
    }
   }
   c.restore();
   if(d28&&!look.card&&(d28.dress>=0||d28.skirt>=0||d28.pants===5))lower28(c,d28,side,back,step,phase,walk,sit,neck,'overlay');
   if(side)arm(1,true);
   if(back&&dress&&!sit)poly(fabric,ink,[[-7,11],[7,11],[10,24],[-10,24]]);
  }else{
   for(const k of [-1,1]){
    const dx=(dress?9.0:9.25)*k+(walk?step*.85:0),start=dress?8:short?5.6:12.2;
    stroke(shade,3.88,[dx,start],[dx+k*.35,17.65]);stroke(skin,3.02,[dx,start],[dx+k*.35,17.65]);
    rr(dx+k*.35-1.62,16.35-(walk?k*step*1.7:0),3.24,2.74,1.05,skin,shade,.38);
   }
   if(dress)part(kind,top,-11.7,.3,23.4,24.8);
   else{
    part(kind,top,-11.5,.2,23,17.5);
    if(kind==='cardigan')poly('#fffdf4','#dbd0bf',[[-3.2,1],[0,2.4],[3.2,1],[.2,10.5]]);
    if(['hoodie','sweat'].includes(kind)){stroke('#fffbf1',.92,[-3.5,1],[0,2.4],[3.5,1]);rr(-6.4,17,12.8,.86,.35,'#fffdf3');}
   }
  }
  if(look.card){c.restore();return;}
  if((side||back)&&!look.guest){
   const kindHair=hairExtra||look.hair;
   const warm=boss||look.who==='김민아'&&hairStyle==='pony',dark=warm?'#3c2225':'#271927',mid=warm?'#784536':'#4c2d39',shine=warm?'#c08057':'#986069';
   const bobbed=boss||hairStyle==='bob',tied=kindHair==='bun27',tail=hairStyle==='pony',half=hairStyle==='half'&&kindHair!=='roll27',wavy=hairStyle==='wave'||kindHair==='ribbon27'||half,straight=hairStyle==='straight'||kindHair==='bob_line',shortCut=kindHair==='bob_short'||tied;
   const endHair=shortCut?-3:straight?(boss?4:12):wavy?(boss?6:12):kindHair==='bob'?-1:2;
   function lock27(path,col=mid,border=dark,width=.45){
    const p=new Path2D(path);c.fillStyle=col;c.fill(p);if(border){c.lineWidth=width;c.strokeStyle=border;c.stroke(p)}
   }
   function curve27(path,color,width){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke(new Path2D(path))}
   const g=c.createRadialGradient(-3,-23,1,-1,-14,20);g.addColorStop(0,warm?'#8b513b':'#5b3d45');g.addColorStop(.53,mid);g.addColorStop(1,dark);
   c.save();c.translate(0,-.55);
   function cascade(x,sgn,tip){
    c.save();c.translate(x,-15);c.scale(sgn,(tip+15)/26);c.rotate(step*.042);
    lock27('M-3 0 C-9 5 0 9 -5 14 Q-10 20 -5 24 Q-2 27 3 25 Q0 24 3 20 C9 13 2 11 4 5 L3 0 Z',g);
    curve27('M-3 3 C-6 8 1 10 -4 16 Q-9 22 -2 24',shine+'99',.9);
    curve27('M1 6 C5 12 3 16 0 18 Q-3 22 0 24',dark,.62);c.restore();
   }
   if(!tied&&!tail){
    c.save();c.translate(side?-6:0,-13);c.scale(side?.64:1,(endHair+13)/17);
    lock27(straight?'M-14 -3 L-14 16 Q0 19 14 16 L14 -3Z':'M-14 -4 C-16 4 -12 8 -15 13 Q-12 19 0 17 Q12 19 15 13 C12 8 16 4 14 -4Z',g);
    for(let i=-11;i<=11;i+=3)curve27('M'+i+' 0 q-2 13 1 15',shine+'75',.48);c.restore();
   }
   if(wavy)for(let x of side?[-12,-7]:[-11,-4,4,11])cascade(x,x>0?-1:1,endHair-(Math.abs(x)>9?1.4:0));
   ell(-.7,-14.4,14.2,14.3,g,dark,.55);
   if(!side){
    for(let k of [-1,1]){c.save();c.scale(k,1);
     for(let j=0;j<4;j++)curve27('M0 -28 Q'+(11+j*2)+' -24 '+(3+j*3)+' '+(shortCut?-6:-1),shine+'77',.56);
     if(!wavy&&!tied&&!straight&&!tail)curve27('M12 -18 Q17 -5 9 '+endHair,shine+'90',1.2);
     c.restore()}
   }
   if(wavy&&!side)for(let j=-2;j<=2;j++){
    c.save();c.translate(j*5,-13);c.scale(j<0?-1:1,(endHair+12)/22);
    curve27('M0 -1 C-3 6 4 6 0 12 Q-4 18 1 21',shine+'9a',1.05);
    curve27('M1 -2 C-2 6 6 6 2 13 Q-1 17 3 20',dark,.6);
    c.restore()
   }
   if(half||tail||tied){
    const xx=side?-13:0,yy=tied?-5:half?-16:-22;
    c.save();c.translate(xx,yy);c.rotate(step*.05);
    if(tail){c.scale(side?.86:1,1);lock27('M2 -2 Q-9 -5 -7 10 C-5 19 -12 24 -5 32 Q-7 29 -2 28 C9 24 1 16 5 10 Q8 1 2 -2',g);curve27('M-2 0 C-9 7 1 15 -5 26',shine,.87)}
    else{ell(0,0,tied?5.9:4.5,tied?5.5:3.5,g,dark,.5);curve27('M-4 0 C-3 -5 4 -4 3 1 Q1 4 -2 2',shine+'ad',.8)}
    if(!tied)stroke('#e8c4af',1.3,[-2,-1],[2,1]);c.restore()
   }
   if(side){
    const skinG=c.createLinearGradient(5,-20,7,-1);skinG.addColorStop(0,'#eaa57f');skinG.addColorStop(.43,'#ffe3cb');skinG.addColorStop(1,'#ffdbc1');
    lock27('M-2 -16 Q4 -24 10 -20 Q13 -17 12.9 -11 L14 -9.4 13 -8.7 Q13 -3 7 -1.3 Q0 -1 -3 -8Z',skinG,'#9c5d4a');
    ell(6,-6.7,2.9,1.55,'#f5a19399');
    ell(8.8,-10.65,2.27,2.83,'#fff6e9');ell(9.25,-10.7,1.9,2.67,'#43242b');ell(9.4,-9.5,1.43,1.05,'#8f5040');ell(9.45,-11,1.22,1.77,'#291927');ell(9.88,-11.95,.67,.72,'white');ell(8.6,-9.45,.36,.36,'#fff4cc');
    curve27('M5.5 -13.6 Q7 -13 7.4 -13.2 Q10 -14.5 11.4 -11.9',dark,.79);
    curve27('M6 -15.35 Q8.6 -17.1 11 -15.5',mid,.67);
    curve27('M9.5 -5 Q10.5 -3.8 12 -4.65','#ac4b4d',.68);
    lock27('M-13 -12 C-15 -22 -8 -30 2 -28 Q14 -27 14 -15 Q11 -16 9 -21 C8 -16 4 -15 2 -12 Q0 -9 2 -6 Q-3 -7 -3 -14 Q-9 -10 -9 -6Z',g,dark);
    curve27('M-10 -17 Q-7 -24 5 -25 Q7 -20 1 -16',shine+'a8',1.04);curve27('M6 -26 Q11 -25 12 -20',shine+'aa',.67);
    curve27('M4 -26 C7 -20 -1 -19 -1 -13',mid,.78);
    ell(-1.6,-8.8,1.82,2.31,'#ffd1b6','#b07762',.5);
    if(boss||kindHair==='pin27')ell(-1.6,-6.4,.94,.98,'#fff7d5','#ad763d',.36);
    if(wavy)cascade(-6.9,1,endHair-2);
    else if(!tail&&!tied&&!straight)curve27('M-9 -16 Q-14 -5 -6 '+(endHair-1),shine+'8a',1.25);
   }
   if(kindHair==='bun27'){for(let i=-1;i<=1;i++)ell((side?-13:0)+i*1.8,-9.2,.8,.8,'#fff5db','#90685a',.28)}
   else if(kindHair!=='roll27')accent27(c,kindHair,side,back);
   c.restore();
  }else{
   if(hairExtra==='bun27'){
    ell(-12,-5,5.7,5.6,'#553331','#382127');ell(-14,-6,2.8,2.4,'#805447');
   }
   c.save();c.translate(0,23);paintHead153(c,boss,look);c.restore();accent27(c,hairExtra,false,false);
   if(hairExtra==='bun27')for(let i=0;i<3;i++)ell(-13+i,-11+i*1.4,.95,.95,'#fff6d5','#926f51',.28);
   if(resting||look.rest168==='blank'||look.rest168==='phone'||expressive){
    const [cx,cy,gap]=boss?({bob_c:[0,-10.1,5.1],bob_short:[0,-9.9,5.1],bob_line:[0,-9.75,5.15],bob_s:[0,-9.75,5.2]}[look.hair]||[0,-10.3,5.2]):look.who==='김민아'&&look.hair==='pony'?[0,-9.24,5.1]:({half:[0,-8.8,4.75],pony:[0,-9.055,4.9],straight:[-.92,-9,4.5],wave:[.2,-9.1,4.65],bob:[-.55,-9.45,4.6]}[look.hair]||[0,-8.8,4.75]);
    if(expressive&&!resting)moodFace181(cx,cy,gap);
    else for(const k of [-1,1]){
     const ex=cx+k*gap;
     ell(ex,cy,2.88,3.18,'#ffdfc8');
     const blank=look.rest168==='blank',phone=look.rest168==='phone',tired=look.mood168==='tired',fire=look.mood168==='fire';
     if(resting||tired){line('#522f30',.94,p=>{p.moveTo(ex-1.95,cy);p.quadraticCurveTo(ex,cy+(resting?1.75:.6),ex+1.95,cy)});}
     else if(blank){ell(ex,cy,2.1,2.0,'#fff9f2','#b98e7d',.3);ell(ex,cy,.65,.72,'#55464c');}
     else {ell(ex,cy,2.2,phone?1.55:2.4,'#fff6e9','#9e7865',.42);ell(ex,cy+(phone?.85:0),fire?1.24:1.05,1.48,fire?'#a34c30':'#422833');ell(ex-.35,cy-.35,.35,.35,'#fff9eb');if(!phone)stroke('#4b2c31',.72,[ex-1.8,cy-3.1+k*.6],[ex+1.6,cy-3.1-k*.6]);}
     ell(ex,cy+2.2,1.9,.6,tired?'#d19f9c':'#fbb9a8');
    }
   }
   if(look.rest168==='blank'){rr(-2.3,-2.4,4.6,1.25,.5,'#ffdfc8');stroke('#ae7469',.65,[-1.4,-1.65],[1.4,-1.65]);}
   if(look.rest168==='phone'){
    const bob=Math.sin(t*2.0)*.5;stroke(shade,3.7,[-9,11],[-4,9+bob]);stroke(skin,2.9,[-9,11],[-4,9+bob]);stroke(shade,3.7,[9,11],[4,9+bob]);stroke(skin,2.9,[9,11],[4,9+bob]);rr(-3.5,4+bob,7,10,1.2,'#534766','#392e4b',.45);rr(-2.6,5+bob,5.2,7,.7,'#b4d7e6');ell(0,13+bob,.5,.5,'#e8e7f4');
   }

   if(eating){
    const f=Math.min(1,Math.max(0,.52-.6*Math.cos(t*2.5))),sx=2-2*f,sy=9-13.7*f,hx=sx+6.5,hy=sy+2.9;
    const forearm=(x,y,tx,ty)=>{stroke(ink,4.8,[x,y],[tx,ty]);stroke(short||dress?skin:top,3.8,[x,y],[tx,ty]);ell(tx,ty,1.95,1.95,skin,shade,.46)};
    forearm(-9,13,-6.4,11);
    shape('#e77e54','#7b4241',p=>{p.moveTo(-9,9);p.lineTo(5,9);p.quadraticCurveTo(4,16,-2,16);p.quadraticCurveTo(-8,16,-9,9)});
    ell(-2,9,7,2.7,'#fff5d6','#99513f',.7);ell(-3.5,8,4.3,1.85,'#fffdf2');
    for(const [x,y,col] of [[-6,8,'#638340'],[1,8,'#dd6d39'],[-2,9,'#edbf47'],[2,9.2,'#83a351']])ell(x,y,1.2,1,col);
    stroke('#fff2ce',.8,[-7.5,12],[-2,13],[3.5,12]);
    forearm(9,13,hx,hy);stroke('#4b4152',1.55,[sx,sy],[hx+1,hy+.1]);stroke('#f7f5f2',.8,[sx,sy-.3],[hx+1,hy-.2]);
    ell(sx,sy,2.45,1.25,'#d0d7e6','#594561',.53);if(f<.97)ell(sx,sy-.9,1.95,.92,'#fffde9');
    ell(hx,hy,1.6,1.42,skin,shade,.4);
   }
  }
  if(d28&&!look.card)accessory28(c,d28,side,back,false,step,sit);
  c.restore();return;
 }
 c.translate(0,-bob+(sit?3:0));
 if(!side&&!back&&!look.card)moodAura181(0,-31);
 // Hair has a shared original asset; old drawing only as loading fallback.
 if(!generatedHead){
 if(hairStyle==='pony'){
  shape(hair,edge,p=>{p.moveTo(-7,-42);p.bezierCurveTo(-20,-51,-24,-37,-17,-25);p.bezierCurveTo(-14,-20,-17,-14,-20,-12);p.bezierCurveTo(-9,-12,-8,-25,-11,-33);p.closePath();});
  line(highlight,1.4,p=>{p.moveTo(-12,-43);p.bezierCurveTo(-20,-39,-14,-30,-14,-26);});rr(-12,-43,5,5,2,'#cd9cb3',edge);
 }else if(hairStyle==='wave'){
  for(const k of [-1,1]){c.save();c.scale(k,1);shape(hair,edge,p=>{p.moveTo(3,-44);p.bezierCurveTo(14,-45,17,-35,13,-29);p.bezierCurveTo(8,-23,17,-21,14,-16);p.bezierCurveTo(10,-11,16,-8,10,-5);p.bezierCurveTo(4,-4,4,-11,7,-16);p.bezierCurveTo(10,-22,4,-25,7,-31);p.closePath();});line(highlight,1.1,p=>{p.moveTo(10,-36);p.bezierCurveTo(16,-29,7,-26,12,-21);p.bezierCurveTo(16,-16,6,-11,11,-8);});c.restore();}
 }else if(hairStyle==='straight'||hairStyle==='half'){
  shape(hair,edge,p=>{p.moveTo(-12,-37);p.quadraticCurveTo(-11,-47,0,-47);p.quadraticCurveTo(13,-47,13,-36);p.lineTo(hairStyle==='half'?10:13,-10);p.quadraticCurveTo(0,-5,-13,-10);p.closePath();});
  for(const k of [-1,1])line(highlight,1,p=>{p.moveTo(k*10,-34);p.quadraticCurveTo(k*(hairStyle==='half'?8:11),-21,k*10,-11);});
  if(hairStyle==='half'){shape(hair,edge,p=>{p.moveTo(-4,-42);p.quadraticCurveTo(-18,-45,-16,-34);p.quadraticCurveTo(-12,-27,-17,-21);p.quadraticCurveTo(-7,-23,-10,-35);p.closePath();});rr(-12,-41,4.8,3,1.2,'#d0a2c6',edge);}
 }else{shape(hair,edge,p=>{p.moveTo(-13,-38);p.quadraticCurveTo(-12,-47,0,-47);p.quadraticCurveTo(14,-47,14,-36);p.lineTo(13,-19);p.quadraticCurveTo(8,-17,4,-21);p.lineTo(-8,-21);p.quadraticCurveTo(-14,-16,-14,-23);p.closePath();});}
 }
 // Shoes and lower garments.
 if(!sit){
  for(const k of [-1,1]){const ax=k*4+step*k*2.4;rr(ax-2.6,-11,5.2,12,2,skirt||shorts?skin:bottom,ink);rr(ax-3.2,-2,6.7,3.8,clothes.shoe==='pumps'?1:.9,wardrobeColor149(clothes.sc),ink);if(clothes.shoe==='sneakers'){rr(ax-3.0,.2,6.4,1.4,.3,'#f7ede0',ink);line('#fffc',.65,p=>{p.moveTo(ax-1.7,-1);p.lineTo(ax+1.7,-1);});}else if(clothes.shoe==='loafers'){line('#d6ad77',.7,p=>{p.moveTo(ax-1.9,-.8);p.lineTo(ax+1.9,-.8);});}else rr(ax+1.1,.6,1.5,1.6,.2,ink);}
  if(skirt){shape(dress?top:bottom,ink,p=>{p.moveTo(-7,-18);p.lineTo(7,-18);p.lineTo(11,-4);p.quadraticCurveTo(0,-1,-11,-4);p.closePath();});for(const i of [-5,0,5])line('#0002',.65,p=>{p.moveTo(i*.65,-15);p.lineTo(i,-5);});}
  else if(shorts){rr(-8,-18,16,10,2,bottom,ink);line('#0003',.8,p=>{p.moveTo(0,-12);p.lineTo(0,-8);});}
  else{rr(-8,-18,16,8,2,bottom,ink);line('#ffffff55',.6,p=>{p.moveTo(-5,-9);p.lineTo(-5,-2);});}
 }
 // Rounded arms and clothing, visible above a seated desk.
 for(const k of [-1,1]){const dx=k*(8.8+(sit?1:0)),dy=step*k*1.7;rr(dx-2.7,-22+dy,5.4,short?7:13,2.5,top,ink);rr(dx-2.1,(short?-16:-10)+dy,4.2,short?10:5,2,skin,shade);}
 rr(-8.6,-23,17.2,dress?14:14.8,3,top,ink);
 rr(-3,-25,6,5,2,skin,shade);
 if(['blouse','jacket','shirt','tweed','cardigan'].includes(clothes.top)){
  shape('#fff8ef',shade,p=>{p.moveTo(-6,-22);p.lineTo(0,-18);p.lineTo(6,-22);p.lineTo(3,-16);p.lineTo(-3,-16);});
  if(['jacket','tweed','cardigan'].includes(clothes.top)){line('#ffffff99',.8,p=>{p.moveTo(-6,-22);p.lineTo(-3,-17);p.lineTo(-5,-14);p.moveTo(6,-22);p.lineTo(3,-17);p.lineTo(5,-14);});}
  line('#0002',.7,p=>{p.moveTo(0,-17);p.lineTo(0,-9);});for(const yy of [-15,-12])ell(1,yy,.65,.65,'#ad906e');
 }else if(clothes.top==='heart'){
  shape('#e86483',null,p=>{p.moveTo(0,-12);p.bezierCurveTo(-10,-18,-3,-23,0,-18);p.bezierCurveTo(3,-23,10,-18,0,-12);});
 }else if(clothes.top==='cable'){
  for(const xx of [-4,0,4])line('#ffffff99',.9,p=>{p.moveTo(xx,-21);for(let i=0;i<3;i++){p.quadraticCurveTo(xx+2,-20+i*4,xx,-18+i*4);p.quadraticCurveTo(xx-2,-17+i*4,xx,-16+i*4);}});
 }else if(clothes.top==='hoodie'){shape(top,ink,p=>{p.moveTo(-7,-23);p.quadraticCurveTo(0,-28,7,-23);p.lineTo(3,-19);p.lineTo(-3,-19);});line('#fff9',.7,p=>{p.moveTo(-2,-21);p.lineTo(-2,-15);p.moveTo(2,-21);p.lineTo(2,-15);});rr(-4,-13,8,4,1,'#0001','#0002');}
 else{line('#ffffff88',.75,p=>{p.moveTo(-4,-22);p.quadraticCurveTo(0,-19,4,-22);});}
 if(clothes.top==='knit'||clothes.top==='heart'||clothes.top==='cable'){line('#0002',1.1,p=>{p.moveTo(-7,-9.5);p.lineTo(7,-9.5);});for(let xx=-6;xx<=6;xx+=2){rr(xx,-11,1,2,0,'#ffffff50');}}
 if(!sit&&clothes.bottom==='jeans'){for(const k of [-1,1]){rr(k*4-1,-4,2,1,0,'#c7d5dc');}}
 if(clothes.top==='tweed'){for(let yy=-21;yy<-9;yy+=2)for(let xx=-7;xx<8;xx+=2){rr(xx+(yy%2),yy,.8,.8,0,'#ffffff66');}}
 if(clothes.top==='long'){for(let yy=-19;yy<-9;yy+=3)line('#fff9',.9,p=>{p.moveTo(-8,yy);p.lineTo(8,yy);});}
 if(clothes.top==='blouse'||clothes.top==='shirt'){rr(-7,-19,2,2,0,'#fff9ed');rr(5,-19,2,2,0,'#fff9ed');}

 // Render actual shared pixel face sheet.
 if(generatedHead){paintHead153(c,boss,look);c.restore();accent27(c,hairExtra,false,false);
   if(hairExtra==='bun27')for(let i=0;i<3;i++)ell(-13+i,-11+i*1.4,.95,.95,'#fff6d5','#926f51',.28);return;}
 ell(0,-35,13.2,12.6,hair,edge);ell(-11.5,-30,2.5,4.1,skin,shade);ell(11.5,-30,2.5,4.1,skin,shade);
 rr(-10.6,-39.5,21.2,19,8,skin,shade);
 shape(hair,edge,p=>{p.moveTo(-12,-33);p.quadraticCurveTo(-15,-43,-6,-46);p.quadraticCurveTo(1,-50,9,-44);p.quadraticCurveTo(15,-40,12,-32);p.quadraticCurveTo(9,-38,3,-41);p.quadraticCurveTo(-2,-34,-9,-34);p.lineTo(-11,-28);p.closePath();});
 line(highlight,1.1,p=>{p.moveTo(-10,-39);p.quadraticCurveTo(-5,-45,0,-44);p.moveTo(4,-44);p.quadraticCurveTo(9,-42,10,-38);});
 if(hairStyle==='half'){line(highlight,1,p=>{p.moveTo(-11,-39);p.quadraticCurveTo(-3,-42,0,-45);});rr(-12,-40,3.5,2.8,.4,'#d3a4c4');rr(-9,-44,5,2.3,.4,'#c298b7');}
 if(hairStyle==='straight'||hairStyle==='half')for(const k of [-1,1]){c.save();c.scale(k,1);shape(hair,edge,p=>{p.moveTo(10,-36);p.quadraticCurveTo(13,-31,11,-24);p.lineTo(hairStyle==='half'?9:12,-9);p.quadraticCurveTo(9,-7,7,-11);p.lineTo(8,-29);p.closePath();});c.restore();}
 if(hairStyle==='wave')for(const k of [-1,1]){c.save();c.scale(k,1);shape(hair,edge,p=>{p.moveTo(10,-37);p.bezierCurveTo(15,-31,8,-28,12,-24);p.bezierCurveTo(17,-19,7,-17,12,-13);p.bezierCurveTo(16,-9,7,-6,7,-11);p.bezierCurveTo(4,-16,12,-19,8,-23);p.bezierCurveTo(5,-27,11,-32,10,-37);});line(highlight,.8,p=>{p.moveTo(11,-33);p.quadraticCurveTo(8,-28,12,-24);p.quadraticCurveTo(13,-21,10,-18);p.quadraticCurveTo(8,-15,11,-12);});c.restore();}
 if(hairStyle==='bob'||hairStyle==='pony')for(const k of [-1,1]){c.save();c.scale(k,1);shape(hair,edge,p=>{p.moveTo(11,-38);p.quadraticCurveTo(14,-32,12,-23);p.quadraticCurveTo(9,-22,9,-26);p.lineTo(9,-34);});c.restore();}
 for(const k of [-1,1]){const ex=k*4.8;line('#59434a',.8,p=>{p.moveTo(ex-1.8,-33);p.quadraticCurveTo(ex,-34,ex+1.8,-33);});if(sleep||t%4.9<.1)line(ink,1,p=>{p.moveTo(ex-1.7,-29);p.quadraticCurveTo(ex,-27.8,ex+1.7,-29);});else{rr(ex-1.6,-31.5,3.2,4.5,.3,'#483039');rr(ex-1.5,-31.5,1.25,1.2,0,'#fdf6e6');}rr(k*7-1.8,-26,3.6,1.7,.2,'#ebac98');if(boss)ell(k*11,-23,1.1,1.4,'#d5a950','#9b7346',.4);}
 line('#a96566',.9,p=>{p.moveTo(-1.6,-23.5);p.quadraticCurveTo(0,-22,1.9,-23.5);});
 if(!side&&!back&&!look.card)moodFace181(0,-29,4.8);
 c.restore();
}
const pixelAvatarCache151=new Map();
function pixelFinish151(canvas){
 const ctx=canvas.getContext('2d'),im=ctx.getImageData(0,0,canvas.width,canvas.height),d=im.data;
 for(let i=0;i<d.length;i+=4){
  if(d[i+3]<115){d[i+3]=0;continue;}d[i+3]=255;
  for(let j=0;j<3;j++)d[i+j]=Math.min(255,Math.round(d[i+j]/8)*8);
 }ctx.putImageData(im,0,0);return canvas;
}
function paintAvatar146(c,x,y,t,boss,look,walk=false,sit=false,dir=0,sleep=false,zoom=1){
 c.save();c.imageSmoothingEnabled=true;
 if(walk&&look.mood168!=='fire'&&headArt153.complete&&headArt153.naturalWidth&&garmentArt153.complete&&garmentArt153.naturalWidth){
  const stride=Math.round((look.stride??(t*122))/3)*3;
  const key=JSON.stringify([look.who,boss,look.hair,look.outfit,look.style28,look.mood168||'normal',dir,stride%48]);
  let frame=pixelAvatarCache151.get(key);
  if(!frame){
   frame=document.createElement('canvas');frame.width=100;frame.height=144;
   paintAvatarSource151(frame.getContext('2d'),50,135,t,boss,{...look,stride},true,false,dir,false,2);
   if(pixelAvatarCache151.size>210)pixelAvatarCache151.clear();pixelAvatarCache151.set(key,frame);
  }
  c.imageSmoothingEnabled=false;c.drawImage(frame,x-25*zoom,y-67.5*zoom,50*zoom,72*zoom);
 }else paintAvatarSource151(c,x,y,t,boss,look,walk,sit,dir,sleep,zoom);
 c.restore();
}
function paintWardrobeItem149(cv,id,color,tab){
 if(all27.some(v=>v[0]===id)||['jacket','tweed'].includes(id)){
  const ctx=cv.getContext('2d'),col=wardrobeColors149.find(v=>v[2]===color)?.[0]||'navy',z=Math.min(cv.width/25,cv.height/20);
  ctx.clearRect(0,0,cv.width,cv.height);paintAvatar146(ctx,cv.width/2,cv.height/2+22*z,0,false,{outfit:'v3:'+id+':'+col+':slacks:navy:pumps:black',card:true},false,false,0,false,z);return;
 }
 const picture=garmentSprite153(id,color);if(picture){const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.imageSmoothingEnabled=true;
 if(id==='skirt')c.drawImage(picture,0,cv.height*.12,cv.width,cv.height*.76);
 else if(id==='longskirt')c.drawImage(picture,cv.width*.10,-cv.height*.04,cv.width*.80,cv.height*1.08);
 else c.drawImage(picture,0,0,cv.width,cv.height);return;}
 const sprite=document.createElement('canvas');sprite.width=46;sprite.height=54;
 const ctx=sprite.getContext('2d');ctx.scale(.5,.5);
 // Draw the garment on a full-size intermediate surface, then convert to native pixel art.
 const full=document.createElement('canvas');full.width=92;full.height=108;paintWardrobeSource151(full,id,color,tab);
 ctx.drawImage(full,0,0);pixelFinish151(sprite);
 const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.imageSmoothingEnabled=false;c.drawImage(sprite,0,0,cv.width,cv.height);
}
let P;const load=()=>P??=Promise.all([[headArt153,'img/me/head.webp'],[garmentArt153,'img/me/garment.webp']].map(([i,u])=>{i.src=u;return i.decode()})).catch(e=>{P=null;throw e});
/* 머리만 그리기: 상담실처럼 앉은 몸은 방 그림을 쓰는 곳 */
const head=(c,x,y,z,look)=>{const h=look.hair;c.save();c.translate(x,y);c.scale(z,z);if(h==='bun27'){for(const [a,b,r,q,f] of [[-12,-5,5.7,5.6,'#553331'],[-14,-6,2.8,2.4,'#805447']]){c.beginPath();c.ellipse(a,b,r,q,0,0,7);c.fillStyle=f;c.fill()}}c.save();c.translate(0,23);paintHead153(c,true,{...look,hair:hairBase27(h,true)});c.restore();accent27(c,h,false,false);c.restore()};
return {head,load,paint:paintAvatar146,init:initial28,model:model28,item:item28,color:color28,wear:wear28,def:avatarDefault146,icon:icon28,W:wardrobe28,sw:sw28,picks:picks28}})();
