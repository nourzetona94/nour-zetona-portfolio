import { describe, expect, it } from "vitest";
import {
  PROJECT_SLUGS,
  getAdjacentProjects,
  getProjectBySlug,
  getProjects,
  isValidProjectSlug,
} from "@/content/projects";

describe("projects content helpers", () => {
  it("validates project slugs strictly", () => {
    for (const slug of PROJECT_SLUGS) {
      expect(isValidProjectSlug(slug)).toBe(true);
    }

    expect(isValidProjectSlug("")).toBe(false);
    expect(isValidProjectSlug("unknown-project")).toBe(false);
  });

  it("returns localized project lists in canonical slug order", () => {
    for (const locale of ["en", "ar"] as const) {
      const projects = getProjects(locale);
      expect(projects.map((project) => project.slug)).toEqual([...PROJECT_SLUGS]);

      for (const project of projects) {
        expect(project.summary.trim().length).toBeGreaterThan(0);
        expect(project.overview.trim().length).toBeGreaterThan(0);
        expect(project.publicUrl).toMatch(/^https:\/\//);
        expect(project.bullets).toHaveLength(3);
        for (const bullet of project.bullets) {
          expect(bullet.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("resolves individual projects by slug across locales and returns null for invalid slugs", () => {
    const enMeno = getProjectBySlug("en", "meno");
    const arMeno = getProjectBySlug("ar", "meno");

    expect(enMeno?.title).toBe("Meno");
    expect(arMeno?.title).toBe("Meno");
    expect(enMeno?.summary).not.toBe(arMeno?.summary);

    expect(getProjectBySlug("en", "not-a-slug")).toBeNull();
    expect(getProjectBySlug("ar", "not-a-slug")).toBeNull();
  });

  it("returns adjacent projects with proper boundary handling in both locales", () => {
    for (const locale of ["en", "ar"] as const) {
      const first = getAdjacentProjects(locale, "meno");
      expect(first.previous).toBeNull();
      expect(first.next?.slug).toBe("qrhub");

      const middle = getAdjacentProjects(locale, "igop");
      expect(middle.previous?.slug).toBe("qrhub");
      expect(middle.next?.slug).toBe("fahhad-group");

      const last = getAdjacentProjects(locale, "head2toes");
      expect(last.previous?.slug).toBe("fahhad-group");
      expect(last.next).toBeNull();
    }
  });
});
