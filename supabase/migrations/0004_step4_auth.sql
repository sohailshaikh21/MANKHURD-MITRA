-- 0004_step4_auth.sql — profiles trigger + OTP rate limits

-- Normalize phone to 10 digits and create profile on first auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public as $$
declare v_phone text;
begin
  v_phone := regexp_replace(coalesce(new.phone, ''), '^\+?91', '');
  if length(v_phone) > 10 then v_phone := right(v_phone, 10); end if;
  insert into public.profiles (id, phone, language, role)
  values (new.id, v_phone, 'en', 'customer')
  on conflict (id) do update set phone = excluded.phone;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- OTP rate limit tracking (blueprint Chapter 11: 5 OTP/hour, 5 wrong -> 15 min lock)
create table if not exists public.otp_rate_limits (
  phone text primary key,
  window_start timestamptz not null default now(),
  request_count int not null default 0,
  wrong_attempts int not null default 0,
  locked_until timestamptz
);
alter table public.otp_rate_limits enable row level security;
-- No anon/authenticated policies: only service role / server can access