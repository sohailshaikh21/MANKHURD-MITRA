"use client";

import { useState } from "react";
import { OtpInput } from "@/components/features/OtpInput";
import { sendOtp, verifyOtp } from "@/lib/otp-actions";
import { createClient } from "@/lib/supabase/client";

export function AuthTestClient() {
  const [phone, setPhone] = useState("8828097730");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    setLoading(true);
    setMsg("");
    const res = await sendOtp(phone);
    setLoading(false);
    if (res.ok) {
      setStep("otp");
      setMsg("");
    } else {
      setMsg(res.error);
    }
  }

  async function handleVerify() {
    setLoading(true);
    setMsg("");
    const res = await verifyOtp(phone, otp);
    setLoading(false);
    if (res.ok) {
      setMsg(`Logged in. role=${res.role} status=${res.status ?? "-"}`);
    } else {
      setMsg(res.error);
    }
  }

  async function handleLogout() {
    await createClient().auth.signOut();
    setMsg("Logged out");
    setStep("phone");
    setOtp("");
  }

  return (
    <div className="bg-white border border-border rounded-card shadow-soft p-6 space-y-4">
      <h1 className="font-poppins text-2xl font-semibold text-navy">
        Auth Test (Step 4)
      </h1>
      <p className="font-poppins text-sm text-helper">
        Test number: 8828097730 • OTP: 123455
      </p>

      {step === "phone" ? (
        <>
          <input
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
            }
            inputMode="numeric"
            placeholder="10 digit number"
            className="w-full min-h-touch px-4 border-[1.5px] border-border rounded-input font-poppins"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="w-full min-h-touch rounded-full bg-orange text-navy font-poppins font-semibold disabled:opacity-45"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </>
      ) : (
        <>
          <OtpInput value={otp} onChange={setOtp} disabled={loading} />
          <button
            onClick={handleVerify}
            disabled={loading || otp.length !== 6}
            className="w-full min-h-touch rounded-full bg-orange text-navy font-poppins font-semibold disabled:opacity-45"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
          <button
            onClick={() => {
              setStep("phone");
              setOtp("");
              setMsg("");
            }}
            className="font-poppins text-sm text-blue underline"
          >
            Change number
          </button>
        </>
      )}

      {msg && <p className="font-poppins text-sm text-navy">{msg}</p>}

      <div className="flex gap-3 pt-2">
        <a href="/admin" className="font-poppins text-sm text-blue underline">
          Open /admin
        </a>
        <button
          onClick={handleLogout}
          className="font-poppins text-sm text-red underline"
        >
          Logout
        </button>
      </div>
    </div>
  );
}