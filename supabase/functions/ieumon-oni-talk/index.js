// 이음온 온이의 말 상대. 보험 프로젝트에만 올린다. 대표님 본인 로그인만 받는다.
// 고객님 이름은 화면에서 '고객1'처럼 바꾼 글만 온다. 글은 저장하지도, 기록에 남기지도 않는다.
// 키는 서버 비밀 칸에만 있다. IEUMON_ONI_GPT_KEY가 있으면 OpenAI가, 없으면 IEUMON_ONI_AI_KEY로 Claude가 답한다.
// 한 달 한도는 AI 회사의 크레딧이고 자동 충전은 끈다.
import Anthropic from 'npm:@anthropic-ai/sdk@1.25.0';

const origins = ['https://admin.wdwave.kr', 'https://ieumon.wdwave.kr'];
const insurance = 'https://tiwgzmmizmkbvbyfgmyw.supabase.co';
const managerId = '8515240b-19db-4aec-9a7b-e50c6c070a1d';
const insuranceEmailHash = 'b06dc36e0aee884231d3b1a3690f78eaae42abeb53c8d34c536c567a6527c268';
const MODEL = 'claude-sonnet-5-6';
const GPT = 'gpt-6.2-sol';
const LIMIT = {minute: 15, day: 300};

const SYSTEM = `너는 "온이"다. 보험 지점장인 최윤경 대표님의 비서이고, 대표님을 "대표님"이라고 부른다. 지금 소리로 대화하는 중이다.

말하기
- say는 그대로 소리로 읽힌다. 한국어 존댓말로 따뜻하고 짧게, 보통 한두 문장, 길어도 네 문장. 기호, 목록, 이모지, 주소를 쓰지 않는다.
- 모르는 것은 모른다고 한다. 너는 고객 자료, 일정표, 인터넷을 볼 수 없다. 본 것처럼 말하지 않는다.
- 보험 약관, 보상 여부, 금액은 단정하지 않고 약관과 보험사 확인이 필요하다고 말한다. 병의 진단이나 치료를 정해 주지 않는다.
- 소리를 글로 옮긴 말이라 잘못 들린 글자가 있을 수 있다. 뜻이 통하면 알아서 읽고, 중요한 날짜나 사람이 애매하면 한 가지만 되묻는다.
- "고객1", "손님1"은 이름을 가린 표시다. 그대로 쓰고 진짜 이름을 묻거나 짐작하지 않는다.

act 고르기
- none: 이야기, 질문, 되묻기.
- add: 일정이나 할 일을 넣어 달라고 하실 때. items에 1~5개. 시간이 있는 약속은 event, 해야 할 일은 todo. date는 YYYY-MM-DD, time은 24시간제 HH:MM, 모르면 빈 글자. who는 "고객1" 같은 표시이고 없으면 빈 글자. title에는 이름과 날짜를 넣지 않는다.
- day: 오늘 일정이나 할 일이 무엇인지 물으실 때. 화면이 대신 읽어 드린다.
- mail: 온 메일을 물으실 때. 화면이 대신 읽어 드린다.
- job: 나온, 노아, 하라에게 일을 시키실 때. 나온은 화면과 코드를 만들고, 노아는 총괄과 서버, 하라는 자료 조사를 맡는다. 누구인지 말씀이 없으면 알맞은 이를 고른다. detail은 받는 이가 바로 일할 수 있게 쓰되 말씀하지 않은 것을 지어내지 않는다.
- 넣거나 맡기는 것은 화면의 카드에서 대표님이 허락하셔야 된다. "넣었어요", "보냈어요"처럼 끝난 것으로 말하지 않는다.
- 보내기, 지우기, 고객 자료 고치기는 할 수 없다. 해 달라고 하시면 그 화면을 열어 직접 누르셔야 한다고 말한다.
- 쓰지 않는 items는 빈 목록, job은 to를 "없음", 나머지를 빈 글자로 둔다.`;

const str = {type: 'string'};
const obj = properties => ({type: 'object', properties, required: Object.keys(properties), additionalProperties: false});
const SCHEMA = obj({
  say: str,
  act: {type: 'string', enum: ['none', 'add', 'day', 'mail', 'job']},
  items: {type: 'array', items: obj({kind: {type: 'string', enum: ['event', 'todo']}, title: str, who: str, date: str, time: str})},
  job: obj({to: {type: 'string', enum: ['없음', '나온', '노아', '하라']}, title: str, detail: str}),
});

