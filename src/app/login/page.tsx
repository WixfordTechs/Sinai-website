"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Brand from "@/components/Brand";
import { shipmentStages } from "@/lib/portal-data";
import { signIn, signUp } from "@/lib/portal-auth";
import "../portal.css";

// How a new customer account becomes active. Shown on the sign-up form, the side panel
// and the confirmation screen. Email delivery and real activation arrive with the backend (M2).
const regSteps = [
  ["Create your account", "Name, phone, email and a password – about one minute."],
  ["Confirm your email", "We email you an activation link. Your account is active once you click it."],
  ["Sign in and start", "Send requests, approve quotations and track shipments."],
];

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup" | "reset" | "created">("signin");
  const [newEmail, setNewEmail] = useState("");
  const [resent, setResent] = useState(false);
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
      setNewEmail(data.email);
      setMode("created");
      return;
    }
    if (signIn(data.email, data.password) === "ok") { router.push("/portal"); return; }
    setError("We couldn't sign you in. Check your email and password, and make sure you have activated your account from the email we sent. New here? Create a free account.");
  };

  return (
    <main className="auth">
      <section className="auth-side">
        <Brand />
        <div>
          <span className="eyebrow light">Customer access</span>
          <h1 className="h2">{signup || mode === "created" ? "Open your free customer account" : "Everything about your order, in one place"}</h1>
          <p className="body">Requests, quotations, payments, warehouse items and shipments, from the USA to your door in Ghana.</p>
          {signup || mode === "created" ? (
            <ol className="auth-stages">
              {regSteps.map(([t], i) => <li key={t}><span>{i + 1}</span>{t}</li>)}
            </ol>
          ) : (
            <ol className="auth-stages">
              {shipmentStages.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
            </ol>
          )}
        </div>
        <a href="/" className="auth-back">← Back to website</a>
      </section>

      <section className="auth-main">
        {mode === "created" ? (
          <div className="auth-card">
            <h2 className="h4">Check your email to activate your account</h2>
            <p className="body">We sent an activation link to <b>{newEmail}</b>. Click it to activate your account, then sign in.</p>
            <ol className="auth-reg">
              {regSteps.map(([t, d], i) => (
                <li key={t} className={i === 0 ? "done" : i === 1 ? "now" : ""}><span>{i === 0 ? "✓" : i + 1}</span><div><b>{t}</b><small>{d}</small></div></li>
              ))}
            </ol>
            <p className="small">The link is valid for 24 hours. Can&apos;t find it? Check your spam folder.</p>
            {resent && <p className="auth-demo small">A new activation link is on its way to {newEmail}.</p>}
            <button type="button" className="auth-link" style={{ alignSelf: "flex-start" }} onClick={() => setResent(true)}>Resend activation email</button>
            <p className="auth-demo small">Preview only: activation emails are sent once the backend is connected. Use the button below to see the customer portal.</p>
            <button type="button" className="submit" onClick={() => router.push("/portal")}>Continue to portal (preview)</button>
            <p className="small auth-switch"><button type="button" className="auth-link" onClick={() => { setMode("signin"); setResent(false); }}>← Back to sign in</button></p>
          </div>
        ) : mode === "reset" ? (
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
          <p className="body">{signup ? "Sign up in a minute. We will email you a link to activate your account." : "Use the email and password of your customer account."}</p>
          {signup && (
            <ol className="auth-reg compact" aria-label="How registration works">
              {regSteps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><b>{t}</b><small>{d}</small></div></li>)}
            </ol>
          )}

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
