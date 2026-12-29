export function repositoryUrl() {
  try {
    const url = new URL(process.env.PROJECT_REPOSITORY_URL ?? "https://github.com/Heisenburg-z/devorbit-build");
    return url.origin === "https://github.com" && /^\/[\w.-]+\/[\w.-]+\/?$/.test(url.pathname)
      ? `https://github.com${url.pathname.replace(/\/$/, "")}`
      : null;
  } catch {
    return null;
  }
}

export const opportunities = [
  {
    title: "Improve the local setup guide", description: "Make the first run easier for a new contributor. Walk through a clean setup and fill in any missing steps.",
    category: "Documentation", icon: "docs",
    done: "A new contributor can clone the repository and run the project by following the README.",
  },
  {
    title: "Improve keyboard navigation", description: "Make it easier to move around the project page and find contribution details using a keyboard.",
    category: "Accessibility", icon: "accessibility",
    done: "Every interactive element is reachable, the tab order follows the page, and keyboard focus is visible.",
  },
  {
    title: "Document Build sign-in failures", description: "Help contributors understand what to check when a Build sign-in or email link expires.",
    category: "Testing", icon: "testing",
    done: "Document the expected result and verified recovery steps for expired email links, invalid sign-in attempts and unavailable authentication.",
  },
] as const;
