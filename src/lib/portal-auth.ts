// Customer portal access (M1, frontend only).
// Customers cannot open the portal on their own: they request access, an admin approves
// the account, and only then can they sign in. In M2 this list and the session move to
// the backend (admin panel + real authentication). Until then, these are the approved
// sample accounts used for client demos.
const APPROVED: { email: string; password: string; name: string }[] = [
  { email: "kwame@example.com", password: "demo1234", name: "Kwame Mensah" },
];

const KEY = "scw-portal-session";

export type SignInResult = "ok" | "invalid";

export function signIn(email: string, password: string): SignInResult {
  const acc = APPROVED.find((a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
  if (!acc) return "invalid";
  sessionStorage.setItem(KEY, acc.email);
  return "ok";
}

export const hasSession = () => typeof window !== "undefined" && !!sessionStorage.getItem(KEY);
export const signOut = () => sessionStorage.removeItem(KEY);
