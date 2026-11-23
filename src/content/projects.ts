import type { Locale } from "@/lib/i18n";
import type { ValidationErrorCode } from "@/lib/order-flow";

export const PROJECTS_SECTION_ID = "work";

export const PROJECT_SLUGS = [
  "meno-renderer",
  "qrhub-platform",
  "head2toes-ecommerce",
  "majarra-arabic-media",
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

export type UnderTheHoodTabId =
  | "overview"
  | "architecture"
  | "keyLogic"
  | "impactStack";

export interface ArchitectureLayer {
  step: string;
  title: string;
  detail: string;
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface CaseStudy {
  slug: ProjectSlug;
  featured?: boolean;
  hasOrderFlowDemo?: boolean;
  displayTitle: string;
  category: string;
  year: string;
  previewMetrics: string[];
  eyebrow: string;
  title: string;
  subtitle: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  publicUrl: string;
  publicLabel: string;
  overview: {
    problemTitle: string;
    problem: string;
    solutionTitle: string;
    solution: string;
    scopeTitle: string;
    scopePoints: string[];
  };
  architecture: {
    intro: string;
    layers: ArchitectureLayer[];
    confidentialityNote: string;
  };
  keyLogic: {
    intro: string;
    principles: string[];
    codeTitle: string;
    codeSnippet: string;
  };
  impactStack: {
    outcomesTitle: string;
    outcomes: string[];
    stackTitle: string;
    stackGroups: StackGroup[];
  };
}

export interface ProjectsUiCopy {
  section: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    countLabel: string;
    scrollHint: string;
    hoverViewLabel: string;
    featuredBadge: string;
    interactiveBadge: string;
    readCaseStudyCta: string;
    liveSiteCta: string;
    sanitizedPreviewTitle: string;
    sanitizedPreviewPoints: string[];
  };
  detail: {
    backToProjects: string;
    closeDrawerAriaLabel: string;
    roleLabel: string;
    periodLabel: string;
    locationLabel: string;
    liveLinkLabel: string;
    underTheHoodEyebrow: string;
    underTheHoodTitle: string;
    previousCaseStudy: string;
    nextCaseStudy: string;
    tabs: Array<{ id: UnderTheHoodTabId; label: string }>;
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

const PROJECTS_BY_LOCALE: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "meno-renderer",
      featured: true,
      hasOrderFlowDemo: true,
      displayTitle: "Meno",
      category: "Multi-Tenant SaaS",
      year: "2024 – Present",
      previewMetrics: ["ISR + REST", "Delivery / Pickup", "EN · AR RTL"],
      eyebrow: "Featured Case Study · Multi-Tenant SaaS",
      title: "Meno — Multi-Tenant Menu Renderer & Main Site",
      subtitle:
        "On-demand restaurant & business storefront engine with ISR hydration, Arabic/RTL theming, and WhatsApp order branching.",
      company: "Effective",
      role: "Frontend Developer",
      period: "May 2024 – Present",
      location: "United Arab Emirates",
      summary:
        "Built both the main Meno product website and the dynamic multi-tenant renderer that turns tenant menu configurations into fast, mobile-first digital storefronts with direct WhatsApp ordering.",
      highlights: [
        "Dynamic multi-tenant storefront rendering via ISR caching & REST API hydration",
        "Bilingual EN / Arabic RTL layout switching & locale-aware currency formatting",
        "Branching Delivery vs. Pickup checkout validation & structured WhatsApp payloads",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "ISR Caching",
        "Arabic / RTL",
      ],
      publicUrl: "https://qrhub.io/en/meno-digital-menu/",
      publicLabel: "qrhub.io/en/meno-digital-menu",
      overview: {
        problemTitle: "The Engineering Problem",
        problem:
          "Restaurants, cafés, and product businesses need instant, mobile-first digital menus with per-brand styling and direct WhatsApp ordering—without paying for heavy POS integrations or enduring slow client-side loading.",
        solutionTitle: "What Was Built",
        solution:
          "Delivered the main Meno marketing platform alongside the dynamic multi-tenant storefront renderer. Each business storefront resolves its tenant configuration from REST APIs, caches rendered output using Incremental Static Regeneration (ISR), adapts automatically between English LTR and Arabic RTL, and routes customers through branching Delivery or Pickup checkout rules.",
        scopeTitle: "Core Engineering Scope",
        scopePoints: [
          "Main Meno product marketing pages and conversion-focused entry flows",
          "Multi-tenant route resolution, ISR cache revalidation, and REST API data hydration",
          "Cart state synchronization with item modifiers, quantities, and currency formatting",
          "Mode-dependent Delivery vs. Pickup form rules and structured WhatsApp order output",
        ],
      },
      architecture: {
        intro:
          "Sanitized request-to-checkout architecture illustrating how a single Next.js App Router deployment serves isolated tenant storefronts without exposing private client endpoints or business repositories.",
        layers: [
          {
            step: "01",
            title: "Tenant & Locale Resolution",
            detail:
              "App Router dynamic segments parse tenant identifier and active locale (`en` / `ar`), setting document direction (`ltr` / `rtl`) before paint.",
          },
          {
            step: "02",
            title: "ISR Cache + REST Hydration",
            detail:
              "Server Components fetch tenant menu categories, items, zones, and branches from REST APIs with ISR caching for near-instant mobile TTFB.",
          },
          {
            step: "03",
            title: "Tenant Design Token Injection",
            detail:
              "Per-business branding, typography, and logical CSS spacing rules apply consistently across both LTR and RTL storefronts.",
          },
          {
            step: "04",
            title: "Branching Order State & WhatsApp Output",
            detail:
              "Pure TypeScript state engine evaluates cart totals, delivery zone minimums or pickup branch slots, and compiles a clean WhatsApp order message.",
          },
        ],
        confidentialityNote:
          "Confidentiality note: Live client restaurant URLs and private company GitHub repositories are intentionally omitted. The interactive Delivery vs. Pickup simulator below demonstrates the sanitized checkout state logic.",
      },
      keyLogic: {
        intro:
          "Checkout validation branches cleanly based on fulfillment mode so Delivery enforces zone, address, and minimum-order thresholds while Pickup zeros delivery fees and shifts validation to branch + pickup window.",
        principles: [
          "Single pure calculation function derives subtotal, delivery fee, shortfall, and typed error codes deterministically.",
          "Switching from Delivery to Pickup preserves cart lines while resetting delivery-only fees and minimum-order blockers.",
          "WhatsApp serializer normalizes RTL/LTR line structure so staff receive unambiguous item modifiers and fulfillment metadata.",
        ],
        codeTitle: "Sanitized Order Mode Branching Pattern (TypeScript)",
        codeSnippet: `function evaluateOrderMode(input: OrderInput, zone: Zone | null): OrderSummary {
  const subtotal = sumCartLines(input.cart);
  const errors: ValidationCode[] = [];

  if (input.mode === "delivery") {
    if (!zone) errors.push("MISSING_DELIVERY_ZONE");
    if (!input.address.trim()) errors.push("MISSING_ADDRESS");
    if (zone && subtotal < zone.minOrderAed) errors.push("BELOW_MINIMUM_ORDER");
    const fee = zone && subtotal > 0 ? zone.feeAed : 0;
    return { subtotal, fee, total: subtotal + fee, errors };
  }

  if (!input.branchId) errors.push("MISSING_PICKUP_BRANCH");
  if (!input.pickupTime) errors.push("MISSING_PICKUP_TIME");
  return { subtotal, fee: 0, total: subtotal, errors };
}`,
      },
      impactStack: {
        outcomesTitle: "Production Impact & Capabilities",
        outcomes: [
          "Unified one Next.js App Router codebase to power both the public Meno marketing site and dynamic multi-tenant storefronts.",
          "Eliminated client-side layout flickering across English LTR and Arabic RTL digital menus using logical CSS properties.",
          "Enabled direct WhatsApp order handoff with predictable zone fee calculation and pickup-mode zero-fee simplification.",
        ],
        stackTitle: "Technology Stack",
        stackGroups: [
          {
            category: "Framework & Language",
            items: ["Next.js App Router", "TypeScript (Strict)", "React"],
          },
          {
            category: "Data & Caching",
            items: ["REST APIs", "ISR Caching", "Payload Serialization"],
          },
          {
            category: "UI & Localization",
            items: ["Tailwind CSS", "Arabic / RTL", "WhatsApp Deep Links"],
          },
        ],
      },
    },
    {
      slug: "qrhub-platform",
      displayTitle: "QRHUB",
      category: "Dynamic QR SaaS",
      year: "2024 – Present",
      previewMetrics: ["10+ QR Products", "5 Verticals", "SEO Schema"],
      eyebrow: "Case Study · SaaS Web Platform",
      title: "QRHUB — All-in-One Dynamic QR SaaS Website",
      subtitle:
        "Flagship UAE SaaS platform architecture supporting 10+ dynamic QR products and multi-industry solution pages.",
      company: "Effective",
      role: "Frontend Developer",
      period: "May 2024 – Present",
      location: "United Arab Emirates",
      summary:
        "Engineered the flagship web platform for QRHUB, a UAE dynamic QR SaaS ecosystem covering 10+ dynamic products and tailored vertical solution pages with reusable design-system primitives.",
      highlights: [
        "10+ dynamic product showcases (vCard Plus, Landing Pages, Galleries, Playlists, Business Profiles)",
        "Multi-industry solution architecture (Restaurants, Hospitality, Healthcare, Education, Retail)",
        "Reusable Tailwind design system & structured SEO metadata",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "SEO Metadata",
        "Design System",
      ],
      publicUrl: "https://qrhub.io/en/",
      publicLabel: "qrhub.io/en",
      overview: {
        problemTitle: "The Product Challenge",
        problem:
          "QRHUB offers a broad suite of 10+ dynamic QR products alongside industry-specific landing flows. The platform needed a cohesive, search-discoverable frontend architecture that could scale across product verticals without duplicating layout logic.",
        solutionTitle: "What Was Built",
        solution:
          "Architected the flagship Next.js App Router web platform powered by a reusable component system, strict TypeScript content schemas, and structured SEO metadata across product and industry routes.",
        scopeTitle: "Product & Vertical Coverage",
        scopePoints: [
          "10+ dynamic QR product pages including vCard Plus, Landing Pages, Image Galleries, Video Playlists, and Business Profiles",
          "Vertical solution pages for Restaurants, Hospitality, Healthcare, Education, and Retail",
          "Shared UI primitives ensuring consistent typography, spacing, and conversion CTAs",
        ],
      },
      architecture: {
        intro:
          "Composable App Router content architecture designed to drive multiple product and industry landing routes from strongly typed schemas.",
        layers: [
          {
            step: "01",
            title: "Typed Content & Product Registry",
            detail:
              "Structured TypeScript definitions describe each QR product type, feature matrix, and industry vertical.",
          },
          {
            step: "02",
            title: "Composable Section Primitives",
            detail:
              "Reusable hero, use-case grid, FAQ, and comparison sections render uniformly across 10+ product pages.",
          },
          {
            step: "03",
            title: "SEO & Structured Metadata Layer",
            detail:
              "Dynamic Next.js metadata generation equips every product and industry solution route with clean titles, descriptions, and canonical links.",
          },
        ],
        confidentialityNote:
          "Confidentiality note: Internal SaaS dashboards and private repositories are kept confidential; public product pages are accessible via the verified qrhub.io link.",
      },
      keyLogic: {
        intro:
          "Using typed route registries and shared section templates avoids page-by-page copy-paste drift across 10+ dynamic QR offerings.",
        principles: [
          "Single registry maps product slugs and industry verticals to validated metadata and page modules.",
          "Reusable Tailwind section primitives enforce visual hierarchy and responsive breakpoints across all routes.",
        ],
        codeTitle: "Typed Product & Metadata Registry Pattern (TypeScript)",
        codeSnippet: `export interface QrProductDefinition {
  slug: string;
  category: "business" | "media" | "hospitality";
  seoTitle: string;
  seoDescription: string;
}

export function resolveProductMetadata(
  registry: readonly QrProductDefinition[],
  slug: string
) {
  const entry = registry.find((item) => item.slug === slug);
  if (!entry) return null;
  return { title: entry.seoTitle, description: entry.seoDescription };
}`,
      },
      impactStack: {
        outcomesTitle: "Engineering Outcomes",
        outcomes: [
          "Enabled rapid rollout of 10+ dynamic QR product pages and multi-industry solution pages from a unified component system.",
          "Established clean technical SEO metadata and fast Server Component rendering across public acquisition pages.",
        ],
        stackTitle: "Technology Stack",
        stackGroups: [
          {
            category: "Frontend Core",
            items: ["Next.js App Router", "TypeScript", "React Server Components"],
          },
          {
            category: "Styling & SEO",
            items: ["Tailwind CSS", "Structured Metadata", "Reusable Design System"],
          },
        ],
      },
    },
    {
      slug: "head2toes-ecommerce",
      displayTitle: "Head2toes.ae",
      category: "UAE E-Commerce",
      year: "2020 – Present",
      previewMetrics: ["4,000+ SKUs", "UAE Live Store", "Checkout UX"],
      eyebrow: "Case Study · Live UAE E-Commerce",
      title: "Head2toes.ae — UAE Beauty & Cosmetics Storefront",
      subtitle:
        "Long-term technical ownership and scaling of a live UAE online beauty retailer with 4,000+ branded products.",
      company: "Head2toes.ae",
      role: "Website Administrator",
      period: "Nov 2020 – Present",
      location: "United Arab Emirates",
      summary:
        "Over 5+ years operating, maintaining, and optimizing a live UAE beauty and cosmetics e-commerce storefront serving 4,000+ branded SKUs with dependable catalog UX and checkout stability.",
      highlights: [
        "Long-term live production ownership since Nov 2020",
        "4,000+ branded beauty & cosmetics products managed in catalog",
        "Ongoing storefront performance, taxonomy clarity & checkout reliability",
      ],
      stack: [
        "E-Commerce Architecture",
        "Catalog Management",
        "Performance Optimization",
        "Checkout UX",
      ],
      publicUrl: "https://head2toes.ae/",
      publicLabel: "head2toes.ae",
      overview: {
        problemTitle: "The Operational Challenge",
        problem:
          "Managing a high-SKU beauty and cosmetics storefront in the UAE requires continuous catalog hygiene, responsive product discovery across 4,000+ items, fast mobile browsing, and zero-friction checkout stability.",
        solutionTitle: "Production Ownership",
        solution:
          "Served as long-term Website Administrator from November 2020 to present—maintaining catalog architecture, brand/category navigation, asset performance, and reliable customer checkout flows.",
        scopeTitle: "Key Responsibilities",
        scopePoints: [
          "End-to-end administration of a live production UAE e-commerce storefront",
          "Structuring and maintaining 4,000+ branded cosmetics SKUs, pricing, and brand collections",
          "Performance optimization for image-heavy product listings and mobile shoppers",
          "Checkout UX verification and continuous operational stability",
        ],
      },
      architecture: {
        intro:
          "Production e-commerce operational workflow balancing large-catalog discoverability with storefront speed and checkout reliability.",
        layers: [
          {
            step: "01",
            title: "Catalog & Brand Taxonomy",
            detail:
              "Structured categorization across 4,000+ branded beauty products so shoppers locate brands, shades, and skincare lines effortlessly.",
          },
          {
            step: "02",
            title: "Storefront Asset & Speed Hygiene",
            detail:
              "Image optimization and frontend asset discipline to keep media-rich category pages responsive on UAE mobile networks.",
          },
          {
            step: "03",
            title: "Cart & Checkout Stability",
            detail:
              "Continuous monitoring and testing of add-to-cart, shipping calculation, and order completion flows.",
          },
        ],
        confidentialityNote:
          "Note: All store revenue and private customer/analytics data remain strictly confidential; public storefront is live at head2toes.ae.",
      },
      keyLogic: {
        intro:
          "Large-scale cosmetics catalogs succeed when taxonomy normalization, stock state clarity, and checkout validation stay consistent across thousands of SKUs.",
        principles: [
          "Predictable category/brand indexing keeps navigation fast even at 4,000+ product scale.",
          "Graceful out-of-stock handling and clear variant presentation protect checkout completion.",
        ],
        codeTitle: "Catalog Filtering & Stock Readiness Guard (Illustrative TS)",
        codeSnippet: `export interface CatalogSku {
  id: string;
  brand: string;
  inStock: boolean;
  priceAed: number;
}

export function getPurchasableByBrand(skus: readonly CatalogSku[], brand: string) {
  const normalized = brand.trim().toLowerCase();
  return skus.filter(
    (sku) => sku.inStock && sku.priceAed > 0 && sku.brand.toLowerCase() === normalized
  );
}`,
      },
      impactStack: {
        outcomesTitle: "Verified Storefront Continuity",
        outcomes: [
          "Sustained continuous live production operations for a UAE e-commerce storefront since November 2020.",
          "Maintained structured discovery and checkout reliability across 4,000+ branded cosmetics and beauty products.",
        ],
        stackTitle: "Core Capabilities",
        stackGroups: [
          {
            category: "Commerce Operations",
            items: ["Catalog Architecture (4,000+ SKUs)", "Checkout UX", "Order Flow QA"],
          },
          {
            category: "Web Engineering",
            items: ["Performance Optimization", "Mobile Storefront UX", "Production Administration"],
          },
        ],
      },
    },
    {
      slug: "majarra-arabic-media",
      displayTitle: "Majarra",
      category: "Enterprise Arabic Media",
      year: "2022 – 2024",
      previewMetrics: ["HBR & MIT Tech", "RTL Typography", "High Traffic"],
      eyebrow: "Case Study · Enterprise Arabic Media",
      title: "Majarra (مجرة) — Enterprise Arabic / RTL Digital Network",
      subtitle:
        "Enterprise Arabic/RTL web development across MENA's premier digital knowledge publications.",
      company: "Majarra (مجرة)",
      role: "WordPress Developer",
      period: "Apr 2022 – Jan 2024",
      location: "United Arab Emirates",
      summary:
        "Nearly 2 years building and maintaining high-traffic Arabic/RTL web experiences across MENA's flagship knowledge network, including Harvard Business Review Arabia, MIT Technology Review Arabia, Popular Science Arabia, and Manhom.",
      highlights: [
        "Enterprise Arabic typography & strict RTL layout discipline",
        "High-traffic editorial publishing systems across flagship MENA titles",
        "Cross-publication UI consistency across HBR Arabia, MIT Tech Review Arabia & Manhom",
      ],
      stack: [
        "Arabic / RTL Engineering",
        "Publishing Systems",
        "High-Traffic UX",
        "WordPress",
      ],
      publicUrl: "https://manhom.com/en/companies/majarra/",
      publicLabel: "manhom.com/en/companies/majarra",
      overview: {
        problemTitle: "The Publishing Challenge",
        problem:
          "Enterprise Arabic knowledge publications serve millions of readers who expect effortless long-form readability, crisp Arabic typography, reliable content layouts, and zero directional layout bugs across desktop and mobile viewports.",
        solutionTitle: "What Was Delivered",
        solution:
          "Developed web features, responsive templates, and publishing UI components across Majarra's ecosystem (Harvard Business Review Arabia, MIT Technology Review Arabia, Popular Science Arabia, and Manhom) with strict attention to Arabic RTL typography and content UX.",
        scopeTitle: "Network Titles Supported",
        scopePoints: [
          "Harvard Business Review Arabia (هارفارد بزنس ريفيو العربية)",
          "MIT Technology Review Arabia (إم آي تي تكنولوجي ريفيو العربية)",
          "Popular Science Arabia (العلوم للعموم)",
          "Manhom (منهم — Arab Biographical & Company Directory)",
        ],
      },
      architecture: {
        intro:
          "RTL-first editorial publishing layer engineered for long-form Arabic content, mixed-direction technical terms, and high-traffic reading sessions.",
        layers: [
          {
            step: "01",
            title: "RTL Typography & Reading Hierarchy",
            detail:
              "Line-height, measure, and font-weight tuning tailored specifically for Arabic script density and readability.",
          },
          {
            step: "02",
            title: "Directional Component Mirroring",
            detail:
              "Logical margins, paddings, breadcrumbs, cards, and navigation bars ensuring bidirectional (Arabic + embedded English terms) clarity.",
          },
          {
            step: "03",
            title: "High-Traffic Editorial Templates",
            detail:
              "Modular WordPress templates structured for fast article rendering, media embeds, and directory indexing.",
          },
        ],
        confidentialityNote:
          "Note: Internal editorial tooling and proprietary publishing metrics remain confidential to Majarra.",
      },
      keyLogic: {
        intro:
          "Arabic enterprise publishing demands strict bidirectional discipline—keeping Arabic flow right-to-left while ensuring embedded English acronyms, numbers, and code/data markers align predictably.",
        principles: [
          "Use CSS logical properties (`margin-inline`, `padding-inline`, `text-align: start`) so layouts mirror cleanly without duplicate stylesheets.",
          "Isolate mixed LTR strings inside RTL paragraphs cleanly to prevent punctuation reordering.",
        ],
        codeTitle: "Logical Direction & Mixed-Script Helper (TypeScript)",
        codeSnippet: `export function getDirectionalProps(locale: "en" | "ar") {
  const isRtl = locale === "ar";
  return {
    lang: locale,
    dir: isRtl ? ("rtl" as const) : ("ltr" as const),
    slideOffsetX: isRtl ? 16 : -16,
  };
}`,
      },
      impactStack: {
        outcomesTitle: "Engineering Discipline Established",
        outcomes: [
          "Delivered nearly 2 years of production web development across MENA's premier Arabic digital knowledge network.",
          "Built deep mastery of Arabic/RTL typography, directional CSS mirroring, and high-traffic editorial UX—foundations now carried directly into bilingual Next.js applications.",
        ],
        stackTitle: "Technology & Publishing Stack",
        stackGroups: [
          {
            category: "Publishing & Frontend",
            items: ["WordPress", "PHP / Templating", "Responsive CSS", "JavaScript"],
          },
          {
            category: "Arabic / RTL Craft",
            items: ["RTL Layout Systems", "Arabic Typography", "High-Traffic Content UX"],
          },
        ],
      },
    },
  ],
  ar: [
    {
      slug: "meno-renderer",
      featured: true,
      hasOrderFlowDemo: true,
      displayTitle: "Meno",
      category: "SaaS متعدد المستأجرين",
      year: "2024 – الآن",
      previewMetrics: ["ISR + REST", "توصيل / استلام", "EN · عربي RTL"],
      eyebrow: "دراسة حالة رئيسية · SaaS متعدد المستأجرين",
      title: "Meno — محرك القوائم متعدد المستأجرين والموقع الرئيسي",
      subtitle:
        "محرك واجهات فوري للمطاعم والمتاجر مع تخزين ISR وتخصيص عربي RTL ومنطق طلبات واتساب.",
      company: "Effective",
      role: "مطور واجهات أمامية",
      period: "مايو 2024 – الآن",
      location: "الإمارات العربية المتحدة",
      summary:
        "بناء الموقع الرئيسي لمنصة Meno إلى جانب المحرك الديناميكي متعدد المستأجرين الذي يحول إعدادات كل مطعم أو نشاط إلى متجر إلكتروني فوري متوافق مع الجوال مع طلب مباشر عبر واتساب.",
      highlights: [
        "محرك عرض ديناميكي متعدد المستأجرين باستخدام ISR caching وواجهات REST API",
        "تبديل فوري بين الإنجليزية LTR والعربية RTL مع تنسيق العملات",
        "منطق متفرع للتوصيل مقابل الاستلام وتوليد رسالة طلب واتساب منظمة",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "ISR Caching",
        "العربية / RTL",
      ],
      publicUrl: "https://qrhub.io/en/meno-digital-menu/",
      publicLabel: "qrhub.io/en/meno-digital-menu",
      overview: {
        problemTitle: "التحدي الهندسي",
        problem:
          "تحتاج المطاعم والمقاهي والأنشطة التجارية إلى قوائم رقمية فورية تعمل بأعلى سرعة على الجوال مع هوية بصرية خاصة بكل علامة وطلب مباشر عبر واتساب، دون تكاليف ربط أنظمة نقاط بيع ثقيلة أو بطء في التحميل.",
        solutionTitle: "ما تم بناؤه",
        solution:
          "تطوير الموقع التعريفي الرئيسي لمنصة Meno مع محرك العرض الديناميكي متعدد المستأجرين. يقوم المحرك بجلب إعدادات كل متجر عبر REST APIs وتخزينها باستخدام ISR، وتكييف الاتجاه تلقائياً بين الإنجليزية LTR والعربية RTL، وإدارة مسارات التحقق للتوصيل والاستلام.",
        scopeTitle: "نطاق العمل الهندسي",
        scopePoints: [
          "بناء صفحات المنتج الرئيسية لمنصة Meno وتجربة العرض التفاعلية",
          "حل مسارات المستأجرين الديناميكية وإعادة التحقق عبر ISR وتكامل REST APIs",
          "مزامنة حالة السلة والإضافات والكميات وتنسيق الأسعار ثنائي اللغة",
          "تنفيذ منطق التوصيل مقابل الاستلام وتنسيق رسائل الطلب عبر واتساب",
        ],
      },
      architecture: {
        intro:
          "مخطط معماري مبسط يوضح كيف يخدم نشر واحد من Next.js App Router واجهات متعددة المستأجرين دون كشف روابط العملاء الخاصة أو المستودعات الداخلية.",
        layers: [
          {
            step: "01",
            title: "تحديد المستأجر واللغة",
            detail:
              "تحلل مقاطع App Router الديناميكية معرف النشاط واللغة النشطة (`en` / `ar`) وتضبط اتجاه المستند (`ltr` / `rtl`) قبل العرض.",
          },
          {
            step: "02",
            title: "تخزين ISR + جلب بيانات REST",
            detail:
              "تجلب Server Components التصنيفات والأصناف ومناطق التوصيل والفروع من REST APIs مع ISR لسرعة استجابة فائقة على الجوال.",
          },
          {
            step: "03",
            title: "حقن هوية النشاط والتنسيق المنطقي",
            detail:
              "تُطبق ألوان العلامة والخطوط وفئات CSS المنطقية بتناسق تام في اللغتين العربية والإنجليزية.",
          },
          {
            step: "04",
            title: "محرك التفرع للطلب وإخراج واتساب",
            detail:
              "يحسب محرك TypeScript النقي المجموع ورسوم المنطقة أو شروط الاستلام ويصيغ رسالة واتساب جاهزة للإرسال.",
          },
        ],
        confidentialityNote:
          "ملاحظة سرية: تم إخفاء روابط المطاعم الخاصة بالعملاء ومستودعات الشركة الخاصة التزاماً بالسرية. المحاكي التفاعلي أدناه يعرض منطق التوصيل مقابل الاستلام بشكل تجريبي وآمن.",
      },
      keyLogic: {
        intro:
          "يتفرع منطق التحقق والحساب بوضوح حسب نوع الطلب: فالتوصيل يفرض التحقق من المنطقة والعنوان والحد الأدنى للطلب، بينما الاستلام يصفر رسوم التوصيل ويتحقق من الفرع ووقت الاستلام.",
        principles: [
          "دالة حساب نقية واحدة تستخرج المجموع الفرعي ورسوم التوصيل والفرق المتبقي ورموز الأخطاء بدقة.",
          "التبديل من التوصيل إلى الاستلام يحافظ على عناصر السلة مع إزالة قيود الحد الأدنى ورسوم التوصيل فوراً.",
          "منسّق رسالة واتساب يضبط السطور والإضافات بوضوح في العربية والإنجليزية لفريق التجهيز.",
        ],
        codeTitle: "نمط تفرع منطق التوصيل مقابل الاستلام (TypeScript)",
        codeSnippet: `function evaluateOrderMode(input: OrderInput, zone: Zone | null): OrderSummary {
  const subtotal = sumCartLines(input.cart);
  const errors: ValidationCode[] = [];

  if (input.mode === "delivery") {
    if (!zone) errors.push("MISSING_DELIVERY_ZONE");
    if (!input.address.trim()) errors.push("MISSING_ADDRESS");
    if (zone && subtotal < zone.minOrderAed) errors.push("BELOW_MINIMUM_ORDER");
    const fee = zone && subtotal > 0 ? zone.feeAed : 0;
    return { subtotal, fee, total: subtotal + fee, errors };
  }

  if (!input.branchId) errors.push("MISSING_PICKUP_BRANCH");
  if (!input.pickupTime) errors.push("MISSING_PICKUP_TIME");
  return { subtotal, fee: 0, total: subtotal, errors };
}`,
      },
      impactStack: {
        outcomesTitle: "الأثر الهندسي والقدرات",
        outcomes: [
          "توحيد قاعدة كود Next.js App Router واحدة لتشغيل موقع Meno الرئيسي ومحرك المتاجر متعدد المستأجرين.",
          "تقديم قوائم ثنائية اللغة خالية من أخطاء الاتجاه باستخدام الخصائص المنطقية في Tailwind CSS.",
          "تسهيل إتمام الطلبات عبر واتساب مع حساب دقيق لرسوم المناطق أو الاستلام المجاني من الفرع.",
        ],
        stackTitle: "التقنيات المستخدمة",
        stackGroups: [
          {
            category: "إطار العمل واللغة",
            items: ["Next.js App Router", "TypeScript (Strict)", "React"],
          },
          {
            category: "البيانات والتخزين المؤقت",
            items: ["REST APIs", "ISR Caching", "تنسيق البيانات"],
          },
          {
            category: "الواجهات والتعريب",
            items: ["Tailwind CSS", "العربية / RTL", "روابط WhatsApp"],
          },
        ],
      },
    },
    {
      slug: "qrhub-platform",
      displayTitle: "QRHUB",
      category: "منصة QR ديناميكية",
      year: "2024 – الآن",
      previewMetrics: ["+10 منتجات QR", "5 قطاعات", "بيانات SEO"],
      eyebrow: "دراسة حالة · منصة SaaS",
      title: "QRHUB — منصة SaaS الشاملة لرموز QR الديناميكية",
      subtitle:
        "المنصة الرئيسية لمنظومة QRHUB في الإمارات لدعم أكثر من 10 منتجات ديناميكية وصفحات الحلول القطاعية.",
      company: "Effective",
      role: "مطور واجهات أمامية",
      period: "مايو 2024 – الآن",
      location: "الإمارات العربية المتحدة",
      summary:
        "هندسة الموقع الرئيسي لمنظومة QRHUB في الإمارات، والتي تغطي أكثر من 10 منتجات QR ديناميكية وصفحات حلول مخصصة لمختلف القطاعات عبر نظام تصميم قابل لإعادة الاستخدام.",
      highlights: [
        "أكثر من 10 منتجات ديناميكية (vCard Plus، صفحات الهبوط، المعارض، قوائم الفيديو، ملفات الأعمال)",
        "صفحات حلول لمختلف القطاعات (المطاعم، الضيافة، الرعاية الصحية، التعليم، التجزئة)",
        "نظام تصميم موحد وبيانات وصفية منظمة لتحسين محركات البحث (SEO)",
      ],
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Tailwind CSS",
        "SEO Metadata",
        "نظام تصميم موحد",
      ],
      publicUrl: "https://qrhub.io/en/",
      publicLabel: "qrhub.io/en",
      overview: {
        problemTitle: "تحدي المنصة",
        problem:
          "تقدم QRHUB حزمة واسعة تتجاوز 10 منتجات QR ديناميكية إلى جانب حلول مخصصة لقطاعات متعددة. تطلبت المنصة بنية واجهات مرنة وقابلة للظهور في محركات البحث دون تكرار الكود بين الصفحات.",
        solutionTitle: "ما تم بناؤه",
        solution:
          "بناء المنصة الرئيسية باستخدام Next.js App Router ومكونات قابلة لإعادة الاستخدام ومخططات TypeScript صارمة، مع توليد بيانات SEO مهيكلة لكل صفحة منتج أو قطاع.",
        scopeTitle: "نطاق المنتجات والقطاعات",
        scopePoints: [
          "أكثر من 10 صفحات منتجات تشمل vCard Plus وصفحات الهبوط ومعارض الصور وقوائم الفيديو وملفات الأعمال",
          "صفحات حلول لقطاعات المطاعم والضيافة والرعاية الصحية والتعليم والتجزئة",
          "مكونات واجهة مشتركة تضمن اتساق الخطوط والتباعد ودعوات الإجراء",
        ],
      },
      architecture: {
        intro:
          "معمارية صفحات مركّبة في App Router تعتمد على مخططات بيانات موثقة لتوليد صفحات المنتجات والقطاعات بسلاسة.",
        layers: [
          {
            step: "01",
            title: "سجل المنتجات والمحتوى الموثق",
            detail:
              "توصيف أنواع المنتجات العشرة والحلول القطاعية عبر واجهات TypeScript صارمة.",
          },
          {
            step: "02",
            title: "مكونات أقسام قابلة لإعادة الاستخدام",
            detail:
              "أقسام موحدة للعناوين والميزات والأسئلة الشائعة تعمل بتناسق عبر كافة صفحات المنصة.",
          },
          {
            step: "03",
            title: "طبقة SEO والبيانات المهيكلة",
            detail:
              "توليد Metadata ديناميكي في Next.js يضمن جاهزية كل مسار لمحركات البحث.",
          },
        ],
        confidentialityNote:
          "ملاحظة سرية: لوحات التحكم الداخلية والمستودعات البرمجية خاصة بالشركة؛ ويمكن تصفح المنصة العامة عبر الرابط الموثق.",
      },
      keyLogic: {
        intro:
          "الاعتماد على سجل مسارات موثق وقوالب أقسام مشتركة يمنع تكرار الشيفرة ويضمن اتساق الهوية عبر أكثر من 10 منتجات.",
        principles: [
          "سجل مركزي يربط مسار كل منتج أو قطاع بالبيانات الوصفية ومحتوى الصفحة.",
          "مكونات Tailwind موحدة تحافظ على التجاوب والتسلسل البصري في كل المسارات.",
        ],
        codeTitle: "نمط سجل المنتجات والبيانات الوصفية (TypeScript)",
        codeSnippet: `export interface QrProductDefinition {
  slug: string;
  category: "business" | "media" | "hospitality";
  seoTitle: string;
  seoDescription: string;
}

export function resolveProductMetadata(
  registry: readonly QrProductDefinition[],
  slug: string
) {
  const entry = registry.find((item) => item.slug === slug);
  if (!entry) return null;
  return { title: entry.seoTitle, description: entry.seoDescription };
}`,
      },
      impactStack: {
        outcomesTitle: "النتائج الهندسية",
        outcomes: [
          "تسريع إطلاق أكثر من 10 صفحات منتجات وصفحات حلول قطاعية من نظام مكونات موحد.",
          "تحسين البنية الدلالية وأداء العرض عبر خوادم Next.js في صفحات الاستحواذ العامة.",
        ],
        stackTitle: "التقنيات المستخدمة",
        stackGroups: [
          {
            category: "الأساس البرمجي",
            items: ["Next.js App Router", "TypeScript", "React Server Components"],
          },
          {
            category: "التصميم وSEO",
            items: ["Tailwind CSS", "Structured Metadata", "نظام تصميم موحد"],
          },
        ],
      },
    },
    {
      slug: "head2toes-ecommerce",
      displayTitle: "Head2toes.ae",
      category: "تجارة إلكترونية إماراتية",
      year: "2020 – الآن",
      previewMetrics: ["+4,000 منتج", "متجر إماراتي حي", "تجربة الدفع"],
      eyebrow: "دراسة حالة · تجارة إلكترونية حية",
      title: "Head2toes.ae — متجر مستحضرات التجميل في الإمارات",
      subtitle:
        "إدارة وتطوير مستمر لمتجر إلكتروني إماراتي حي يضم أكثر من 4,000 منتج تجميل وعناية بالبشرة.",
      company: "Head2toes.ae",
      role: "مدير ومطور الموقع الإلكتروني",
      period: "نوفمبر 2020 – الآن",
      location: "الإمارات العربية المتحدة",
      summary:
        "أكثر من 5 سنوات في تشغيل وإدارة وتحسين متجر إلكتروني إماراتي يضم أكثر من 4,000 منتج تجميل وعناية بالبشرة، مع التركيز على تنظيم الكتالوج وسرعة التصفح واستقرار الدفع.",
      highlights: [
        "مسؤولية إنتاجية مستمرة على متجر حي منذ نوفمبر 2020",
        "إدارة كتالوج يضم أكثر من 4,000 منتج وعلامة تجارية أصلية",
        "تحسين الأداء وهيكلة التصنيفات واستقرار مسار إتمام الشراء",
      ],
      stack: [
        "هندسة التجارة الإلكترونية",
        "إدارة الكتالوج",
        "تحسين الأداء",
        "تجربة إتمام الشراء",
      ],
      publicUrl: "https://head2toes.ae/",
      publicLabel: "head2toes.ae",
      overview: {
        problemTitle: "التحدي التشغيلي",
        problem:
          "يتطلب تشغيل متجر تجميل كبير في الإمارات تحديثاً مستمراً للكتالوج، وتصفحاً سلساً عبر أكثر من 4,000 منتج على الجوال، واستقراراً تاماً في خطوات السلة وإتمام الشراء.",
        solutionTitle: "الإدارة والتحسين المستمر",
        solution:
          "تولي الإدارة التقنية للموقع منذ نوفمبر 2020 حتى الآن، بما يشمل تنظيم بنية التصنيفات والعلامات التجارية، وتحسين سرعة صفحات المنتجات، وضمان موثوقية تجربة الشراء.",
        scopeTitle: "أبرز المسؤوليات",
        scopePoints: [
          "إدارة تقنية شاملة لمتجر تجارة إلكترونية حي في الإمارات",
          "تنظيم وصيانة كتالوج يضم أكثر من 4,000 منتج ومجموعات العلامات التجارية",
          "تحسين أداء الصور وصفحات القوائم لمتصفحي الهواتف الذكية",
          "اختبار ومراقبة مسارات السلة والدفع لضمان استقرار العمليات",
        ],
      },
      architecture: {
        intro:
          "منهجية تشغيل متكاملة توازن بين سهولة الوصول إلى آلاف المنتجات وسرعة المتجر وموثوقية الدفع.",
        layers: [
          {
            step: "01",
            title: "هيكلة الكتالوج والعلامات التجارية",
            detail:
              "تصنيف دقيق لأكثر من 4,000 منتج لتسهيل التصفية حسب العلامة والفئة.",
          },
          {
            step: "02",
            title: "تحسين الأصول وسرعة التصفح",
            detail:
              "ضغط الصور وضبط تحميل موارد الواجهة للحفاظ على سرعة القوائم الغنية بالصور.",
          },
          {
            step: "03",
            title: "استقرار السلة وإتمام الطلب",
            detail:
              "متابعة مستمرة لحسابات الشحن وتحديثات المخزون وتدفق الطلبات.",
          },
        ],
        confidentialityNote:
          "ملاحظة: جميع بيانات المبيعات والعملاء التحليلية خاصة بالمتجر؛ ويمكن زيارة الواجهة الحية عبر head2toes.ae.",
      },
      keyLogic: {
        intro:
          "نجاح المتاجر ذات الكتالوج الواسع يعتمد على توحيد التصنيفات، وضوح حالة التوفر، وصحة بيانات السلة قبل الانتقال للدفع.",
        principles: [
          "فهرسة متسقة للعلامات والفئات تحافظ على سلاسة البحث في كتالوج 4,000+ منتج.",
          "التحقق الصارم من توفر المخزون والأسعار يمنع تعثر الطلبات أثناء الدفع.",
        ],
        codeTitle: "نمط التحقق من جاهزية الكتالوج والطلب (TypeScript توضيحي)",
        codeSnippet: `export interface CatalogSku {
  id: string;
  brand: string;
  inStock: boolean;
  priceAed: number;
}

export function getPurchasableByBrand(skus: readonly CatalogSku[], brand: string) {
  const normalized = brand.trim().toLowerCase();
  return skus.filter(
    (sku) => sku.inStock && sku.priceAed > 0 && sku.brand.toLowerCase() === normalized
  );
}`,
      },
      impactStack: {
        outcomesTitle: "الاستمرارية والاعتمادية",
        outcomes: [
          "الحفاظ على تشغيل إنتاجي مستمر ومستقر لمتجر إلكتروني إماراتي منذ نوفمبر 2020.",
          "دعم تجربة تصفح وشراء موثوقة لكتالوج يتجاوز 4,000 منتج تجميل وعناية بالبشرة.",
        ],
        stackTitle: "الخبرات والمهارات المطبقة",
        stackGroups: [
          {
            category: "إدارة التجارة الإلكترونية",
            items: ["هيكلة الكتالوج (+4,000 منتج)", "تجربة الدفع", "جودة مسار الطلب"],
          },
          {
            category: "هندسة الويب",
            items: ["تحسين الأداء", "تجربة المتاجر على الجوال", "إدارة الإنتاج المستمرة"],
          },
        ],
      },
    },
    {
      slug: "majarra-arabic-media",
      displayTitle: "مجرة",
      category: "إعلام عربي مؤسسي",
      year: "2022 – 2024",
      previewMetrics: ["هارفارد وMIT", "طباعة RTL", "زيارات عالية"],
      eyebrow: "دراسة حالة · إعلام عربي مؤسسي",
      title: "مجرة (Majarra) — شبكة الإعلام المعرفي العربي",
      subtitle:
        "هندسة واجهات عربية RTL احترافية عبر أبرز منصات المعرفة الرقمية في المنطقة.",
      company: "مجرة (Majarra)",
      role: "مطور WordPress",
      period: "أبريل 2022 – يناير 2024",
      location: "الإمارات العربية المتحدة",
      summary:
        "قرابة عامين في تطوير تجارب الويب عبر أكبر شبكة معرفة عربية في الشرق الأوسط، بما في ذلك هارفارد بزنس ريفيو العربية وMIT تكنولوجي ريفيو العربية والعلوم للعموم ومنهم.",
      highlights: [
        "انضباط عالٍ في الطباعة العربية وهندسة واجهات RTL المؤسسية",
        "أنظمة نشر عالية الزيارات عبر أشهر المنصات المعرفية العربية",
        "تناسق بصري وتقني عبر هارفارد بزنس ريفيو وMIT تكنولوجي ريفيو ومنهم",
      ],
      stack: [
        "هندسة العربية RTL",
        "أنظمة النشر الرقمي",
        "تجربة محتوى عالية الزيارات",
        "WordPress",
      ],
      publicUrl: "https://manhom.com/en/companies/majarra/",
      publicLabel: "manhom.com/en/companies/majarra",
      overview: {
        problemTitle: "تحدي النشر العربي المؤسسي",
        problem:
          "تخدم المنصات المعرفية العربية الرائدة ملايين القراء وتحتاج إلى قراءة مريحة للمقالات الطويلة، وخطوط عربية متقنة، وتخطيطات RTL خالية تماماً من أخطاء الاتجاه عبر الجوال وسطح المكتب.",
        solutionTitle: "ما تم تقديمه",
        solution:
          "تطوير ميزات الويب والقوالب المتجاوبة ومكونات النشر عبر منصات شبكة مجرة (هارفارد بزنس ريفيو العربية، MIT تكنولوجي ريفيو العربية، العلوم للعموم، ومنهم) مع التزام صارم بجودة العرض العربي RTL.",
        scopeTitle: "المنصات المشمولة في الشبكة",
        scopePoints: [
          "هارفارد بزنس ريفيو العربية (Harvard Business Review Arabia)",
          "إم آي تي تكنولوجي ريفيو العربية (MIT Technology Review Arabia)",
          "العلوم للعموم (Popular Science Arabia)",
          "منهم (Manhom — دليل الشخصيات والمؤسسات العربية)",
        ],
      },
      architecture: {
        intro:
          "طبقة عرض تحريرية مصممة لمتطلبات القراءة العربية الطويلة والمصطلحات التقنية ثنائية الاتجاه والزيارات المرتفعة.",
        layers: [
          {
            step: "01",
            title: "ضبط الطباعة والخطوط العربية",
            detail:
              "توازن مدروس لارتفاع الأسطر وعرض الفقرات وأوزان الخطوط لراحة القراءة العربية.",
          },
          {
            step: "02",
            title: "عكس الاتجاه بالخصائص المنطقية",
            detail:
              "استخدام الهوامش والمسافات المنطقية لضمان تناسق القوائم والبطاقات والمحتوى ثنائي اللغة.",
          },
          {
            step: "03",
            title: "قوالب نشر عالية الأداء",
            detail:
              "قوالب WordPress معيارية تدعم المقالات والأدلة الموسوعية وسرعة العرض.",
          },
        ],
        confidentialityNote:
          "ملاحظة: أدوات التحرير الداخلية ومؤشرات الأداء التحريرية تظل سرية وخاصة بمؤسسة مجرة.",
      },
      keyLogic: {
        intro:
          "يتطلب النشر المؤسسي بالعربية انضباطاً دقيقاً في الاتجاه ثنائي اللغة بحيث تتدفق النصوص العربية من اليمين لليسار مع بقاء المصطلحات والأرقام الإنجليزية منضبطة.",
        principles: [
          "الاعتماد على خصائص CSS المنطقية (`margin-inline`، `padding-inline`، `text-align: start`) يمنع ازدواجية ملفات التنسيق.",
          "توحيد اتجاه الحركة والإزاحات التفاعلية في واجهات RTL.",
        ],
        codeTitle: "نمط ضبط الاتجاه والخصائص المنطقية (TypeScript)",
        codeSnippet: `export function getDirectionalProps(locale: "en" | "ar") {
  const isRtl = locale === "ar";
  return {
    lang: locale,
    dir: isRtl ? ("rtl" as const) : ("ltr" as const),
    slideOffsetX: isRtl ? 16 : -16,
  };
}`,
      },
      impactStack: {
        outcomesTitle: "الخبرة الهندسية المكتسبة",
        outcomes: [
          "قرابة عامين من تطوير الويب الإنتاجي عبر أبرز شبكة محتوى معرفي عربي في الشرق الأوسط.",
          "إتقان عميق لطباعة الويب العربية وأنظمة RTL وتجربة القراءة عالية الزيارات، وهي ركيزة أساسية في تطبيقات Next.js ثنائية اللغة اليوم.",
        ],
        stackTitle: "التقنيات وأدوات النشر",
        stackGroups: [
          {
            category: "النشر والواجهات",
            items: ["WordPress", "PHP / القوالب", "CSS متجاوب", "JavaScript"],
          },
          {
            category: "هندسة العربية / RTL",
            items: ["أنظمة تخطيط RTL", "الطباعة العربية", "تجربة المحتوى الكثيف"],
          },
        ],
      },
    },
  ],
};

