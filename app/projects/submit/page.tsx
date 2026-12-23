import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Footer, Header } from "../../shell";
import { projectSubmissionUrl } from "../../../lib/community";

export const metadata = { title: "Post a project — DevOrbit Build" };

export default function PostProject() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="container inner-page">
        <Link className="text-link" href="/#projects">← Community projects</Link>
        <section className="intro-panel">
          <p className="kicker"><span /> Community submissions</p>
          <h1>Put your open-source project on the map.</h1>
          <p>Invite contributors to a public repository you maintain. We review each listing before publishing it in the directory.</p>
          <div className="actions"><a className="button primary" href={projectSubmissionUrl}><Github size={19} aria-hidden /> Open submission form <ArrowUpRight size={16} aria-hidden /></a></div>
          <p className="form-note">The form opens on GitHub. Sign in to GitHub, complete the public project submission and click Create issue there. Build does not submit anything on your behalf.</p>
        </section>
        <section className="issue-grid" aria-label="Submission requirements">
          <article className="issue"><h2>01 / Prepare</h2><p>A public GitHub repository, an explicit open-source license, project description, stack and contribution instructions.</p></article>
          <article className="issue"><h2>02 / Submit</h2><p>Confirm you are a maintainer or have permission to list it. Only submit public details. Do not post CVs, phone numbers, private keys or applicant data.</p></article>
          <article className="issue"><h2>03 / Review</h2><p>Track the public GitHub issue. Maintainers check the repository and license, then approve suitable listings for the next site update.</p></article>
        </section>
        <aside className="notice-panel"><h2>Prefer to contribute?</h2><p>You do not need to submit a project or sign in to Build to browse the directory.</p><Link className="text-link" href="/#projects">Explore projects <ArrowRight size={16} aria-hidden /></Link></aside>
      </main>
      <Footer />
    </>
  );
}
