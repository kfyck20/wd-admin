// 함께 쓰는 원수사 연락처 창구. 대표님 보험 프로젝트에 올린다.
// 대표님과 설계사 한 분, 총무님이 저마다의 로그인으로 들어와 같은 연락처를 보고, 고치고, 누가 무엇을 바꿨는지 안다.
// 여기서 닿는 표는 둘뿐이다: 원래 연락처(읽기만)와 바뀐 기록. 코드, 아이디, 비밀번호 표는 읽지 않는다.
// 이름과 번호, 로그인 표는 기록(로그)에 남기지 않는다.
const origins = ['https://admin.wdwave.kr', 'https://ieumon.wdwave.kr'];
const insurance = 'https://tiwgzmmizmkbvbyfgmyw.supabase.co';
const managerId = '8515240b-19db-4aec-9a7b-e50c6c070a1d';
const insuranceEmailHash = 'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268';
// 공개 화면(who.js)에 이미 있는 값이다: 프로젝트 주소, 공개 열쇠, 계정 번호와 메일의 지문
const planner = {
  hub: 'https://zkgvcxyrrtdnsxukihdv.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InprZ3ZjeHlycnRkbnN4dWtpaGR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4MDYwNjksImV4cCI6MjA5NzM4MjA2OX0.k7PiwHPX0gy62WnhfA5Q6JsD06duYdSQOsODWxLA02w',
  owner: 'be4a852e54bd7a4ed597a8be5b658b73ce61d96bdde4c7b7a741cb4a355cc9d9', mail: '874c950ed42fecb9c234000e3047e011e8a98120d2ea5d9a791651f382d01fd7',
};
const TEL = {center: 'customerCenterPhone', fax: 'claimFaxNumber', call: 'completeSalesCallNumber', it: 'itHelpdesk'};
const ROLES = ['설계매니저', '매니저', '지점장', '부지점장', '사업단장', '총무', '총무(자동차)', '지원실장', '실장', '팀장', '교육매니저', '인콜', '아웃콜'];
const LOG = 'wd_ieumon_contact_log', DAYS = 60 * 864e5;

const hex = async (v, n = 64) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))), b => b.toString(16).padStart(2, '0')).join('').slice(0, n);
const hash = v => hex(String(v || '').trim().toLowerCase());
// 표에 담으면 칸의 차례가 바뀌므로 차례를 맞춰 견준다
const flat = v => v && typeof v === 'object' ? JSON.stringify(Object.keys(v).sort().map(k => [k, v[k]])) : 'null';
const same = (a, b) => flat(a) === flat(b);
const str = v => typeof v === 'string' ? v.trim() : '';

