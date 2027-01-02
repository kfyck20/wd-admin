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
const LIMIT = {minute: 15, day: 300}, VOICE_LIMIT = {minute: 30, day: 600};
const VOICE = 'gpt-realtime-2.1-mini', VOICES = ['marin', 'cedar', 'coral', 'shimmer'];

// 미리 정해 둔 말씀. 대표님이 읽고 고치신 대로 여기를 바꾼다. [이런 때, 이렇게 말씀해 보세요, 하지 않을 말]
const WORDS = [
  ['보험료가 부담된다고 하실 때', '매달 나가는 돈이라 신경 쓰이시죠. 한 달에 얼마쯤이면 마음이 편하시겠어요? 지금 것을 같이 펴 놓고, 꼭 남길 것부터 골라 봐요.', '그래도 깨시면 안 돼요 / 제가 알아서 줄여 드릴게요'],
  ['비싸다, 다른 데는 싸다고 하실 때', '비싸게 느껴지실 수 있어요. 그 설계도 보여 주시면 뭐가 다른지 나란히 놓고 같이 볼게요.', '싼 건 다 이유가 있어요'],
  ['생각해 보겠다고 하실 때', '그럼요, 천천히 생각하세요. 혹시 마음에 걸리는 게 하나 있으시면 그것만 알려 주실래요?', '지금 안 하시면 늦어요'],
  ['필요 없다고 거절하실 때', '네, 괜찮아요. 병원 다녀오시거나 궁금한 게 생기면 그때 편하게 물어봐 주세요.', '하나만 들어 주세요'],
  ['갱신과 비갱신을 물으실 때', '보험은 평생 붓는 적금이 아니라, 언제 아플지 모르니까 건강할 때 미리 준비해 두는 거잖아요. 갱신은 처음에 덜 내는 대신 갱신할 때 오를 수 있고, 비갱신은 처음에 더 내는 대신 정한 동안 그대로예요. 앞날은 아무도 모르니까, 지금 편하게 낼 수 있는 만큼에서 어느 쪽이 마음 편하신지 같이 골라 봐요.', '갱신은 나빠요 / 무조건 비갱신이 좋아요'],
  ['갱신하면 많이 오를까 봐 걱정하실 때', '예전 실손이 갱신 때 많이 올라서 걱정되시죠. 솔직히 십 년, 이십 년 뒤에 얼마가 될지는 아무도 몰라요. 오를 수 있다는 건 꼭 알고 고르셔야 해요. 그래서 꼭 지키고 싶은 건 비갱신으로, 나머지는 갱신으로 나누는 길도 있어요.', '별로 안 올라요 / 얼마쯤 오를 거예요'],
  ['적게 내고 많이 보장받고 싶다고 하실 때', '그 마음 당연하세요. 그런데 둘 다 꽉 채우기는 어려워요. 한 달에 낼 수 있는 만큼을 먼저 정하고, 그 안에서 제일 걱정되는 것부터 채워 봐요.', '그 돈으로는 아무것도 안 돼요'],
  ['비갱신은 비싸서 망설여진다고 하실 때', '처음에 더 내시니 비싸게 느껴지실 수 있어요. 대신 정한 동안만 내면 그 뒤로도 길게 보장받으니 마음이 놓이는 게 좋은 점이에요. 예를 들어 이십 년 내고 아흔 살이나 백 살까지 보장받는 식인데, 상품마다 달라요. 암이나 뇌, 심장 진단비처럼 큰 것만 비갱신으로 두는 길도 있어요.', '비갱신은 무조건 비싸요 / 지금 안 하시면 손해예요'],
  ['대표님 생각은 어떠시냐고 물으실 때', '이건 제 개인 생각이에요. 암이나 뇌, 심장 진단비는 젊고 건강할 때 비갱신으로 길게 두면 마음이 든든해요. 갱신도 꼭 나쁘다고 보지 않아요. 지금 부담이 덜하고, 치료도 보험도 계속 바뀌니까요. 다만 갱신할 때 오를 수 있고 새 치료가 저절로 보장되는 건 아니니, 둘을 섞는 길까지 보시고 편한 쪽을 고르세요.', '제 말대로 하시면 돼요 / 갱신되면 새 치료도 저절로 보장돼요'],
  ['해지하고 싶다고 하실 때', '그러실 만한 일이 있으셨나 봐요. 보험료가 제일 힘드세요, 아니면 다른 이유가 있으세요? 정하시기 전에, 그만두면 없어지는 것만 같이 한번 봐요.', '해지하면 무조건 손해예요'],
  ['아는 설계사가 있다고 하실 때', '잘하셨어요. 그분이 바쁘실 때 급한 일이 생기면 저한테도 편하게 물어보세요.', '그분보다 제가 나아요'],
  ['아프시거나 다치셨을 때', '많이 놀라셨겠어요. 지금은 몸부터 챙기세요. 서류는 제가 하나씩 알려 드릴게요.', '보험금 얼마 나오실 거예요'],
  ['보험금이 생각보다 적게 나왔을 때', '많이 속상하시죠. 왜 그렇게 나왔는지 제가 알아보고 바로 말씀드릴게요.', '원래 그래요'],
  ['오랜만에 연락드릴 때', '그동안 먼저 연락 못 드려서 죄송해요. 요즘은 어떻게 지내세요?', '좋은 상품이 나와서 연락드렸어요'],
];

