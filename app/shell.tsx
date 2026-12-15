import Link from "next/link";
import { ArrowUpRight, GitFork, Orbit } from "lucide-react";
import { repositoryUrl } from "../lib/project";

export function Header({ signedIn = false }: { signedIn?: boolean }) {
  const repo = repositoryUrl();
  return (
    <header className="topbar">
      <div className="container top-inner">
        <Link href="/" className="logo"><Orbit size={25} aria-hidden /> <span>DevOrbit<span className="logo-build"> Build</span></span></Link>
        <nav aria-label="Main navigation">
          <Link href="/projects/devorbit-build">Project</Link>
          <Link href="/#contribute">Contribute</Link>
          {repo && <a href={repo}>GitHub <ArrowUpRight size={13} aria-hidden /></a>}
        </nav>
        <Link href="/workspace" className="button nav-action">{signedIn ? "Workspace" : "Sign in"} <ArrowUpRight size={15} aria-hidden /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand"><GitFork size={16} aria-hidden /> Open source from South Africa</div>
        <a href="https://www.devorbit.co.za/">DevOrbit <ArrowUpRight size={14} aria-hidden /></a>
      </div>
    </footer>
  );
}
