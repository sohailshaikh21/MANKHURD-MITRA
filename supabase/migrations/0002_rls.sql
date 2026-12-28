-- 0002_rls.sql — RLS, public_workers view, functions, rating trigger, storage buckets

-- Helper functions (security definer so they can read admin_users despite RLS)
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

create or replace function public.is_super_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'super_admin');
$$;

grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_super_admin() to anon, authenticated;

-- Enable RLS on every table
alter table public.profiles enable row level security;
alter table public.localities enable row level security;
alter table public.categories enable row level security;
alter table public.subskills enable row level security;
alter table public.worker_profiles enable row level security;
alter table public.worker_extra_skills enable row level security;
alter table public.worker_localities enable row level security;
alter table public.worker_documents enable row level security;
alter table public.review_checklists enable row level security;
alter table public.contact_events enable row level security;
alter table public.reviews enable row level security;
alter table public.reports enable row level security;
alter table public.admin_users enable row level security;
alter table public.admin_actions enable row level security;
alter table public.message_templates enable row level security;
alter table public.app_settings enable row level security;
alter table public.notifications enable row level security;
alter table public.search_log enable row level security;

-- profiles: each user reads/updates own row; admins read all; insert own on first login
create policy profiles_select on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());
create policy profiles_insert on public.profiles for insert to authenticated
with check (id = auth.uid());
create policy profiles_update on public.profiles for update to authenticated
using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

-- localities / categories / subskills: public read active; admins all
create policy localities_select on public.localities for select to anon, authenticated
using (is_active = true or public.is_admin());
create policy localities_admin on public.localities for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy categories_select on public.categories for select to anon, authenticated
using (is_active = true or public.is_admin());
create policy categories_admin on public.categories for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy subskills_select on public.subskills for select to anon, authenticated
using (is_active = true or public.is_admin());
create policy subskills_admin on public.subskills for all to authenticated
using (public.is_admin()) with check (public.is_admin());

-- worker_profiles: public reads ONLY via public_workers view (below); owner full access; admin all
create policy worker_profiles_select on public.worker_profiles for select to authenticated
using (user_id = auth.uid() or public.is_admin());
create policy worker_profiles_insert on public.worker_profiles for insert to authenticated
with check (user_id = auth.uid());
create policy worker_profiles_update on public.worker_profiles for update to authenticated
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

-- worker_extra_skills / worker_localities
create policy worker_extra_select on public.worker_extra_skills for select to authenticated
using (worker_id = auth.uid() or public.is_admin());
create policy worker_extra_owner on public.worker_extra_skills for all to authenticated
using (worker_id = auth.uid() or public.is_admin()) with check (worker_id = auth.uid() or public.is_admin());

create policy worker_loc_select on public.worker_localities for select to authenticated
using (worker_id = auth.uid() or public.is_admin());
create policy worker_loc_owner on public.worker_localities for all to authenticated
using (worker_id = auth.uid() or public.is_admin()) with check (worker_id = auth.uid() or public.is_admin());

-- worker_documents: owner insert/select own; admins select all; NEVER public/anon
create policy worker_docs_select on public.worker_documents for select to authenticated
using (worker_id = auth.uid() or public.is_admin());
create policy worker_docs_insert on public.worker_documents for insert to authenticated
with check (worker_id = auth.uid());
create policy worker_docs_delete on public.worker_documents for delete to authenticated
using (worker_id = auth.uid() or public.is_admin());

-- review_checklists: admins only
create policy review_checklists_admin on public.review_checklists for all to authenticated
using (public.is_admin()) with check (public.is_admin());

-- contact_events: insert own; select own; admin all
create policy contact_events_select on public.contact_events for select to authenticated
using (customer_id = auth.uid() or public.is_admin());
create policy contact_events_insert on public.contact_events for insert to authenticated
with check (customer_id = auth.uid());

