-- Group conversations for Work Center TEST. Existing direct rooms keep their IDs.
create table wd_work_talk_test.groups (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(btrim(title)) between 1 and 60),
  created_at timestamptz not null default now()
);
create table wd_work_talk_test.group_members (
  group_id uuid not null references wd_work_talk_test.groups(id),
  user_id uuid not null,
  through_seq bigint not null default 0,
  primary key (group_id,user_id)
);
create table wd_work_talk_test.group_messages (
  id uuid primary key,
  group_id uuid not null,
  sender_id uuid not null,
  body text not null check (length(btrim(body)) between 1 and 2000),
  seq bigint generated always as identity,
  created_at timestamptz not null default now(),
  foreign key (group_id,sender_id) references wd_work_talk_test.group_members(group_id,user_id)
);
create index group_messages_room_seq on wd_work_talk_test.group_messages(group_id,seq);
create index group_members_user on wd_work_talk_test.group_members(user_id,group_id);
alter table wd_work_talk_test.groups enable row level security;
alter table wd_work_talk_test.group_members enable row level security;
alter table wd_work_talk_test.group_messages enable row level security;
revoke all on wd_work_talk_test.groups, wd_work_talk_test.group_members, wd_work_talk_test.group_messages from public, anon, authenticated;

create function public.wd_work_talk_test_group_create(p_title text,p_members uuid[])
returns uuid language plpgsql security definer set search_path='' as $$
declare room uuid;
begin
  if not exists(select 1 from wd_work_talk_test.people where uid=auth.uid())
      or coalesce(cardinality(p_members),0) not between 2 and 19
      or (select count(distinct member) from unnest(p_members) u(member)) <> cardinality(p_members)
      or exists(select 1 from unnest(p_members) u(member)
                where member=auth.uid() or not exists(select 1 from wd_work_talk_test.people where uid=member))
  then raise exception using errcode='42501',message='대화 상대를 확인해 주세요.'; end if;
  insert into wd_work_talk_test.groups(title) values(btrim(p_title)) returning id into room;
  insert into wd_work_talk_test.group_members(group_id,user_id)
  select room,member from unnest(array_append(p_members,auth.uid())) u(member);
  return room;
end;
$$;

create function public.wd_work_talk_test_group_list()
returns table(group_id uuid,title text,participant_count bigint,unread_count bigint,last_at timestamptz)
language sql stable security definer set search_path='' as $$
  select g.id,g.title,
    (select count(*) from wd_work_talk_test.group_members m where m.group_id=g.id),
    (select count(*) from wd_work_talk_test.group_messages m where m.group_id=g.id and m.sender_id<>me.user_id and m.seq>me.through_seq),
    coalesce((select m.created_at from wd_work_talk_test.group_messages m where m.group_id=g.id order by m.seq desc limit 1),g.created_at)
  from wd_work_talk_test.group_members me join wd_work_talk_test.groups g on g.id=me.group_id
  where me.user_id=auth.uid() and exists(select 1 from wd_work_talk_test.people where uid=me.user_id)
  order by 5 desc,1
$$;

create function public.wd_work_talk_test_group_history(p_group uuid,p_before bigint default null)
returns table(id uuid,sender_id uuid,sender_name text,body text,created_at timestamptz,seq bigint)
language sql stable security definer set search_path='' as $$
  select m.id,m.sender_id,coalesce(p.name,'이전 참여자'),m.body,m.created_at,m.seq
  from wd_work_talk_test.group_messages m left join wd_work_talk_test.people p on p.uid=m.sender_id
  where m.group_id=p_group and (p_before is null or m.seq<p_before)
    and exists(select 1 from wd_work_talk_test.group_members me join wd_work_talk_test.people active on active.uid=me.user_id
               where me.group_id=p_group and me.user_id=auth.uid())
  order by m.seq desc limit 100
$$;

create function public.wd_work_talk_test_group_send(p_group uuid,p_id uuid,p_body text)
returns void language plpgsql security definer set search_path='' as $$
begin
  if not exists(select 1 from wd_work_talk_test.group_members me join wd_work_talk_test.people active on active.uid=me.user_id
                where me.group_id=p_group and me.user_id=auth.uid())
  then raise exception using errcode='42501',message='참여한 단톡만 이용할 수 있어요.'; end if;
  perform 1 from wd_work_talk_test.groups where id=p_group for update;
  if exists(select 1 from wd_work_talk_test.group_messages m where m.id=p_id and m.group_id=p_group and m.sender_id=auth.uid() and m.body=p_body) then return; end if;
  insert into wd_work_talk_test.group_messages(id,group_id,sender_id,body) values(p_id,p_group,auth.uid(),p_body);
end;
$$;

create function public.wd_work_talk_test_group_read(p_group uuid,p_message uuid)
returns void language sql security definer set search_path='' as $$
  update wd_work_talk_test.group_members me set through_seq=greatest(me.through_seq,m.seq)
  from wd_work_talk_test.group_messages m
  where me.group_id=p_group and me.user_id=auth.uid() and m.group_id=p_group and m.id=p_message
    and exists(select 1 from wd_work_talk_test.people where uid=me.user_id)
$$;

revoke all on function public.wd_work_talk_test_group_create(text,uuid[]), public.wd_work_talk_test_group_list(), public.wd_work_talk_test_group_history(uuid,bigint), public.wd_work_talk_test_group_send(uuid,uuid,text), public.wd_work_talk_test_group_read(uuid,uuid) from public, anon, authenticated;
grant execute on function public.wd_work_talk_test_group_create(text,uuid[]), public.wd_work_talk_test_group_list(), public.wd_work_talk_test_group_history(uuid,bigint), public.wd_work_talk_test_group_send(uuid,uuid,text), public.wd_work_talk_test_group_read(uuid,uuid) to authenticated;