// 누구인지: 로그인 표의 발급처를 보고 그 프로젝트에 물어본다. 표의 글은 믿지 않고, 물어본 답으로만 정한다
async function person(bearer) {
  // 총무님: 총무님 창구(ieumon-desk)가 내어 준 입장 표. 살아 있는지는 창구의 기록에 물어본다
  if (/^Bearer desk\.[0-9a-f]{64}$/.test(bearer)) return (await db('rpc/wd_ieumon_desk', {method: 'POST', give: true, body: {op: 'who', a: {token: await hex(bearer.slice(7))}}}))?.ok === true ? 'desk' : 401;
  let iss = '';
  try { iss = JSON.parse(atob(bearer.slice(7).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).iss || ''; } catch { return 401; }
  const fc = iss === planner.hub + '/auth/v1';
  if (!fc && iss !== insurance + '/auth/v1') return 401;
  const r = await fetch((fc ? planner.hub : insurance) + '/auth/v1/user', {
    headers: {apikey: fc ? planner.key : Deno.env.get('SUPABASE_ANON_KEY') || '', Authorization: bearer}, redirect: 'error', signal: AbortSignal.timeout(5000)});
  if (!r.ok) return r.status === 401 || r.status === 403 ? 401 : 503;
  const u = await r.json();
  if (!u?.id || u.is_anonymous) return 403;
  if (fc) return await hash(u.id) === planner.owner && await hash(u.email) === planner.mail ? 'fc' : 403;
  return u.id === managerId && await hash(u.email) === insuranceEmailHash ? 'owner' : 403;
}

async function db(path, o = {}) {
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const r = await fetch(insurance + '/rest/v1/' + path, {
    method: o.method || 'GET', redirect: 'error', signal: AbortSignal.timeout(8000),
    headers: {apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: 'return=minimal'},
    body: o.body ? JSON.stringify(o.body) : undefined});
  if (r.status === 409) throw 409;
  if (!r.ok) throw 502;
  return o.method && !o.give ? null : await r.json();
}

// 원래 연락처에 바뀐 기록을 얹는다. 설계사허브에서 원래 것이 그 뒤에 달라졌으면 그 기록은 얹지 않는다
async function read() {
  const [rows, log] = await Promise.all([
    db('wd_partners_managers?select=id,type,insurer,data&uid=eq.WD23000&order=id'),
    db(LOG + '?select=*&order=id.desc&limit=1000')]);
  const last = new Map();
  for (const x of log) { const k = x.mid + '|' + x.item; if (!last.has(k)) last.set(k, x); }
  const list = [], items = new Map();
  for (const row of rows) {
    const d = row.data || {}, tel = {}, people = [], used = {};
    const lay = (item, base) => {
      const x = last.get(row.id + '|' + item), on = x && same(x.base, base), v = on ? x.after : base;
      items.set(row.id + '|' + item, {base, now: v, log: x || null});
      return v;
    };
    for (const k in TEL) { const t = str(d[TEL[k]]).slice(0, 40); tel[k] = lay('tel:' + k, t ? {t} : null)?.t || ''; }
    for (const p of Array.isArray(d.people) ? d.people : []) {
      if (p?.status === '사용중지') continue;
      const base = {r: str(p?.role).slice(0, 12), n: str(p?.name).slice(0, 20), t: str(p?.phone).slice(0, 20)};
      if (!base.n && !base.t) continue;
      const s = JSON.stringify(base), i = used[s] = (used[s] || 0) + 1, item = 'p:' + await hex(s + '#' + i, 16), v = lay(item, base);
      if (v) people.push({k: item, ...v});
    }
    for (const x of last.values()) if (x.mid === row.id && x.item.startsWith('n:')) { const v = lay(x.item, null); if (v) people.push({k: x.item, ...v}); }
    list.push({id: row.id, co: row.insurer, ty: row.type, tel, people});
  }
  return {list, log, last, items};
}
const shown = (v, who) => {
  const names = new Map(v.list.map(r => [r.id, r.co])), seen = 'seen_' + who;
  const line = x => ({id: x.id, mid: x.mid, co: names.get(x.mid) || '', item: x.item, who: x.who, at: x.at, was: x.before, now: x.after, undo: x.undo, last: v.last.get(x.mid + '|' + x.item)?.id === x.id && same(x.base, v.items.get(x.mid + '|' + x.item)?.base)});
  const log = v.log.filter(x => names.has(x.mid) && Date.now() - Date.parse(x.at) < DAYS);
  return {who, list: v.list, news: log.filter(x => x.who !== who && !x[seen]).slice(0, 50).map(line), log: log.slice(0, 50).map(line)};
};

const phone = t => typeof t === 'string' && /^\d[\d-]{6,18}\d$/.test(t) && !t.includes('--') && t.replace(/\D/g, '').length >= 8 && t.replace(/\D/g, '').length <= 12;
const name = n => typeof n === 'string' && /^[가-힣A-Za-z ]{0,12}$/.test(n) && n === n.trim();
const only = (o, keys) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).every(k => keys.includes(k));
function value(item, v) {
  if (v === null) return item.startsWith('p:') || item.startsWith('n:');
  if (item.startsWith('tel:')) return only(v, ['t']) && phone(v.t);
  return only(v, ['r', 'n', 't']) && ROLES.includes(v.r) && name(v.n) && (v.t === '' ? !!v.n : phone(v.t));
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
  try {
    const bearer = request.headers.get('Authorization') || '';
    if (!/^Bearer (desk\.[0-9a-f]{64}|[\w-]+\.[\w-]+\.[\w-]+)$/.test(bearer) || bearer.length > 16384) return reply(401, {});
    const who = await person(bearer);
    if (typeof who === 'number') return reply(who, {});
    const raw = await request.text();
    if (raw.length > 2000) return reply(413, {});
    let b = null;
    try { b = JSON.parse(raw); } catch { /* 아래에서 막는다 */ }
    if (b?.do === 'list' && only(b, ['do'])) return reply(200, shown(await read(), who));
    if (b?.do === 'seen' && only(b, ['do', 'ids']) && Array.isArray(b.ids) && b.ids.length && b.ids.length <= 50 && b.ids.every(n => Number.isSafeInteger(n) && n > 0)) {
      await db(`${LOG}?id=in.(${b.ids.join()})&who=neq.${who}&seen_${who}=is.null`, {method: 'PATCH', body: {['seen_' + who]: new Date().toISOString()}});
      return reply(200, shown(await read(), who));
    }
    const v = await read(), put = async (mid, item, cur, after, undo) => {
      await db(LOG, {method: 'POST', body: {who, mid, item, base: cur.base, before: cur.now, after, prev: cur.log?.id || 0, undo}});
      return reply(200, shown(await read(), who));
    };
    if (b?.do === 'set' && only(b, ['do', 'mid', 'item', 'was', 'to']) && Number.isSafeInteger(b.mid) && typeof b.item === 'string' && v.list.some(r => r.id === b.mid)) {
      if (b.item === 'new') {
        if (b.to === null || !value('n:', b.to)) return reply(400, {});
        return await put(b.mid, 'n:' + await hex(crypto.randomUUID(), 16), {base: null, now: null, log: null}, b.to, false);
      }
      const cur = v.items.get(b.mid + '|' + b.item);
      if (!cur) return reply(409, {});
      if (!value(b.item, b.to)) return reply(400, {});
      if (!same(cur.now, b.was)) return reply(409, {});
      if (same(cur.now, b.to)) return reply(200, shown(v, who));
      return await put(b.mid, b.item, cur, b.to, false);
    }
    // 되돌리기: 그 연락처의 마지막 바꾼 것만. 지우지 않고 앞의 것을 다시 적는다
    if (b?.do === 'undo' && only(b, ['do', 'id']) && Number.isSafeInteger(b.id)) {
      const x = v.log.find(x => x.id === b.id), cur = x && v.items.get(x.mid + '|' + x.item);
      if (!cur || cur.log?.id !== x.id || !same(cur.now, x.after)) return reply(409, {});
      return await put(x.mid, x.item, cur, x.before, true);
    }
    return reply(400, {});
  } catch (e) {
    return reply(e === 409 ? 409 : 502, {});
  }
}
Deno.serve(handle);
