import type { Locale } from "@/lib/i18n";

export const PROJECTS_SECTION_ID = "work";

export const PROJECT_SLUGS = [
  "meno",
  "qrhub",
  "igop",
  "fahhad-group",
  "head2toes",
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

export interface ProjectItem {
  slug: ProjectSlug;
  number: string;
  title: string;
  category: string;
  year: string;
  roleAttribution: string;
  agencyName?: string;
  agencyUrl?: string;
  summary: string;
  overview: string;
  bullets: readonly [string, string, string];
  stack: readonly string[];
  publicUrl: string;
  publicLabel: string;
  screenshotSrc: string | null;
  screenshotAlt: string;
}

export interface ProjectsUiCopy {
  section: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    countLabel: string;
    viewDetailsCta: string;
    liveSiteCta: string;
    inspectPillLabel: string;
    fallbackCaption: string;
  };
  detail: {
    closeDrawerAriaLabel: string;
    highlightsTitle: string;
    stackTitle: string;
    visitLiveSiteCta: string;
    previousProject: string;
    nextProject: string;
    drawerNavAriaLabel: string;
  };
}

const PROJECTS_BY_LOCALE: Record<Locale, ProjectItem[]> = {
  en: [
    {
      slug: "meno",
      number: "01",
      title: "Meno",
      category: "Multi-Tenant SaaS",
      year: "2024 – Present",
      roleAttribution: "Frontend Developer · Built at Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "Built the full frontend across the main website, merchant dashboard UI, and multi-tenant restaurant storefront renderer.",
      overview:
        "Engineered the complete frontend for Meno with Next.js App Router—powering the public product site, merchant dashboard interfaces, and dynamic multi-tenant storefronts.",
      bullets: [
        "Built the full frontend across the main website, merchant dashboard UI, and multi-tenant business/restaurant storefront renderer.",
        "Partnered closely with backend engineering to integrate REST APIs, dynamic storefront data, and responsive interactive flows.",
        "Delivered native English LTR and Arabic RTL layout parity alongside ISR caching for fast mobile performance.",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "ISR",
        "Arabic/RTL",
      ],
      publicUrl: "https://getmeno.io",
      publicLabel: "getmeno.io",
      screenshotSrc: "/images/projects/meno.webp",
      screenshotAlt: "Meno public homepage preview",
    },
    {
      slug: "qrhub",
      number: "02",
      title: "QRHUB",
      category: "Dynamic QR SaaS",
      year: "2024 – Present",
      roleAttribution: "Frontend Developer · Built at Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "Built the main SaaS website from the ground up, redesigned the full dashboard UI, and expanded the dynamic QR editor and render widgets.",
      overview:
        "Engineered the flagship public website for QRHUB and led a full UI redesign across the dashboard and dynamic QR widgets—while building new editor widgets to expand product capabilities.",
      bullets: [
        "Built the public SaaS website from the ground up using Next.js App Router, TypeScript, and Tailwind CSS.",
        "Redesigned the entire dashboard interface and modernized existing dynamic QR render widgets across multiple iterations.",
        "Developed new customizable editor widgets inside the dashboard and partnered with backend engineering on API-driven flows.",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
      ],
      publicUrl: "https://qrhub.io",
      publicLabel: "qrhub.io",
      screenshotSrc: "/images/projects/qrhub.webp",
      screenshotAlt: "QRHUB public homepage preview",
    },
    {
      slug: "igop",
      number: "03",
      title: "IGOP",
      category: "Brand Storytelling",
      year: "2024 – Present",
      roleAttribution: "Frontend Developer · Built at Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "Engineered custom GSAP ScrollTrigger storytelling animations on WordPress and Elementor Pro for a flagship UAE fragrance manufacturer.",
      overview:
        "Crafted scroll-driven brand storytelling and interactive product reveals on top of WordPress and Elementor Pro for a leading UAE fragrance and oils manufacturer.",
      bullets: [
        "Engineered custom GSAP ScrollTrigger storytelling animations layered cleanly onto WordPress + Elementor Pro.",
        "Created smooth scroll-driven animations and interactive sections showcasing the brand's products and heritage.",
        "Implemented scroll-triggered counters and paced editorial transitions tuned for desktop and mobile viewports.",
      ],
      stack: ["WordPress", "Elementor Pro", "Custom GSAP ScrollTrigger"],
      publicUrl: "https://igop.ae",
      publicLabel: "igop.ae",
      screenshotSrc: "/images/projects/igop.webp",
      screenshotAlt: "IGOP public homepage preview",
    },
    {
      slug: "fahhad-group",
      number: "04",
      title: "Fahhad Group",
      category: "Luxury Holding Group",
      year: "2024 – Present",
      roleAttribution: "Frontend Developer · Built at Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "Built smooth GSAP scroll animations and interactive brand transitions on WordPress + Elementor Pro for a UAE luxury holding group.",
      overview:
        "Delivered refined corporate storytelling and smooth GSAP scroll animations on WordPress and Elementor Pro for a diversified UAE luxury holding group.",
      bullets: [
        "Built smooth GSAP scroll animations on top of WordPress + Elementor Pro to elevate editorial pacing.",
        "Created interactive brand transitions presenting portfolio subsidiaries with clear visual hierarchy.",
        "Structured lightweight, decoupled animation scripts to preserve responsive layout stability.",
      ],
      stack: ["WordPress", "Elementor Pro", "Custom GSAP ScrollTrigger"],
      publicUrl: "https://fahhadgroup.com",
      publicLabel: "fahhadgroup.com",
      screenshotSrc: "/images/projects/fahhad.webp",
      screenshotAlt: "Fahhad Group public homepage preview",
    },
    {
      slug: "head2toes",
      number: "05",
      title: "Head2toes.ae",
      category: "UAE E-Commerce",
      year: "2020 – Present",
      roleAttribution: "Website Administrator",
      summary:
        "6+ years operating and maintaining a live UAE beauty & cosmetics storefront with 4,000+ branded products.",
      overview:
        "Long-term technical ownership of a live UAE beauty and cosmetics e-commerce storefront—maintaining catalog clarity, mobile responsiveness, and reliable checkout conversion.",
      bullets: [
        "6+ years operating and maintaining a live UAE beauty & cosmetics storefront with 4,000+ branded products.",
        "Ensured ongoing catalog stability, brand taxonomy hygiene, and media asset performance optimization.",
        "Guarded mobile browsing UX and checkout conversion reliability across high-SKU product collections.",
      ],
      stack: [
        "E-Commerce Operations",
        "Performance Optimization",
        "Catalog UX",
      ],
      publicUrl: "https://head2toes.ae",
      publicLabel: "head2toes.ae",
      screenshotSrc: "/images/projects/head2toes.webp",
      screenshotAlt: "Head2toes.ae public storefront homepage preview",
    },
  ],
  ar: [
    {
      slug: "meno",
      number: "01",
      title: "Meno",
      category: "منصة قوائم رقمية (SaaS)",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · ضمن فريق Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "بناء الواجهة الأمامية بالكامل للموقع الرئيسي، ولوحة تحكم التجار، وصفحات قوائم المطاعم والمتاجر.",
      overview:
        "طوّرت الواجهة الأمامية لمنصة Meno بالكامل باستخدام Next.js App Router، وتشمل الموقع التعريفي، ولوحة تحكم التجار، ومحرك عرض صفحات المطاعم والمتاجر.",
      bullets: [
        "بناء الواجهة الأمامية بالكامل للموقع الرئيسي ولوحة تحكم التجار وصفحات عرض القوائم لكل مطعم ومتجر.",
        "التعاون المباشر مع فريق الباك-إند لربط واجهات REST APIs وعرض بيانات القوائم والطلبات بسلاسة.",
        "دعم كامل للغتين العربية (RTL) والإنجليزية مع تحسين سرعة التصفح على الجوال عبر ISR.",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "ISR",
        "العربية / RTL",
      ],
      publicUrl: "https://getmeno.io",
      publicLabel: "getmeno.io",
      screenshotSrc: "/images/projects/meno.webp",
      screenshotAlt: "معاينة الصفحة الرئيسية لمنصة Meno",
    },
    {
      slug: "qrhub",
      number: "02",
      title: "QRHUB",
      category: "منصة QR ديناميكية",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · ضمن فريق Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "بناء الموقع الرئيسي من الصفر، وإعادة تصميم لوحة التحكم بالكامل، وتطوير ودجات محرر وعرض QR.",
      overview:
        "بنيت الموقع الرئيسي لمنصة QRHUB من الصفر، وأعدت تصميم واجهة لوحة التحكم وودجات عرض رموز QR، إلى جانب تطوير ودجات تحرير جديدة لتوسيع إمكانيات المنصة.",
      bullets: [
        "بناء الموقع الرئيسي لمنصة QRHUB من الصفر باستخدام Next.js App Router وTypeScript وTailwind CSS.",
        "إعادة تصميم واجهة لوحة التحكم بالكامل وتحديث ودجات عرض رموز QR الديناميكية عبر عدة مراحل.",
        "تطوير ودجات تحرير جديدة قابلة للتخصيص داخل لوحة التحكم وربطها مباشرة بواجهات البرمجة.",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
      ],
      publicUrl: "https://qrhub.io",
      publicLabel: "qrhub.io",
      screenshotSrc: "/images/projects/qrhub.webp",
      screenshotAlt: "معاينة الصفحة الرئيسية لمنصة QRHUB",
    },
    {
      slug: "igop",
      number: "03",
      title: "IGOP",
      category: "موقع علامة تجارية",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · ضمن فريق Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "تطوير حركات تفاعلية سلسة عند التمرير باستخدام GSAP على WordPress وElementor Pro لشركة عطور رائدة في الإمارات.",
      overview:
        "تطوير تجربة تصفح تفاعلية وحركات مخصصة عبر GSAP فوق WordPress وElementor Pro لصالح شركة إماراتية رائدة في صناعة العطور والزيوت.",
      bullets: [
        "إضافة حركات مخصصة عبر GSAP ScrollTrigger فوق WordPress وElementor Pro.",
        "تصميم انتقالات سلسة وأقسام تفاعلية تبرز منتجات الشركة وتاريخها بشكل بصري أنيق.",
        "تنفيذ عدادات متحركة وتجربة متناسقة على كل من سطح المكتب والجوال.",
      ],
      stack: ["WordPress", "Elementor Pro", "Custom GSAP ScrollTrigger"],
      publicUrl: "https://igop.ae",
      publicLabel: "igop.ae",
      screenshotSrc: "/images/projects/igop.webp",
      screenshotAlt: "معاينة الصفحة الرئيسية لموقع IGOP",
    },
    {
      slug: "fahhad-group",
      number: "04",
      title: "Fahhad Group",
      category: "مجموعة شركات فاخرة",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · ضمن فريق Effective",
      agencyName: "Effective",
      agencyUrl: "https://effective.ae",
      summary:
        "بناء حركات تمرير سلسة بـ GSAP وانتقالات أنيقة لاستعراض الشركات التابعة فوق WordPress وElementor Pro.",
      overview:
        "تقديم موقع تعريفي أنيق وحركات تمرير سلسة بـ GSAP على WordPress وElementor Pro لمجموعة أعمال إماراتية متعددة القطاعات.",
      bullets: [
        "بناء حركات تمرير سلسة بـ GSAP فوق WordPress وElementor Pro تمنح الصفحات حضوراً بصرياً راقياً.",
        "تصميم انتقالات تفاعلية لعرض العلامات التجارية والشركات التابعة بوضوح وأناقة.",
        "كتابة شيفرات حركة خفيفة ومعزولة تحافظ على سرعة الموقع واستقرار التصميم.",
      ],
      stack: ["WordPress", "Elementor Pro", "Custom GSAP ScrollTrigger"],
      publicUrl: "https://fahhadgroup.com",
      publicLabel: "fahhadgroup.com",
      screenshotSrc: "/images/projects/fahhad.webp",
      screenshotAlt: "معاينة الصفحة الرئيسية لمجموعة فهاد",
    },
    {
      slug: "head2toes",
      number: "05",
      title: "Head2toes.ae",
      category: "تجارة إلكترونية",
      year: "2020 – الآن",
      roleAttribution: "مدير الموقع الإلكتروني",
      summary:
        "أكثر من 6 سنوات في إدارة وتشغيل متجر تجميل إماراتي يضم أكثر من 4,000 منتج من علامات عالمية.",
      overview:
        "إدارة تقنية وتشغيلية مستمرة لمتجر تجارة إلكترونية في الإمارات لمنتجات التجميل والعناية، مع التركيز على سرعة التصفح وسلاسة تجربة الشراء.",
      bullets: [
        "أكثر من 6 سنوات في إدارة وتشغيل متجر تجميل إماراتي يضم أكثر من 4,000 منتج أصلي.",
        "تنظيم الكتالوج وتصنيف العلامات التجارية وتحسين سرعة تحميل الصور والأقسام.",
        "الحفاظ على سلاسة التصفح على الجوال واستقرار تجربة الطلب والدفع.",
      ],
      stack: [
        "تشغيل التجارة الإلكترونية",
        "تحسين الأداء",
        "تجربة الكتالوج",
      ],
      publicUrl: "https://head2toes.ae",
      publicLabel: "head2toes.ae",
      screenshotSrc: "/images/projects/head2toes.webp",
      screenshotAlt: "معاينة الواجهة الرئيسية لمتجر Head2toes.ae",
    },
  ],
};

