import type { Locale } from "@/lib/i18n";
import type { ValidationErrorCode } from "@/lib/order-flow";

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
  summary: string;
  overview: string;
  bullets: readonly [string, string, string];
  stack: readonly string[];
  publicUrl: string;
  publicLabel: string;
  screenshotSrc: string | null;
  screenshotAlt: string;
  hasInteractiveDemo?: boolean;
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
    interactiveBadge: string;
    fallbackCaption: string;
  };
  detail: {
    closeDrawerAriaLabel: string;
    highlightsTitle: string;
    stackTitle: string;
    visitLiveSiteCta: string;
    demoSectionBadge: string;
    demoDisclaimer: string;
    demoExpandLabel: string;
    demoCollapseLabel: string;
    previousProject: string;
    nextProject: string;
    drawerNavAriaLabel: string;
  };
  orderDemo: {
    eyebrow: string;
    title: string;
    description: string;
    resetLabel: string;
    modeLabel: string;
    deliveryModeLabel: string;
    pickupModeLabel: string;
    menuItemsLabel: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    deliveryZoneLabel: string;
    minOrderPrefix: string;
    deliveryAddressLabel: string;
    deliveryAddressPlaceholder: string;
    pickupBranchLabel: string;
    pickupTimeLabel: string;
    pickupFreeBadge: string;
    stateInspectorTitle: string;
    validationReadyLabel: string;
    validationBlockedLabel: string;
    subtotalLabel: string;
    deliveryFeeLabel: string;
    freeLabel: string;
    totalLabel: string;
    minOrderProgressLabel: string;
    minOrderMetLabel: string;
    minOrderShortfallPrefix: string;
    whatsappPayloadTitle: string;
    copyPayloadLabel: string;
    copiedPayloadLabel: string;
    errors: Record<ValidationErrorCode, string>;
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
      summary:
        "Owned the complete frontend A-to-Z across the main website, dashboard UI, and multi-tenant restaurant storefront renderer.",
      overview:
        "Built the full frontend for Meno from an empty Next.js repository—powering the public marketing site, merchant dashboard interfaces, and dynamic multi-tenant menu storefronts.",
      bullets: [
        "Owned the complete frontend A-to-Z: main website, merchant dashboard UI, and bootstrapping the multi-tenant business/restaurant renderer from an empty Next.js repo.",
        "Engineered branching Delivery vs. Pickup checkout validation, zone minimums, and structured WhatsApp order-state flows.",
        "Delivered native English LTR and Arabic RTL layout parity alongside ISR caching over REST APIs.",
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
      hasInteractiveDemo: true,
    },
    {
      slug: "qrhub",
      number: "02",
      title: "QRHUB",
      category: "Dynamic QR SaaS",
      year: "2024 – Present",
      roleAttribution: "Frontend Developer · Built at Effective",
      summary:
        "Owned the complete frontend A-to-Z across the flagship SaaS site, dashboard UI, and dynamic QR page renderer.",
      overview:
        "Engineered the complete frontend ecosystem for QRHUB—spanning the marketing platform, management dashboards, and dynamic QR destination pages across 10+ product types.",
      bullets: [
        "Owned the complete frontend A-to-Z across the main SaaS website, dashboard interfaces, and dynamic QR page renderer.",
        "Partnered directly with backend engineering to wire API-driven creation, editing, and publishing flows.",
        "Built a reusable Tailwind and TypeScript component system scaling cleanly across 10+ dynamic QR product types.",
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
      summary:
        "Engineered custom GSAP ScrollTrigger storytelling animations on WordPress and Elementor Pro for a flagship UAE fragrance manufacturer.",
      overview:
        "Crafted scroll-driven brand storytelling and interactive product reveals on top of WordPress and Elementor Pro for a leading UAE fragrance and oils manufacturer.",
      bullets: [
        "Engineered custom GSAP ScrollTrigger storytelling animations layered cleanly onto WordPress + Elementor Pro.",
        "Built concept-to-render visual reveal sequences highlighting fragrance manufacturing craft and packaging.",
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
      summary:
        "Built bespoke GSAP scroll choreography and smooth brand showcase transitions on WordPress + Elementor Pro for a UAE luxury holding group.",
      overview:
        "Delivered refined corporate storytelling and motion choreography on WordPress and Elementor Pro for a diversified UAE luxury holding group.",
      bullets: [
        "Built bespoke GSAP scroll choreography on top of WordPress + Elementor Pro to elevate editorial pacing.",
        "Created smooth brand showcase transitions presenting portfolio subsidiaries with clear visual hierarchy.",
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
      category: "SaaS متعدد المستأجرين",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · طُوّر في Effective",
      summary:
        "تولي بناء الواجهة الأمامية بالكامل للموقع الرئيسي ولوحة التحكم ومحرك عرض المتاجر والمطاعم متعدد المستأجرين.",
      overview:
        "بناء الواجهة الأمامية لمنصة Meno من مستودع Next.js فارغ، لتشغيل الموقع التسويقي ولوحات تحكم التجار ومحرك القوائم الرقمية متعدد المستأجرين.",
      bullets: [
        "تولي الواجهة الأمامية بالكامل من البداية إلى النهاية: الموقع الرئيسي، واجهة لوحة التحكم، وتأسيس محرك عرض الأعمال والمطاعم متعدد المستأجرين من مستودع Next.js فارغ.",
        "هندسة مسارات التحقق المتفرعة للتوصيل مقابل الاستلام، والحد الأدنى للطلبات، وتدفقات حالات الطلب عبر واتساب.",
        "تقديم توافق أصلي بين الإنجليزية LTR والعربية RTL إلى جانب التخزين المؤقت عبر ISR وواجهات REST APIs.",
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
      screenshotAlt: "معاينة الصفحة الرئيسية العامة لمنصة Meno",
      hasInteractiveDemo: true,
    },
    {
      slug: "qrhub",
      number: "02",
      title: "QRHUB",
      category: "منصة QR ديناميكية",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · طُوّر في Effective",
      summary:
        "تولي بناء الواجهة الأمامية بالكامل عبر موقع SaaS الرئيسي ولوحة التحكم ومحرك عرض صفحات QR الديناميكية.",
      overview:
        "تطوير المنظومة الأمامية الكاملة لمنصة QRHUB في الإمارات، شاملة الموقع الرئيسي ولوحات الإدارة وصفحات العرض الديناميكية لأكثر من 10 منتجات QR.",
      bullets: [
        "تولي الواجهة الأمامية بالكامل عبر موقع SaaS الرئيسي، وواجهات لوحة التحكم، ومحرك عرض صفحات QR الديناميكية.",
        "العمل مباشرة مع فريق الباك-إند لبناء تدفقات إنشاء وتعديل ونشر معتمدة على REST APIs.",
        "بناء نظام مكونات قابل لإعادة الاستخدام يغطي أكثر من 10 أنواع منتجات QR ديناميكية.",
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
      screenshotAlt: "معاينة الصفحة الرئيسية العامة لمنصة QRHUB",
    },
    {
      slug: "igop",
      number: "03",
      title: "IGOP",
      category: "سرد بصري للعلامة",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · طُوّر في Effective",
      summary:
        "هندسة حركات سرد قصصي مخصصة عبر GSAP ScrollTrigger فوق WordPress وElementor Pro لمصنع عطور رائد في الإمارات.",
      overview:
        "تطوير تجربة سرد بصري تفاعلية وحركات كشف للمنتجات فوق WordPress وElementor Pro لصالح شركة إماراتية رائدة في تصنيع العطور والزيوت.",
      bullets: [
        "هندسة حركات سرد قصصي مخصصة باستخدام GSAP ScrollTrigger فوق WordPress + Elementor Pro.",
        "بناء تسلسلات كشف بصري من المفهوم إلى المنتج النهائي تبرز مراحل تصنيع العطور والتغليف.",
        "تنفيذ عدادات رقمية مرتبطة بالتمرير وانتقالات متزنة متوافقة مع سطح المكتب والجوال.",
      ],
      stack: ["WordPress", "Elementor Pro", "Custom GSAP ScrollTrigger"],
      publicUrl: "https://igop.ae",
      publicLabel: "igop.ae",
      screenshotSrc: "/images/projects/igop.webp",
      screenshotAlt: "معاينة الصفحة الرئيسية العامة لموقع IGOP",
    },
    {
      slug: "fahhad-group",
      number: "04",
      title: "Fahhad Group",
      category: "مجموعة قابضة فاخرة",
      year: "2024 – الآن",
      roleAttribution: "مطور واجهات أمامية · طُوّر في Effective",
      summary:
        "بناء كوريوجرافيا تمرير مخصصة بـ GSAP وانتقالات سلسة لاستعراض العلامات فوق WordPress + Elementor Pro لمجموعة فاخرة في الإمارات.",
      overview:
        "تقديم واجهة تعريفية راقية وحركات تمرير مخصصة عبر WordPress وElementor Pro لمجموعة استثمارية إماراتية متعددة القطاعات.",
      bullets: [
        "بناء حركات تمرير مخصصة بـ GSAP فوق WordPress + Elementor Pro لتعزيز الإيقاع البصري للصفحات.",
        "تصميم انتقالات سلسة لعرض العلامات التجارية والشركات التابعة بوضوح بصري عالٍ.",
        "هيكلة شيفرات الحركة بشكل خفيف ومعزول للحفاظ على استقرار التخطيط وسرعة الاستجابة.",
      ],
      stack: ["WordPress", "Elementor Pro", "Custom GSAP ScrollTrigger"],
      publicUrl: "https://fahhadgroup.com",
      publicLabel: "fahhadgroup.com",
      screenshotSrc: "/images/projects/fahhad.webp",
      screenshotAlt: "معاينة الصفحة الرئيسية العامة لمجموعة فهاد",
    },
    {
      slug: "head2toes",
      number: "05",
      title: "Head2toes.ae",
      category: "تجارة إلكترونية إماراتية",
      year: "2020 – الآن",
      roleAttribution: "مدير الموقع الإلكتروني",
      summary:
        "أكثر من 6 سنوات في تشغيل وصيانة متجر تجميل وعناية بالبشرة حي في الإمارات يضم أكثر من 4,000 منتج.",
      overview:
        "إدارة تقنية طويلة الأمد لمتجر تجارة إلكترونية حي في الإمارات لمنتجات التجميل، مع التركيز على استقرار الكتالوج وتجربة الجوال وموثوقية إتمام الطلبات.",
      bullets: [
        "أكثر من 6 سنوات في تشغيل وصيانة متجر تجميل إماراتي حي يضم أكثر من 4,000 منتج من علامات عالمية.",
        "ضمان استقرار الكتالوج ودقة تصنيف العلامات التجارية وتحسين أداء تحميل الأصول والصور.",
        "تعزيز تجربة التصفح عبر الجوال وموثوقية مسار الدفع والتحويل عبر آلاف المنتجات.",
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
      interactiveBadge: "Interactive Demo",
      fallbackCaption: "Public Website Preview",
    },
    detail: {
      closeDrawerAriaLabel: "Close project drawer",
      highlightsTitle: "Engineering Highlights",
      stackTitle: "Core Stack",
      visitLiveSiteCta: "Visit Live Site",
      demoSectionBadge: "Interactive Portfolio Demo",
      demoDisclaimer:
        "Conceptual UI Demo — Delivery vs. Pickup State Logic (built independently for this portfolio)",
      demoExpandLabel: "Show Demo",
      demoCollapseLabel: "Hide Demo",
      previousProject: "Previous Project",
      nextProject: "Next Project",
      drawerNavAriaLabel: "Adjacent projects navigation",
    },
    orderDemo: {
      eyebrow: "Standalone Conceptual UI Demo",
      title: "Delivery vs. Pickup Order State Logic",
      description:
        "Built independently from scratch for this portfolio to illustrate deterministic zone fees, minimum-order checks, and structured WhatsApp payload formatting.",
      resetLabel: "Reset Demo",
      modeLabel: "Fulfillment Mode",
      deliveryModeLabel: "Delivery",
      pickupModeLabel: "Pickup",
      menuItemsLabel: "Menu Items",
      customerNameLabel: "Customer Name",
      customerNamePlaceholder: "Enter customer name",
      deliveryZoneLabel: "Delivery Zone",
      minOrderPrefix: "Min",
      deliveryAddressLabel: "Delivery Address",
      deliveryAddressPlaceholder: "Building, street, apartment",
      pickupBranchLabel: "Pickup Branch",
      pickupTimeLabel: "Pickup Window",
      pickupFreeBadge: "0 AED Delivery Fee · No Minimum",
      stateInspectorTitle: "Live State & Validation Inspector",
      validationReadyLabel: "Valid · Ready for WhatsApp handoff",
      validationBlockedLabel: "Validation checks active",
      subtotalLabel: "Subtotal",
      deliveryFeeLabel: "Delivery Fee",
      freeLabel: "Free (Pickup)",
      totalLabel: "Total",
      minOrderProgressLabel: "Zone Minimum Order",
      minOrderMetLabel: "Minimum order threshold met",
      minOrderShortfallPrefix: "Add",
      whatsappPayloadTitle: "Generated WhatsApp Order Payload",
      copyPayloadLabel: "Copy Payload",
      copiedPayloadLabel: "Copied",
      errors: {
        EMPTY_CART: "Add at least one item to the cart.",
        MISSING_CUSTOMER_NAME: "Customer name is required.",
        MISSING_DELIVERY_ZONE: "Select a delivery zone.",
        MISSING_ADDRESS: "Delivery address is required for Delivery mode.",
        BELOW_MINIMUM_ORDER:
          "Subtotal is below the selected zone minimum order.",
        MISSING_PICKUP_BRANCH: "Select a pickup branch.",
        MISSING_PICKUP_TIME: "Select a pickup time window.",
      },
    },
  },
  ar: {
    section: {
      id: PROJECTS_SECTION_ID,
      eyebrow: "أعمال مختارة",
      title: "واجهات إنتاجية ومنصات منشورة",
      description:
        "منصات Next.js ثنائية اللغة، وتجارب سرد حركي عبر GSAP ScrollTrigger، وإدارة تشغيلية طويلة الأمد للتجارة الإلكترونية في الإمارات.",
      countLabel: "05",
      viewDetailsCta: "عرض التفاصيل",
      liveSiteCta: "الموقع الحي",
      inspectPillLabel: "استعراض",
      interactiveBadge: "عرض تفاعلي",
      fallbackCaption: "معاينة الموقع العام",
    },
    detail: {
      closeDrawerAriaLabel: "إغلاق نافذة المشروع",
      highlightsTitle: "أبرز المنجزات الهندسية",
      stackTitle: "التقنيات الأساسية",
      visitLiveSiteCta: "زيارة الموقع الحي",
      demoSectionBadge: "نموذج تفاعلي للمعرض",
      demoDisclaimer:
        "عرض واجهة مفاهيمي — منطق حالات التوصيل مقابل الاستلام (بُني بشكل مستقل لهذا المعرض)",
      demoExpandLabel: "إظهار المحاكي",
      demoCollapseLabel: "إخفاء المحاكي",
      previousProject: "المشروع السابق",
      nextProject: "المشروع التالي",
      drawerNavAriaLabel: "التنقل بين المشاريع",
    },
    orderDemo: {
      eyebrow: "عرض واجهة مفاهيمي مستقل",
      title: "منطق حالات التوصيل مقابل الاستلام",
      description:
        "نموذج بُني بشكل مستقل من الصفر لهذا المعرض لتوضيح حساب رسوم المناطق، والتحقق من الحد الأدنى للطلب، وتوليد رسالة طلب واتساب منظمة.",
      resetLabel: "إعادة الضبط",
      modeLabel: "طريقة الاستلام",
      deliveryModeLabel: "توصيل",
      pickupModeLabel: "استلام من الفرع",
      menuItemsLabel: "عناصر القائمة",
      customerNameLabel: "اسم العميل",
      customerNamePlaceholder: "أدخل اسم العميل",
      deliveryZoneLabel: "منطقة التوصيل",
      minOrderPrefix: "الحد الأدنى",
      deliveryAddressLabel: "عنوان التوصيل",
      deliveryAddressPlaceholder: "المبنى، الشارع، رقم الشقة",
      pickupBranchLabel: "فرع الاستلام",
      pickupTimeLabel: "موعد الاستلام",
      pickupFreeBadge: "توصيل مجاني 0 د.إ · بدون حد أدنى",
      stateInspectorTitle: "فاحص الحالة والتحقق الفوري",
      validationReadyLabel: "مكتمل · جاهز للإرسال عبر واتساب",
      validationBlockedLabel: "توجد متطلبات تحقق نشطة",
      subtotalLabel: "المجموع الفرعي",
      deliveryFeeLabel: "رسوم التوصيل",
      freeLabel: "مجاني (استلام)",
      totalLabel: "الإجمالي",
      minOrderProgressLabel: "الحد الأدنى للمنطقة",
      minOrderMetLabel: "تم استيفاء الحد الأدنى للطلب",
      minOrderShortfallPrefix: "أضف ما قيمته",
      whatsappPayloadTitle: "نص طلب واتساب المولّد",
      copyPayloadLabel: "نسخ النص",
      copiedPayloadLabel: "تم النسخ",
      errors: {
        EMPTY_CART: "أضف منتجاً واحداً على الأقل إلى السلة.",
        MISSING_CUSTOMER_NAME: "اسم العميل مطلوب.",
        MISSING_DELIVERY_ZONE: "اختر منطقة التوصيل.",
        MISSING_ADDRESS: "عنوان التوصيل مطلوب عند اختيار التوصيل.",
        BELOW_MINIMUM_ORDER:
          "المجموع الفرعي أقل من الحد الأدنى للمنطقة المختارة.",
        MISSING_PICKUP_BRANCH: "اختر فرع الاستلام.",
        MISSING_PICKUP_TIME: "اختر موعد الاستلام.",
      },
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
