import type { Locale } from "@/lib/i18n";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface ProjectPreview {
  slug: string;
  title: string;
  role: string;
  summary: string;
  stack: string[];
  publicUrl?: string;
  publicLabel?: string;
}

export interface ExperiencePreview {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
}

export interface SiteContent {
  metadata: {
    title: string;
    description: string;
  };
  brand: {
    initials: string;
    name: string;
    role: string;
    availabilityAriaLabel: string;
  };
  nav: {
    links: NavItem[];
    commandTriggerLabel: string;
    commandTriggerAriaLabel: string;
    menuOpenAriaLabel: string;
    menuCloseAriaLabel: string;
  };
  localeSwitcher: {
    ariaLabel: string;
    enLabel: string;
    arLabel: string;
    switchToEnAria: string;
    switchToArAria: string;
  };
  hero: {
    availability: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    cvNotice: string;
    cvNoticeCloseLabel: string;
    commandCta: string;
    locationLabel: string;
    locationValue: string;
    stats: Array<{ value: string; label: string }>;
    scene: {
      ariaLabel: string;
      statusWebgl: string;
      statusFallback: string;
      coordinates: string;
    };
  };
  projects: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    items: ProjectPreview[];
  };
  experience: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    items: ExperiencePreview[];
  };
  about: {
    id: string;
    eyebrow: string;
    title: string;
    summary: string;
    educationLabel: string;
    educationValue: string;
    locationLabel: string;
    locationValue: string;
  };
  contact: {
    id: string;
    eyebrow: string;
    title: string;
    subtext: string;
    emailLabel: string;
    email: string;
    copyEmailLabel: string;
    copiedLabel: string;
    linkedinLabel: string;
    linkedinUrl: string;
  };
  command: {
    dialogLabel: string;
    placeholder: string;
    emptyMessage: string;
    escHint: string;
    navigateHint: string;
    groups: {
      navigation: string;
      language: string;
      actions: string;
    };
    switchLanguageLabel: string;
    switchLanguageTarget: Locale;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    openLinkedinLabel: string;
  };
  footer: {
    copyright: string;
    stackNote: string;
  };
}

