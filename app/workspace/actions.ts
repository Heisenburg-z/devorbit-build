"use server";
import { redirect } from "next/navigation";
import { authClient, authConfig } from "../../lib/auth";
import { emailFrom, passwordFrom, confirmationType, confirmationToken } from "../../lib/auth-config";

function workspace(mode: string, notice: string): never {
  redirect(`/workspace?mode=${mode}&notice=${notice}`);
}
function statusFor(error: { status?: number; code?: string } | null) {
  return error?.status === 429 ? "rate" : "failed";
}

export async function signIn(form: FormData) {
  const email = emailFrom(form.get("email"));
  const password = passwordFrom(form.get("password"));
  if (!email || !password) workspace("signin", "invalid");
  const client = await authClient();
  if (!client) workspace("signin", "unavailable");
  let result;
  try { result = await client.auth.signInWithPassword({ email, password }); }
  catch { workspace("signin", "unavailable"); }
  if (result.error || !result.data.session) workspace("signin", result.error?.code === "email_not_confirmed" ? "confirm" : statusFor(result.error));
  redirect("/workspace");
}

export async function register(form: FormData) {
  const email = emailFrom(form.get("email"));
  const password = passwordFrom(form.get("password"), true);
  const name = typeof form.get("name") === "string" ? String(form.get("name")).trim() : "";
  if (!email || !password || !name || name.length > 80) workspace("register", "invalid");
  const client = await authClient();
  const config = authConfig();
  if (!client || !config) workspace("register", "unavailable");
  let result;
  try { result = await client.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: `${config.origin}/auth/confirm` } }); }
  catch { workspace("register", "unavailable"); }
  if (result.error) workspace("register", statusFor(result.error));
  // Confirm-email should be enabled at the provider; do not expose whether an account exists.
  if (result.data.session) redirect("/workspace");
  workspace("signin", "check-email");
}

export async function forgotPassword(form: FormData) {
  const email = emailFrom(form.get("email"));
  if (!email) workspace("forgot", "invalid");
  const client = await authClient();
  const config = authConfig();
  if (!client || !config) workspace("forgot", "unavailable");
  let result;
  try { result = await client.auth.resetPasswordForEmail(email, { redirectTo: `${config.origin}/auth/confirm` }); }
  catch { workspace("forgot", "unavailable"); }
  if (result.error) workspace("forgot", statusFor(result.error));
  workspace("signin", "recovery-email");
}

export async function resendConfirmation(form: FormData) {
  const email = emailFrom(form.get("email"));
  if (!email) workspace("resend", "invalid");
  const client = await authClient();
  const config = authConfig();
  if (!client || !config) workspace("resend", "unavailable");
  let result;
  try { result = await client.auth.resend({ type: "signup", email, options: { emailRedirectTo: `${config.origin}/auth/confirm` } }); }
  catch { workspace("resend", "unavailable"); }
  if (result.error?.status === 429) workspace("resend", "rate");
  workspace("signin", "check-email");
}

export async function confirmEmail(form: FormData) {
  const token_hash = confirmationToken(form.get("token_hash"));
  const type = confirmationType(form.get("type"));
  if (!token_hash || !type) workspace("signin", "expired");
  const client = await authClient();
  if (!client) workspace("signin", "unavailable");
  let result;
  try { result = await client.auth.verifyOtp({ token_hash, type }); }
  catch { workspace("signin", "unavailable"); }
  if (result.error || !result.data.session) workspace("signin", "expired");
  redirect(type === "recovery" ? "/auth/reset" : "/workspace");
}

export async function resetPassword(form: FormData) {
  const password = passwordFrom(form.get("password"), true);
  if (!password || password !== form.get("confirm")) redirect("/auth/reset?notice=invalid");
  const client = await authClient();
  if (!client) workspace("signin", "unavailable");
  try {
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) workspace("signin", "expired");
  } catch { workspace("signin", "expired"); }
  let result;
  try { result = await client.auth.updateUser({ password }); }
  catch { redirect("/auth/reset?notice=failed"); }
  if (result.error) redirect("/auth/reset?notice=failed");
  redirect("/workspace?notice=password-changed");
}

export async function signOut() {
  const client = await authClient();
  if (!client) workspace("signin", "unavailable");
  let result;
  try { result = await client.auth.signOut({ scope: "local" }); }
  catch { redirect("/workspace?notice=logout-failed"); }
  if (result.error) redirect("/workspace?notice=logout-failed");
  workspace("signin", "signed-out");
}
