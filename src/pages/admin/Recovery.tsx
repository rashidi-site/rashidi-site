import { useEffect, useState } from "react";
import { recoveryUser, supabase } from "../../lib/supabase";

export default function Recovery({ reset }: { reset: boolean }) {
  const [phase, setPhase] = useState(reset ? "checking" : "ready");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!reset) return;
    void recoveryUser.then(id => {
      window.history.replaceState(null, "", "/admin/reset-password");
      setPhase(id ? "ready" : "invalid");
    });
  }, [reset]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase !== "ready") return;
    const fields = new FormData(event.currentTarget);
    setPhase("busy");
    setNotice("");
    try {
      if (!reset) {
        const { error } = await supabase.auth.resetPasswordForEmail(String(fields.get("email")).trim(), {
          redirectTo: window.location.origin + "/admin/reset-password",
        });
        if (error && (error.status === 429 || !error.status || error.status >= 500)) throw error;
        setNotice("If the account is eligible, check your email for a reset link.");
      } else {
        const password = String(fields.get("password"));
        if (password !== fields.get("confirm")) {
          setNotice("Passwords do not match.");
          setPhase("ready");
          return;
        }
        const { data, error } = await supabase.auth.getUser();
        if (error || !data.user || data.user.id !== await recoveryUser || data.user.app_metadata.role !== "admin") {
          setPhase("invalid");
          return;
        }
        const result = await supabase.auth.updateUser({ password });
        if (result.error) throw result.error;
        setPhase("done");
        setNotice("Password updated. Sign in again.");
        const logout = await supabase.auth.signOut().catch(() => ({ error: true }));
        if (logout.error) setNotice("Password updated. Session sign-out failed. Close this tab and sign out on other devices.");
        return;
      }
      setPhase("done");
    } catch {
      setNotice(reset ? "Could not update password. Try another password or request a fresh link." : "Unable to request a link. Please try again later.");
      setPhase("ready");
    }
  }

  const input = "block w-full rounded-xl p-3 bg-slate-800 text-white mt-2";
  return <main className="min-h-screen pt-24 pb-10 bg-slate-950 text-amber-100 flex items-center justify-center px-4" dir="ltr">
    <section className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-slate-900 p-8 space-y-6">
      <h1 className="text-2xl text-amber-400">{reset ? "Set a new password" : "Forgot password?"}</h1>
      {phase === "checking" && <p>Checking recovery link…</p>}
      {phase === "invalid" && <p role="alert">Invalid or expired link. Request a new link from sign-in.</p>}
      {(phase === "ready" || phase === "busy") && <form onSubmit={submit} className="space-y-5">
        {reset ? <>
          <label className="block">New password (12 characters minimum)<input className={input} name="password" type="password" autoComplete="new-password" required minLength={12} /></label>
          <label className="block">Confirm password<input className={input} name="confirm" type="password" autoComplete="new-password" required minLength={12} /></label>
        </> : <label className="block">Email<input className={input} name="email" type="email" autoComplete="email" required /></label>}
        <button disabled={phase === "busy"} className="w-full bg-amber-400 text-slate-950 rounded-xl py-3 font-bold disabled:opacity-60">
          {phase === "busy" ? "Please wait…" : reset ? "Update password" : "Send reset link"}
        </button>
      </form>}
      <p role="status">{notice}</p>
      <a href="/admin" className="block text-amber-300">Back to sign in</a>
    </section>
  </main>;
}
