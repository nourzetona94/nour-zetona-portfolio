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
          "Owned the complete frontend A-to-Z across QRHUB and Meno—spanning flagship SaaS websites, management dashboards, and multi-tenant dynamic renderers—alongside custom GSAP ScrollTrigger brand experiences for IGOP and Fahhad Group.",
        highlights: [
          "Owned A-to-Z Next.js App Router, TypeScript, and Tailwind CSS delivery across QRHUB and Meno websites, dashboards, and dynamic renderers",
          "Engineered ISR-cached multi-tenant storefronts over REST APIs with native EN / Arabic RTL parity and Delivery vs. Pickup checkout logic",
          "Crafted custom GSAP ScrollTrigger brand storytelling and motion choreography on WordPress + Elementor Pro for IGOP and Fahhad Group",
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
          "AI-Assisted Engineering",
        ],
      },
    ],
  },
  ar: {
    id: EXPERIENCE_SECTION_ID,
    eyebrow: "المسيرة المهنية والتعليم",
    title: "8 سنوات في هندسة الويب الإنتاجية",
    description:
      "بناء منصات SaaS متعددة المستأجرين بـ Next.js، ومواقع علامات تجارية تفاعلية بـ GSAP، ومتاجر إلكترونية واسعة الكتالوج، ومنصات نشر عربي مؤسسية في الإمارات والشرق الأوسط.",
    currentBadge: "حالياً",
    educationTypeBadge: "شهادة جامعية",
    expandRoleAriaLabel: "عرض التفاصيل",
    collapseRoleAriaLabel: "إخفاء التفاصيل",
    skillsEyebrow: "القدرات التقنية",
    skillsTitle: "منظومة التقنيات الأساسية",
    education: {
      eyebrow: "التعليم الأكاديمي",
      degree: "بكالوريوس في هندسة الحاسوب",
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
          "تولي بناء الواجهة الأمامية بالكامل لمنصتي QRHUB وMeno—شاملة المواقع الرئيسية ولوحات التحكم والمحركات الديناميكية متعددة المستأجرين—إلى جانب تجارب العلامات التجارية التفاعلية بـ GSAP ScrollTrigger لموقعي IGOP ومجموعة فهاد.",
        highlights: [
          "قيادة تنفيذ الواجهات الأمامية بالكامل بـ Next.js App Router وTypeScript وTailwind CSS عبر مواقع ولوحات تحكم ومحركات QRHUB وMeno",
          "هندسة واجهات متاجر متعددة المستأجرين بتخزين ISR عبر REST APIs مع توافق أصلي للإنجليزية والعربية RTL ومنطق التوصيل مقابل الاستلام",
          "تطوير سرد بصري وحركات GSAP ScrollTrigger مخصصة فوق WordPress وElementor Pro لموقعي IGOP ومجموعة فهاد (Fahhad Group)",
        ],
        publicUrl: "https://qrhub.io/en/",
        publicLabel: "qrhub.io",
      },
      {
        company: "Head2toes.ae",
        role: "مدير ومطور الموقع الإلكتروني",
        period: "نوفمبر 2020 – الآن",
        location: "الإمارات العربية المتحدة",
        current: true,
        summary:
          "إدارة تقنية وتشغيلية طويلة الأمد لمتجر مستحضرات تجميل حي في الإمارات يضم أكثر من 4,000 منتج وعلامة تجارية.",
        highlights: [
          "صيانة وهيكلة كتالوج يضم أكثر من 4,000 منتج تجميل وعناية",
          "تحسين أداء صفحات القوائم واستقرار تجربة التسوق والدفع",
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
          "تطوير تجارب الويب عبر أكبر شبكة معرفة عربية في المنطقة، بما يشمل هارفارد بزنس ريفيو العربية وMIT تكنولوجي ريفيو العربية والعلوم للعموم ومنهم.",
        highlights: [
          "إطلاق قوالب نشر عربية عالية الزيارات بانضباط دقيق لخطوط وتخطيط RTL",
          "الحفاظ على اتساق الواجهات عبر أبرز المطبوعات المعرفية الإقليمية",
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
          "قيادة تنفيذ مشاريع الويب وتنسيق الفريق الهندسي عبر تطبيقات SaaS ومواقع العملاء.",
        highlights: [
          "الإشراف على جودة التسليم الهندسي وتنسيق العمل عبر مشاريع متعددة",
          "بناء بوابات عملاء متجاوبة ومكونات واجهة قابلة لإعادة الاستخدام",
        ],
      },
      {
        company: "UCG - L.L.C",
        role: "مطور WordPress",
        period: "أغسطس 2020 – مارس 2021",
        location: "الإمارات العربية المتحدة",
        summary:
          "تطوير مواقع عملاء متجاوبة وقوالب WordPress مخصصة بأداء أمامي متقن.",
        highlights: [
          "تنفيذ قوالب شركات متجاوبة وصفحات تعريفية مخصصة",
        ],
      },
      {
        company: "تميز الشرق",
        role: "مطور WordPress",
        period: "ديسمبر 2018 – يوليو 2020",
        location: "دمشق، سوريا",
        summary:
          "بناء مواقع أعمال إنتاجية وتكاملات أنظمة إدارة المحتوى لعملاء إقليميين.",
        highlights: [
          "تسليم مواقع CMS إنتاجية متجاوبة باللغتين العربية والإنجليزية",
        ],
      },
    ],
    skillGroups: [
      {
        id: "frontend",
        number: "01",
        title: "الواجهات الأمامية والمعمارية",
        skills: [
          "Next.js (App Router)",
          "React 19",
          "TypeScript (Strict)",
          "محركات متعددة المستأجرين",
          "REST APIs وتخزين ISR",
          "معمارية العربية / RTL",
        ],
      },
      {
        id: "ui-motion",
        number: "02",
        title: "الواجهات والحركة والإتقان البصري",
        skills: [
          "Tailwind CSS (خصائص منطقية)",
          "GSAP وScrollTrigger",
          "Framer Motion",
          "أنظمة التصميم (Design Systems)",
          "WordPress وElementor Pro",
          "واجهات متجاوبة وسهلة الوصول",
        ],
      },
      {
        id: "production-delivery",
        number: "03",
        title: "الإنتاجية والتسليم الهندسي",
        skills: [
          "إدارة Git وGitHub وGitLab",
          "أداء الويب Core Web Vitals وSEO",
          "التوطين عبر next-intl",
          "Cloud Firestore (Spark)",
          "التحقق من المخططات بـ Zod",
          "الهندسة المعززة بالذكاء الاصطناعي",
        ],
      },
    ],
  },
};

export function getExperienceContent(locale: Locale): ExperienceContent {
  return EXPERIENCE_CONTENT[locale];
}
