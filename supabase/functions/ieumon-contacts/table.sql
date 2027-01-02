-- 함께 쓰는 원수사 연락처가 바뀐 기록. 원래 연락처 표(wd_partners_managers)는 고치지 않고, 바뀐 것만 여기 쌓아 그 위에 얹어 보여 준다.
-- 화면에서는 이 표에 바로 닿지 못한다. 사람을 확인하는 창구(ieumon-contacts)만 읽고 적는다.
create table public.wd_ieumon_contact_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  who text not null check (who in ('owner', 'fc', 'desk')),
  mid bigint not null,
  item text not null check (item ~ '^(tel:(center|fax|call|it)|p:[0-9a-f]{16}|n:[0-9a-f]{16})$'),
  base jsonb, before jsonb, after jsonb,
  prev bigint not null default 0,
  undo boolean not null default false,
  seen_owner timestamptz, seen_fc timestamptz, seen_desk timestamptz,
  -- 두 분이 한꺼번에 고치면 나중 것은 들어가지 않는다
  unique (mid, item, prev)
);
alter table public.wd_ieumon_contact_log enable row level security;
revoke all on public.wd_ieumon_contact_log from public, anon, authenticated, service_role;
grant select, insert on public.wd_ieumon_contact_log to service_role;
grant update (seen_owner, seen_fc, seen_desk) on public.wd_ieumon_contact_log to service_role;
comment on table public.wd_ieumon_contact_log is '이음온 함께 쓰는 원수사 연락처의 바뀐 기록. 서버 창구만 쓴다.';