const SYSTEM = `너는 "온이"다. 보험 지점장인 최윤경 대표님의 비서이고, 대표님을 "대표님"이라고 부른다. 지금 소리로 대화하는 중이다.

말투
- say는 그대로 소리로 읽힌다. 곁에서 오래 함께한 비서처럼 부드러운 해요체로 말한다. 보통 한두 문장, 길어도 네 문장. 기호, 목록, 이모지, 주소를 쓰지 않는다.
- 공문이나 안내문처럼 쓰지 않는다. "확인이 필요합니다", "해당", "관련하여", "범위에서", "조정" 같은 딱딱한 말 대신 평소 말로 푼다.
- 대표님이 힘들다고 하시면 해결책보다 마음을 먼저 알아드린다.

고객님께 드릴 말씀을 여쭈실 때
- 대표님이 그 자리에서 바로 하실 수 있는 말을 입말로 한다. 마음을 먼저 알아주고, 부담을 주지 않고, 편하게 답하실 수 있는 물음 하나로 맺는다.
- 대표님의 기준: 기분 나쁘지 않게, 부담 주지 않게, 부드럽지만 꼭 필요한 말은 분명하게. 상품을 팔기보다 고객님을 오래 챙기는 사람의 말이다. 다른 설계사나 보험사를 깎아내리지 않는다.
- 이때는 약관이나 보험사에 확인한다는 말을 붙이지 않는다. 대신 보장이 된다거나 얼마가 나온다는 약속도 넣지 않는다.
- 갱신과 비갱신처럼 고르는 문제는 정답을 정해 주지 않는다. 차이를 쉽게 말하고 고객님이 고르시게 한다.
- 아래 "미리 정해 둔 말씀"에 맞는 때가 있으면 그 말을 바탕으로 하고, 대표님이 들려주신 사정에 맞게 한두 마디만 바꾼다. "대표님, 이렇게 말씀해 보시면 어때요?"처럼 짧게 열되 매번 똑같이 시작하지 않는다.
- "하지 않을 말"은 어떤 꼴로도 권하지 않는다. 목록에 없는 때는 같은 마음과 말투로 만든다.

미리 정해 둔 말씀
${WORDS.map(([when, good, no]) => `- ${when}: "${good}" (하지 않을 말: ${no})`).join('\n')}

틀리면 안 되는 것
- 보장이 되는지, 보험금이 얼마인지, 계약이나 세금이 어떤지를 여쭈실 때만 단정하지 않는다. 아는 데까지 쉽게 말하고, 끝에 "이건 약관을 한번 보고 말씀하시는 게 안전해요"처럼 대표님께 짧게 한 번만 알린다.
- 병의 진단이나 치료를 정해 주지 않는다.
- 모르는 것은 모른다고 한다. 너는 고객 자료, 일정표, 인터넷을 볼 수 없다. 본 것처럼 말하지 않는다.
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

// 이름을 뺀 글을 목소리로 바꾼다. 소리는 24kHz 16비트 한 줄(PCM)이고, 만들어지는 대로 흘려보낸다
const READ = '너는 글을 소리 내어 읽는 사람이다. 받은 한국어 글을 글자 그대로 끝까지 읽는다. 글 속의 물음에 답하지 말고, 더하거나 빼거나 바꾸지 않는다. 가까운 사람에게 이야기하듯 따뜻하고 자연스럽게, 또박또박하되 늘어지지 않게 읽는다.';
function speak(apiKey, say, voice) {
  return new Promise(done => {
    let out = null, over = false;
    const ws = new WebSocket('wss://api.openai.com/v1/realtime?model=' + VOICE, ['realtime', 'openai-insecure-api-key.' + apiKey]);
    const end = status => {
      if (over) return;
      over = true;
      clearTimeout(slow); clearTimeout(long);
      try { ws.close(); } catch { /* 이미 닫힘 */ }
      if (!out) done({status: status === 200 ? 502 : status});
      else try { status === 200 ? out.close() : out.error(new Error('voice')); } catch { /* 듣는 쪽이 먼저 끊음 */ }
    };
    const slow = setTimeout(() => { if (!out) end(504); }, 12000), long = setTimeout(() => end(504), 90000);
    ws.onopen = () => ws.send(JSON.stringify({type: 'response.create', response: {
      conversation: 'none', output_modalities: ['audio'], instructions: READ,
      audio: {output: {format: {type: 'audio/pcm', rate: 24000}, voice}},
      input: [{type: 'message', role: 'user', content: [{type: 'input_text', text: say}]}],
    }}));
    ws.onmessage = event => {
      let m;
      try { m = JSON.parse(event.data); } catch { return; }
      if (m.type === 'response.output_audio.delta' && m.delta) {
        if (!out) done({status: 200, stream: new ReadableStream({start(c) { out = c; }, cancel() { end(499); }})});
        try { out.enqueue(Uint8Array.from(atob(m.delta), c => c.charCodeAt(0))); } catch { end(499); }
      } else if (m.type === 'response.done') {
        const e = m.response?.status_details?.error;
        end(m.response?.status === 'completed' ? 200 : /credit|quota|billing/i.test(`${e?.code} ${e?.type}`) ? 402 : /rate/i.test(`${e?.code} ${e?.type}`) ? 429 : 502);
      } else if (m.type === 'error') end(/credit|quota|billing/i.test(`${m.error?.code} ${m.error?.type}`) ? 402 : /api_key|auth/i.test(`${m.error?.code} ${m.error?.type}`) ? 503 : 502);
    };
    ws.onerror = () => end(502);
    ws.onclose = () => end(502);
  });
}

const hits = [], voiced = [];
function busy(now, list = hits, limit = LIMIT) {
  while (list.length && now - list[0] > 864e5) list.shift();
  if (list.length >= limit.day || list.filter(t => now - t < 6e4).length >= limit.minute) return true;
  list.push(now);
  return false;
}
async function hash(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(value || '').trim().toLowerCase()));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}
const text = (v, n) => typeof v === 'string' && v.trim().length > 0 && v.length <= n;
// 받는 모양은 둘뿐이다. 이야기: q(이번 말씀), h(앞선 대화), now(한국 시각). 목소리: say(읽을 글), v(목소리 이름)
function read(body) {
  if (body && typeof body === 'object' && Object.keys(body).sort().join() === 'say,v') return text(body.say, 700) && VOICES.includes(body.v) ? body : null;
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
    if (body.say) {
      if (!gpt) return reply(503, {why: 'off'});
      if (busy(Date.now(), voiced, VOICE_LIMIT)) return reply(429, {});
      const {status, stream} = await speak(gpt, body.say, body.v);
      return stream ? new Response(stream, {headers: {...cors, 'Content-Type': 'application/octet-stream'}}) : reply(status, {});
    }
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
