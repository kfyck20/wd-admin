-- 초안. 실행하지 않음. 대표님 승인 전에는 운영 DB에 만들지 않는다.
-- 실제 설계의뢰서 표가 따로 있으면 mgr_requests 대신 그 표에 회신 칸만 더하는 쪽을 먼저 검토한다.
create table mgr_links(
  id uuid primary key default gen_random_uuid(),
  company text not null,            -- 보험사 이름
  role text not null default 'main' check(role in('main','sub')),
  token_hash text unique not null,  -- 링크 토큰의 SHA-256
  pin_hash text not null,           -- SHA-256(id||':'||비밀번호)
  fail_count int not null default 0,
  revoked_at timestamptz,
  created_at timestamptz not null default now());
create table mgr_requests(
  id text primary key,
  link_id uuid not null references mgr_links(id),
  req_date timestamptz not null default now(),
  kind text, ask text,              -- 고객 이름·주민번호는 넣지 않는다
  reply_file text, reply_fee int, reply_uw text check(reply_uw in('ok','cond','no','ask')), reply_say text, replied_at timestamptz);
alter table mgr_links enable row level security;   -- 정책 없음: 서버 기능(service role)만 읽고 씀
alter table mgr_requests enable row level security;
