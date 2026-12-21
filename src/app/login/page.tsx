"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Brand from "@/components/Brand";
import { shipmentStages } from "@/lib/portal-data";
import { signIn, signUp } from "@/lib/portal-auth";
import "../portal.css";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState("");
  const signup = mode === "signup";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "reset") { setResetSent(true); return; } // Email delivery is wired in M2.
    const data = Object.fromEntries(new FormData(e.currentTarget as HTMLFormElement)) as Record<string, string>;
    if (signup) {
      if (data.password !== data.confirm) { setError("The two passwords do not match."); return; }
      if (signUp(data.name, data.email, data.password) === "exists") { setError("An account with this email already exists. Please sign in instead."); return; }
      router.push("/portal");
      return;
    }
    if (signIn(data.email, data.password) === "ok") { router.push("/portal"); return; }
    setError("We couldn't sign you in. Check your email and password. New here? Create a free account.");
  };

  return (
    <main className="auth">
      <section className="auth-side">
        <Brand />
        <div>
          <span className="eyebrow light">Customer access</span>
          <h1 className="h2">Everything about your order, in one place</h1>
          <p className="body">Requests, quotations, payments, warehouse items and shipments, from the USA to your door in Ghana.</p>
          <ol className="auth-stages">
            {shipmentStages.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
          </ol>
        </div>
        <a href="/" className="auth-back">← Back to website</a>
      </section>

      <section className="auth-main">
        {mode === "reset" ? (
          <form className="auth-card" onSubmit={submit}>
            <h2 className="h4">Reset your password</h2>
            <p className="body">Enter the email on your account and we will send you a reset link.</p>
            <label className="field">Email<input required type="email" placeholder="you@example.com" /></label>
            {resetSent && <p className="auth-demo small">If an account exists for that email, a reset link is on its way. Check your inbox and spam folder.</p>}
            <button type="submit" className="submit">Send reset link</button>
            <p className="small auth-switch"><button type="button" className="auth-link" onClick={() => { setMode("signin"); setResetSent(false); }}>← Back to sign in</button></p>
          </form>
        ) : (
        <form className="auth-card" onSubmit={submit}>
          <h2 className="h4">{signup ? "Create your account" : "Sign in"}</h2>
          <p className="body">{signup ? "Sign up in a minute and start tracking your requests, quotations and shipments right away." : "Use the email and password of your customer account."}</p>

          {signup && (
            <>
              <label className="field">Full name<input name="name" required placeholder="Kwame Mensah" /></label>
              <label className="field">Phone / WhatsApp<input name="phone" required type="tel" placeholder="+233 24 000 0000" /></label>
              <label className="field">Country
                <select name="country" defaultValue="Ghana"><option>Ghana</option><option>Nigeria</option><option>United States</option><option>Other</option></select>
              </label>
            </>
          )}
          <label className="field">Email<input name="email" required type="email" placeholder="you@example.com" onChange={() => setError("")} /></label>
          <label className="field">Password<input name="password" required type="password" minLength={6} placeholder="••••••••" onChange={() => setError("")} /></label>
          {signup && <label className="field">Confirm password<input name="confirm" required type="password" minLength={6} placeholder="••••••••" onChange={() => setError("")} /></label>}
          {!signup && <button type="button" className="auth-link small" onClick={() => setMode("reset")}>Forgot password?</button>}
          {signup && <label className="check"><input type="checkbox" required /> I agree to the Terms of Service and Privacy Policy</label>}

          {error && <p className="auth-error small" role="alert">{error}</p>}
          <button type="submit" className="submit">{signup ? "Create account" : "Sign in"}</button>

          <p className="small auth-switch">
            {signup ? "Already have an account? " : "New customer? "}
            <button type="button" className="auth-link" onClick={() => { setMode(signup ? "signin" : "signup"); setError(""); }}>
              {signup ? "Sign in" : "Create account"}
            </button>
          </p>
                  </form>
        )}
      </section>
    </main>
  );
}
