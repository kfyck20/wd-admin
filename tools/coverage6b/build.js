// node tools/coverage6b/build.js <N04-6B ZIP을 푼 폴더>
// 보장분석 전문방 6차 보완(N04-6B) 원본을 고치지 않고 브라우저용 한 파일로 묶는다. 서버 대신 각자 브라우저 안에서만 돌고 가상 고객 A, B, C만 있다.
const fs=require('fs'),path=require('path'),R=path.resolve(process.argv[2]),OUT=path.join(__dirname,'../../ieumon-read-test/n04/');
const mods={},add=f=>{const k=path.relative(R,f).split(path.sep).join('/');if(mods[k]!==undefined)return;const s=fs.readFileSync(f,'utf8');mods[k]=s;if(k.endsWith('.json'))return;for(const m of s.matchAll(/require\('(\.[^']+)'\)/g))add(path.resolve(path.dirname(f),m[1]))};
add(path.join(R,'oni.cjs'));add(path.join(R,'fixtures/f18-refs.json'));
const files={};const put=(d,enc)=>{for(const n of fs.readdirSync(path.join(R,d))){const p=d+'/'+n;if(fs.statSync(path.join(R,p)).isDirectory())put(p,enc);else files['/'+p]=enc==='b64'?{b:fs.readFileSync(path.join(R,p)).toString('base64')}:fs.readFileSync(path.join(R,p),'utf8')}};
put('fixtures/base-seed');put('base/prior5/terms-fixtures','b64');
const body=Object.entries(mods).map(([k,s])=>JSON.stringify(k)+':'+(k.endsWith('.json')?'m=>{m.exports='+JSON.stringify(JSON.parse(s))+'}':'function(module,exports,require,__dirname,Buffer){'+s+'\n}')).join(',\n');
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(OUT+'engine.js','/* 자동으로 만든 파일. 고치지 말고 tools/coverage6b/build.js로 다시 만든다. 원본: 보장분석 N04-6B (가상 자료 전용) */\n(()=>{const FILES='+JSON.stringify(files)+',MODS={\n'+body+'};\n'+fs.readFileSync(path.join(__dirname,'shim.js'),'utf8')+'\n})();\n');
let h=fs.readFileSync(path.join(R,'public/index.html'),'utf8');const i=h.indexOf('<script>'),j=h.lastIndexOf('</script>');let js=h.slice(i+8,j);
js=js.replace("'renewing':'갱신',","'renewing':'갱신','both':'갱신·비갱신',");
const a=js.indexOf('async function api('),b=js.indexOf('function err(');if(a<0||b<0)throw Error('화면 원본이 달라졌습니다');js=js.slice(0,a)+'const api=N04.api;'+js.slice(b);
fs.writeFileSync(OUT+'ui.js',js);
h=h.slice(0,i).replace('<title>','<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\' https://cdn.jsdelivr.net; img-src \'self\' data:; font-src https://cdn.jsdelivr.net; connect-src \'none\'; form-action \'none\'; base-uri \'none\'; object-src \'none\'"><title>').replace('</style>','</style><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="uni.css?v=1">')+'<script src="engine.js?v=2"></script><script src="ui.js?v=1"></script><script src="../handoff.js?v=1"></script><script src="dates.js?v=1"></script><script src="embed.js?v=3"></script></html>\n';
fs.writeFileSync(OUT+'index.html',h);console.log(Object.keys(mods).length+'개 모듈',fs.statSync(OUT+'engine.js').size+'바이트');
