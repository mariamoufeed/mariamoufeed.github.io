/* =====================================================================
   Maria Moufeed portfolio: everything Maria edits lives in this one file.
   Empty lists and empty strings are simply not shown on the page.
   ===================================================================== */
window.SITE = {
  whatsapp: "201283282006",           // international format, no +
  whatsappMessage: "Hi Maria, I saw your portfolio and I'd like to talk. ",

  brandMark: window.__IMG["7arch-mark.png"],
  links: { brand: "https://urban-laurel-fg57.here.now/" },

  profile: {
    name: "Maria Moufeed Khaleel",          // full English name (update when she sends it)
    role: "Web designer & developer",
    tag: "Founder of 7.arch",           // small label on the photo; leave empty to hide
    intro: "I design and build websites, from the first sketch to the live link. This is my portfolio: the projects I've made and the skills I use.",
    photo: window.__IMG["maria_c1201.jpg"],                        // e.g. window.__IMG["maria.jpg"]  (leave empty for the monogram)
    bio: "I'm a web designer and developer. I like websites that work beautifully on every screen, are clear to use and unmistakably the brand's own. Under my brand 7.arch I build sites for small businesses, including online ordering that sends the order to WhatsApp.",
    education: [],                    // e.g. [{ title: "B.Sc. Computer Science", place: "University", years: "2021 - 2025" }]
    courses: [
      { title: "Web design: Framer, EasyOrder and coding", place: "Main focus" },
      { title: "Media buying", place: "Supporting skill" },
      { title: "Content creation", place: "Supporting skill" },
      { title: "Freelancing", place: "Supporting skill" }
    ],                      // e.g. [{ title: "Course name", place: "Provider", year: "2025" }]
    ar: {
      name: "ماريا مفيد خليل",
      role: "مصمّمة ومطوّرة مواقع",
      tag: "مؤسِّسة 7.arch",
      intro: "أصمّم وأبني مواقع إلكترونية، من أول رسم تخطيطي حتى الرابط المباشر. هذا معرض أعمالي: المشاريع التي نفّذتها والمهارات التي أستخدمها.",
      bio: "أنا مصمّمة ومطوّرة مواقع. أحب المواقع التي تعمل بشكل رائع على كل الشاشات، وتكون واضحة وسهلة الاستخدام، وتعبّر بوضوح عن هوية العلامة. ومن خلال علامتي 7.arch أبني مواقع للأعمال الصغيرة، تشمل الطلب عبر الإنترنت مع إرسال الطلب إلى واتساب.",
      courses: [
        { title: "تصميم المواقع: Framer وEasyOrder والبرمجة", place: "التركيز الرئيسي" },
        { title: "الإعلانات الممولة", place: "مهارة داعمة" },
        { title: "صناعة المحتوى", place: "مهارة داعمة" },
        { title: "العمل الحر", place: "مهارة داعمة" }
      ],
      skills: ["تصميم المواقع", "Framer", "EasyOrder", "البرمجة", "الإعلانات الممولة", "صناعة المحتوى", "العمل الحر"]
    },
    skills: ["Web design", "Framer", "EasyOrder", "Coding", "Media buying", "Content creation", "Freelancing"]                        // e.g. ["HTML & CSS", "JavaScript", "Framer", "UI design"]
  },

  /* Projects appear in this order. The first one is shown large. */
  projects: [
    {
      name: "7.arch",
      kind: "My brand and its landing page",
      url: "https://keroadel3399.github.io/nexora-landing/",
      linkLabel: "View the landing page",
      link2: { url: "https://urban-laurel-fg57.here.now/", label: "Visit the 7.arch site" },
      blurb: "My own brand for building websites, plus a dark, high-contrast landing page I designed for a digital marketing studio: animated dashboard, services, pricing and FAQ, in six languages including right-to-left Arabic.",
      tags: ["Brand", "Landing page", "Animated dashboard", "6 languages, AR/EN switch"],
      ar: {
        kind: "علامتي وصفحتها الهبوطية",
        linkLabel: "عرض الصفحة الهبوطية",
        link2: { url: "https://urban-laurel-fg57.here.now/", label: "زيارة موقع 7.arch" },
        blurb: "علامتي الخاصة لبناء المواقع، وصفحة هبوط داكنة عالية التباين صمّمتها لاستوديو تسويق رقمي: لوحة متحرّكة، وخدمات، وأسعار، وأسئلة شائعة، بست لغات منها العربية بتخطيط من اليمين إلى اليسار.",
        tags: ["علامة تجارية", "صفحة هبوط", "لوحة متحرّكة", "6 لغات، مع تبديل عربي/إنجليزي"]
      },
      highlights: [],
      images: { desktop: window.__IMG["nexora-desktop.jpg"], phone: window.__IMG["nexora-phone.jpg"], extra: [] },
      logo: window.__IMG["7arch-logo.png"], logoBg: "#0a0a0a"
    }

    /* More projects (Secret Scent, EasyOrder, Framer...) go here, same shape:
    { name:"", kind:"", url:"", linkLabel:"View project", blurb:"", tags:[], highlights:[], images:{ desktop:"", phone:"", extra:[] } }
    */,
    {
      name: "DAN Chocolate",
      kind: "Brand website with WhatsApp ordering",
      url: "https://dan-chocolate.github.io/",
      linkLabel: "Visit the live site",
      blurb: "A full online shop for a handmade chocolate brand: a menu with real product photos, a cart, delivery areas, and the order sent straight to WhatsApp with the total, 50% deposit and balance worked out.",
      tags: ["Arabic + English", "Cart & checkout", "WhatsApp orders", "Scroll animation", "Built-in assistant"],
      ar: {
        kind: "موقع علامة تجارية مع الطلب عبر واتساب",
        linkLabel: "زيارة الموقع",
        blurb: "متجر إلكتروني متكامل لعلامة شوكولاتة مصنوعة يدويًا: قائمة بصور حقيقية للمنتجات، وسلة، ومناطق توصيل، وإرسال الطلب مباشرة إلى واتساب مع حساب الإجمالي والعربون 50% والمتبقي.",
        tags: ["عربي + إنجليزي", "سلة وإتمام الطلب", "طلبات واتساب", "حركة مع التمرير", "مساعد مدمج"],
        highlights: [
          "رسالة الطلب مكتوبة من أجل العميل: المنتجات والحشوات والاسم على القطعة ورسوم التوصيل والعربون والمتبقي",
          "كسر الشوكولاتة مع التمرير، مع كراميل ينساب إلى القائمة",
          "عروض موسمية تعمل وتتوقف حسب التاريخ، دون تغيير الأسعار الأساسية",
          "عربي بالكامل من اليمين إلى اليسار، مع تبديل إلى الإنجليزية"
        ]
      },
      highlights: [
        "Order message is written for the customer: items, fillings, name on the bar, delivery fee, deposit and balance",
        "Scroll-driven chocolate break with caramel that flows into the menu",
        "Seasonal offers that switch on and off by date, with no change to base prices",
        "Fully right-to-left Arabic with an English switch"
      ],
      images: { desktop: window.__IMG["dan-desktop.jpg"], phone: window.__IMG["dan-m-hero.jpg"], extra: [] },
      logo: window.__IMG["dan-logo-real.webp"], logoBg: "transparent"
    }
    ,
    {
      name: "Secret Scent",
      kind: "Online store on EasyOrder",
      url: "https://secret-scent.myeasyorders.com/",
      linkLabel: "Visit the store",
      blurb: "An online store for a handmade skincare and fragrance brand, designed on EasyOrder: a soft cream and plum look, a full-width hero slider and category browsing.",
      tags: ["EasyOrder", "Online store", "Skincare & fragrance", "Every device"],
      ar: {
        kind: "متجر إلكتروني على EasyOrder",
        linkLabel: "زيارة المتجر",
        blurb: "متجر إلكتروني لعلامة عناية بالبشرة وعطور مصنوعة يدويًا، صُمّم على EasyOrder: مظهر ناعم بدرجات الكريمي والبرقوقي، وسلايدر عريض في الواجهة، وتصفّح حسب الأقسام.",
        tags: ["EasyOrder", "متجر إلكتروني", "عناية بالبشرة وعطور", "كل الأجهزة"]
      },
      highlights: [],
      images: { desktop: window.__IMG["secret-desktop.jpg"], phone: window.__IMG["secret-phone.jpg"], extra: [] },
      logo: window.__IMG["secret-logo.png"], logoBg: "#f6efe6"
    },
    {
      name: "MEMOK FINISHINGS",
      kind: "Website for a finishing and decor company",
      url: "https://memok-finishings.vercel.app/",
      linkLabel: "Visit the live site",
      blurb: "A website for an apartment and villa finishing company: services with photo galleries, a step-by-step process, photos of finished spaces, client reviews and a Book a visit button, in Arabic and English.",
      tags: ["Arabic + English", "Service galleries", "Client reviews", "Book a visit"],
      ar: {
        kind: "موقع شركة تشطيبات وديكور",
        linkLabel: "زيارة الموقع",
        blurb: "موقع لشركة تشطيب شقق وفيلات: خدمات مع معارض صور، وخطوات العمل، وصور لمساحات منفّذة، وآراء العملاء، وزر لحجز زيارة، بالعربية والإنجليزية.",
        tags: ["عربي + إنجليزي", "معارض صور للخدمات", "آراء العملاء", "حجز زيارة"]
      },
      highlights: [],
      images: { desktop: window.__IMG["memok-desktop.jpg"], phone: window.__IMG["memok-phone.jpg"], extra: [] },
      logo: window.__IMG["memok-logo.svg"], logoBg: "transparent"
      /* video: { url: "https://www.facebook.com/..." }  <- optional video for any project */
    }
  ]
};
