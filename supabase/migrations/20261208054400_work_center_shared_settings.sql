-- Work Center shared schedules and owner-only office categories.
begin;

create table public.wd_work_center_planned_shifts (
  staff_key text not null references public.wd_work_center_test_access(staff_key),
  work_date date not null,
  start_time time without time zone,
  end_time time without time zone,
  primary key (staff_key, work_date),
  check ((start_time is null and end_time is null) or
         (start_time is not null and end_time is not null and end_time > start_time))
);

alter table public.wd_work_center_planned_shifts enable row level security;
revoke all on public.wd_work_center_planned_shifts from public, anon, authenticated;
grant select, insert, delete on public.wd_work_center_planned_shifts to authenticated;
grant update (start_time, end_time, staff_key, work_date)
  on public.wd_work_center_planned_shifts to authenticated;

create policy work_center_shift_participants
on public.wd_work_center_planned_shifts
for all to authenticated
using (
  exists (
    select 1 from public.wd_staff_profiles p
    join public.wd_work_center_test_access a on a.staff_key = wd_work_center_planned_shifts.staff_key
    where p.user_id = (select auth.uid()) and p.is_active and a.enabled
      and (p.staff_role = 'owner' or p.login_id = a.login_id)
  )
)
with check (
  exists (
    select 1 from public.wd_staff_profiles p
    join public.wd_work_center_test_access a on a.staff_key = wd_work_center_planned_shifts.staff_key
    where p.user_id = (select auth.uid()) and p.is_active and a.enabled
      and (p.staff_role = 'owner' or p.login_id = a.login_id)
  )
);

create table public.wd_work_center_office_categories (
  kind text primary key check (kind in ('수입', '지출')),
  names text[] not null check (cardinality(names) between 1 and 100),
  revision integer not null default 0 check (revision >= 0)
);

insert into public.wd_work_center_office_categories(kind, names) values
  ('수입', array['보험','AI강의','퍼스널브랜딩']),
  ('지출', array['생필품','식대','공과금','보험료','구독료','경조사','유흥비','직원월급']);

alter table public.wd_work_center_office_categories enable row level security;
revoke all on public.wd_work_center_office_categories from public, anon, authenticated;
grant select, update (names, revision) on public.wd_work_center_office_categories to authenticated;

create policy work_center_owner_office_categories
on public.wd_work_center_office_categories
for all to authenticated
using (
  exists (
    select 1 from public.wd_staff_profiles p
    where p.user_id = (select auth.uid()) and p.is_active and p.staff_role = 'owner'
  )
)
with check (
  exists (
    select 1 from public.wd_staff_profiles p
    where p.user_id = (select auth.uid()) and p.is_active and p.staff_role = 'owner'
  )
);

commit;
