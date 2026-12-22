export interface NavItemConfig {
  id: string;
  href: string;
  labelKey: "work" | "about" | "experience" | "contact";
}

export const SITE_CONFIG = {
  email: "nourzetona1994@gmail.com",
  phoneDisplay: "+971 50 518 4410",
  whatsappUrl: "https://wa.me/971505184410",
  linkedinUrl: "https://www.linkedin.com/in/nour-zetona/",
  githubUrl: "https://github.com/nourzetona94",
  cvUrl: "/Nour-Zetona-FullStack-CV.pdf",
  cvFilename: "Nour-Zetona-FullStack-CV.pdf",
  sectionIds: {
    work: "work",
    about: "about",
    experience: "experience",
    contact: "contact",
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
