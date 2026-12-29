// PATH에 PyMuPDF가 있는 python3, poppler, tesseract(한국어)가 있어야 한다.
// node tools/carrier10/build.js <R10 ZIP을 푼 폴더> <esbuild, buffer, pdf-lib가 있는 node_modules>
// 보험사 협업실 F18/F19 R10 원본 서버와 화면을 고치지 않고 브라우저용으로 묶는다. 저장은 각자 브라우저, 가상 고객만.
const fs=require('fs'),path=require('path'),vm=require('vm'),{spawnSync}=require('child_process'),{createHash}=require('crypto'),{pathToFileURL}=require('url');
const R=path.resolve(process.argv[2]),NM=path.resolve(process.argv[3]),OUT=path.join(__dirname,'../../ieumon-read-test/f18/'),sha=b=>createHash('sha256').update(b).digest('hex'),es=require(NM+'/esbuild');
/* 준비된 가상 가입설계서: 이름, 화면에 보일 설명 */
const SAMPLES=[['R05-A.pdf','A사 비갱신 49,000원 (정상)'],['R05-B.pdf','B사 비갱신 (정상)'],['R05-C.pdf','C사 비갱신 (정상)'],['R05-B-B.pdf','가상 고객 B의 B사'],['A-table.pdf','A사 표 양식'],['B-delimited.pdf','B사 줄글 양식'],['C-alias-table.pdf','C사 다른 이름 양식'],['D-renewing.pdf','D사 20년 갱신형'],['R05-alternate.pdf','A사 칸 순서가 다른 양식'],['R05-scan.pdf','A사 촬영본 (글자 인식)'],['R05-cycle.pdf','연계조건이 서로 맞물린 것 (막힘 확인)'],['R05-C-other-terms.pdf','조건이 다른 C사'],['fee-mismatch.pdf','합계 보험료가 틀린 것 (막힘 확인)'],['missing-link.pdf','필수 연계담보가 빠진 것 (막힘 확인)'],['missing-tier.pdf','1~5종 가운데 하나가 빠진 것 (막힘 확인)'],['R07-samsung-synthetic.pdf','삼성화재 양식 흉내'],['R07-meritz-synthetic.pdf','메리츠화재 양식 흉내'],['R08-db-synthetic.pdf','DB손해보험 양식 흉내'],['R06-layout-synthetic.pdf','확인할 칸이 남은 양식 (막힘 확인)']];
(async()=>{
fs.rmSync(OUT+'pdf',{recursive:true,force:true});fs.rmSync(OUT+'pages',{recursive:true,force:true});fs.mkdirSync(OUT+'pdf',{recursive:true});fs.mkdirSync(OUT+'pages');
const parsed={},names={},samples=[];
for(const [n,label] of SAMPLES){const f=R+'/fixtures/'+n,b=fs.readFileSync(f),h=sha(b),p=spawnSync('python3',[R+'/proposal_pdf.py',f],{encoding:'utf8',cwd:R});if(p.status!==0)throw Error(n+p.stderr);parsed[h]=JSON.parse(p.stdout);if(parsed[h].sha256!==h)throw Error('해시');names[h]=n;samples.push({file:n,label});fs.copyFileSync(f,OUT+'pdf/'+n);
 for(let i=1;i<=parsed[h].pageCount;i++){const q=spawnSync('python3',['-c',"import sys,io,runpy\nfrom PIL import Image\nimport subprocess\nd=subprocess.run([sys.executable,sys.argv[1],sys.argv[2]],input=open(sys.argv[3],'rb').read(),capture_output=True,check=True).stdout\nImage.open(io.BytesIO(d)).convert('RGB').save(sys.argv[4],'WEBP',quality=70)",R+'/preview_page.py',String(i),f,OUT+'pages/'+h.slice(0,16)+'-'+i+'.webp'],{encoding:'utf8'});if(q.status!==0)throw Error(q.stderr)}}
const files={};const put=(d,re)=>{for(const n of fs.readdirSync(path.join(R,d))){const p=d+'/'+n;if(fs.statSync(R+'/'+p).isDirectory())put(p,re);else if(re.test(p))files[p]=fs.readFileSync(R+'/'+p).toString('base64')}};
put('dependency/coverage06',/\.(json|pdf|cjs)$/);for(const f of ['dependency/oni-r4/workflow.js','fixtures/r10-live-r4-capture.json','enrollment-r10.json','coverage-context.json'])files[f]=fs.readFileSync(R+'/'+f).toString('base64');
/* 저장소가 공개라 내부 드라이브 주소는 빼고 싣는다 */
files['enrollment-r10.json']=Buffer.from(fs.readFileSync(R+'/enrollment-r10.json','utf8').replace(/https:\/\/drive\.google\.com\/[^"]*/g,'내부 보관 자료')).toString('base64');
for(const f of ['owner.html','counsel-test.html','manager-notebook.html'])files[f]=fs.readFileSync(R+'/'+f).toString('base64');
/* oni-r09가 따로 실행하는 온이 원본 규칙: 실제로 넘긴 글을 받아 함수로 바꿔 넣는다 */
const got=[],real=vm.runInNewContext;vm.runInNewContext=(c,x,o)=>{got.push([c,Object.keys(x)]);return real(c,x,o)};require('module').syncBuiltinESMExports();
const m=await import(pathToFileURL(R+'/oni-r09.mjs'));m.sourceEnvelope();vm.runInNewContext=real;
const VM='export default {'+[...new Map(got.map(g=>[sha(g[0]),g]))].map(([h,[c,k]])=>{const t='; JSON.stringify(s.workflow)';if(!c.endsWith(t))throw Error('온이 원본이 달라졌습니다');return JSON.stringify(h)+':({'+k.join(',')+'})=>{'+c.slice(0,-t.length)+';return JSON.stringify(s.workflow)}'}).join(',')+'};';
const shim=path.join(__dirname,'shim.js'),pick=n=>`export * from ${JSON.stringify(shim)};export {default} from ${JSON.stringify(shim)};`;
const plug={name:'f18',setup(b){b.onResolve({filter:/^f18:/},a=>({path:a.path,namespace:'f18'}));b.onLoad({filter:/data/,namespace:'f18'},()=>({contents:JSON.stringify({files,parsed,names,samples}),loader:'json'}));b.onLoad({filter:/vm/,namespace:'f18'},()=>({contents:VM,loader:'js'}));
 b.onResolve({filter:/^(node:)?(fs|path|crypto|os|url|vm|module|http|sqlite|child_process)$/},a=>({path:shim}));
 b.onResolve({filter:/^(buffer\/?|pdf-lib)$/},a=>({path:require.resolve(NM+'/'+(a.path[0]==='b'?'buffer/index.js':'pdf-lib/es/index.js'))}));
 b.onLoad({filter:/r10[^/]*\/[^/]*\.mjs$/},a=>{let s=fs.readFileSync(a.path,'utf8').replace(/import \{createRequire\} from 'node:module';\n/,'').replace(/^const require=createRequire\(import\.meta\.url\);$/m,'').replace(/let PDFDocument;try\{.*$/m,"import {PDFDocument} from 'pdf-lib';");if(/createRequire|\/opt\/codex/.test(s))throw Error(a.path+' 원본이 달라졌습니다');
  if(a.path.endsWith('/server.mjs')){const i=s.indexOf('const here=');s=s.slice(0,i)+'export function start(){'+s.slice(i)+'\n}'}return {contents:s,loader:'js'}});
 b.onLoad({filter:/\.cjs$/},a=>({contents:'const __dirname='+JSON.stringify('/app/'+path.relative(R,path.dirname(a.path)))+';'+fs.readFileSync(a.path,'utf8'),loader:'js'}))}};
const r=await es.build({stdin:{contents:`import {start} from ${JSON.stringify(R+'/server.mjs')};import {boot,call,keyOf,wipe,snap,samples} from ${JSON.stringify(shim)};boot(start);globalThis.F18=Object.freeze({fetch:call,key:keyOf,wipe,snap,samples});`,resolveDir:R},bundle:true,format:'iife',write:false,charset:'utf8',minifyWhitespace:true,target:'es2022',plugins:[plug],inject:[path.join(__dirname,'inject.js')],define:{'import.meta.url':'"file:///app/server.mjs"',global:'globalThis'},logLevel:'error'});
fs.writeFileSync(OUT+'engine.js','/* 자동으로 만든 파일. 고치지 말고 tools/carrier10/build.js로 다시 만든다. 원본: 보험사 협업실 F18/F19 R10 (가상 자료 전용). pdf-lib(MIT), buffer(MIT) 포함 */\n'+r.outputFiles[0].text);
const CSP="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: blob:; font-src https://cdn.jsdelivr.net; connect-src 'self'; form-action 'none'; base-uri 'none'; object-src 'none'";
const page=(src,name,fix)=>{let h=fs.readFileSync(R+'/'+src,'utf8');const i=h.indexOf('<script>'),j=h.lastIndexOf('</script>');let js=h.slice(i+8,j);const c=h.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,'');if(c===h&&/Security-Policy/.test(h))throw Error('보안 줄');
 js=js.replace(/\bfetch\(/g,'F18.fetch(');js=fix(js);fs.writeFileSync(OUT+name+'.js','/* tools/carrier10/build.js가 만든 파일 */\n(async()=>{await F18.fetch("/");\n'+js+'\n})();\n');
 let top=h.slice(0,i).replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,'').replace(/(<meta charset="utf-8">)/,'$1<meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="'+CSP+'">').replace(/<\/head>/,'<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="uni.css?v=1"></head>');
 top=pics(top).replace('href="/counsel-test.html"','href="counsel.html"');fs.writeFileSync(OUT+name+'.html',top+'<script src="engine.js?v=1"></script><script src="'+name+'.js?v=1"></script>'+(name==='index'?'<script src="embed.js?v=1"></script>':name==='counsel'?'<script src="../handoff.js?v=1"></script><script src="next.js?v=1"></script>':'')+'</body></html>\n')};
/* 그림은 이음온에 이미 있는 같은 파일을 쓴다 */
const pics=s=>s.replace(/\/assets-r09\/ins-live-bg\.webp/g,'../img/ins-live-bg.webp').replace(/\/assets-r09\//g,'../img/oni-pose/');
for(const n of fs.readdirSync(R+'/assets-r09'))if(sha(fs.readFileSync(R+'/assets-r09/'+n))!==sha(fs.readFileSync(OUT+'../img/'+(n.startsWith('ins')?'':'oni-pose/')+n)))throw Error('그림이 다릅니다 '+n);
const must=(s,a,b)=>{if(!s.includes(a))throw Error('화면 원본이 달라졌습니다: '+a);return s.replace(a,b)};
page('owner.html','index',s=>pics(must(must(must(s,'"__LOCAL_OWNER__"','F18.key("owner")'),"'/manager-notebook.html#t='","'manager.html#t='"),"a.href=c.source","if(/^https:/.test(c.source))a.href=c.source;else a.textContent='근거: 내부 보관 자료 (판본 확인 필요)'")));
page('counsel-test.html','counsel',s=>must(s,'"__RECIPIENT__"','F18.key("recipient")'));
page('manager-notebook.html','manager',s=>must(s,"location.origin+'/functions/v1/manager-notebook'","'/functions/v1/manager-notebook'"));
console.log('준비된 PDF',samples.length,'engine',fs.statSync(OUT+'engine.js').size);
})().catch(e=>{console.error(e);process.exit(1)});
