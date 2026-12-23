import Image from "next/image";
import { Accessibility, ArrowDown, ArrowRight, ArrowUpRight, BookOpen, FlaskConical, Github } from "lucide-react";
import { opportunities, repositoryUrl } from "../lib/project";
import { Footer, Header } from "./shell";

const icons = { docs: BookOpen, accessibility: Accessibility, testing: FlaskConical };

export default function ProjectPage() {
  const repo = repositoryUrl();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main className="container" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="kicker"><span /> Community infrastructure · optional contribution</p>
            <h1 id="hero-title">Build in public.<br />Show what<br className="desktop-break" /> you shipped.</h1>
            <p className="hero-summary">Learn how this platform is built and explore voluntary contributions. Work on Build is entirely optional and is not a DevOrbit Solutions recruitment assessment.</p>
            <div className="actions">
              <a href="#contribute" className="button primary">Explore starter issues <ArrowDown size={17} aria-hidden /></a>
              {repo && <a href={repo} className="button outline"><Github size={18} aria-hidden /> View source</a>}
            </div>
          </div>
          <div className="hero-visual">
            <Image src="/orbit.webp" alt="" fill preload sizes="(max-width: 760px) 92vw, 52vw" />
          </div>
        </section>

        <section className="project-strip" aria-label="Project details">
          <div><p>Project</p><a href="/projects/devorbit-build">DevOrbit Build</a></div>
          <div><p>Stack</p><span>Next.js · TypeScript</span></div>
          <div><p>Contribution model</p><span>Volunteer open source</span></div>
          <div><p>License</p><span>MIT</span></div>
        </section>

        <section className="contribute" id="contribute" aria-labelledby="contribute-title">
          <div className="section-head">
            <div>
              <h2 id="contribute-title">Find your first issue</h2>
              <p>{repo ? "These optional volunteer tasks maintain the community platform. For recruitment assessments, visit the separate assessment page." : "Preview the first tasks planned for this project."}</p>
            </div>
            {repo && <a className="text-link" href={`${repo}/issues`}>View GitHub issues <ArrowUpRight size={17} aria-hidden /></a>}
          </div>
          <div className="issues">
            {opportunities.map((issue) => {
              const Icon = icons[issue.icon];
              const issueUrl = repo && `${repo}/issues?q=${encodeURIComponent(`is:issue "${issue.title}" in:title`)}`;
              return (
                <article key={issue.title} className="issue">
                  <div className="issue-top"><span className="issue-icon"><Icon size={20} aria-hidden /></span><span>{issue.category}</span></div>
                  <h3>{issue.title}</h3>
                  <p>{issue.description}</p>
                  <details>
                    <summary>What counts as done <ArrowRight size={16} aria-hidden /></summary>
                    <p>{issue.done}</p>
                    {issueUrl && <a href={issueUrl}>Find the issue on GitHub <ArrowUpRight size={13} aria-hidden /></a>}
                  </details>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
