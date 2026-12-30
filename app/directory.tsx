"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Github, Search } from "lucide-react";
import { categories, filterProjects, normalizeProjectWebsite, normalizeRepository, type CommunityProject } from "../lib/community";

export default function Directory({ projects }: { projects: CommunityProject[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const displayed = filterProjects(projects, query, category);
  return (
    <div>
      <div className="directory-filters">
        <div className="directory-control"><label htmlFor="project-search">Search projects</label><div className="search-box"><Search size={18} aria-hidden /><input id="project-search" type="search" placeholder="Name, stack, or maintainer" value={query} onChange={(event) => setQuery(event.target.value)} /></div></div>
        <div className="directory-control"><label htmlFor="project-category">Track</label><select id="project-category" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All tracks</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
      </div>
      <p className="directory-count" role="status">{displayed.length} {displayed.length === 1 ? "project" : "projects"} found</p>
      {displayed.length ? (
        <div className="issues">
          {displayed.map((project) => {
            const repository = normalizeRepository(project.repository);
            const website = normalizeProjectWebsite(project.website);
            if (!repository) return null;
            return (
              <article key={repository} className="issue directory-card">
                <div className="issue-top"><span className="issue-icon"><Github size={21} aria-hidden /></span><span>{project.infrastructure ? "Community infrastructure" : "Community project"}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="directory-tags"><span>{project.category}</span><span>{project.license}</span></div>
                <p className="project-stack">{project.stack}<br />Maintainer: @{project.maintainer}</p>
                <div className="directory-links">
                  {website && <a className="text-link" href={website} aria-label={`Visit ${project.name} website`}>Visit website <ArrowUpRight size={15} aria-hidden /></a>}
                  {project.infrastructure ? <Link className="text-link" href="/projects/devorbit-build">Project details <ArrowUpRight size={15} aria-hidden /></Link> : <a className="text-link" href={repository}>View repository <ArrowUpRight size={15} aria-hidden /></a>}
                  <a className="text-link" href={repository + "/issues"}>Issues <ArrowUpRight size={15} aria-hidden /></a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-directory">
          <h3>{projects.length ? "No matching projects" : "No approved projects yet"}</h3>
          <p>{projects.length ? "Try another search or track." : "Be the first to propose an open-source project."}</p>
          {projects.length > 0 && <button className="button outline" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button>}
          <Link className="text-link" href="/projects/submit">Submit a project <ArrowUpRight size={15} aria-hidden /></Link>
        </div>
      )}
    </div>
  );
}