const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    metadata: {
      title: "Nour Zetona — Senior Frontend & UI Engineer",
      description:
        "Senior Frontend & UI Engineer in Sharjah, UAE building fast, bilingual SaaS and e-commerce interfaces with Next.js App Router, TypeScript, and Arabic RTL systems.",
    },
    brand: {
      initials: "NZ",
      name: "Nour Zetona",
      role: "Senior Frontend & UI Engineer",
      availabilityAriaLabel: "Available for full-time roles",
    },
    nav: {
      links: [
        { id: "projects", href: "#projects", label: "Projects" },
        { id: "experience", href: "#experience", label: "Experience" },
        { id: "about", href: "#about", label: "About" },
        { id: "contact", href: "#contact", label: "Contact" },
      ],
      commandTriggerLabel: "⌘K",
      commandTriggerAriaLabel: "Open command palette",
      menuOpenAriaLabel: "Open navigation menu",
      menuCloseAriaLabel: "Close navigation menu",
    },
    localeSwitcher: {
      ariaLabel: "Language switcher",
      enLabel: "EN",
      arLabel: "عربي",
      switchToEnAria: "Switch language to English",
      switchToArAria: "Switch language to Arabic",
    },
    hero: {
      availability:
        "Open to Full-Time Roles · UAE (On-site / Hybrid) & Remote",
      headline: "Engineering fast, bilingual SaaS & e-commerce interfaces.",
      subheadline:
        "Senior Frontend & UI Engineer with 6+ years of experience building production Next.js App Router applications, multi-tenant renderers, and RTL-first web platforms—combining strict TypeScript architecture with tactile Framer Motion and WebGL craft.",
      primaryCta: "Explore Case Studies",
      secondaryCta: "Download CV",
      cvNotice:
        "CV PDF will be attached before launch — email nourzetona1994@gmail.com for a copy now.",
      cvNoticeCloseLabel: "Dismiss CV notice",
      commandCta: "Press ⌘K",
      locationLabel: "Based in",
      locationValue: "Sharjah, United Arab Emirates",
      stats: [
        { value: "6+ Years", label: "Production Web" },
        { value: "EN / AR", label: "Native RTL Systems" },
        { value: "UAE · Remote", label: "Availability" },
      ],
      scene: {
        ariaLabel: "Interactive geometric dark wireframe 3D scene",
        statusWebgl: "WebGL · Interactive",
        statusFallback: "Ambient Mesh · Low Power",
        coordinates: "25.3463° N · 55.4209° E",
      },
    },
    projects: {
      id: "projects",
      eyebrow: "Selected Work",
      title: "Production Systems & Case Studies",
      description:
        "Bilingual SaaS platforms, multi-tenant storefronts, e-commerce operations, and enterprise Arabic digital publishing.",
      items: [
        {
          slug: "meno",
          title: "Meno — Multi-Tenant Menu Renderer",
          role: "Frontend Engineering · Effective",
          summary:
            "Main product website and dynamic multi-tenant business renderer using ISR caching, REST API hydration, Arabic/RTL layout, and branching Delivery vs. Pickup checkout logic.",
          stack: [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS",
            "ISR Caching",
            "Arabic/RTL",
          ],
          publicUrl: "https://qrhub.io/en/meno-digital-menu/",
          publicLabel: "qrhub.io/meno",
        },
        {
          slug: "qrhub",
          title: "QRHUB — Dynamic QR SaaS Platform",
          role: "Frontend Engineering · Effective",
          summary:
            "Flagship web platform for a UAE QR SaaS ecosystem supporting 10+ dynamic products and multi-industry solution pages with structured metadata.",
          stack: [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS",
            "SEO Metadata",
            "Design System",
          ],
          publicUrl: "https://qrhub.io/en/",
          publicLabel: "qrhub.io",
        },
        {
          slug: "head2toes",
          title: "Head2toes.ae — Beauty E-Commerce",
          role: "Website Administration · 2020–Present",
          summary:
            "Long-term production ownership of a live UAE beauty & cosmetics storefront serving 4,000+ branded products, catalog structure, and checkout reliability.",
          stack: [
            "E-Commerce UX",
            "Catalog Architecture",
            "Performance",
            "Conversion",
          ],
          publicUrl: "https://head2toes.ae/",
          publicLabel: "head2toes.ae",
        },
        {
          slug: "majarra",
          title: "Majarra (مجرة) — Enterprise Arabic Media",
          role: "Web Developer · 2022–2024",
          summary:
            "Web engineering across MENA's premier Arabic digital knowledge network including Harvard Business Review Arabia, MIT Technology Review Arabia, and Manhom.",
          stack: [
            "Arabic/RTL Systems",
            "Publishing UX",
            "WordPress",
            "High-Traffic Media",
          ],
          publicUrl: "https://manhom.com/en/companies/majarra/",
          publicLabel: "Majarra Profile",
        },
      ],
    },
    experience: {
      id: "experience",
      eyebrow: "Career Timeline",
      title: "6+ Years of Production Web Engineering",
      description:
        "Delivering SaaS platforms, e-commerce stores, and Arabic-first media products across the UAE and MENA.",
      items: [
        {
          company: "Effective",
          role: "Frontend Developer",
          period: "May 2024 – Present",
          location: "UAE",
          summary:
            "Built the main websites for QRHUB and Meno plus the multi-tenant Meno dynamic renderer with Next.js App Router, ISR caching, Arabic/RTL, and Delivery vs. Pickup order flows.",
        },
        {
          company: "Head2toes.ae",
          role: "Website Administrator",
          period: "Nov 2020 – Present",
          location: "UAE",
          summary:
            "Ongoing technical ownership and administration of a live UAE beauty & cosmetics e-commerce storefront with 4,000+ branded products.",
        },
        {
          company: "Majarra (مجرة)",
          role: "WordPress Developer",
          period: "Apr 2022 – Jan 2024",
          location: "UAE",
          summary:
            "Developed web experiences across MENA's leading Arabic knowledge network (HBR Arabia, MIT Tech Review Arabia, Popular Science Arabia, Manhom).",
        },
        {
          company: "PowerLowCode",
          role: "Manager & Senior Web Developer",
          period: "Apr 2021 – Apr 2023",
          location: "Dubai, UAE",
          summary:
            "Led web engineering delivery and team coordination across SaaS and client builds.",
        },
        {
          company: "UCG - L.L.C",
          role: "WordPress Developer",
          period: "Aug 2020 – Mar 2021",
          location: "UAE",
          summary:
            "Engineered responsive client websites and custom WordPress themes.",
        },
        {
          company: "Tamyyoz Al-sharq",
          role: "WordPress Developer",
          period: "Dec 2018 – Jul 2020",
          location: "Damascus, Syria",
          summary:
            "Built production business websites and tailored CMS integrations.",
        },
      ],
    },
    about: {
      id: "about",
      eyebrow: "About",
      title: "Engineering Precision Meets Bilingual Craft",
      summary:
        "Based in Sharjah, UAE, with a Computer Engineering degree and 6+ years of production web experience across UAE agencies, SaaS ecosystems, e-commerce, and enterprise Arabic media. I specialize in turning complex product logic—like multi-tenant rendering, delivery/pickup checkout flows, and full EN/Arabic RTL design systems—into fast, maintainable interfaces.",
      educationLabel: "Education",
      educationValue: "B.Sc. in Computer Engineering — Damascus University (2012 – 2017)",
      locationLabel: "Location",
      locationValue: "Sharjah, United Arab Emirates",
    },
    contact: {
      id: "contact",
      eyebrow: "Contact",
      title: "Let's Build Together",
      subtext:
        "Based in Sharjah, UAE — open to full-time on-site, hybrid across the UAE, or global remote Senior Frontend Engineer roles.",
      emailLabel: "Email",
      email: "nourzetona1994@gmail.com",
      copyEmailLabel: "Copy email",
      copiedLabel: "Copied to clipboard",
      linkedinLabel: "LinkedIn Profile",
      linkedinUrl: "https://www.linkedin.com/in/nour-zetona/",
    },
    command: {
      dialogLabel: "Command palette",
      placeholder: "Type a command or search...",
      emptyMessage: "No matching commands found.",
      escHint: "ESC to close",
      navigateHint: "↑↓ to navigate · ↵ to select",
      groups: {
        navigation: "Navigation",
        language: "Language",
        actions: "Actions",
      },
      switchLanguageLabel: "Switch to العربية (Arabic RTL)",
      switchLanguageTarget: "ar",
      copyEmailLabel: "Copy email (nourzetona1994@gmail.com)",
      copiedEmailLabel: "Email copied to clipboard",
      openLinkedinLabel: "Open LinkedIn profile",
    },
    footer: {
      copyright: "Nour Zetona · Senior Frontend & UI Engineer",
      stackNote: "Next.js App Router · TypeScript · Tailwind CSS · Motion",
    },
  },
  ar: {
    metadata: {
      title: "نور زيتونة — مهندس واجهات أمامية أول",
      description:
        "مهندس واجهات أمامية أول في الشارقة، الإمارات، متخصص في بناء تطبيقات SaaS ومتاجر إلكترونية ثنائية اللغة باستخدام Next.js App Router وTypeScript وأنظمة RTL.",
    },
    brand: {
      initials: "NZ",
      name: "نور زيتونة",
      role: "مهندس واجهات أمامية أول",
      availabilityAriaLabel: "متاح لفرص دوام كامل",
    },
    nav: {
      links: [
        { id: "projects", href: "#projects", label: "المشاريع" },
        { id: "experience", href: "#experience", label: "الخبرات" },
        { id: "about", href: "#about", label: "نبذة" },
        { id: "contact", href: "#contact", label: "تواصل" },
      ],
      commandTriggerLabel: "⌘K",
      commandTriggerAriaLabel: "فتح لوحة الأوامر",
      menuOpenAriaLabel: "فتح قائمة التنقل",
      menuCloseAriaLabel: "إغلاق قائمة التنقل",
    },
    localeSwitcher: {
      ariaLabel: "مبدل اللغة",
      enLabel: "EN",
      arLabel: "عربي",
      switchToEnAria: "التبديل إلى اللغة الإنجليزية",
      switchToArAria: "التبديل إلى اللغة العربية",
    },
    hero: {
      availability: "متاح لفرص دوام كامل · الإمارات (حضوري / هجين) وعن بُعد",
      headline: "أبني تطبيقات SaaS ومتاجر إلكترونية سريعة وثنائية اللغة.",
      subheadline:
        "مهندس واجهات أمامية أول بخبرة تتجاوز 6 سنوات في بناء تطبيقات Next.js App Router ومنصات متعددة المستأجرين وتجارب RTL عربية متقنة، مع دمج هندسة TypeScript الدقيقة بحركات Framer Motion وThree.js.",
      primaryCta: "استعرض المشاريع",
      secondaryCta: "تحميل السيرة الذاتية",
      cvNotice:
        "سيتم إرفاق ملف السيرة الذاتية PDF قبل الإطلاق — يمكنك طلب نسخة مباشرة عبر nourzetona1994@gmail.com.",
      cvNoticeCloseLabel: "إغلاق التنبيه",
      commandCta: "اضغط ⌘K",
      locationLabel: "الموقع",
      locationValue: "الشارقة، الإمارات العربية المتحدة",
      stats: [
        { value: "+6 سنوات", label: "تطوير إنتاجي" },
        { value: "EN / عربي", label: "أنظمة RTL أصلية" },
        { value: "الإمارات · عن بُعد", label: "التفرغ المهني" },
      ],
      scene: {
        ariaLabel: "مشهد ثلاثي الأبعاد تفاعلي بتصميم هندسي داكن",
        statusWebgl: "WebGL · تفاعلي",
        statusFallback: "شبكة خفيفة · توفير الطاقة",
        coordinates: "25.3463° N · 55.4209° E",
      },
    },
    projects: {
      id: "projects",
      eyebrow: "أعمال مختارة",
      title: "منصات إنتاجية ودراسات حالة",
      description:
        "منصات SaaS ثنائية اللغة، ومحركات عرض متعددة المستأجرين، ومتاجر إلكترونية، وشبكات إعلام عربي مؤسسية.",
      items: [
        {
          slug: "meno",
          title: "Meno — منصة القوائم متعددة المستأجرين",
          role: "هندسة الواجهات الأمامية · Effective",
          summary:
            "تطوير الموقع الرئيسي لمنصة Meno ومحرك العرض الديناميكي متعدد المستأجرين عبر ISR caching وواجهات REST ودعم العربية RTL ومنطق التوصيل مقابل الاستلام.",
          stack: [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS",
            "ISR Caching",
            "العربية RTL",
          ],
          publicUrl: "https://qrhub.io/en/meno-digital-menu/",
          publicLabel: "qrhub.io/meno",
        },
        {
          slug: "qrhub",
          title: "QRHUB — منصة SaaS لرموز QR الديناميكية",
          role: "هندسة الواجهات الأمامية · Effective",
          summary:
            "المنصة الرئيسية لمنظومة QRHUB في الإمارات التي تدعم أكثر من 10 منتجات ديناميكية وصفحات حلول مخصصة لمختلف القطاعات مع تحسين SEO.",
          stack: [
            "Next.js App Router",
            "TypeScript",
            "Tailwind CSS",
            "SEO Metadata",
            "نظام تصميم موحد",
          ],
          publicUrl: "https://qrhub.io/en/",
          publicLabel: "qrhub.io",
        },
        {
          slug: "head2toes",
          title: "Head2toes.ae — متجر مستحضرات التجميل",
          role: "إدارة وتطوير الموقع · 2020–الآن",
          summary:
            "إدارة تشغيلية وتقنية مستمرة لمتجر إلكتروني رائد في الإمارات يضم أكثر من 4,000 منتج تجميل مع تحسين تجربة الكتالوج واستقرار الشراء.",
          stack: [
            "تجربة التجارة الإلكترونية",
            "إدارة الكتالوج",
            "تحسين الأداء",
            "رفع التحويلات",
          ],
          publicUrl: "https://head2toes.ae/",
          publicLabel: "head2toes.ae",
        },
        {
          slug: "majarra",
          title: "مجرة (Majarra) — شبكة الإعلام المعرفي العربي",
          role: "مطور ويب · 2022–2024",
          summary:
            "تطوير واجهات ويب عبر أكبر شبكة محتوى معرفي عربي في المنطقة، بما يشمل هارفارد بزنس ريفيو العربية وMIT تكنولوجي ريفيو ومنهم.",
          stack: [
            "أنظمة عربية RTL",
            "منصات نشر رقمي",
            "WordPress",
            "مواقع عالية الزيارات",
          ],
          publicUrl: "https://manhom.com/en/companies/majarra/",
          publicLabel: "ملف مجرة",
        },
      ],
    },
    experience: {
      id: "experience",
      eyebrow: "المسيرة المهنية",
      title: "خبرة تتجاوز 6 سنوات في هندسة الويب",
      description:
        "بناء منصات SaaS ومتاجر إلكترونية ومنصات إعلامية عربية عبر الإمارات والشرق الأوسط.",
      items: [
        {
          company: "Effective",
          role: "مطور واجهات أمامية",
          period: "مايو 2024 – الآن",
          location: "الإمارات",
          summary:
            "بناء المواقع الرئيسية لمنصتي QRHUB وMeno ومحرك العرض متعدد المستأجرين باستخدام Next.js App Router وISR caching ودعم العربية RTL ومنطق التوصيل والاستلام.",
        },
        {
          company: "Head2toes.ae",
          role: "مدير ومطور الموقع الإلكتروني",
          period: "نوفمبر 2020 – الآن",
          location: "الإمارات",
          summary:
            "إدارة تقنية وتشغيلية طويلة الأمد لمتجر مستحضرات تجميل إماراتي يضم أكثر من 4,000 منتج.",
        },
        {
          company: "مجرة (Majarra)",
          role: "مطور WordPress",
          period: "أبريل 2022 – يناير 2024",
          location: "الإمارات",
          summary:
            "تطوير تجارب الويب عبر شبكة المعرفة العربية الرائدة (هارفارد بزنس ريفيو العربية، MIT تكنولوجي ريفيو العربية، العلوم للعموم، منهم).",
        },
        {
          company: "PowerLowCode",
          role: "مدير ومطور ويب أول",
          period: "أبريل 2021 – أبريل 2023",
          location: "دبي، الإمارات",
          summary:
            "قيادة تنفيذ مشاريع الويب وتنسيق الفريق الهندسي عبر تطبيقات SaaS ومواقع العملاء.",
        },
        {
          company: "UCG - L.L.C",
          role: "مطور WordPress",
          period: "أغسطس 2020 – مارس 2021",
          location: "الإمارات",
          summary:
            "تطوير مواقع عملاء متجاوبة وقوالب WordPress مخصصة.",
        },
        {
          company: "تميز الشرق",
          role: "مطور WordPress",
          period: "ديسمبر 2018 – يوليو 2020",
          location: "دمشق، سوريا",
          summary:
            "بناء مواقع أعمال إنتاجية وتكاملات أنظمة إدارة المحتوى.",
        },
      ],
    },
    about: {
      id: "about",
      eyebrow: "نبذة عني",
      title: "دقة هندسية وتجربة ثنائية اللغة متكاملة",
      summary:
        "مقيم في الشارقة، الإمارات، أحمل درجة البكالوريوس في هندسة الحاسوب ولدي خبرة تتجاوز 6 سنوات في بناء مواقع وتطبيقات الإنتاج عبر الوكالات الإماراتية ومنصات SaaS والتجارة الإلكترونية والإعلام العربي المؤسسي. أتخصص في تحويل منطق المنتجات المعقدة—مثل العرض متعدد المستأجرين، ومسارات الدفع للتوصيل والاستلام، وأنظمة التصميم ثنائية اللغة—إلى واجهات سريعة وقابلة للتطوير.",
      educationLabel: "التعليم",
      educationValue: "بكالوريوس في هندسة الحاسوب — جامعة دمشق (2012 – 2017)",
      locationLabel: "المقر",
      locationValue: "الشارقة، الإمارات العربية المتحدة",
    },
    contact: {
      id: "contact",
      eyebrow: "التواصل",
      title: "لنعمل معاً على مشروعك القادم",
      subtext:
        "مقيم في الشارقة، الإمارات — متاح لفرص دوام كامل حضوري أو هجين داخل الإمارات، أو العمل عن بُعد عالمياً.",
      emailLabel: "البريد الإلكتروني",
      email: "nourzetona1994@gmail.com",
      copyEmailLabel: "نسخ البريد الإلكتروني",
      copiedLabel: "تم النسخ إلى الحافظة",
      linkedinLabel: "حساب LinkedIn",
      linkedinUrl: "https://www.linkedin.com/in/nour-zetona/",
    },
    command: {
      dialogLabel: "لوحة الأوامر",
      placeholder: "اكتب أمراً أو ابحث...",
      emptyMessage: "لا توجد أوامر مطابقة.",
      escHint: "ESC للإغلاق",
      navigateHint: "↑↓ للتنقل · ↵ للاختيار",
      groups: {
        navigation: "التنقل",
        language: "اللغة",
        actions: "إجراءات",
      },
      switchLanguageLabel: "التبديل إلى English (LTR)",
      switchLanguageTarget: "en",
      copyEmailLabel: "نسخ البريد (nourzetona1994@gmail.com)",
      copiedEmailLabel: "تم نسخ البريد إلى الحافظة",
      openLinkedinLabel: "فتح حساب LinkedIn",
    },
    footer: {
      copyright: "نور زيتونة · مهندس واجهات أمامية أول",
      stackNote: "Next.js App Router · TypeScript · Tailwind CSS · Motion",
    },
  },
};

export function getSiteContent(locale: Locale): SiteContent {
  return SITE_CONTENT[locale];
}
