-- 총무님 창구. 대표님 원수사 코드·아이디·비밀번호를 총무님이 함께 관리한다(대표님 2027-01-02 23:08 KST, 카드 "대표님 것 먼저" 23:19 KST).
-- 표는 하나다: 열고 닫음, 들어옴, 봄, 고침을 쌓기만 한다. 코드, 아이디, 비밀번호의 값은 적지 않는다.
-- 비밀번호 표의 권한은 바꾸지 않는다. 아래 함수 하나만 그 표에 닿고, 보거나 고치면 같은 순간에 기록이 남는다.
create table public.wd_ieumon_desk_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  who text not null check (who in ('owner', 'desk')),
  act text not null check (act in ('on', 'off', 'in', 'out', 'see', 'fix')),
  mail_hash text, hint text,                     -- on: 허락한 계정의 지문과 앞 두 글자
  token_hash text unique, cred_hash text unique, ends timestamptz, -- in: 들어온 표의 지문과 끝나는 때
  ref bigint,                                    -- out, see, fix: 어느 입장에서 한 일인지
  kind text, co text, what text[],               -- see, fix: 어느 보험사의 무엇
  seen_owner timestamptz
);
alter table public.wd_ieumon_desk_log enable row level security;
revoke all on public.wd_ieumon_desk_log from public, anon, authenticated, service_role;
comment on table public.wd_ieumon_desk_log is '이음온 총무님 창구의 열고 닫음, 입장, 보고 고친 기록. 값은 적지 않는다.';

create function public.wd_ieumon_desk(op text, a jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me constant text := 'WD23000';
  d public.wd_ieumon_desk_log; s public.wd_ieumon_desk_log; r public.wd_partners_hub_system_accounts;
  w text[] := '{}'; n timestamptz := clock_timestamp();
begin
  select * into d from public.wd_ieumon_desk_log where act in ('on', 'off') order by id desc limit 1;

  -- 대표님 것: 창구(ieumon-desk)가 대표님 로그인을 확인한 뒤에만 부른다
  if op in ('state', 'on', 'off', 'seen') then
    if op = 'on' then
      if coalesce(a->>'mail', '') !~ '^[0-9a-f]{64}$' then return '{"no":"mail"}'; end if;
      insert into public.wd_ieumon_desk_log(who, act, mail_hash, hint) values ('owner', 'on', a->>'mail', left(a->>'hint', 40)) returning * into d;
    elsif op = 'off' and d.act = 'on' then
      insert into public.wd_ieumon_desk_log(who, act) values ('owner', 'off') returning * into d;
    elsif op = 'seen' then
      update public.wd_ieumon_desk_log set seen_owner = n where who = 'desk' and seen_owner is null and id <= (a->>'id')::bigint;
    end if;
    return jsonb_build_object('on', coalesce(d.act = 'on', false), 'hint', case when d.act = 'on' then d.hint end, 'log', coalesce((
      select jsonb_agg(jsonb_build_object('id', q.id, 'at', q.at, 'act', q.act, 't', q.kind, 'n', q.co, 'what', q.what, 'new', q.seen_owner is null) order by q.id desc)
      from (select * from public.wd_ieumon_desk_log where who = 'desk' and act in ('in', 'see', 'fix') and at > n - interval '60 days' order by id desc limit 100) q), '[]'));
  end if;

  if d.act is distinct from 'on' then return '{"no":"closed"}'; end if;
  if op = 'in' then
    if a->>'mail' is distinct from d.mail_hash or coalesce(a->>'token', '') !~ '^[0-9a-f]{64}$' or coalesce(a->>'cred', '') !~ '^[0-9a-f]{64}$' then return '{"no":"closed"}'; end if;
    insert into public.wd_ieumon_desk_log(who, act, token_hash, cred_hash, ends) values ('desk', 'in', a->>'token', a->>'cred', n + interval '4 hours') on conflict do nothing returning * into s;
    if s.id is null then return '{"no":"closed"}'; end if;
    return jsonb_build_object('ends', s.ends);
  end if;

  -- 총무님 것: 닫거나 계정을 바꾸면 그 앞의 입장은 모두 끝난다
  select * into s from public.wd_ieumon_desk_log x where x.act = 'in' and x.token_hash = a->>'token' and x.ends > n and x.id > d.id
    and not exists (select 1 from public.wd_ieumon_desk_log o where o.act = 'out' and o.ref = x.id);
  if s.id is null then return '{"no":"session"}'; end if;
  if op = 'who' then return '{"ok":true}'; end if;
  if op = 'out' then insert into public.wd_ieumon_desk_log(who, act, ref) values ('desk', 'out', s.id); return '{"ok":true}'; end if;
  if op = 'list' then
    return jsonb_build_object('rows', coalesce((select jsonb_agg(jsonb_build_object('t', x.company_type, 'n', x.company_name, 'cd', coalesce(x.carrier_code, '') <> '', 'id', coalesce(x.login_id, '') <> '', 'pw', coalesce(x.login_pw, '') <> '', 'up', x.updated_at))
      from public.wd_partners_hub_system_accounts x where x.uid = me), '[]'));
  end if;
  select * into r from public.wd_partners_hub_system_accounts x where x.uid = me and x.company_type = a->>'t' and x.company_name = a->>'n' for update;
  if op = 'see' then
    if r.id is null then return '{"no":"none"}'; end if;
    insert into public.wd_ieumon_desk_log(who, act, ref, kind, co) values ('desk', 'see', s.id, r.company_type, r.company_name);
    return jsonb_build_object('cd', coalesce(r.carrier_code, ''), 'id', coalesce(r.login_id, ''), 'pw', coalesce(r.login_pw, ''), 'up', r.updated_at);
  end if;
  if op = 'fix' then
    if r.id is null then
      if a->>'up' is not null then return '{"no":"changed"}'; end if;
      if coalesce(a->>'t', '') not in ('손해보험', '생명보험', '손해보험지점') or not exists (select 1 from public.wd_partners_managers m where m.uid = me and m.insurer = a->>'n') then return '{"no":"none"}'; end if;
      insert into public.wd_partners_hub_system_accounts(uid, company_type, company_name, carrier_code, login_id, login_pw) values (me, a->>'t', a->>'n', '', '', '') on conflict do nothing returning * into r;
      if r.id is null then return '{"no":"changed"}'; end if;
    elsif (a->>'up')::timestamptz is distinct from r.updated_at then return '{"no":"changed"}';
    end if;
    if a ? 'cd' and a->>'cd' is distinct from coalesce(r.carrier_code, '') then w := w || '코드'::text; end if;
    if a ? 'id' and a->>'id' is distinct from coalesce(r.login_id, '') then w := w || '아이디'::text; end if;
    if a ? 'pw' and a->>'pw' is distinct from coalesce(r.login_pw, '') then w := w || '비밀번호'::text; end if;
    if w <> '{}' then
      update public.wd_partners_hub_system_accounts set carrier_code = coalesce(a->>'cd', carrier_code), login_id = coalesce(a->>'id', login_id), login_pw = coalesce(a->>'pw', login_pw), updated_at = n where id = r.id returning * into r;
      insert into public.wd_ieumon_desk_log(who, act, ref, kind, co, what) values ('desk', 'fix', s.id, r.company_type, r.company_name, w);
    end if;
    return jsonb_build_object('up', r.updated_at, 'what', w);
  end if;
  return '{"no":"op"}';
end $$;
revoke all on function public.wd_ieumon_desk(text, jsonb) from public, anon, authenticated;
grant execute on function public.wd_ieumon_desk(text, jsonb) to service_role;
