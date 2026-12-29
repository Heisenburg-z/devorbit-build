import test from "node:test";
import assert from "node:assert/strict";
import { approvedProjects, categories, filterProjects, normalizeRepository, projectSubmissionUrl } from "../lib/community.ts";

test("project listings link only to public GitHub repository-shaped URLs", () => {
  assert.equal(normalizeRepository(" https://github.com/example/project/ "), "https://github.com/example/project");
  for (const value of ["http://github.com/example/project", "https://github.com.example.org/example/project", "https://evil@github.com/example/project", "https://github.com/example", "https://github.com/example/project/issues", "https://github.com/example/project?fake=1", "javascript:alert(1)"]) {
    assert.equal(normalizeRepository(value), null, value);
  }
});

test("directory search and track filters combine", () => {
  const fixture = [{ name: "Example", repository: "https://github.com/example/project", description: "Fictional sample", category: "Full-stack", stack: "TypeScript", license: "MIT", maintainer: "example" }];
  assert.equal(filterProjects(fixture, "typescript", "Full-stack").length, 1);
  assert.equal(filterProjects(fixture, "TYPESCRIPT", "Backend").length, 0);
  assert.equal(filterProjects(fixture, "missing-name", "").length, 0);
  assert.equal(filterProjects(approvedProjects, "", "").length, approvedProjects.length);
});

test("approved directory validates entries and keeps Build optional", () => {
  const repositories = approvedProjects.map((project) => normalizeRepository(project.repository));
  assert.ok(repositories.every(Boolean));
  assert.equal(new Set(repositories).size, repositories.length);
  for (const project of approvedProjects) {
    assert.ok(categories.includes(project.category));
    assert.ok(project.license && project.maintainer);
  }
  assert.equal(approvedProjects.find((p) => p.name === "DevOrbit Build")?.infrastructure, true);
});

test("submission goes to the specific public GitHub issue template, not an automatic publication", () => {
  const url = new URL(projectSubmissionUrl);
  assert.equal(url.origin, "https://github.com");
  assert.equal(url.pathname, "/Heisenburg-z/devorbit-build/issues/new");
  assert.equal(url.searchParams.get("template"), "project-listing.yml");
});

test("OrbitChess is discoverable as a separate community project", () => {
  const results = filterProjects(approvedProjects, "OrbitChess", "Full-stack");
  assert.equal(results.length, 1);
  assert.equal(results[0].repository, "https://github.com/Heisenburg-z/OrbitChess");
  assert.equal(results[0].license, "MIT");
  assert.notEqual(results[0].infrastructure, true);
  assert.match(results[0].description, /Early development/);
  assert.ok(filterProjects(approvedProjects, "WebRTC", "").includes(results[0]));
});