-- reviews: public select non-hidden; own select; admin all; insert only after contact & 1 per 30 days
create policy reviews_select on public.reviews for select to anon, authenticated
using (is_hidden = false or customer_id = auth.uid() or public.is_admin());
create policy reviews_insert on public.reviews for insert to authenticated
with check (
  customer_id = auth.uid()
  and exists (select 1 from public.contact_events ce where ce.customer_id = auth.uid() and ce.worker_id = reviews.worker_id)
  and not exists (select 1 from public.reviews r where r.customer_id = auth.uid() and r.worker_id = reviews.worker_id and r.created_at > now() - interval '30 days')
);
create policy reviews_admin_update on public.reviews for update to authenticated
using (public.is_admin()) with check (public.is_admin());

-- reports: insert own; select own; admin all
create policy reports_insert on public.reports for insert to authenticated
with check (reporter_id = auth.uid());
create policy reports_select on public.reports for select to authenticated
using (reporter_id = auth.uid() or public.is_admin());
create policy reports_admin_update on public.reports for update to authenticated
using (public.is_admin()) with check (public.is_admin());

-- admin_users: admins select; only super_admin add/remove; nobody removes self
create policy admin_users_select on public.admin_users for select to authenticated
using (public.is_admin());
create policy admin_users_insert on public.admin_users for insert to authenticated
with check (public.is_super_admin());
create policy admin_users_delete on public.admin_users for delete to authenticated
using (public.is_super_admin() and user_id <> auth.uid());
create policy admin_users_update on public.admin_users for update to authenticated
using (public.is_super_admin()) with check (public.is_super_admin() and user_id <> auth.uid());

-- admin_actions: admins insert/select; nobody update/delete
create policy admin_actions_select on public.admin_actions for select to authenticated
using (public.is_admin());
create policy admin_actions_insert on public.admin_actions for insert to authenticated
with check (public.is_admin());

-- message_templates: admins select/insert/update (edit only, no delete)
create policy message_templates_select on public.message_templates for select to authenticated
using (public.is_admin());
create policy message_templates_insert on public.message_templates for insert to authenticated
with check (public.is_admin());
create policy message_templates_update on public.message_templates for update to authenticated
using (public.is_admin()) with check (public.is_admin());

-- app_settings: public read (support_whatsapp); admin write
create policy app_settings_select on public.app_settings for select to anon, authenticated
using (true);
create policy app_settings_admin on public.app_settings for all to authenticated
using (public.is_admin()) with check (public.is_admin());

-- notifications: user reads own; admin reads all
create policy notifications_select on public.notifications for select to authenticated
using (user_id = auth.uid() or public.is_admin());

-- search_log: insert allowed; only admin read
create policy search_log_insert on public.search_log for insert to anon, authenticated
with check (true);
create policy search_log_select on public.search_log for select to authenticated
using (public.is_admin());

-- public_workers view (no phone; filters approved/recheck only)
create or replace view public.public_workers as
select
  wp.user_id as id,
  p.name,
  wp.photo_path as photo,
  c.slug as category_slug,
  c.name_en as category_name_en,
  c.name_hi as category_name_hi,
  coalesce((select array_agg(l.slug order by l.sort_order) from public.worker_localities wl join public.localities l on l.id = wl.locality_id where wl.worker_id = wp.user_id), '{}') as locality_slugs,
  l0.slug as home_locality_slug,
  l0.name_en as home_locality_name_en,
  l0.name_hi as home_locality_name_hi,
  wp.experience_years,
  wp.about,
  wp.rating_avg as rating,
  wp.rating_count,
  wp.available_now,
  wp.status,
  (wp.approved_at is not null and wp.status in ('approved','recheck')) as verified,
  wp.last_active_at
from public.worker_profiles wp
join public.profiles p on p.id = wp.user_id
left join public.categories c on c.id = wp.main_category_id
left join public.localities l0 on l0.id = wp.home_locality_id
where wp.status in ('approved','recheck');

grant select on public.public_workers to anon, authenticated;

-- contact_worker function (20/day limit, phone only returned to buttons)
create or replace function public.contact_worker(p_worker_id uuid, p_channel public.contact_channel)
returns text
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_phone text;
  v_status public.worker_status;
  v_count int;
