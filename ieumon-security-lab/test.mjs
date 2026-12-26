import assert from 'node:assert/strict';
import {createHmac,randomBytes,randomUUID} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
const cfg=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const base=new URL(cfg.API_URL);
assert(['localhost','127.0.0.1'].includes(base.hostname)&&base.port==='54321'&&base.protocol==='http:','local-only guard');
const key=cfg.ANON_KEY;assert(key);
const origin='http://127.0.0.1:54321';
let n=0;function pass(label,condition){assert.ok(condition,label);console.log('PASS '+label);n++}
async function req(path,{token,body,method}={}){
 assert(path.startsWith('/')&&!path.startsWith('//'));
 const res=await fetch(origin+path,{method:method||(body===undefined?'GET':'POST'),headers:{apikey:key,Authorization:'Bearer '+(token||key),'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),redirect:'error'});
 const val=await res.json().catch(()=>null);return {status:res.status,ok:res.ok,val};
}
const auth=(p,b,t)=>req('/auth/v1/'+p,{body:b,token:t});
const jwt=t=>JSON.parse(Buffer.from(t.split('.')[1],'base64url'));
const rpc=(p,b,t)=>req('/rest/v1/rpc/'+p,{body:b,token:t});
const action=(t,id,op='read',label)=>rpc('lab_action',{p_id:id,p_op:op,p_label:label??null},t);
const history=t=>rpc('lab_history',{},t);
function totp(secret){const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';let acc=0,bits=0,out=[];for(const c of secret.toUpperCase().replace(/=+$/,'')){const v=alphabet.indexOf(c);assert(v>=0,'base32');acc=(acc<<5)|v;bits+=5;if(bits>=8){bits-=8;out.push((acc>>bits)&255)}}const b=Buffer.alloc(8);b.writeBigUInt64BE(BigInt(Math.floor(Date.now()/30000)));const h=createHmac('sha1',Buffer.from(out)).update(b).digest(),o=h.at(-1)&15;return String((h.readUInt32BE(o)&0x7fffffff)%1e6).padStart(6,'0')}
async function signup(){const email='lab-'+randomUUID()+'@example.com',password=randomBytes(24).toString('base64url')+'Aa1!';let r=await auth('signup',{email,password});assert(r.ok,'local signup');let t=r.val.access_token;assert(t,'local signup session');return {email,password,id:r.val.user.id,t}}
function sql(s){return execFileSync('docker',['exec','-i','supabase_db_ieumon-security-lab','psql','-U','postgres','-d','postgres','-v','ON_ERROR_STOP=1','-At'],{input:s,encoding:'utf8',stdio:['pipe','pipe','pipe']}).trim()}
const a=await signup(),b=await signup();const idA=randomUUID(),idB=randomUUID();
for(const id of [a.id,b.id,idA,idB])assert(/^[0-9a-f-]{36}$/i.test(id),'synthetic UUID');
sql(`insert into lab_private.record values ('${idA}','${a.id}','synthetic A'),('${idB}','${b.id}','synthetic B');`);
pass('two actual local Auth users created',a.id!==b.id&&jwt(a.t).aal==='aal1');
pass('anonymous denied',!(await action(null,idA)).ok);
pass('AAL1 read denied',(await action(a.t,idA)).val?.ok===false);
pass('AAL1 update denied',(await action(a.t,idA,'update','no')).val?.ok===false);
pass('AAL1 audit history denied',(await history(a.t)).val?.ok===false);
async function upgrade(user,testWrong=false){
 const e=await auth('factors',{factor_type:'totp',friendly_name:'isolated-lab'},user.t);assert(e.ok,'enroll');const f=e.val.id,secret=e.val.totp.secret;assert(f&&secret,'factor response');
 async function challenge(){const x=await auth('factors/'+f+'/challenge',{},user.t);assert(x.ok,'challenge');return x.val.id}
 if(testWrong){let id=await challenge(),good=totp(secret),bad=String((Number(good)+1)%1000000).padStart(6,'0');const v=await auth('factors/'+f+'/verify',{challenge_id:id,code:bad},user.t);pass('invalid MFA code refused',!v.ok);pass('failed MFA still blocks read',(await action(user.t,idA)).val?.ok===false)}
 let id=await challenge(),v=await auth('factors/'+f+'/verify',{challenge_id:id,code:totp(secret)},user.t);
 assert(v.ok,'TOTP verify');assert(v.val.access_token,'MFA upgraded token');return {...user,t:v.val.access_token,f,secret};
}
const aa=await upgrade(a,true),bb=await upgrade(b);
pass('server issued AAL2 after correct TOTP',jwt(aa.t).aal==='aal2'&&jwt(bb.t).aal==='aal2');
pass('owner read succeeds',(await action(aa.t,idA)).val?.label==='synthetic A');
pass('cross-owner read denied',(await action(bb.t,idA)).val?.ok===false);
pass('cross-owner write denied',(await action(bb.t,idA,'update','not allowed')).val?.ok===false);
pass('owner write succeeds',(await action(aa.t,idA,'update','synthetic updated')).val?.ok===true);
pass('owner re-read persisted value',(await action(aa.t,idA)).val?.label==='synthetic updated');
const hist=await history(aa.t),other=await history(bb.t);assert(hist.val?.ok&&other.val?.ok);
const events=hist.val.events;
pass('audit records actual attempts and success',events.some(x=>x.outcome==='deny_mfa')&&events.some(x=>x.outcome==='allow'&&x.operation==='read')&&events.some(x=>x.outcome==='allow'&&x.operation==='update'));
pass('independent audit retrieval and actor isolation',other.val.events.every(x=>x.actor===b.id)&&events.every(x=>x.actor===a.id)&&other.val.events.some(x=>x.outcome==='deny_owner'));
pass('audit excludes label and credentials',events.every(x=>Object.keys(x).sort().join(',')==='actor,happened_at,id,operation,outcome,resource'));
const direct=await req('/rest/v1/access_log',{token:aa.t,body:{operation:'read'},method:'POST'});pass('direct audit mutation denied',!direct.ok);
pass('private record table not exposed',!(await req('/rest/v1/record',{token:aa.t})).ok);
pass('database privileges deny client mutation and raw read',sql("select (not has_table_privilege('authenticated','lab_private.access_log','INSERT')) and (not has_table_privilege('authenticated','lab_private.access_log','UPDATE')) and (not has_table_privilege('authenticated','lab_private.access_log','DELETE')) and (not has_table_privilege('authenticated','lab_private.record','SELECT'));")==='t');
pass('audit persisted in real local Postgres',Number(sql('select count(*) from lab_private.access_log;'))>=events.length+other.val.events.length);
let newSession=await auth('token?grant_type=password',{email:a.email,password:a.password});assert(newSession.ok);
pass('new login again requires MFA',jwt(newSession.val.access_token).aal==='aal1'&&(await action(newSession.val.access_token,idA)).val?.ok===false);
// Fail-closed transaction: if the audit sink is unavailable, no data can be returned or changed.
sql('alter table lab_private.access_log rename to access_log_off;');
try{pass('audit failure blocks read',!(await action(aa.t,idA)).ok);pass('audit failure rolls back write',!(await action(aa.t,idA,'update','must rollback')).ok);pass('record unchanged after audit failure',sql(`select label from lab_private.record where id='${idA}';`)==='synthetic updated')}finally{sql('alter table lab_private.access_log_off rename to access_log;')}
pass('history re-query succeeds after restoring test sink',(await history(aa.t)).val?.ok===true);
const sessionId=jwt(aa.t).session_id;assert(/^[0-9a-f-]{36}$/i.test(sessionId));
sql(`update auth.sessions set created_at=now()-interval '31 minutes' where id='${sessionId}';`);
pass('server denies expired session read',(await action(aa.t,idA)).val?.ok===false);
pass('server denies expired session update',(await action(aa.t,idA,'update','expired')).val?.ok===false);
pass('server denies expired session history',(await history(aa.t)).val?.ok===false);
sql(`update auth.sessions set created_at=now() where id='${sessionId}';`);
const signout=await req('/auth/v1/logout?scope=local',{token:aa.t,method:'POST',body:{}});
pass('actual local auth logout succeeds',signout.ok);
pass('revoked token cannot read',(await action(aa.t,idA)).val?.ok===false);
pass('revoked token cannot update',(await action(aa.t,idA,'update','revoked')).val?.ok===false);
pass('revoked token cannot access history',(await history(aa.t)).val?.ok===false);
console.log('RESULT '+n+'/'+n+' PASS - actual LOCAL Supabase Auth/PostgREST/Postgres; synthetic only');
