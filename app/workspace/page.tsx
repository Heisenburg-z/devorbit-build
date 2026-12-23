import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authConfig, currentUser } from "../../lib/auth";
import { Footer, Header } from "../shell";

export const dynamic = "force-dynamic";
export const metadata = { title: "Workspace — DevOrbit Build" };

export default async function Workspace({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await currentUser();
  const { error } = await searchParams;
  const active = Boolean(authConfig());
  return (
    <>
      <Header signedIn={Boolean(user)} />
      <main className="container workspace">
        <section className="workspace-card">
          <h1>{user ? `Welcome, ${user.displayName}` : "Sign in to Build"}</h1>
          {user ? (
            <>
              <p>You’re using your existing DevOrbit account. Discover community projects, share a repository, or view the separate assessment tracks.</p>
              <div className="actions">
                <Link className="button primary" href="/#projects">Explore projects <ArrowRight size={17} aria-hidden /></Link>
                <Link className="button outline" href="/projects/submit">Post a project</Link>
                <Link className="button outline" href="/assignments">Assessment tracks</Link>
                <form action="/api/auth/logout" method="post"><button className="button outline">Sign out of Build</button></form>
              </div>
            </>
          ) : (
            <>
              <p>Use the same DevOrbit account you use for your developer or hiring profile.</p>
              {error === "signin" && <p className="notice" role="alert">This sign-in attempt expired or could not be confirmed. Start a new attempt.</p>}
              {active ? (
                <a className="button primary" href="/api/auth/start">Continue to DevOrbit <ArrowRight size={17} aria-hidden /></a>
              ) : (
                <p className="notice" role="status">Shared sign-in will be available when Build is connected to DevOrbit. You can browse projects and submit a listing without Build sign-in.</p>
              )}
              <Link className="text-link workspace-back" href="/#projects">Browse projects <ArrowRight size={16} aria-hidden /></Link>
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
