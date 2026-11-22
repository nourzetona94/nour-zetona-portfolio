import type { Locale } from "@/lib/i18n";

export interface NavItem {
  id: string;
  href: string;
  label: string;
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
  guestbook: {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    viewsLabel: string;
    viewsLoadingLabel: string;
    liveBadge: string;
    demoBadge: string;
    demoNotice: string;
    entriesTitle: string;
    emptyMessage: string;
    loadingMessage: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    roleLabel: string;
    rolePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    rateLimitError: string;
    genericError: string;
  };
  contact: {
    id: string;
    eyebrow: string;
    title: string;
    availabilityBadge: string;
    subtext: string;
    emailLabel: string;
    email: string;
    copyEmailLabel: string;
    copiedLabel: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      successLiveMessage: string;
      successDemoMessage: string;
      rateLimitError: string;
      genericError: string;
    };
  };
  command: {
    dialogLabel: string;
    placeholder: string;
    emptyMessage: string;
    escHint: string;
    navigateHint: string;
    groups: {
      navigation: string;
      projects: string;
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
    viewsLabel: string;
    quickLinksLabel: string;
  };
}

const PERSONAL_GITHUB_URL = "https://github.com/<YOUR_GITHUB_USERNAME>";
export const PORTFOLIO_REPO_URL =
  "https://github.com/<YOUR_GITHUB_USERNAME>/nour-zetona-portfolio";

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
        { id: "guestbook", href: "#guestbook", label: "Guestbook" },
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
    },
    about: {
      id: "about",
      eyebrow: "About",
      title: "Engineering Precision Meets Bilingual Craft",
      summary:
        "Based in Sharjah, UAE, with a Computer Engineering degree and 6+ years of production web experience across UAE agencies, SaaS ecosystems, e-commerce, and enterprise Arabic media. I specialize in turning complex product logic—like multi-tenant rendering, delivery/pickup checkout flows, and full EN/Arabic RTL design systems—into fast, maintainable interfaces.",
      educationLabel: "Education",
      educationValue:
        "B.Sc. in Computer Engineering — Damascus University (2012 – 2017)",
      locationLabel: "Location",
      locationValue: "Sharjah, United Arab Emirates",
    },
    guestbook: {
      id: "guestbook",
      eyebrow: "Visitor Signal",
      title: "Guestbook & Live View Counter",
      description:
        "Backed by Cloud Firestore via server-only Next.js Route Handlers with Zod validation, IP rate limiting, and moderation before public display.",
      viewsLabel: "Portfolio Views",
      viewsLoadingLabel: "Syncing...",
      liveBadge: "Live · Cloud Firestore",
      demoBadge: "Demo Mode (Local Fallback)",
      demoNotice:
        "Firebase Admin credentials are not configured in this environment. Counters and submissions run safely in local demo mode.",
      entriesTitle: "Approved Notes",
      emptyMessage:
        "No approved notes yet. Leave a note—new submissions appear once approved.",
      loadingMessage: "Loading approved entries...",
      formTitle: "Sign the Guestbook",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Sara Al Hashimi",
      roleLabel: "Role / Company",
      rolePlaceholder: "e.g. Engineering Manager · Dubai",
      messageLabel: "Note",
      messagePlaceholder: "Share feedback or say hello...",
      submitLabel: "Submit Note",
      submittingLabel: "Sending...",
      successMessage:
        "Thank you! Your note was validated and queued for moderation approval.",
      rateLimitError:
        "Too many requests from your IP. Please wait a moment and try again.",
      genericError: "Could not submit your note. Please check your inputs.",
    },
    contact: {
      id: "contact",
      eyebrow: "Contact",
      title: "Let's Build Together",
      availabilityBadge: "UAE On-site / Hybrid & Global Remote",
      subtext:
        "Based in Sharjah, UAE — open to full-time on-site, hybrid across the UAE, or global remote Senior Frontend Engineer roles.",
      emailLabel: "Email",
      email: "nourzetona1994@gmail.com",
      copyEmailLabel: "Copy email",
      copiedLabel: "Copied to clipboard",
      linkedinLabel: "LinkedIn",
      linkedinUrl: "https://www.linkedin.com/in/nour-zetona/",
      githubLabel: "GitHub",
      githubUrl: PERSONAL_GITHUB_URL,
      form: {
        title: "Send a Direct Message",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Work Email",
        emailPlaceholder: "you@company.com",
        messageLabel: "Message",
        messagePlaceholder:
          "Role details, team context, or project inquiry...",
        submitLabel: "Send Message",
        submittingLabel: "Sending...",
        successLiveMessage:
          "Message received and saved securely. I will reply via email soon.",
        successDemoMessage:
          "Validated in local demo mode (configure Firebase Admin env vars to persist to Firestore).",
        rateLimitError:
          "Rate limit reached. Please wait briefly before sending another message.",
        genericError:
          "Please verify all fields and try submitting again.",
      },
    },
    command: {
      dialogLabel: "Command palette",
      placeholder: "Type a command or search...",
      emptyMessage: "No matching commands found.",
      escHint: "ESC to close",
      navigateHint: "↑↓ to navigate · ↵ to select",
      groups: {
        navigation: "Navigation",
        projects: "Case Studies",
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
      viewsLabel: "Views",
      quickLinksLabel: "Quick navigation",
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
        { id: "guestbook", href: "#guestbook", label: "سجل الزوار" },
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
    guestbook: {
      id: "guestbook",
      eyebrow: "تفاعل الزوار",
      title: "سجل الزوار وعداد المشاهدات الحي",
      description:
        "متصل بقاعدة Cloud Firestore عبر مسارات Next.js الخادمية مع التحقق عبر Zod وتحديد معدل الطلبات والمراجعة قبل النشر.",
      viewsLabel: "مشاهدات الملف",
      viewsLoadingLabel: "جاري المزامنة...",
      liveBadge: "مباشر · Cloud Firestore",
      demoBadge: "وضع العرض (محلي)",
      demoNotice:
        "متغيرات Firebase Admin غير مضبوطة محلياً بعد. يعمل العداد والنموذج بأمان في وضع العرض التجريبي.",
      entriesTitle: "المشاركات المعتمدة",
      emptyMessage:
        "لا توجد مشاركات معتمدة بعد. اترك ملاحظتك وستظهر بعد المراجعة.",
      loadingMessage: "جاري تحميل المشاركات المعتمدة...",
      formTitle: "أضف ملاحظة في سجل الزوار",
      nameLabel: "الاسم",
      namePlaceholder: "مثال: سارة الهاشمي",
      roleLabel: "المسمى الوظيفي / الشركة",
      rolePlaceholder: "مثال: مديرة هندسة البرمجيات · دبي",
      messageLabel: "الملاحظة",
      messagePlaceholder: "شارك انطباعك أو ألقِ التحية...",
      submitLabel: "إرسال المشاركة",
      submittingLabel: "جاري الإرسال...",
      successMessage:
        "شكراً لك! تم التحقق من مشاركتك وإرسالها للمراجعة قبل النشر.",
      rateLimitError:
        "تم تجاوز الحد المسموح من الطلبات مؤقتاً. يرجى المحاولة بعد قليل.",
      genericError: "تعذر إرسال المشاركة. يرجى التحقق من الحقول المطلوبة.",
    },
    contact: {
      id: "contact",
      eyebrow: "التواصل",
      title: "لنعمل معاً على مشروعك القادم",
      availabilityBadge: "الإمارات (حضوري / هجين) وعن بُعد عالمياً",
      subtext:
        "مقيم في الشارقة، الإمارات — متاح لفرص دوام كامل حضوري أو هجين داخل الإمارات، أو العمل عن بُعد عالمياً.",
      emailLabel: "البريد الإلكتروني",
      email: "nourzetona1994@gmail.com",
      copyEmailLabel: "نسخ البريد الإلكتروني",
      copiedLabel: "تم النسخ إلى الحافظة",
      linkedinLabel: "LinkedIn",
      linkedinUrl: "https://www.linkedin.com/in/nour-zetona/",
      githubLabel: "GitHub",
      githubUrl: PERSONAL_GITHUB_URL,
      form: {
        title: "أرسل رسالة مباشرة",
        nameLabel: "الاسم",
        namePlaceholder: "اسمك الكريم",
        emailLabel: "البريد الإلكتروني للعمل",
        emailPlaceholder: "you@company.com",
        messageLabel: "الرسالة",
        messagePlaceholder: "تفاصيل الفرصة الوظيفية أو المشروع...",
        submitLabel: "إرسال الرسالة",
        submittingLabel: "جاري الإرسال...",
        successLiveMessage:
          "تم استلام رسالتك وحفظها بأمان. سأرد عليك عبر البريد الإلكتروني قريباً.",
        successDemoMessage:
          "تم التحقق بنجاح في وضع العرض المحلي (أضف متغيرات Firebase Admin للحفظ في Firestore).",
        rateLimitError:
          "تم الوصول إلى حد الإرسال المؤقت. يرجى الانتظار قليلاً قبل إعادة المحاولة.",
        genericError: "يرجى التأكد من صحة جميع الحقول وإعادة المحاولة.",
      },
    },
    command: {
      dialogLabel: "لوحة الأوامر",
      placeholder: "اكتب أمراً أو ابحث...",
      emptyMessage: "لا توجد أوامر مطابقة.",
      escHint: "ESC للإغلاق",
      navigateHint: "↑↓ للتنقل · ↵ للاختيار",
      groups: {
        navigation: "التنقل",
        projects: "دراسات الحالة",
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
      viewsLabel: "المشاهدات",
      quickLinksLabel: "روابط سريعة",
    },
  },
};

export function getSiteContent(locale: Locale): SiteContent {
  return SITE_CONTENT[locale];
}