const PROJECTS_UI_COPY: Record<Locale, ProjectsUiCopy> = {
  en: {
    section: {
      id: PROJECTS_SECTION_ID,
      eyebrow: "Selected Case Studies",
      title: "Production Systems & Architecture",
      description:
        "Deep dives into bilingual Next.js platforms, multi-tenant storefronts, UAE e-commerce operations, and enterprise Arabic media.",
      countLabel: "04",
      scrollHint: "Scroll to explore",
      hoverViewLabel: "View",
      featuredBadge: "Featured Engineering Showcase",
      interactiveBadge: "Interactive Demo Inside",
      readCaseStudyCta: "Inspect Case Study",
      liveSiteCta: "Public Link",
      sanitizedPreviewTitle: "Under the Hood · Meno Flow",
      sanitizedPreviewPoints: [
        "Dynamic tenant resolution + ISR caching",
        "Branching Delivery vs. Pickup validation",
        "Bilingual EN / AR WhatsApp order output",
      ],
    },
    detail: {
      backToProjects: "Back to Case Studies",
      closeDrawerAriaLabel: "Close project drawer",
      roleLabel: "Role",
      periodLabel: "Timeline",
      locationLabel: "Location",
      liveLinkLabel: "Public Reference",
      underTheHoodEyebrow: "Engineering Breakdown",
      underTheHoodTitle: "Under the Hood",
      previousCaseStudy: "Previous Case Study",
      nextCaseStudy: "Next Case Study",
      tabs: [
        { id: "overview", label: "Overview" },
        { id: "architecture", label: "Architecture" },
        { id: "keyLogic", label: "Key Logic" },
        { id: "impactStack", label: "Impact & Stack" },
      ],
    },
    orderDemo: {
      eyebrow: "Interactive Engineering Showcase",
      title: "Meno Delivery vs. Pickup Order Flow Simulator",
      description:
        "Live demonstration of the pure TypeScript checkout state engine powering branching fee calculation, minimum-order checks, and structured WhatsApp order generation.",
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
        BELOW_MINIMUM_ORDER: "Subtotal is below the selected zone minimum order.",
        MISSING_PICKUP_BRANCH: "Select a pickup branch.",
        MISSING_PICKUP_TIME: "Select a pickup time window.",
      },
    },
  },
  ar: {
    section: {
      id: PROJECTS_SECTION_ID,
      eyebrow: "دراسات حالة مختارة",
      title: "أنظمة إنتاجية وهندسة واجهات",
      description:
        "نظرة متعمقة في منصات Next.js ثنائية اللغة، ومحركات العرض متعددة المستأجرين، والتجارة الإلكترونية، والإعلام العربي المؤسسي.",
      countLabel: "04",
      scrollHint: "مرر للاستكشاف",
      hoverViewLabel: "عرض",
      featuredBadge: "مشروع هندسي مميز",
      interactiveBadge: "يتضمن محاكياً تفاعلياً",
      readCaseStudyCta: "استعرض دراسة الحالة",
      liveSiteCta: "الرابط العام",
      sanitizedPreviewTitle: "تحت الغطاء · منطق Meno",
      sanitizedPreviewPoints: [
        "تحليل المستأجر الديناميكي + تخزين ISR",
        "تحقق متفرع للتوصيل مقابل الاستلام",
        "إخراج طلب واتساب منظم بالعربية والإنجليزية",
      ],
    },
    detail: {
      backToProjects: "العودة إلى دراسات الحالة",
      closeDrawerAriaLabel: "إغلاق نافذة المشروع",
      roleLabel: "الدور",
      periodLabel: "الفترة",
      locationLabel: "الموقع",
      liveLinkLabel: "المرجع العام",
      underTheHoodEyebrow: "التفصيل الهندسي",
      underTheHoodTitle: "تحت الغطاء (Under the Hood)",
      previousCaseStudy: "دراسة الحالة السابقة",
      nextCaseStudy: "دراسة الحالة التالية",
      tabs: [
        { id: "overview", label: "نظرة عامة" },
        { id: "architecture", label: "المعمارية" },
        { id: "keyLogic", label: "المنطق البرمجي" },
        { id: "impactStack", label: "الأثر والتقنيات" },
      ],
    },
    orderDemo: {
      eyebrow: "عرض هندسي تفاعلي",
      title: "محاكي منطق الطلب في Meno: التوصيل مقابل الاستلام",
      description:
        "تجربة حية لمحرك الحالة المكتوب بـ TypeScript النقي لحساب رسوم المناطق، والتحقق من الحد الأدنى للطلب، وتوليد رسالة طلب واتساب جاهزة.",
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
        BELOW_MINIMUM_ORDER: "المجموع الفرعي أقل من الحد الأدنى للمنطقة المختارة.",
        MISSING_PICKUP_BRANCH: "اختر فرع الاستلام.",
        MISSING_PICKUP_TIME: "اختر موعد الاستلام.",
      },
    },
  },
};

export function isValidProjectSlug(value: string): value is ProjectSlug {
  return PROJECT_SLUGS.some((slug) => slug === value);
}

export function getProjects(locale: Locale): CaseStudy[] {
  return PROJECTS_BY_LOCALE[locale];
}

export function getProjectBySlug(
  locale: Locale,
  slug: string
): CaseStudy | null {
  if (!isValidProjectSlug(slug)) {
    return null;
  }
  return PROJECTS_BY_LOCALE[locale].find((project) => project.slug === slug) ?? null;
}

export function getAdjacentProjects(
  locale: Locale,
  slug: ProjectSlug
): { previous: CaseStudy | null; next: CaseStudy | null } {
  const list = PROJECTS_BY_LOCALE[locale];
  const index = list.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? list[index - 1] ?? null : null,
    next: index < list.length - 1 ? list[index + 1] ?? null : null,
  };
}

export function getProjectsUiCopy(locale: Locale): ProjectsUiCopy {
  return PROJECTS_UI_COPY[locale];
}
