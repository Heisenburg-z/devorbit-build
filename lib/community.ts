export const categories = ["Frontend", "Backend", "Full-stack", "AI/ML", "DevOps", "Documentation", "Other"] as const;
export type Category = (typeof categories)[number];

export type CommunityProject = {
  name: string;
  repository: string;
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
    description: "A community fork of Chessroulette developing chess-first live video matches. Early development: help with local setup, responsive design, matchmaking and safe media controls.",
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

export function filterProjects(projects: CommunityProject[], query: string, category: string): CommunityProject[] {
  const needle = query.trim().toLowerCase();
  return projects.filter((project) =>
    (!category || project.category === category) &&
    [project.name, project.description, project.stack, project.maintainer, project.license].join(" ").toLowerCase().includes(needle)
  );
}

export const projectSubmissionUrl = "https://github.com/Heisenburg-z/devorbit-build/issues/new?template=project-listing.yml";
