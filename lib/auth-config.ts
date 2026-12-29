// Standalone Build authentication. Never use a service-role key in this app.
export function readAuthConfig(env: Record<string, string | undefined> = process.env) {
  try {
    const url = new URL(env.NEXT_PUBLIC_SUPABASE_URL ?? "");
    const origin = new URL(env.BUILD_ORIGIN ?? "");
    const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
    const safeOrigin = (v: URL) => v.origin === v.href.replace(/\/$/, "") &&
      (v.protocol === "https:" || (v.protocol === "http:" && ["localhost", "127.0.0.1"].includes(v.hostname)));
    if (!key?.startsWith("sb_publishable_") || !safeOrigin(url) || !safeOrigin(origin)) return null;
    return { url: url.origin, key, origin: origin.origin };
  } catch { return null; }
}

export type AuthMode = "signin" | "register" | "forgot" | "resend";
export function authMode(value: unknown): AuthMode {
  return value === "register" || value === "forgot" || value === "resend" ? value : "signin";
}
export function emailFrom(value: FormDataEntryValue | null) {
  const email = typeof value === "string" ? value.trim() : "";
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}
export function passwordFrom(value: FormDataEntryValue | null, creating = false) {
  return typeof value === "string" && value.length >= (creating ? 10 : 1) && value.length <= 128 ? value : null;
}
export function confirmationType(value: unknown) {
  return value === "email" || value === "signup" ? "email" : value === "recovery" ? "recovery" : null;
}
export function confirmationToken(value: unknown) {
  return typeof value === "string" && /^[\w-]{20,512}$/.test(value) ? value : null;
}
export function displayName(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 80) : "developer";
}
