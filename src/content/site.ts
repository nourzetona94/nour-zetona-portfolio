export interface NavItemConfig {
  id: string;
  href: string;
  labelKey: "work" | "about" | "experience" | "contact";
}

export const SITE_CONFIG = {
  email: "nourzetona1994@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/nour-zetona/",
  githubUrl: "https://github.com/nourzetona94",
  sectionIds: {
    work: "work",
    about: "about",
    experience: "experience",
    contact: "contact",
    guestbook: "guestbook",
  },
  navItems: [
    { id: "work", href: "#work", labelKey: "work" },
    { id: "about", href: "#about", labelKey: "about" },
    { id: "experience", href: "#experience", labelKey: "experience" },
    { id: "contact", href: "#contact", labelKey: "contact" },
  ] satisfies NavItemConfig[],
} as const;

export const PORTFOLIO_REPO_URL =
  "https://github.com/nourzetona94/nour-zetona-portfolio";
