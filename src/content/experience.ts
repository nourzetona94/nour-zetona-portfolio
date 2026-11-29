import type { Locale } from "@/lib/i18n";

export const EXPERIENCE_SECTION_ID = "experience";

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  publicUrl?: string;
  publicLabel?: string;
}

export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  skills: string[];
}

export interface EducationInfo {
  eyebrow: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface ExperienceContent {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  currentBadge: string;
  educationTypeBadge: string;
  expandRoleAriaLabel: string;
  collapseRoleAriaLabel: string;
  skillsEyebrow: string;
  skillsTitle: string;
  education: EducationInfo;
  timeline: ExperienceEntry[];
  skillGroups: SkillGroup[];
}

const EXPERIENCE_CONTENT: Record<Locale, ExperienceContent> = {
  en: {
    id: EXPERIENCE_SECTION_ID,
    eyebrow: "Career & Education",
    title: "8 Years of Production Web Engineering",
    description:
      "Delivering multi-tenant Next.js SaaS platforms, interactive GSAP brand sites, high-SKU e-commerce storefronts, and enterprise Arabic/RTL digital publishing across the UAE and MENA.",
    currentBadge: "Current",
    educationTypeBadge: "Degree",
    expandRoleAriaLabel: "Expand details",
    collapseRoleAriaLabel: "Collapse details",
    skillsEyebrow: "Technical Capabilities",
    skillsTitle: "Core Engineering Stack",
    education: {
      eyebrow: "Education",
      degree: "B.Sc. in Computer Engineering",
      institution: "Damascus University",
      period: "2012 – 2017",
      location: "Damascus, Syria",
    },
    timeline: [
      {
        company: "Effective",
        role: "Frontend Developer",
        period: "May 2024 – Present",
        location: "United Arab Emirates",
        current: true,
        summary:
          "Built the full frontend for Meno and led the public website build, full dashboard UI redesign, and QR widget expansion for QRHUB—alongside custom GSAP brand sites for IGOP and Fahhad Group.",
        highlights: [
          "Built Meno's complete frontend (website, dashboard UI, and multi-tenant renderer) and engineered QRHUB's public website, full dashboard UI redesign, and new QR editor widgets.",
          "Engineered ISR-cached multi-tenant storefronts over REST APIs with native English and Arabic RTL support.",
          "Built custom GSAP ScrollTrigger scroll animations and interactive sections on WordPress + Elementor Pro for IGOP and Fahhad Group.",
        ],
        publicUrl: "https://qrhub.io/en/",
        publicLabel: "qrhub.io",
      },
      {
        company: "Head2toes.ae",
        role: "Website Administrator",
        period: "Nov 2020 – Present",
        location: "United Arab Emirates",
        current: true,
        summary:
          "Long-term technical ownership and administration of a live UAE beauty and cosmetics e-commerce storefront serving 4,000+ branded products.",
        highlights: [
          "Sustained live catalog architecture across 4,000+ beauty and cosmetics SKUs",
          "Maintained storefront asset performance, category UX, and checkout reliability",
        ],
        publicUrl: "https://head2toes.ae/",
        publicLabel: "head2toes.ae",
      },
      {
        company: "Majarra (مجرة)",
        role: "WordPress Developer",
        period: "Apr 2022 – Jan 2024",
        location: "United Arab Emirates",
        summary:
          "Developed web experiences across MENA's premier Arabic digital knowledge network including Harvard Business Review Arabia, MIT Technology Review Arabia, Popular Science Arabia, and Manhom.",
        highlights: [
          "Shipped high-traffic Arabic editorial layouts with strict RTL typography discipline",
          "Maintained template consistency across flagship regional knowledge publications",
        ],
        publicUrl: "https://manhom.com/en/companies/majarra/",
        publicLabel: "manhom.com/en/companies/majarra",
      },
      {
        company: "PowerLowCode",
        role: "Manager & Senior Web Developer",
        period: "Apr 2021 – Apr 2023",
        location: "Dubai, UAE",
        summary:
          "Led web engineering delivery and team coordination across SaaS platforms and client web builds.",
        highlights: [
          "Coordinated technical delivery, code quality, and sprint execution across web builds",
          "Architected responsive client portals and reusable frontend components",
        ],
      },
      {
        company: "UCG - L.L.C",
        role: "WordPress Developer",
        period: "Aug 2020 – Mar 2021",
        location: "United Arab Emirates",
        summary:
          "Engineered responsive client websites and tailored WordPress themes with clean frontend performance.",
        highlights: [
          "Delivered custom responsive themes and multi-page corporate sites",
        ],
      },
      {
        company: "Tamyyoz Al-sharq",
        role: "WordPress Developer",
        period: "Dec 2018 – Jul 2020",
        location: "Damascus, Syria",
        summary:
          "Built production business websites and custom CMS integrations for regional clients.",
        highlights: [
          "Built foundational production CMS builds and responsive Arabic/English pages",
        ],
      },
    ],
    skillGroups: [
      {
        id: "frontend",
        number: "01",
        title: "Frontend & Architecture",
        skills: [
          "Next.js (App Router)",
          "React 19",
          "TypeScript (Strict)",
          "Multi-Tenant Renderers",
          "REST APIs & ISR Caching",
          "Arabic / RTL Architecture",
        ],
      },
      {
        id: "ui-motion",
        number: "02",
        title: "UI, Motion & Craft",
        skills: [
          "Tailwind CSS (Logical UI)",
          "GSAP & ScrollTrigger",
          "Framer Motion",
          "Design Systems",
          "WordPress & Elementor Pro",
          "Accessible Responsive UI",
        ],
      },
      {
        id: "production-delivery",
        number: "03",
        title: "Production & Delivery",
        skills: [
          "Git, GitHub & GitLab Workflows",
          "Core Web Vitals & SEO",
          "next-intl Localization",
          "Cloud Firestore (Spark)",
          "Zod Schema Validation",
          "AI Workflows (Antigravity & Cursor)",
        ],
      },
    ],
  },
  ar: {
    id: EXPERIENCE_SECTION_ID,
    eyebrow: "الخبرات والتعليم",
    title: "8 سنوات في تطوير الويب والواجهات الأمامية",
    description:
      "تطوير منصات الويب التفاعلية بـ Next.js، ومواقع العلامات التجارية بـ GSAP، وإدارة المتاجر الإلكترونية، وتطوير منصات النشر العربية الكبرى في الإمارات والشرق الأوسط.",
    currentBadge: "حالياً",
    educationTypeBadge: "شهادة جامعية",
    expandRoleAriaLabel: "عرض التفاصيل",
    collapseRoleAriaLabel: "إخفاء التفاصيل",
    skillsEyebrow: "المهارات والتقنيات",
    skillsTitle: "أبرز التقنيات التي أعمل بها",
    education: {
      eyebrow: "التعليم",
      degree: "بكالوريوس هندسة الحاسوب",
      institution: "جامعة دمشق",
      period: "2012 – 2017",
      location: "دمشق، سوريا",
    },
    timeline: [
      {
        company: "Effective",
        role: "مطور واجهات أمامية",
        period: "مايو 2024 – الآن",
        location: "الإمارات العربية المتحدة",
        current: true,
        summary:
          "تطوير الواجهة الأمامية بالكامل لمنصة Meno، وبناء الموقع الرئيسي وإعادة تصميم لوحة التحكم بالكامل وتطوير ودجات QR لمنصة QRHUB—إلى جانب مواقع تفاعلية بـ GSAP لموقعي IGOP ومجموعة فهاد.",
        highlights: [
          "بناء الواجهة الأمامية الكاملة لمنصة Meno (الموقع الرئيسي ولوحة التحكم وصفحات المطاعم والمتاجر) وبناء الموقع الرئيسي وإعادة تصميم لوحة التحكم وتطوير ودجات محرر QR لمنصة QRHUB.",
          "تطوير صفحات أعمال سريعة عبر REST APIs وتخزين ISR مع دعم كامل للغتين العربية (RTL) والإنجليزية.",
          "إضافة حركات تمرير مخصصة بـ GSAP ScrollTrigger وأقسام تفاعلية فوق WordPress وElementor Pro لموقعي IGOP ومجموعة فهاد.",
        ],
        publicUrl: "https://qrhub.io/en/",
        publicLabel: "qrhub.io",
      },
      {
        company: "Head2toes.ae",
        role: "مدير الموقع الإلكتروني",
        period: "نوفمبر 2020 – الآن",
        location: "الإمارات العربية المتحدة",
        current: true,
        summary:
          "إدارة تقنية وتشغيلية مستمرة لمتجر تجميل إماراتي يضم أكثر من 4,000 منتج من علامات عالمية.",
        highlights: [
          "إدارة وتنظيم كتالوج يضم أكثر من 4,000 منتج تجميل وعناية.",
          "تحسين سرعة الصفحات وتجربة التصفح واستقرار مسار الطلب والدفع.",
        ],
        publicUrl: "https://head2toes.ae/",
        publicLabel: "head2toes.ae",
      },
      {
        company: "مجرة (Majarra)",
        role: "مطور WordPress",
        period: "أبريل 2022 – يناير 2024",
        location: "الإمارات العربية المتحدة",
        summary:
          "تطوير مواقع الويب ضمن أكبر شبكة معرفة عربية في المنطقة، وتشمل هارفارد بزنس ريفيو العربية وMIT تكنولوجي ريفيو العربية والعلوم للعموم ومنهم.",
        highlights: [
          "تطوير قوالب نشر عربية عالية الزيارات باهتمام دقيق بالخطوط العربية وتخطيط RTL.",
          "الحفاظ على جودة الواجهات واتساقها عبر أبرز المنصات المعرفية في المنطقة.",
        ],
        publicUrl: "https://manhom.com/en/companies/majarra/",
        publicLabel: "manhom.com/en/companies/majarra",
      },
      {
        company: "PowerLowCode",
        role: "مدير ومطور ويب أول",
        period: "أبريل 2021 – أبريل 2023",
        location: "دبي، الإمارات",
        summary:
          "قيادة تنفيذ مشاريع الويب وتنسيق الفريق الهندسي عبر تطبيقات الويب ومواقع العملاء.",
        highlights: [
          "الإشراف على جودة العمل وتنظيم المهام عبر عدة مشاريع متوازية.",
          "بناء بوابات عملاء متجاوبة ومكونات واجهة قابلة لإعادة الاستخدام.",
        ],
      },
      {
        company: "UCG - L.L.C",
        role: "مطور WordPress",
        period: "أغسطس 2020 – مارس 2021",
        location: "الإمارات العربية المتحدة",
        summary:
          "تطوير مواقع عملاء متجاوبة وقوالب WordPress مخصصة بأداء سريع وتجربة استخدام واضحة.",
        highlights: [
          "تنفيذ مواقع شركات متجاوبة وصفحات تعريفية مخصصة.",
        ],
      },
      {
        company: "تميز الشرق",
        role: "مطور WordPress",
        period: "ديسمبر 2018 – يوليو 2020",
        location: "دمشق، سوريا",
        summary:
          "بناء مواقع أعمال متكاملة وتخصيص أنظمة إدارة المحتوى لعملاء في المنطقة.",
        highlights: [
          "تسليم مواقع متجاوبة باللغتين العربية والإنجليزية مبنية على أنظمة إدارة المحتوى.",
        ],
      },
    ],
    skillGroups: [
      {
        id: "frontend",
        number: "01",
        title: "الواجهات الأمامية والهيكلة",
        skills: [
          "Next.js (App Router)",
          "React 19",
          "TypeScript (Strict)",
          "محركات صفحات الأعمال الديناميكية",
          "REST APIs وتخزين ISR",
          "دعم العربية وتخطيط RTL",
        ],
      },
      {
        id: "ui-motion",
        number: "02",
        title: "التصميم والحركة وتجربة المستخدم",
        skills: [
          "Tailwind CSS (خصائص منطقية)",
          "GSAP وScrollTrigger",
          "Framer Motion",
          "أنظمة التصميم (Design Systems)",
          "WordPress وElementor Pro",
          "واجهات متجاوبة وسهلة الاستخدام",
        ],
      },
      {
        id: "production-delivery",
        number: "03",
        title: "الإطلاق وجودة التنفيذ",
        skills: [
          "إدارة Git وGitHub وGitLab",
          "أداء الويب Core Web Vitals وSEO",
          "تعدد اللغات عبر next-intl",
          "Cloud Firestore (Spark)",
          "التحقق من البيانات بـ Zod",
          "سير عمل الذكاء الاصطناعي (Antigravity وCursor)",
        ],
      },
    ],
  },
};

export function getExperienceContent(locale: Locale): ExperienceContent {
  return EXPERIENCE_CONTENT[locale];
}
