import Link from "next/link";
import { Footer, Header } from "../shell";

export const metadata = { title: "Skills assessments — DevOrbit Build" };

const tracks = [
  { name: "Frontend", description: "Build a usable UI from fictional data, with loading, empty and error states." },
  { name: "Backend", description: "Implement and test a small API against synthetic records; explain validation choices." },
  { name: "Full-stack", description: "Connect one narrow interface to a test API and demonstrate its complete flow." },
  { name: "AI/ML", description: "Evaluate a small baseline using supplied synthetic data, explain trade-offs and limitations." },
  { name: "DevOps", description: "Make a disposable local service reproducible with automated checks and a short runbook." },
];

export default function Assignments() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main className="container inner-page" id="main">
        <Link className="text-link" href="/">← Community home</Link>
        <section className="intro-panel">
          <p className="kicker"><span /> DevOrbit Solutions · invited applicants</p>
          <h1>Show how you think, not how much free work you can do.</h1>
          <p>Skills assessments are separate from community contributions. Open Civic Directory is an independent practice sandbox using entirely fictional South African public-service records. Choose the track specified in your private invitation.</p>
          <div className="assessment-status"><strong>First assessment · Open Civic Directory</strong><span>One exercise per invited applicant · approximately 90 minutes</span></div>
          <div className="actions assessment-actions"><a className="button primary" href="https://github.com/Heisenburg-z/devorbit-build/tree/main/challenges/open-civic-directory">View challenge repository</a></div>
          <p className="form-note">The challenge repository will be available after the sandbox is published. Wait for your invitation before starting; submissions may be kept private.</p>
        </section>
        <section className="contribute tracks-section" aria-labelledby="track-title">
          <div className="section-head"><div><h2 id="track-title">Assessment tracks</h2><p>Choose one track in line with your invitation. The sandbox README will explain the exact scope and acceptance criteria.</p></div></div>
          <div className="issues">
            {tracks.map((track) => <article className="issue" key={track.name}><h3>{track.name}</h3><p>{track.description}</p></article>)}
          </div>
        </section>
        <aside className="notice-panel">
          <h2>Fair by design</h2>
          <ul><li>One short, comparable task using fictional data in an isolated sandbox. Aim for around 90 minutes; stop at the time limit and explain what remains.</li><li>Clear scope, time expectations, and review criteria before you begin.</li><li>Submit assessment evidence privately as directed in your invitation; avoid public applicant records.</li><li>You own your assessment work. Review focuses on reasoning, correctness, tests, and trade-offs; reviewers will provide feedback.</li><li>This assessment is unpaid practice, not client or production work. Participation does not guarantee employment or a paid assignment.</li></ul>
        </aside>
        <aside className="notice-panel"><h2>Want to learn through open source?</h2><p>Community contributions are voluntary; no contribution to DevOrbit Build is required to apply to Solutions.</p><Link className="text-link" href="/#projects">Browse open-source projects →</Link></aside>
      </main>
      <Footer />
    </>
  );
}
