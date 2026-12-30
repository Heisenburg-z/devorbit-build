export const categories = ["Frontend", "Backend", "Full-stack", "AI/ML", "DevOps", "Documentation", "Other"] as const;
export type Category = (typeof categories)[number];

export type CommunityProject = {
  name: string;
  repository: string;
  website?: string;
  description: string;
  category: Category;
  stack: string;
  license: string;
  maintainer: string;
  infrastructure?: boolean;
};

// Only entries checked by maintainers are committed here. Public issue
// proposals are never rendered directly into the directory.
export const approvedProjects: CommunityProject[] = [
  {
    name: "DevOrbit Build",
    repository: "https://github.com/Heisenburg-z/devorbit-build",
    description: "The open-source infrastructure for this directory. Contributions are optional and unrelated to recruitment assessments.",
    category: "Full-stack",
    stack: "Next.js · TypeScript",
    license: "MIT",
    maintainer: "Heisenburg-z",
    infrastructure: true,
  },
  {
    name: "OrbitChess",
    repository: "https://github.com/Heisenburg-z/OrbitChess",
    website: "https://chess.devorbit.co.za/",
    description: "An open-source chess community building live, face-to-face matches with video. Early development: explore the hosted preview and help improve matchmaking, mobile play and safe media controls. Multiplayer is currently private testing.",
    category: "Full-stack",
    stack: "React · Next.js · TypeScript · WebRTC · Movex",
    license: "MIT",
    maintainer: "Heisenburg-z",
  },
];

export function normalizeRepository(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.origin !== "https://github.com" || url.username || url.password || url.search || url.hash ||
        !/^\/[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+\/?$/.test(url.pathname)) return null;
    const [, owner, repo] = url.pathname.replace(/\/$/, "").split("/");
    if (repo === "." || repo === ".." || repo.endsWith(".git")) return null;
    return "https://github.com/" + owner + "/" + repo;
  } catch {
    return null;
  }
}

// A website is optional and must be explicitly reviewed by maintainers. Never
// publish private test addresses or credentials on a project card.
export function normalizeProjectWebsite(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.port || url.username || url.password || url.search || url.hash ||
        !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname) ||
        /(?:^|\.)(?:localhost|local|internal|ts\.net)$/i.test(url.hostname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function filterProjects(projects: CommunityProject[], query: string, category: string): CommunityProject[] {
  const needle = query.trim().toLowerCase();
  return projects.filter((project) =>
    (!category || project.category === category) &&
    [project.name, project.description, project.stack, project.maintainer, project.license, project.website ?? ""].join(" ").toLowerCase().includes(needle)
  );
}

export const projectSubmissionUrl = "https://github.com/Heisenburg-z/devorbit-build/issues/new?template=project-listing.yml";
