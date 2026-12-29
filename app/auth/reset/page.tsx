import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "../../../lib/auth";
import { Header, Footer } from "../../shell";
import { AccountSubmit } from "../../workspace/submit";
import { resetPassword } from "../../workspace/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "New Build password", robots: { index: false, follow: false } };
export default async function Reset({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  if (!await currentUser()) redirect("/workspace?mode=forgot&notice=expired");
  const { notice } = await searchParams;
  return <><Header signedIn /><main className="container workspace"><section className="workspace-card">
    <h1>Set a new password</h1>
    <p>Choose a password of at least 10 characters for your Build account.</p>
    {notice && <p role="alert" className="notice">{notice === "invalid" ? "Passwords must match and be at least 10 characters." : "Password couldn't be updated. Please try again."}</p>}
    <form action={resetPassword} className="account-form">
      <label>New password<input name="password" type="password" autoComplete="new-password" minLength={10} maxLength={128} required /></label>
      <label>Confirm password<input name="confirm" type="password" autoComplete="new-password" minLength={10} maxLength={128} required /></label>
      <AccountSubmit>Update password</AccountSubmit>
    </form>
    <Link className="text-link workspace-back" href="/workspace">Back to workspace</Link>
  </section></main><Footer /></>;
}
