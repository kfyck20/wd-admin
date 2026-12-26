import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const cfg=JSON.parse(fs.readFileSync(process.argv[2]));
const api=new URL(cfg.API_URL);
assert(['127.0.0.1','localhost'].includes(api.hostname)&&api.port==='54321'&&api.protocol==='http:');
const root=path.resolve('ieumon-read-test'), link=fs.readFileSync('ieumon-security-lab/ui-link.js');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(/<script src="link\.js[^"]*"/.test(html));
html=html.replace(/<script src="link\.js[^"]*"><\/script>/,'<script src="/lab-link.js"></script>')
 .replace(/<script[^>]*src="https:\/\/[^"]+"[^>]*><\/script>/g,'')
 .replace(/<link[^>]*href="https:\/\/[^"]+"[^>]*>/g,'')
 .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/i,'')
 .replace(/<title>.*?<\/title>/,'<title>이음온 30차 · 격리 보안 TEST</title>');
const csp="default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: data:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' blob: data:; connect-src 'self'; worker-src 'self' blob:; frame-src 'self' blob: data:; form-action 'none'; base-uri 'none'; frame-ancestors 'none'";
const paths=/^\/api\/(auth\/v1\/(token\?grant_type=password|user|factors|factors\/[0-9a-f-]{36}\/(challenge|verify)|logout\?scope=local)|rest\/v1\/rpc\/(lab_action|lab_history))$/;
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.woff2':'font/woff2','.json':'application/json'};
http.createServer(async(req,res)=>{
 res.setHeader('Content-Security-Policy',csp);res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 try{
 if(req.url.startsWith('/api/')){
  if(!paths.test(req.url)||!['GET','POST'].includes(req.method))return res.writeHead(403).end();
  const chunks=[];let n=0;for await(const chunk of req){n+=chunk.length;if(n>16384)return res.writeHead(413).end();chunks.push(chunk)}
  const r=await fetch('http://127.0.0.1:54321'+req.url.slice(4),{method:req.method,headers:{apikey:cfg.ANON_KEY,Authorization:req.headers.authorization||'Bearer '+cfg.ANON_KEY,'Content-Type':'application/json'},body:req.method==='POST'?Buffer.concat(chunks):undefined,redirect:'error'});
  res.writeHead(r.status,{'Content-Type':'application/json'}).end(Buffer.from(await r.arrayBuffer()));return;
 }
 if(req.method!=='GET')return res.writeHead(405).end();
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname==='/'||u.pathname==='/index.html')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html);
 if(u.pathname==='/lab-link.js')return res.writeHead(200,{'Content-Type':'text/javascript'}).end(link);
 const f=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
 }catch{res.writeHead(500).end()}
}).listen(4173,'127.0.0.1',()=>console.log('Isolated UI listening'));
