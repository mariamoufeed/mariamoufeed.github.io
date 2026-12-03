/* =====================================================================
   Maria Moufeed portfolio: everything Maria edits lives in this one file.
   Empty lists and empty strings are simply not shown on the page.
   ===================================================================== */
window.SITE = {
  whatsapp: "201283282006",           // international format, no +
  whatsappMessage: "Hi Maria, I saw your portfolio and I'd like to talk. ",

  brandMark: window.__IMG["7arch-mark.png"],
  links: { brand: "https://urban-laurel-fg57.here.now/" },

  heroDevices: { phone: window.__IMG["nexora-phone.jpg"] },
  profile: {
    name: "Maria Moufeed Khaleel",          // full English name (update when she sends it)
    role: "Web designer & developer",
    tag: "Founder of 7.arch",           // small label on the photo; leave empty to hide
    intro: "I design and build websites, from the first sketch to the live link. This is my portfolio: the projects I've made and the skills I use.",
    photo: "",
    avatar: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUEBAQEAwUEBAQGBQUGCA0ICAcHCBALDAkNExAUExIQEhIUFx0ZFBYcFhISGiMaHB4fISEhFBkkJyQgJh0gISD/2wBDAQUGBggHCA8ICA8gFRIVICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICD/wgARCACWAHgDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQABQYCAQf/xAAYAQADAQEAAAAAAAAAAAAAAAABAgMABP/aAAwDAQACEAMQAAABy3BRtTnkgyO+uudiTxhcITQCeBNdbKe9ebNTmLSBNwUH75CpRerNnRp+Otj3XFxZMgabdjGRdzO4c+4r6ciIvuy/S+pJD3ZknbPVW1oyuberrCkCjdiMjGJix2MrBDztUZu2WsRRS0rWUqRGmsitlxzY45IjtQYGiMwunFeiWcxbU513f5DRpZxZdUU7qHqkz1jlDejV2Y1NE86+SPK3KXpaVKLKhUWtyuhVmEyCToVqZ5bkvNXjNklVsZ9FwTIlPZSepG/WJSnCY+FgZuzxQSvaEHMcGG07i+TtcWKC84nXEx6UnrMXsMURzokNWR4aSiKZfQ5SNK5+u22Fl40k+5IAvL0pR6OldmbqvpPWWPnfRz8jMPGhxt/QwrPpeP2ZA6yxrUp2VckbFnMxyzElobLqS0InIGwHkkn3rklFAtIjikkb9SRH/8QAJxAAAgEEAAYCAwEBAAAAAAAAAQIDAAQREhATISIxMgUjJDRBFDP/2gAIAQEAAQUC/mazQOK80DwyeGa8HzxVchgAcVrmta6VjNL50rlnGOAjzWK/o1p1NCvNaiiu52G2RXblZGrZ2rrlCAT1P88UzZoeueofBlY8sggcPFczAaXIonqtEVDBtTRogbGVXLOeqR7lLTA/xoae1apI9aPUR90fJZqKla/g62+30ZpaUZkhhK8AaNXaBh/YuixsQZMVgYi/VC5jOKJ1Swi3lmmdWS7zwyDUgZqjURo1pEQ4aNzLhS41T9WQ4sYo+x/Hxp7ZI9qSDQz+rpq1uiyKjTRtV9G3MZe1M0g/Gtz23OiQN6/GnC7CgSaY/ZPoit9a2snPtc1eH6X2znFD9eGXQXEvMB9bOTSbbFGVMtItKCTdPmT4xvpq7GYblgaX3UNQj7ZfdvFW77xOmKVes1zw+NbEtXA/GZstSL3mmOXalXLRdo7nM3qfNWevPWuWau7c21yoyw9phrEPGM1b24K8p3fkMBcQ6xsvXHWyHeGZbjmk18nGzpbjuhj3q9fLGoU2dAWATVd1xfHVGPUVaxaxHpQ8ModVt3hfqIZTvJ5a3gyiqFWiPsvZNpiatojI6IFV6B4TqcXLaxVawcwhcACjUhIN2Rza+Ph1t6kbFL4rzV6/15JNvFy4uBq6fljyUUvJGNYjT/8AQcb98mzXe7A6cDXyMu01fHwbzU1Sew43JzN8f+znjNJy4mOWVdmto1iio15pvbh//8QAHhEAAgMAAgMBAAAAAAAAAAAAAAECEBESIAMhMUH/2gAIAQMBAT8B7q3afVLTiiURdYr0I0y0M8fwwm8QnqJoihDPGORKWkH6Js02uRydR+jisOJEbrajTR8GKmQrB0q/REa//8QAHREAAgMAAwEBAAAAAAAAAAAAAAECEBESICExMv/aAAgBAgEBPwG87o08JIzozRMfXRmG2xEqQyI7lSWEkRRmmVx04qn+Tl6ciQkZSH8pMfrFTETuPVkq/8QAMRAAAQMCBAUCBAYDAAAAAAAAAQACERAhEjFBUQMgIjJhcYEEE2JyIzBCUpGhscHR/9oACAEBAAY/AvyYPJkpRjkhWUTymKZ2VjXZSrWQI7NTutFnC/ar4f4Q0Rm3JZZUyUDVNarVyURHLJKsrViFemiithWQoOdCVdYiI5JyKhQrKQsVJqXnJi6eOwfS5ficOPLbiljKtw8e4WF3wwDfSUXcMYD/AEsLxhOyDdF05Jy6cyppxB6LJWEf7WELsj7Suj4lwOxWDjEPB7XN3RGia8mREVcEGESE7CKcX1FJikr5jrP08JrnC+tG/cr0JQdEoULTk9TEqxg+iJxyvmPz0CjZPbs6numjZBEFy7lAqMXcu6yxuy0UMz3o9u4o/wAXq+h5Pp/yr1aXT7KBcq+qdwo8j0o9YjrkjSSsDdMyu2Ai5zvarjoLLX2XTwsPkpnGmcHSUU7i/pJsonJRTBw7DVyGAZLNCdTUN90KOa4dLhBTg9NGoFfGp/4sLRAplktw2gUIiuMaWKJRUntHJhGqwjTOKNcc6WzrdQQgEByF+uilBm5QHintyBo2TfHLgGlMZyFQeQr25HP2CJKAUDn/AP/EACQQAQACAgIBBAMBAQAAAAAAAAEAESExQVFhEHGBkaHB8NGx/9oACAEBAAE/IUIvWOJd2wVF2eYIVU5hdnM2XDK64i3LLtaemJxDWoGLEtDsqIsmBYg208zeh9zKORSRyyZI01cYllhdRq5xC0LhiDkQ1AZqL8S1UlPEBeUoKYmZVY0gtHaWcPgiRz4WxRaT8ImYe7ZL+qOoxGUXINKhLpBXuTbLDa4E7smdBzNS0xALqCrOp5D5ircEznMcU9m/QdoNwjpTUDCnGE+5c850EehZhaOeo3EsfEv1kdw7jFMrwWS4HUMq1gXTLXKXREhUE+UwsKgfhmxW3McukvEDmUYuJRz3Gr2zMge8z7muYKALfLMXgywr7jShOG58bKMcnzE5zVf7joFvi6FlXE2H2Mrhj2VLKv0PtLgSYphonnUsCneMot9eiqiz0Qmspq8xWoCLjKcDKqs3UUMfl/aYULKyQcNdXbn/AGebHIWD8Yxb6PUOBelmoi0H2QFZ0Syxx6AxDSaorqP8oC/4qURl0Qqk36ug5lmzGhKiHDyTn0Nb/MRjEg6louM3AUg9grOCOxD0Ir54jzY5qNsh8sCsu3KF+Vx5mDuNveI3+b7IlSha0YgfGIsdXEXleItkWOIzIwcxRntOorFpnzHyAHhLgtIpy58zIta319o73Pdn+puMt1/GXTLziI+5GFlUSyzKNVsgw6Y3ryN+Usu14niniEAIedyWcFmKjTiJhUYlCjLdrTK8XUxkl/XB35mx3LojYXHJLQbNJgIALRcQgs0OfUFq9ELCsc114j35tI1XzHA6/P8A2Br1mZ1wL89sNrK4TUE87L70fH4PMqAGodyyx8OYtoXX7SxNVLbM1x3OxLsw0xzzFFlZHsQks8JzK9kHzHte4fGTUtLTz4/1DAA4IFSlb7fcrzb/ADEb8xxNXRBYIL9qaoxwb9CdvzORMSq2fM/yDj1FYHe6eJnQww0PE8ytWRZ4lVLdbCKCYCaOIlUlt55nk/ggD72+lEOI10FA/wBRVFtzBF1QdVWkdEzEOXOZ8/EoBpY+JV6soRPZv/f2vRjHnniKHE2RZhMVH8BhLeJIuLKuLyRnGdsQ1q2oIOLHEtCGMGXP/9oADAMBAAIAAwAAABDq4J/NOo5qsxwwZvGXlhkKWvygHFLHj/NPYpT4nAPB/eCwyUBBUq20k3BZcC/QQfCDvKQ7tXGD8IF+AAH/xAAbEQADAQEBAQEAAAAAAAAAAAAAAREhEDFBUf/aAAgBAwEBPxBoj4lyIkGU0a/BT6NOb6fRlNYvwhQKAmVCaTrwrkVpRivINGvBqOCJ+mhk1MazQJDLpujGvRLwjVbGNaMfROGU1CRC+EQxiLDWmJZgISNaeKTLxZojbp6MuCUQdt8fD8GBcfZBN4x4PC5//8QAGxEAAwEBAQEBAAAAAAAAAAAAAAERITEQQVH/2gAIAQIBAT8QomiU6Fnr3gqOi5viBHwwKeIaIY1HwuCILuD1prhgoTrg1HCpEK0iky3Ba4JHB9Mvg3BH5EoI4GWksZXBzWLh9mNXCi2hM6Y2TwxEXHKGoJWOlrxE0bgKkoMesWb5YmfBWNueLhpnT8//xAAlEAEAAgICAgICAwEBAAAAAAABABEhMUFRYXGBkaGxwdHw4fH/2gAIAQEAAT8QcW7+Yjb/AKRHWI4gFW/4l1rDEl90B+5bRPzEUaP3FVCFwG6s3DRcm9zgq+oLTZd9SnjlxcpTAuzt8SyvbF8xqGz1Ly0CcsKV2OLigDgxLCMZcASih9FMRFELvqaIDxhlBekYVQLd3GQJAWpYnQgNTlYPCpj2F4qWtUXwYDuBrtCSumhhLMWZYrlWAACtnwKOAjTK+ykSBTht3b9QXsr5A/8AZxD9bN91/U0BK3Y/4QPxFa5l0FGBbi4zDsJnEYgTjczoLbWmYeBW7hE+VxLQwQL44IzERkK6VumNw0NtFQjZTY8zd1jI4liSk4KMuboLkrFeNQUTICBuzUA2+GAcNMzGS4ecCVux5bqNAzzWoAK6dvEzMWQHH+IUcnBi2DEh2OH9x5Hb7RVlHQsalFFaGO7SwLyzQa4jKyoOrmoPL4gV03U2FyCKVLp121apL0WTzKSZpB5ZU0px2tweoLfpBmhiIqlSsqjyzfWdP2lVQci4HeKjTE2eARh1ydC9QbCLYsNwrzqYeoVyzDrDiPRvh7ZmYLbNq6/uYc5hxK4OnuWVSZTfKagueirzEY94H9RIYtBk8XZUBGTNX9LfmZ4eFV9FN0eSH+tdgdJwj3LVW8EyS5imHSJWMFoMS0ABu+ZczYS84j5dFn9yy0svZv8AgilSsmAJYS+SIS5jkCj7VUsRmyuTr5i9APAS0KZTVFZmpPwY88KRxA2keq5Jk4w5mCOs3of29wJdRayBX8jfwxTRdh7gslGMVbtQ+4ZvRWa8yt3EEd3mMq73/qGSrSTxaGY5imAVDOX4hmBTR4mZu2FbdBLU0qdy188vqbVobpWnXDL2rl0+JyI4Y8qeRNCrJbsc8whmauOIxO1gDUIROY5ydy0vIr9x8XAK4Dn7ZPqVUC5w2HeZW+lKDEwwmi6+IIUjOJ7Dv9QRuj9nHwQG50TwH8jLFmPEXRLfyJK16ZfcraINnzCTJdYSvUMBO7gLhC7epRRKoo6ijIgbRhHxK8lN6w9L4gDoBgPUyUKxQPNXHX3A4WOD+zzGqdnlzmDYXQfar9MFdvEMpaCDpW/iWxee4HLgwhqwP6hbYNOJQDZaiTOJh3C5MmpkOjEzxfoODo9HP1KVY4GArxLCMvcyJZ1kuWQoBKTs/kcVcbC2UBlePUxhStNiOE/cSGKHZLPhPYxqQ2aNwCeBG48NW9/C3Rv6ipuLNYhsgvFZ+oX5Upsj/PqGqqjFHQuLfx9Q60hTKIBAFB29zRbM+otsZOPMomhy9rsjqTFaLmWWvD+IpkdKJqug2+4knGsqrRRosfCORCgFktBwDwWbPBr36gVDEU3wRobRqLRTTB1cFWmhcue3y0QWbCji7F7d33F2y6K0nr3HEl7WaBdH+yz24V1Ami2g5OiOllMXLr+I7KUtfQ6Px+ZfwsPcMoAPIp/uF4VhVh4fmN0iIpzS6+2KNVn+IVKOzG4peg1fd0afiXsPTtA0B4mCfmHkA6N/DHBuMOCmtLNsQsjld8wZGxo2u1+CGsEM1K5Bo/WT8xKQ48TIxcYUIo34P3j5lbIUQvtwf7xERmobfqEOCgae6vqMuA6DA4DwSjLa1FQJipz7DBXlni139SuvAA03A5WtsUu1VW+oAcK8Bf8AyNDbqUrA/i6L3+anoVFaniVVSSh5GBItERdNYNb5lMBb6tw5qZbVKvcA1+CNg02bYPfJAIy08OVpyH9RrlayuWYh0L9W5fq4IwIB0l4RWRNir83KjqoCssHBuCBR0PCrRBuRYRhob/3cMtr5dSvU1d1NlmP3AEDqjhefzUIk7Surf+19xaCKDuKAZH6YCuSLF8e5axKDEel4T4KJVw2ZiAEG4F6zGSmsx3BMDzo/MX4pseWFSRBeIC7IW1uiUD2lzOiXnuDbGQaEH5qOHaQuUz//2Q==",            // tiny avatar next to the logo (data URI)                        // e.g. window.__IMG["maria.jpg"]  (leave empty for the monogram)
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
      images: { desktop: window.__IMG["nexora-desktop.jpg"], phone: "", extra: [] },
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
      images: { desktop: window.__IMG["dan-desktop.jpg"], phone: "", extra: [] },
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
      images: { desktop: window.__IMG["secret-desktop.jpg"], phone: "", extra: [] },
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
      images: { desktop: window.__IMG["memok-desktop.jpg"], phone: "", extra: [] },
      logo: window.__IMG["memok-logo.svg"], logoBg: "transparent"
      /* video: { url: "https://www.facebook.com/..." }  <- optional video for any project */
    }
  ]
};
