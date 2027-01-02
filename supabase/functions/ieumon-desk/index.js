// 총무님 창구. 대표님 보험 프로젝트에 올린다.
// 총무님은 대표님이 허락하신 Google 계정 하나로만 들어온다. 허락한 계정이 없으면(처음 상태) 누구도 들어오지 못한다.
// 코드, 아이디, 비밀번호는 DB 함수(wd_ieumon_desk)가 기록을 남기면서 한 곳씩만 내어 준다. 여기서는 값을 기록(로그)에 남기지 않는다.
const origins = ['https://admin.wdwave.kr', 'https://ieumon.wdwave.kr'];
const insurance = 'https://tiwgzmmizmkbvbyfgmyw.supabase.co';
const managerId = '8515240b-19db-4aec-9a7b-e50c6c070a1d';
const insuranceEmailHash = 'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268';
// 총무님 화면(desk.html)의 Google 로그인 단추와 같은 공개 번호
const CLIENT = '525415823143-vrl5bfgrfo94rk1f92r2h0v2j2tg7n1g.apps.googleusercontent.com';
const KEYS = 'https://www.googleapis.com/oauth2/v3/certs';
const TYPES = ['손해보험', '생명보험', '손해보험지점'];

const hash = async v => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))), b => b.toString(16).padStart(2, '0')).join('');
const mail = v => String(v || '').trim().toLowerCase();
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const json = s => JSON.parse(new TextDecoder().decode(bytes(s)));
const only = (o, keys) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).every(k => keys.includes(k));
const text = (v, n) => typeof v === 'string' && v.length <= n && !/[\u0000-\u001f\u007f]/.test(v);

async function db(op, a = {}) {
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const r = await fetch(insurance + '/rest/v1/rpc/wd_ieumon_desk', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
    headers: {apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json'}, body: JSON.stringify({op, a})});
  if (!r.ok) throw 502;
  return await r.json();
}
// 대표님인지: 로그인 표를 대표님 프로젝트에 물어본 답으로만 정한다
async function owner(bearer) {
  const r = await fetch(insurance + '/auth/v1/user', {headers: {apikey: Deno.env.get('SUPABASE_ANON_KEY') || '', Authorization: bearer}, redirect: 'error', signal: AbortSignal.timeout(5000)});
  if (!r.ok) return r.status === 401 || r.status === 403 ? 401 : 503;
  const u = await r.json();
  return u?.id === managerId && !u.is_anonymous && await hash(mail(u.email)) === insuranceEmailHash ? 200 : 403;
}
// Google이 방금 내어 준 표인지: 서명, 받는 곳, 시간, 확인된 메일을 모두 본다
async function google(t) {
  if (typeof t !== 'string' || t.length > 4096 || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(t)) return '';
  const [h, p, s] = t.split('.');
  let head, body, sig;
  try { head = json(h); body = json(p); sig = bytes(s); } catch { return ''; }
  const now = Date.now() / 1000;
  if (head.alg !== 'RS256' || !['https://accounts.google.com', 'accounts.google.com'].includes(body.iss) || body.aud !== CLIENT || body.email_verified !== true) return '';
  if (!(body.exp > now) || !(body.iat > now - 300) || !(body.iat < now + 60)) return '';
  const m = mail(body.email);
  if (!m.endsWith('@gmail.com') && !(body.hd && m.endsWith('@' + body.hd))) return '';
  const r = await fetch(KEYS, {redirect: 'error', signal: AbortSignal.timeout(5000)});
  if (!r.ok) throw 502;
  const jwk = (await r.json()).keys?.find(k => k.kid === head.kid && k.kty === 'RSA');
  if (!jwk) return '';
  const key = await crypto.subtle.importKey('jwk', {kty: 'RSA', n: jwk.n, e: jwk.e, alg: 'RS256', ext: true}, {name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256'}, false, ['verify']);
  return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, new TextEncoder().encode(h + '.' + p)) ? m : '';
}

export async function handle(request) {
  const origin = request.headers.get('Origin');
  if (!origins.includes(origin)) return new Response(null, {status: 403});
  const cors = {
    'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type', 'Cache-Control': 'no-store', 'Vary': 'Origin',
  };
  const reply = (status, data) => Response.json(data, {status, headers: cors});
  if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: cors});
  if (request.method !== 'POST') return reply(405, {});
  if (Deno.env.get('SUPABASE_URL')?.replace(/\/$/, '') !== insurance) return reply(503, {});
  const give = v => v?.no ? reply({closed: 403, session: 401, changed: 409, none: 404}[v.no] || 400, {}) : reply(200, v);
  try {
    const raw = await request.text();
    if (raw.length > 6000) return reply(413, {});
    let b = null;
    try { b = JSON.parse(raw); } catch { return reply(400, {}); }
    const bearer = request.headers.get('Authorization') || '';

    if (b?.do === 'in' && only(b, ['do', 'credential'])) {
      const m = await google(b.credential);
      if (!m) return reply(403, {});
      const token = 'desk.' + Array.from(crypto.getRandomValues(new Uint8Array(32)), x => x.toString(16).padStart(2, '0')).join('');
      // 표의 서명 글자는 조금씩 달리 적을 수 있으므로, 서명을 뺀 앞부분으로 한 번만 쓰이게 한다
      const v = await db('in', {mail: await hash(m), token: await hash(token), cred: await hash(b.credential.slice(0, b.credential.lastIndexOf('.')))});
      return v.no ? give(v) : reply(200, {token, ends: v.ends});
    }
    if (/^Bearer desk\.[0-9a-f]{64}$/.test(bearer)) {
      const token = await hash(bearer.slice(7));
      if (['list', 'out'].includes(b?.do) && only(b, ['do'])) return give(await db(b.do, {token}));
      if (!TYPES.includes(b?.t) || !text(b.n, 40) || !b.n) return reply(400, {});
      if (b.do === 'see' && only(b, ['do', 't', 'n'])) return give(await db('see', {token, t: b.t, n: b.n}));
      if (b.do === 'fix' && only(b, ['do', 't', 'n', 'up', 'cd', 'id', 'pw'])) {
        const set = Object.fromEntries(['cd', 'id', 'pw'].filter(k => k in b).map(k => [k, b[k]]));
        if (!Object.keys(set).length || !Object.values(set).every(v => text(v, 60)) || 'pw' in set && !set.pw.trim()) return reply(400, {});
        if (b.up !== null && !(typeof b.up === 'string' && b.up.length < 40 && !isNaN(Date.parse(b.up)))) return reply(400, {});
        return give(await db('fix', {token, t: b.t, n: b.n, ...(b.up ? {up: b.up} : {}), ...set}));
      }
      return reply(400, {});
    }
    if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(bearer) || bearer.length > 16384) return reply(401, {});
    const ok = await owner(bearer);
    if (ok !== 200) return reply(ok, {});
    if (['state', 'off'].includes(b?.do) && only(b, ['do'])) return give(await db(b.do));
    if (b?.do === 'seen' && only(b, ['do', 'id']) && Number.isSafeInteger(b.id) && b.id > 0) return give(await db('seen', {id: b.id}));
    if (b?.do === 'on' && only(b, ['do', 'mail'])) {
      const m = mail(b.mail);
      if (!/^[\w.+-]{1,64}@[\w-]+(\.[\w-]+)+$/.test(m) || await hash(m) === insuranceEmailHash) return reply(400, {});
      return give(await db('on', {mail: await hash(m), hint: m.slice(0, 2) + '…@' + m.split('@')[1].slice(0, 30)}));
    }
    return reply(400, {});
  } catch {
    return reply(502, {});
  }
}
Deno.serve(handle);
