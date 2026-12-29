import Link from "next/link";
import { Footer, Header } from "../../shell";
import { confirmationToken, confirmationType } from "../../../lib/auth-config";
import { AccountSubmit } from "../../workspace/submit";
import { confirmEmail } from "../../workspace/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Confirm your Build account", robots: { index: false, follow: false }, referrer: "no-referrer" as const };
export default async function Confirm({ searchParams }: { searchParams: Promise<{ token_hash?: string; type?: string }> }) {
  const query = await searchParams;
  const token = confirmationToken(query.token_hash);
  const type = confirmationType(query.type);
  return <><Header /><main className="container workspace"><section className="workspace-card">
    <h1>{type === "recovery" ? "Confirm password reset" : "Confirm your email"}</h1>
    {token && type ? <><p>Continue to complete this request. If you did not request it, close this page.</p><form action={confirmEmail} className="account-form"><input type="hidden" name="token_hash" value={token} /><input type="hidden" name="type" value={type} /><AccountSubmit>Continue securely</AccountSubmit></form></> : <p role="alert">This link is invalid. Request a new link from the sign-in page.</p>}
    <Link className="text-link workspace-back" href="/workspace">Back to Build sign-in</Link>
  </section></main><Footer /></>;
}