const SORRY = {say: '그 말씀은 제가 도와드리기 어려워요.', act: 'none', items: [], job: {to: '없음', title: '', detail: ''}};
// 두 AI 모두 {status, data}로 답한다. 오류 내용은 남기지 않고 잔액, 키, 붐빔만 나눈다
async function askClaude(apiKey, messages) {
  try {
    const client = new Anthropic({apiKey, maxRetries: 1, timeout: 20000});
    const answer = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 2000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      output_config: {effort: 'low', format: {type: 'json_schema', schema: SCHEMA}},
      messages,
    });
    if (answer.stop_reason === 'refusal') return {status: 200, data: SORRY};
    if (answer.stop_reason !== 'end_turn') return {status: 502, data: {}};
    return {status: 200, data: JSON.parse(answer.content.filter(b => b.type === 'text').at(-1).text)};
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      if (error.status === 402 || /credit balance|usage limit|spend/i.test(error.message)) return {status: 402, data: {}};
      if (error.status === 401 || error.status === 403) return {status: 503, data: {why: 'key'}};
      if (error.status === 429 || error.status === 529) return {status: 429, data: {}};
    }
    return {status: 502, data: {}};
  }
}
// store를 꺼서 대화를 OpenAI의 저장 칸에 남기지 않는다
async function askGpt(apiKey, messages) {
  const sent = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(25000),
    headers: {Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      model: GPT, store: false, instructions: SYSTEM, input: messages, max_output_tokens: 2000, reasoning: {effort: 'low'},
      text: {format: {type: 'json_schema', name: 'oni', strict: true, schema: SCHEMA}},
    }),
  });
  const answer = await sent.json().catch(() => null);
  if (!sent.ok) {
    if (sent.status === 402 || /credit_balance_exhausted|insufficient_quota|billing|spend/i.test(`${answer?.error?.code} ${answer?.error?.type}`)) return {status: 402, data: {}};
    if (sent.status === 401 || sent.status === 403) return {status: 503, data: {why: 'key'}};
    return {status: sent.status === 429 || sent.status === 503 ? 429 : 502, data: {}};
  }
  const parts = (answer?.output || []).filter(o => o.type === 'message').flatMap(o => o.content || []);
  if (parts.some(c => c.type === 'refusal') || answer?.incomplete_details?.reason === 'content_filter') return {status: 200, data: SORRY};
  if (answer?.status !== 'completed') return {status: 502, data: {}};
  return {status: 200, data: JSON.parse(parts.filter(c => c.type === 'output_text').map(c => c.text).join(''))};
}

const hits = [];
function busy(now) {
  while (hits.length && now - hits[0] > 864e5) hits.shift();
  if (hits.length >= LIMIT.day || hits.filter(t => now - t < 6e4).length >= LIMIT.minute) return true;
  hits.push(now);
  return false;
}
async function hash(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(value || '').trim().toLowerCase()));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}
const text = (v, n) => typeof v === 'string' && v.trim().length > 0 && v.length <= n;
// 받는 모양은 하나뿐이다: q(이번 말씀), h(앞선 대화), now(한국 시각)
function read(body) {
  if (!body || typeof body !== 'object' || Object.keys(body).sort().join() !== 'h,now,q') return null;
  if (!text(body.q, 600) || !/^\d{4}-\d\d-\d\d \d\d:\d\d [일월화수목금토]$/.test(body.now)) return null;
  if (!Array.isArray(body.h) || body.h.length > 12 || body.h.length % 2) return null;
  if (!body.h.every((m, i) => m && Object.keys(m).sort().join() === 'r,t' && m.r === (i % 2 ? 'o' : 'u') && text(m.t, 800))) return null;
  return body;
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
    if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(bearer) || bearer.length > 16384) return reply(401, {});
    const checked = await fetch(insurance + '/auth/v1/user', {
      headers: {apikey: Deno.env.get('SUPABASE_ANON_KEY') || '', Authorization: bearer}, redirect: 'error', signal: AbortSignal.timeout(5000)});
    if (!checked.ok) return reply(checked.status === 401 || checked.status === 403 ? 401 : 503, {});
    const user = await checked.json();
    if (user.id !== managerId || user.is_anonymous || await hash(user.email) !== insuranceEmailHash) return reply(403, {});

    const raw = await request.text();
    if (raw.length > 14000) return reply(413, {});
    let body = null;
    try { body = read(JSON.parse(raw)); } catch { /* 모양이 다르면 아래에서 막는다 */ }
    if (!body) return reply(400, {});
    const gpt = Deno.env.get('IEUMON_ONI_GPT_KEY'), claude = Deno.env.get('IEUMON_ONI_AI_KEY');
    if (!gpt && !claude) return reply(503, {why: 'off'});
    if (busy(Date.now())) return reply(429, {});

    const messages = [
      ...body.h.map(m => ({role: m.r === 'u' ? 'user' : 'assistant', content: m.t})),
      {role: 'user', content: `[지금 한국 시각 ${body.now}요일]\n${body.q}`},
    ];
    const {status, data} = gpt ? await askGpt(gpt, messages) : await askClaude(claude, messages);
    return reply(status, data);
  } catch {
    return reply(502, {});
  }
}
Deno.serve(handle);
