(()=>{// 매니저 수첩 서버 기능 (초안, 미배포). 새 표를 만들지 않는다.
// 의뢰: 허브 설계의뢰 표(wd_partners_design_requests)에서 '전달완료'로 보낸 보험사 몫만 읽는다.
// 회신과 링크: 이음온 기록 표(wd_ieumon_records)의 사무실 줄(customer_id 0)에 한 줄씩 더한다.
//   mgrlink:<보험사>.<main|sub>  매니저 링크(판 번호, 비밀번호 해시, 틀린 횟수)
//   mgr:o<의뢰번호>.<보험사>      매니저 회신. 이음온이 읽을 때 같은 의뢰(o<번호>|보험사)에 붙인다.
// 매니저에게는 고객 이름, 전화, 주민번호를 주지 않는다. 나이대와 성별, 의뢰 내용만 준다.
const UID='WD23000',ORIGIN=['https://admin.wdwave.kr'];
const UW={ex:['없음','있음'],load:['없음','있음'],cap:['문제 없음','확인 필요'],etc:['없음','필요']};
const RRN=/\d{6}\s*-?\s*[1-8]\d{6}/;
const te=new TextEncoder(),b64u=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const hmac=async(k,s)=>b64u(await crypto.subtle.sign('HMAC',await crypto.subtle.importKey('raw',te.encode(k),{name:'HMAC',hash:'SHA-256'},false,['sign']),te.encode(s)));
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const z=s=>String(s||'').replace(/\s|보험|주식회사/g,'').replace(/손해$/,'손').replace(/해상화재$|화재해상$/,'해상');
const coId=async co=>(await sha('co:'+z(co))).slice(0,12);
const ageOf=d=>{const r=String(d?.rrnFull||d?.rrn||''),b=String(d?.birth||'');let y=0,g='';
  const m=/^(\d{2})(\d{2})(\d{2})-?([1-8])/.exec(r);if(m){const c=+m[4];y=(c<3||c===5||c===6?1900:2000)+ +m[1];g=c%2?'남성':'여성'}else if(/^\d{4}/.test(b))y=+b.slice(0,4);
  if(!y)return g||'';const a=new Date().getFullYear()-y;return `${Math.floor(a/10)*10}대${g?' '+g:''}`};
const day=d=>{const x=new Date(String(d).length===10?d+'T00:00:00+09:00':d);return isNaN(x)?'':`${x.getMonth()+1}.${x.getDate()}`};

function createHandler(env,request=fetch,now=()=>new Date()){
  return async req=>{
    const o=req.headers.get('Origin')||'',headers={'Access-Control-Allow-Origin':ORIGIN.includes(o)?o:ORIGIN[0],'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'authorization, apikey, content-type','Cache-Control':'no-store','Vary':'Origin'};
    const out=(status,data)=>Response.json(data,{status,headers});
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
    if(req.method!=='POST')return out(405,{code:'METHOD',message:'지원하지 않는 요청이에요.'});
    const base=env('SUPABASE_URL'),key=env('SUPABASE_SERVICE_ROLE_KEY'),secret=env('MGR_LINK_SECRET'),owner=env('OWNER_AUTH_ID'),pub=env('SUPABASE_ANON_KEY');
    if(!base||!key||!secret||secret.length<32||!owner)return out(503,{code:'CONF',message:'서버 설정을 확인해 주세요.'});
    const db=(p,i={})=>request(base+'/rest/v1/'+p,{...i,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',...i.headers},signal:AbortSignal.timeout(8000)});
    const rows=async p=>{const r=await db(p);if(!r.ok)throw Error('DB');return r.json()};
    const office=async()=>(await rows(`wd_ieumon_records?select=kind,data,updated_at&uid=eq.${UID}&customer_id=eq.0`));
    let b;try{b=await req.json()}catch{return out(400,{code:'BODY',message:'요청을 읽지 못했어요.'})}
    try{
      /* ---- 대표님: 이음온에서 매니저 링크 만들기 ---- */
      if(b?.op==='o_link'){
        const t=(req.headers.get('Authorization')||'').replace(/^Bearer /,'');
        const u=t&&await request(base+'/auth/v1/user',{headers:{apikey:pub||key,Authorization:'Bearer '+t},signal:AbortSignal.timeout(8000)});
        const me=u?.ok?await u.json():null;if(me?.id!==owner)return out(403,{code:'OWNER',message:'대표님 계정으로 다시 들어와 주세요.'});
        const co=clean(b.co,40),to=b.to==='sub'?'sub':'main',pin=clean(b.pin,8);
        if(!co)return out(400,{code:'FORM',message:'보험사를 골라 주세요.'});
        const kind=`mgrlink:${await coId(co)}.${to}`,[old]=(await office()).filter(r=>r.kind===kind);
        if(!old&&!/^\d{4,8}$/.test(pin))return out(400,{code:'PIN',message:'비밀번호를 숫자 4~8자리로 정해 주세요.'});
        if(pin&&!/^\d{4,8}$/.test(pin))return out(400,{code:'PIN',message:'비밀번호를 숫자 4~8자리로 정해 주세요.'});
        const lk=(old?.data?.lk||0)+(b.renew||!old?1:0),p=pin?await sha(`${secret}|${kind}|${lk}|${pin}`):b.renew?'':old.data.pin;
        if(!p)return out(400,{code:'PIN',message:'새 링크에는 새 비밀번호가 필요해요.'});
        const data={co,to,lk,pin:p,fail:pin||b.renew?0:old.data.fail||0,at:now().toISOString()};
        const w=old?await db(`wd_ieumon_records?uid=eq.${UID}&customer_id=eq.0&kind=eq.${kind}`,{method:'PATCH',body:JSON.stringify({data,updated_at:data.at})})
                   :await db('wd_ieumon_records',{method:'POST',body:JSON.stringify({uid:UID,customer_id:0,kind,data,created_at:data.at,updated_at:data.at})});
        if(!w.ok)return out(502,{code:'DB',message:'링크를 저장하지 못했어요.'});
        const head=`${kind.slice(8)}.${lk}`;return out(200,{token:`${head}.${await hmac(secret,head)}`,lk});
      }
      /* ---- 매니저: 고정 링크 + 비밀번호 ---- */
      const token=clean(b?.token,120),pin=clean(b?.pin,8),m=/^([0-9a-f]{12})\.(main|sub)\.(\d{1,6})\.([\w-]{43})$/.exec(token);
      if(!m||await hmac(secret,`${m[1]}.${m[2]}.${m[3]}`)!==m[4])return out(401,{code:'BAD',message:'링크가 올바르지 않아요.'});
      const all=await office(),kind=`mgrlink:${m[1]}.${m[2]}`,link=all.find(r=>r.kind===kind);
      if(!link||String(link.data.lk)!==m[3])return out(410,{code:'GONE',message:'끊긴 링크예요.'});
      if((link.data.fail||0)>=5)return out(423,{code:'LOCK',message:'비밀번호를 5번 틀려서 잠겼어요. 대표님께 알려 주세요.'});
      const lw=d=>db(`wd_ieumon_records?uid=eq.${UID}&customer_id=eq.0&kind=eq.${kind}&updated_at=eq.${encodeURIComponent(link.updated_at)}`,{method:'PATCH',body:JSON.stringify({data:{...link.data,...d},updated_at:now().toISOString()})});
      if(!pin||await sha(`${secret}|${kind}|${link.data.lk}|${pin}`)!==link.data.pin){if(pin)await lw({fail:(link.data.fail||0)+1});return out(401,{code:'PIN',message:'비밀번호가 맞지 않아요.'})}
      if(link.data.fail)await lw({fail:0});
      const co=link.data.co,cid=m[1],room=all.find(r=>r.kind==='room')?.data||{},rq=room.rq||{};
      const rp=new Map(all.filter(r=>r.kind.startsWith('mgr:o')&&r.kind.endsWith('.'+cid)).map(r=>[r.data.key,r.data]));
      const des=await rows(`wd_partners_design_requests?select=id,customer_id,ins_type,date,done,data&uid=eq.${UID}&order=date.desc&limit=500`);
      des.sort((x,y)=>String(y.date||'').localeCompare(String(x.date||''))||String(y.id).localeCompare(String(x.id)));const mine=[];for(const d of des){const c=(d.data?.companies||[]).find(c=>z(c.name)===z(co));if(!c||c.status!=='전달완료')continue;
        const k='o'+d.id+'|'+co,st=rq[k]||{};if((st.to==='sub'?'sub':'main')!==m[2]||st.st===3&&!rp.has(k))continue;mine.push({d,k,st})}
      if(b.op==='resolve'){
        const ages=new Map;for(const id of new Set(mine.map(x=>x.d.customer_id)))if(id!=null){const [c]=await rows(`wd_partners_customers?select=id,data&uid=eq.${UID}&id=eq.${encodeURIComponent(id)}&limit=1`);ages.set(id,ageOf(c?.data))}
        return out(200,{company:co,role:m[2],requests:mine.map(({d,k,st})=>{const r=rp.get(k)?.rp||st.rp;return {id:'o'+d.id,date:day(d.date||d.data?.date),kind:d.ins_type||d.data?.insType||'설계 의뢰',who:ages.get(d.customer_id)||'',ask:clean(String(d.data?.opinion||''),300).replace(RRN,'******-*******'),
          reply:r?{file:r.file,fee:r.fee,uw:r.uw,say:r.say,at:day(rp.get(k)?.at||'')||'',via:rp.has(k)?'링크':'대표님 기록'}:null}})});
      }
      if(b.op==='reply'){
        const x=mine.find(x=>'o'+x.d.id===clean(b.id,40));if(!x)return out(403,{code:'NO',message:'볼 수 없는 의뢰예요.'});
        if(rp.has(x.k)||x.st.rp||x.st.st>=2)return out(409,{code:'DUP',message:'이미 회신했어요.'});
        const p=b.reply||{},file=clean(p.file,200),say=clean(p.say,300),fee=Number(String(p.fee).replace(/\D/g,''));
        if(!file||!(fee>0&&fee<1e8)||Object.keys(UW).some(k=>!UW[k].includes(p.uw?.[k])))return out(400,{code:'FORM',message:'회신 칸을 확인해 주세요.'});
        if(RRN.test(file+say))return out(400,{code:'RRN',message:'주민번호는 적을 수 없어요.'});
        const at=now().toISOString(),w=await db('wd_ieumon_records',{method:'POST',body:JSON.stringify({uid:UID,customer_id:0,kind:`mgr:o${x.d.id}.${cid}`,created_at:at,updated_at:at,
          data:{key:x.k,co,by:m[2],at,rp:{file,fee:fee.toLocaleString('ko-KR'),uw:Object.fromEntries(Object.keys(UW).map(k=>[k,p.uw[k]])),say:say||'전할 말은 없습니다.'}}})});
        if(w.status===409)return out(409,{code:'DUP',message:'이미 회신했어요.'});
        return w.ok?out(200,{ok:true}):out(502,{code:'DB',message:'회신을 저장하지 못했어요.'});
      }
      return out(400,{code:'OP',message:'지원하지 않는 요청이에요.'});
    }catch{return out(502,{code:'NET',message:'잠시 뒤 다시 열어 주세요.'})}
  };
}

;const of=window.fetch.bind(window);const E={SUPABASE_URL:'https://tiwgzmmizmkbvbyfgmyw.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'svc',SUPABASE_ANON_KEY:'anon',MGR_LINK_SECRET:'x'.repeat(40),OWNER_AUTH_ID:'aaaaaaaa-0000-4000-8000-000000000001'};const h=createHandler(k=>E[k],(u,i)=>of(u,i));window.fetch=async(u,i={})=>{const s=String(u?.url||u);if(s.includes('/functions/v1/manager-notebook')){return h(new Request(s,{method:i.method||'POST',headers:i.headers,body:i.body}))}return of(u,i)}})()