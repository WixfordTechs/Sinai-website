// Customer portal accounts (frontend only).
// Registration flow shown to customers: create account → confirm email (activation link) → sign in.
// Until the backend sends activation emails, a new account can open the portal straight away (preview).
// In M2 the accounts and the session move to the backend (real authentication).
// Until then, accounts created here are kept in this browser only; one demo account is built in.
type Account = { email: string; password: string; name: string };
const DEMO: Account[] = [
  { email: "customer@gmail.com", password: "1qazxsw2", name: "Kwame Mensah" },
];

const KEY = "scw-portal-session";

const ACCOUNTS = "scw-portal-accounts";
const saved = (): Account[] => {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS) || "[]"); } catch { return []; }
};
const all = () => [...DEMO, ...saved()];

export type SignUpResult = "ok" | "exists";

export function signUp(name: string, email: string, password: string): SignUpResult {
  const e = email.trim().toLowerCase();
  if (all().some((a) => a.email.toLowerCase() === e)) return "exists";
  localStorage.setItem(ACCOUNTS, JSON.stringify([...saved(), { email: e, password, name: name.trim() }]));
  sessionStorage.setItem(KEY, e);
  return "ok";
}

export type SignInResult = "ok" | "invalid";

export function signIn(email: string, password: string): SignInResult {
  const acc = all().find((a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
  if (!acc) return "invalid";
  sessionStorage.setItem(KEY, acc.email);
  return "ok";
}

export const hasSession = () => typeof window !== "undefined" && !!sessionStorage.getItem(KEY);
export const signOut = () => sessionStorage.removeItem(KEY);
