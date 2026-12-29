import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authConfig, currentUser } from "../../lib/auth";
import { authMode } from "../../lib/auth-config";
import { Footer, Header } from "../shell";
import { signIn, register, forgotPassword, resendConfirmation, signOut } from "./actions";
import { AccountSubmit } from "./submit";

export const dynamic = "force-dynamic";
export const metadata = { title: "Workspace — DevOrbit Build", robots: { index: false, follow: false } };
const notices: Record<string, string> = {
  invalid: "Check the fields and try again. New passwords must be at least 10 characters.",
  failed: "We couldn't complete that request. Check your details or try again shortly.",
  unavailable: "Build account services are temporarily unavailable. Please try again later.",
  rate: "Too many attempts. Please wait before trying again.",
  confirm: "Please confirm your email before signing in.",
  "check-email": "If an account can be created for that email, you'll receive a confirmation link. Check your inbox and spam folder.",
  "recovery-email": "If that account exists, check your inbox for a password reset link.",
  expired: "This link is invalid or expired. Request another confirmation or password reset link.",
  "signed-out": "You're signed out of Build.",
  "password-changed": "Your Build password has been updated.",
  "logout-failed": "We couldn't confirm sign-out. Please try again.",
};

export default async function Workspace({ searchParams }: { searchParams: Promise<{ mode?: string; notice?: string }> }) {
  const user = await currentUser();
  const params = await searchParams;
  const mode = authMode(params.mode);
  const message = typeof params.notice === "string" && Object.hasOwn(notices, params.notice) ? notices[params.notice] : null;
  const active = Boolean(authConfig());
  const title = mode === "register" ? "Join Build" : mode === "forgot" ? "Reset your password" : mode === "resend" ? "Resend confirmation" : "Sign in to Build";
  return (
    <>
      <Header signedIn={Boolean(user)} />
      <main className="container workspace">
        <section className="workspace-card">
          <p className="kicker"><span /> Your open-source workspace</p>
          <h1>{user ? `Welcome, ${user.displayName}` : title}</h1>
          {message && <p className="notice" role="status">{message}</p>}
          {user ? (
            <>
              <p>Your Build account is independent of DevOrbit Hiring. Discover community projects, share a repository, or view separate assessment tracks.</p>
              <div className="actions">
                <Link className="button primary" href="/#projects">Explore projects <ArrowRight size={17} aria-hidden /></Link>
                <Link className="button outline" href="/projects/submit">Post a project</Link>
                <Link className="button outline" href="/assignments">Assessment tracks</Link>
                <form action={signOut}><button className="button outline">Sign out of Build</button></form>
              </div>
              <Link className="text-link workspace-back" href="/auth/reset">Change password</Link>
            </>
          ) : (
            <>
              <p>{mode === "register" ? "Create a separate Build account. No Hiring account is required." : mode === "forgot" ? "Enter your Build account email to request a reset link." : mode === "resend" ? "Enter your Build account email to request another confirmation link." : "Use your own Build account to join the developer community."}</p>
              {active ? (
                <form className="account-form" action={mode === "register" ? register : mode === "forgot" ? forgotPassword : mode === "resend" ? resendConfirmation : signIn} key={mode}>
                  {mode === "register" && <label>Display name<input name="name" autoComplete="name" required maxLength={80} /></label>}
                  <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
                  {mode !== "forgot" && mode !== "resend" && <label>Password<input name="password" type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength={mode === "register" ? 10 : 1} maxLength={128} /></label>}
                  {mode === "register" && <small>Use at least 10 characters. Confirm your email to activate your account.</small>}
                  <AccountSubmit>{mode === "register" ? "Create account" : mode === "forgot" ? "Send reset link" : mode === "resend" ? "Send confirmation link" : "Sign in"}</AccountSubmit>
                </form>
              ) : <p className="notice" role="status">Build account services are not configured in this environment. Public projects and listing submissions remain available.</p>}
              <div className="account-links">
                {mode !== "signin" && <Link href="/workspace">Already registered? Sign in</Link>}
                {mode !== "register" && <Link href="/workspace?mode=register">Create an account</Link>}
                {mode === "signin" && <><Link href="/workspace?mode=forgot">Forgot password?</Link><Link href="/workspace?mode=resend">Resend confirmation</Link></>}
              </div>
              <Link className="text-link workspace-back" href="/#projects">Browse projects <ArrowRight size={16} aria-hidden /></Link>
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
