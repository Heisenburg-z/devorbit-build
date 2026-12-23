import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Code2, GitFork, GraduationCap, Plus } from "lucide-react";
import { Footer, Header } from "./shell";
import Directory from "./directory";
import { approvedProjects } from "../lib/community";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main className="container" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="kicker"><span /> Open-source developer community</p>
            <h1 id="hero-title">Find your people.<br />Build something<br className="desktop-break" /> together.</h1>
            <p className="hero-summary">Discover independent open-source projects, share your own repository and practice engineering with focused assignments.</p>
            <div className="actions">
              <a href="#projects" className="button primary">Explore projects <ArrowDown size={17} aria-hidden /></a>
              <Link href="/projects/submit" className="button outline"><Plus size={18} aria-hidden /> Submit a project</Link>
            </div>
          </div>
          <div className="hero-visual">
            <Image src="/orbit.webp" alt="" fill preload sizes="(max-width: 760px) 92vw, 52vw" />
          </div>
        </section>
        <section className="community-lanes" aria-label="Ways to get involved">
          <article>
            <span className="issue-icon"><GitFork size={21} aria-hidden /></span>
            <div><h2>Explore & contribute</h2><p>Join public projects voluntarily, learn from maintainers and share evidence of your own work.</p><a className="text-link" href="#projects">Browse the directory <ArrowRight size={15} aria-hidden /></a></div>
          </article>
          <article>
            <span className="issue-icon"><Code2 size={21} aria-hidden /></span>
            <div><h2>Share your project</h2><p>Request a reviewed listing to help other developers discover your open-source repository.</p><Link className="text-link" href="/projects/submit">Submit a project <ArrowRight size={15} aria-hidden /></Link></div>
          </article>
          <article>
            <span className="issue-icon"><GraduationCap size={21} aria-hidden /></span>
            <div><h2>Skills assessments</h2><p>For invited DevOrbit Solutions applicants: separate, short, synthetic exercises, not unpaid client work.</p><Link className="text-link" href="/assignments">See assessment tracks <ArrowRight size={15} aria-hidden /></Link></div>
          </article>
        </section>

        <section className="contribute" id="projects" aria-labelledby="directory-title">
          <div className="section-head">
            <div><p className="kicker"><span /> Discover open source</p><h2 id="directory-title">Community projects</h2><p>Reviewed public listings. Each project has its own maintainers and contribution rules.</p></div>
            <Link href="/projects/submit" className="button outline"><Plus size={16} aria-hidden /> Submit a project</Link>
          </div>
          <Directory projects={approvedProjects} />
        </section>
      </main>
      <Footer />
    </>
  );
}