begin
  if v_uid is null then raise exception 'not authenticated'; end if;
  select wp.status, p.phone into v_status, v_phone
  from public.worker_profiles wp
  join public.profiles p on p.id = wp.user_id
  where wp.user_id = p_worker_id;
  if v_status is null or v_status not in ('approved','recheck') then
    raise exception 'worker not available';
  end if;
  select count(*) into v_count from public.contact_events
  where customer_id = v_uid and created_at >= date_trunc('day', now());
  if v_count >= 20 then raise exception 'daily contact limit reached'; end if;
  insert into public.contact_events(customer_id, worker_id, channel)
  values (v_uid, p_worker_id, p_channel);
  if p_channel = 'call' then
    return 'tel:+91' || v_phone;
  else
    return 'https://wa.me/91' || v_phone;
  end if;
end;
$$;
grant execute on function public.contact_worker(uuid, public.contact_channel) to authenticated;

-- search_workers function (ranking rule from Chapter 11)
create or replace function public.search_workers(
  p_category text default null,
  p_locality text default null,
  p_available_today boolean default false,
  p_min_rating numeric default null,
  p_min_exp int default null,
  p_sort text default 'best',
  p_page int default 1
) returns setof public.public_workers
language sql stable security invoker as $$
  select pw.*
  from public.public_workers pw
  where (p_category is null or pw.category_slug = p_category)
    and (p_locality is null or pw.home_locality_slug = p_locality or p_locality = any(pw.locality_slugs))
    and (not p_available_today or pw.available_now = true)
    and (p_min_rating is null or pw.rating >= p_min_rating)
    and (p_min_exp is null or pw.experience_years >= p_min_exp)
  order by
    case when p_locality is not null and (pw.home_locality_slug = p_locality or p_locality = any(pw.locality_slugs)) then 0 else 1 end,
    case when pw.available_now then 0 else 1 end,
    case when p_sort = 'rating' then pw.rating end desc nulls last,
    case when p_sort = 'experience' then pw.experience_years end desc nulls last,
    ((pw.rating * pw.rating_count + 4.0 * 3) / (pw.rating_count + 3)) desc,
    pw.rating_count desc,
    pw.last_active_at desc nulls last
  limit 12 offset greatest(p_page - 1, 0) * 12;
$$;
grant execute on function public.search_workers(text,text,boolean,numeric,int,text,int) to anon, authenticated;

-- rating trigger (security definer so customer's review can update worker's rating)
create or replace function public.recalc_worker_rating() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_worker uuid;
begin
  v_worker := coalesce(new.worker_id, old.worker_id);
  update public.worker_profiles wp set
    rating_avg = coalesce((select round(avg(stars)::numeric,1) from public.reviews where worker_id = v_worker and is_hidden = false), 0),
    rating_count = (select count(*) from public.reviews where worker_id = v_worker and is_hidden = false)
  where wp.user_id = v_worker;
  return null;
end;
$$;
create trigger trg_reviews_rating
after insert or update or delete on public.reviews
for each row execute function public.recalc_worker_rating();

-- Storage buckets
insert into storage.buckets (id, name, public)
values ('profile-photos', 'profile-photos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('id-documents', 'id-documents', false)
on conflict (id) do nothing;

-- Storage policies: profile-photos public read, owner write
create policy profile_photos_public_read on storage.objects for select to anon, authenticated
using (bucket_id = 'profile-photos');
create policy profile_photos_owner_write on storage.objects for insert to authenticated
with check (bucket_id = 'profile-photos' and owner = auth.uid());
create policy profile_photos_owner_update on storage.objects for update to authenticated
using (bucket_id = 'profile-photos' and owner = auth.uid());
create policy profile_photos_owner_delete on storage.objects for delete to authenticated
using (bucket_id = 'profile-photos' and owner = auth.uid());

-- id-documents: private; owner write/read own; admins read all; no anon
create policy id_docs_owner_read on storage.objects for select to authenticated
using (bucket_id = 'id-documents' and (owner = auth.uid() or public.is_admin()));
create policy id_docs_owner_write on storage.objects for insert to authenticated
with check (bucket_id = 'id-documents' and owner = auth.uid());
create policy id_docs_owner_update on storage.objects for update to authenticated
using (bucket_id = 'id-documents' and owner = auth.uid());
create policy id_docs_owner_delete on storage.objects for delete to authenticated
using (bucket_id = 'id-documents' and (owner = auth.uid() or public.is_admin()));