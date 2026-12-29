"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const MAX_REQUESTS_PER_HOUR = 5;
const MAX_WRONG_TRIES = 5;
const LOCK_MINUTES = 15;

export type OtpResult = { ok: true; message?: string } | { ok: false; error: string };

export async function sendOtp(phone: string): Promise<OtpResult> {
  if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: "err.phone" };

  const admin = createAdminClient();
  const { data: rl } = await admin
    .from("otp_rate_limits")
    .select("*")
    .eq("phone", phone)
    .maybeSingle();

  const now = new Date();
  if (rl?.locked_until && new Date(rl.locked_until) > now) {
    return { ok: false, error: "err.locked" };
  }

  let requests = rl?.request_count ?? 0;
  const windowStart = rl?.window_start ? new Date(rl.window_start) : now;
  if (now.getTime() - windowStart.getTime() > 60 * 60 * 1000) {
    requests = 0;
  }
  if (requests >= MAX_REQUESTS_PER_HOUR) {
    return { ok: false, error: "err.locked" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    phone: `+91${phone}`,
  });
  if (error) return { ok: false, error: "err.generic" };

  await admin.from("otp_rate_limits").upsert({
    phone,
    window_start: requests === 0 ? now.toISOString() : windowStart.toISOString(),
    request_count: requests + 1,
    wrong_attempts: rl?.wrong_attempts ?? 0,
    locked_until: rl?.locked_until ?? null,
  });

  return { ok: true };
}

export async function verifyOtp(
  phone: string,
  token: string
): Promise<OtpResult & { role?: string; status?: string }> {
  if (!/^\d{6}$/.test(token)) return { ok: false, error: "err.otpWrong" };

  const admin = createAdminClient();
  const { data: rl } = await admin
    .from("otp_rate_limits")
    .select("*")
    .eq("phone", phone)
    .maybeSingle();

  const now = new Date();
  if (rl?.locked_until && new Date(rl.locked_until) > now) {
    return { ok: false, error: "err.locked" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.verifyOtp({
    phone: `+91${phone}`,
    token,
    type: "sms",
  });

  if (error || !data.user) {
    const wrong = (rl?.wrong_attempts ?? 0) + 1;
    const locked = wrong >= MAX_WRONG_TRIES;
    const lockedUntil = locked
      ? new Date(now.getTime() + LOCK_MINUTES * 60 * 1000).toISOString()
      : null;
    await admin.from("otp_rate_limits").upsert({
      phone,
      window_start: rl?.window_start ?? now.toISOString(),
      request_count: rl?.request_count ?? 0,
      wrong_attempts: locked ? 0 : wrong,
      locked_until: lockedUntil,
    });
    return { ok: false, error: locked ? "err.locked" : "err.otpWrong" };
  }

  await admin.from("otp_rate_limits").upsert({
    phone,
    window_start: rl?.window_start ?? now.toISOString(),
    request_count: rl?.request_count ?? 0,
    wrong_attempts: 0,
    locked_until: null,
  });

  await admin.from("profiles").upsert(
    { id: data.user.id, phone },
    { onConflict: "id", ignoreDuplicates: true }
  );

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  const { data: wp } = await supabase
    .from("worker_profiles")
    .select("status")
    .eq("user_id", data.user.id)
    .maybeSingle();

  return { ok: true, role: profile?.role ?? "customer", status: wp?.status };
}