const PROJECTS_UI_COPY: Record<Locale, ProjectsUiCopy> = {
  en: {
    section: {
      id: PROJECTS_SECTION_ID,
      eyebrow: "Selected Work",
      title: "Production Interfaces & Shipped Platforms",
      description:
        "Bilingual Next.js SaaS platforms, custom GSAP ScrollTrigger brand showcases, and long-term UAE e-commerce operations.",
      countLabel: "05",
      viewDetailsCta: "View Details",
      liveSiteCta: "Live Site",
      inspectPillLabel: "Inspect",
      fallbackCaption: "Public Website Preview",
    },
    detail: {
      closeDrawerAriaLabel: "Close project drawer",
      highlightsTitle: "Engineering Highlights",
      stackTitle: "Core Stack",
      visitLiveSiteCta: "Visit Live Site",
      previousProject: "Previous Project",
      nextProject: "Next Project",
      drawerNavAriaLabel: "Adjacent projects navigation",
    },
  },
  ar: {
    section: {
      id: PROJECTS_SECTION_ID,
      eyebrow: "أعمال مختارة",
      title: "مشاريع حقيقية ومنصات منشورة",
      description:
        "منصات Next.js ثنائية اللغة، ومواقع تفاعلية بحركات GSAP، وإدارة مستمرة لمتاجر التجارة الإلكترونية في الإمارات.",
      countLabel: "05",
      viewDetailsCta: "عرض التفاصيل",
      liveSiteCta: "الموقع",
      inspectPillLabel: "استعراض",
      fallbackCaption: "معاينة الموقع",
    },
    detail: {
      closeDrawerAriaLabel: "إغلاق نافذة المشروع",
      highlightsTitle: "أبرز ما قمت به",
      stackTitle: "التقنيات المستخدمة",
      visitLiveSiteCta: "زيارة الموقع",
      previousProject: "المشروع السابق",
      nextProject: "المشروع التالي",
      drawerNavAriaLabel: "التنقل بين المشاريع",
    },
  },
};

export function isValidProjectSlug(value: string): value is ProjectSlug {
  return PROJECT_SLUGS.some((slug) => slug === value);
}

export function getProjects(locale: Locale): ProjectItem[] {
  return PROJECTS_BY_LOCALE[locale];
}

export function getProjectBySlug(
  locale: Locale,
  slug: string
): ProjectItem | null {
  if (!isValidProjectSlug(slug)) {
    return null;
  }
  return (
    PROJECTS_BY_LOCALE[locale].find((project) => project.slug === slug) ?? null
  );
}

export function getAdjacentProjects(
  locale: Locale,
  slug: ProjectSlug
): { previous: ProjectItem | null; next: ProjectItem | null } {
  const list = PROJECTS_BY_LOCALE[locale];
  const index = list.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? (list[index - 1] ?? null) : null,
    next: index < list.length - 1 ? (list[index + 1] ?? null) : null,
  };
}

export function getProjectsUiCopy(locale: Locale): ProjectsUiCopy {
  return PROJECTS_UI_COPY[locale];
}
