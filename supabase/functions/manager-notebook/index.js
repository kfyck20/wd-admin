// 매니저 수첩 서버 기능 초안 (미배포). manager-notebook.html 이 부른다.
// 표 이름과 열 이름은 가정이다: mgr_links, mgr_requests. 실제 설계의뢰서 표에 붙일 때 대표님 승인 뒤 바꾼다.
// 링크 토큰과 비밀번호는 원문을 저장하지 않고 SHA-256 값만 비교한다. 고객 이름·주민번호는 돌려주지 않는다.
const origin='https://admin.wdwave.kr';
const UW=['ok','cond','no','ask'];
const RRN=/\d{6}\s*-?\s*[1-8]\d{6}/;
const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';

export function createHandler(env,request=fetch,now=()=>new Date()){
  return async req=>{
    const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type','Cache-Control':'no-store','Vary':'Origin'};
    const out=(status,data)=>Response.json(data,{status,headers});
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
    if(req.method!=='POST')return out(405,{code:'METHOD',message:'지원하지 않는 요청이에요.'});
    const base=env('SUPABASE_URL'),key=env('SUPABASE_SERVICE_ROLE_KEY');
    if(!base||!key)return out(503,{code:'CONF',message:'서버 설정을 확인해 주세요.'});
    const db=(path,init={})=>request(base+'/rest/v1/'+path,{...init,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',...init.headers},signal:AbortSignal.timeout(8000)});
    let b;try{b=await req.json()}catch{return out(400,{code:'BODY',message:'요청을 읽지 못했어요.'})}
    const token=clean(b?.token,200),pin=clean(b?.pin,8);
    if(token.length<20)return out(401,{code:'PIN',message:'링크가 올바르지 않아요.'});
    try{
      const q=new URLSearchParams({select:'id,company,role,pin_hash,revoked_at,fail_count',token_hash:'eq.'+await hex(token),limit:'1'});
      const r=await db('mgr_links?'+q);if(!r.ok)return out(502,{code:'DB',message:'수첩을 불러오지 못했어요.'});
      const [link]=await r.json();
      if(!link)return out(401,{code:'PIN',message:'링크가 올바르지 않아요.'});
      if(link.revoked_at)return out(410,{code:'GONE',message:'끊긴 링크예요.'});
      if((link.fail_count||0)>=5)return out(423,{code:'LOCK',message:'비밀번호를 여러 번 틀렸어요. 대표님께 새 링크를 받아 주세요.'});
      if(await hex(link.id+':'+pin)!==link.pin_hash){
        if(pin)await db('mgr_links?id=eq.'+link.id,{method:'PATCH',body:JSON.stringify({fail_count:(link.fail_count||0)+1})});
        return out(401,{code:'PIN',message:'비밀번호가 맞지 않아요.'});
      }
      if(link.fail_count)await db('mgr_links?id=eq.'+link.id,{method:'PATCH',body:JSON.stringify({fail_count:0})});
      const mine='link_id=eq.'+link.id;
      if(b.op==='resolve'){
        const l=await db('mgr_requests?select=id,req_date,kind,ask,reply_file,reply_fee,reply_uw,reply_say,replied_at&'+mine+'&order=req_date.desc&limit=200');
        if(!l.ok)return out(502,{code:'DB',message:'의뢰를 불러오지 못했어요.'});
        const fmt=d=>{const x=new Date(new Date(d).getTime()+9*3600000);return `${x.getUTCMonth()+1}.${x.getUTCDate()}`};
        return out(200,{company:link.company,role:link.role,requests:(await l.json()).map(x=>({id:x.id,date:fmt(x.req_date),kind:x.kind,ask:x.ask,
          reply:x.replied_at?{file:x.reply_file,fee:x.reply_fee,uw:x.reply_uw,say:x.reply_say,at:fmt(x.replied_at)}:null}))});
      }
      if(b.op==='reply'){
        const id=clean(b.id,40),p=b.reply||{},file=clean(p.file,200),say=clean(p.say,500),fee=Number(p.fee);
        if(!id||!file||!Number.isInteger(fee)||fee<=0||fee>100000000||!UW.includes(p.uw))return out(400,{code:'FORM',message:'회신 칸을 확인해 주세요.'});
        if(RRN.test(file+say))return out(400,{code:'RRN',message:'주민번호는 적을 수 없어요.'});
        // 내 의뢰이고 아직 회신 전인 줄만 바꾼다. 남의 의뢰나 이미 회신한 의뢰는 0줄이 바뀐다.
        const u=await db(`mgr_requests?id=eq.${encodeURIComponent(id)}&${mine}&replied_at=is.null`,{method:'PATCH',headers:{Prefer:'return=representation'},
          body:JSON.stringify({reply_file:file,reply_fee:fee,reply_uw:p.uw,reply_say:say,replied_at:now().toISOString()})});
        if(!u.ok)return out(502,{code:'DB',message:'회신을 저장하지 못했어요.'});
        if((await u.json()).length)return out(200,{ok:true});
        const c=await db(`mgr_requests?select=id&id=eq.${encodeURIComponent(id)}&${mine}`);
        return (await c.json()).length?out(409,{code:'DUP',message:'이미 회신했어요.'}):out(403,{code:'NO',message:'볼 수 없는 의뢰예요.'});
      }
      return out(400,{code:'OP',message:'지원하지 않는 요청이에요.'});
    }catch{return out(502,{code:'NET',message:'잠시 뒤 다시 열어 주세요.'})}
  };
}
if(globalThis.Deno?.serve)Deno.serve(createHandler(k=>Deno.env.get(k)));
