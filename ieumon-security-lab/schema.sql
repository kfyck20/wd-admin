-- Local isolated laboratory only. No production schema, credentials or data.
begin;
create schema lab_private;
revoke all on schema lab_private from public, anon, authenticated;
grant usage on schema lab_private to authenticated;
create table lab_private.record (
 id uuid primary key, owner_id uuid not null, label text not null
);
create table lab_private.access_log (
 id uuid primary key default gen_random_uuid(),
 actor uuid not null, resource uuid not null,
 operation text not null check(operation in ('read','update')),
 outcome text not null check(outcome in ('allow','deny_mfa','deny_owner','deny_input')),
 happened_at timestamptz not null default clock_timestamp()
);
alter table lab_private.record enable row level security;
alter table lab_private.access_log enable row level security;
revoke all on all tables in schema lab_private from public, anon, authenticated;
-- Private, narrow definer: no general query, no dynamic SQL, actor supplied by verified JWT.
create function lab_private.valid_mfa() returns boolean
language sql security invoker stable set search_path = ''
as $$ select auth.uid() is not null
 and coalesce(auth.jwt()->>'aal','') = 'aal2'
 and exists(select 1 from auth.sessions s
 where s.id::text=auth.jwt()->>'session_id' and s.user_id=auth.uid()
 and s.created_at > now() - interval '30 minutes')
 and exists(select 1 from auth.mfa_factors f where f.user_id=auth.uid() and f.status='verified') $$;
revoke all on function lab_private.valid_mfa() from public, anon, authenticated;
create function lab_private.perform(p_id uuid, p_op text, p_label text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare actor_id uuid := auth.uid(); found_record lab_private.record%rowtype; decision text;
begin
 if actor_id is null or p_id is null or p_op is null or p_op not in ('read','update') then
   return jsonb_build_object('ok',false);
 end if;
 if not lab_private.valid_mfa() then decision:='deny_mfa';
 else
   select * into found_record from lab_private.record where id=p_id and owner_id=actor_id for update;
   if not found then decision:='deny_owner';
   elsif p_op='update' and (p_label is null or length(p_label)>80 or length(p_label)=0) then decision:='deny_input';
   else decision:='allow';
   end if;
 end if;
 if decision='allow' and p_op='update' then
   update lab_private.record set label=p_label where id=p_id and owner_id=actor_id returning * into found_record;
 end if;
 insert into lab_private.access_log(actor,resource,operation,outcome) values(actor_id,p_id,p_op,decision);
 if decision='allow' then return jsonb_build_object('ok',true,'label',found_record.label); end if;
 return jsonb_build_object('ok',false);
end $$;
revoke all on function lab_private.perform(uuid,text,text) from public, anon, authenticated;
grant execute on function lab_private.perform(uuid,text,text) to authenticated;
create function lab_private.history() returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 if not lab_private.valid_mfa() then return jsonb_build_object('ok',false); end if;
 return jsonb_build_object('ok',true,'events',
  coalesce((select jsonb_agg(to_jsonb(e) order by e.happened_at,e.id)
   from lab_private.access_log e where e.actor=auth.uid()), '[]'::jsonb));
end $$;
revoke all on function lab_private.history() from public, anon, authenticated;
grant execute on function lab_private.history() to authenticated;
-- Exposed wrappers are invoker-only, no anonymous callers.
create function public.lab_action(p_id uuid,p_op text,p_label text default null) returns jsonb
language sql security invoker set search_path='' as $$ select lab_private.perform(p_id,p_op,p_label) $$;
create function public.lab_history() returns jsonb
language sql security invoker set search_path='' as $$ select lab_private.history() $$;
revoke all on function public.lab_action(uuid,text,text), public.lab_history() from public, anon, authenticated;
grant execute on function public.lab_action(uuid,text,text), public.lab_history() to authenticated;
commit;
