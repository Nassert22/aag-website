(function () {
  "use strict";

  const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const PAGE = "cctv";
  const POSITIONS = ["center center", "center top", "center bottom"];

  let currentLang = "ar";
  let isEditMode = AAG.editor;
  let activeFilter = "all";
  let searchQuery = "";
  let activeVmsIdx = 0;
  let projectCart = []; // array of slotIds selected for site survey
  let pendingSlotId = null;
  let currentModalHw = null;
  let appState = { images: {}, texts: {} };

  const marqueeWords = {
    ar: [
      "تصوير شبكي عالي الدقة 4K",
      "كاميرات متحركة بعيدة المدى PTZ",
      "التعرف على لوحات المركبات ANPR",
      "كاميرات حرارية لحماية المحيط",
      "منصة إدارة مرئية VMS",
      "تخزين مركزي بتكرار RAID",
      "حماية خارجية IP67 و IK10"
    ],
    en: [
      "4K ULTRA-HD IP IMAGING",
      "LONG-RANGE PTZ TRACKING",
      "LICENSE PLATE RECOGNITION ANPR",
      "THERMAL PERIMETER DETECTION",
      "UNIFIED VMS PLATFORM",
      "REDUNDANT RAID STORAGE",
      "IP67 & IK10 RUGGED RATING"
    ]
  };

  /* 6 Camera & Recorder Lineup Cards (cam-01 .. cam-06 · 1000 × 1000 px) */
  const camerasCatalog = [
    {
      slotId: "cam-01", code: "CCTV-D4K", category: "fixed",
      catAr: "الكاميرات الثابتة", catEn: "Fixed IP Cameras",
      titleAr: "كاميرات القبة الشبكية (IP Dome Cameras)",
      titleEn: "Vandal-Resistant IP Dome Cameras",
      descAr: "تصميم مدمج مقاوم للعبث IK10 لتغطية الصالات، الممرات، والمكاتب الإدارية بزاوية رؤية واسعة وتصحيح إضاءة WDR.",
      descEn: "Compact IK10 vandal-resistant dome cameras delivering wide-angle True WDR coverage for lobbies, corridors, and offices.",
      specsAr: ["دقة 4MP / 4K", "مقاومة عبث IK10", "توازن إضاءة WDR", "تغذية PoE و ONVIF"],
      specsEn: ["4MP / 4K Ultra-HD", "IK10 vandal housing", "120dB True WDR", "PoE & ONVIF Profile S/G"],
      detailsAr: [
        { k: "دقة التصوير والعدسة", v: "خيارات دقة 4MP حتى 4K (8MP) مع عدسة ثابتة أو متغيرة البعد البؤري" },
        { k: "معالجة الإضاءة الليلية", v: "تقنية WDR الحقيقية لتباين المداخل الزجاجية + أشعة تحت حمراء ذكية" },
        { k: "المتانة والحماية", v: "قبة مقوّاة مقاومة للصدمات والعبث IK10 ومعيار حماية IP67" },
        { k: "بيئة التركيب المثلى", v: "البهو الرئيسي، الممرات الداخلية، قاعات الاجتماعات، والمراكز التجارية" }
      ],
      detailsEn: [
        { k: "Resolution & Optics", v: "4MP up to 4K (8MP) with fixed or motorized varifocal lens" },
        { k: "Lighting & Night Vision", v: "120dB True WDR for backlit entrances + Smart IR illumination" },
        { k: "Housing Protection", v: "IK10 impact-resistant polycarbonate dome & IP67 weather seal" },
        { k: "Optimal Placement", v: "Corporate lobbies, corridors, retail floors & indoor halls" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="42" width="112" height="24" rx="4" fill="#1E2323"/><path d="M44 66 H136 V82 C136 116, 116 138, 90 138 C64 138, 44 116, 44 82 Z" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><circle cx="90" cy="96" r="24" fill="#1E2323"/><circle cx="90" cy="96" r="11" stroke="#E30000" stroke-width="2"/><circle cx="94" cy="92" r="3" fill="#FFFFFF"/></svg>'
    },
    {
      slotId: "cam-02", code: "CCTV-B67", category: "fixed",
      catAr: "الكاميرات الثابتة", catEn: "Fixed IP Cameras",
      titleAr: "كاميرات المراقبة الخارجية الموجهة (IP Bullet)",
      titleEn: "Outdoor Long-Range IP Bullet Cameras",
      descAr: "هيكل معدني محكم بمعيار IP67 مع إضاءة أشعة تحت حمراء بعيدة المدى لتأمين الأسوار، الساحات، والمستودعات.",
      descEn: "IP67 weather-sealed metal bullet housing with long-range IR night vision for perimeters, yards, and warehouses.",
      specsAr: ["حماية خارجية IP67", "رؤية ليلية بعيدة IR", "عدسة زوم متغيرة", "كشف عبور المحيط"],
      specsEn: ["IP67 weatherproof", "Long-range Smart IR", "Motorized varifocal", "Perimeter line-crossing"],
      detailsAr: [
        { k: "الهيكل الخارجي", v: "سبائك معدنية محكمة الإغلاق بمعيار IP67 مع مظلة حماية حرارية" },
        { k: "الرؤية الليلية", v: "أشعة تحت حمراء ذكية بعيدة المدى تصل إلى 60–80 متراً في الظلام التام" },
        { k: "ضغط البث والشبكة", v: "ترميز H.265+ لتقليل استهلاك الشبكة والتخزين مع تغذية PoE+" },
        { k: "بيئة التركيب المثلى", v: "الأسوار الخارجية، ساحات المستودعات، المواقف، ومداخل المنشآت" }
      ],
      detailsEn: [
        { k: "Outdoor Enclosure", v: "Die-cast aluminum IP67 weatherproof body with sunshield" },
        { k: "Night Illumination", v: "60m–80m adaptive Smart IR LEDs for zero-lux perimeters" },
        { k: "Video Compression", v: "H.265+ high-efficiency encoding over single-cable PoE+" },
        { k: "Optimal Placement", v: "Perimeter fences, warehouse yards, parking & facility gates" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="22" y="72" width="18" height="44" fill="#1E2323"/><path d="M40 94 H62 L68 74" stroke="#3C4444" stroke-width="5"/><path d="M58 58 H144 L154 68 H64 Z" fill="#E30000"/><rect x="64" y="68" width="84" height="46" rx="4" fill="#1E2323"/><circle cx="144" cy="91" r="14" fill="#FFFFFF" stroke="#3C4444" stroke-width="2"/><circle cx="144" cy="91" r="6" fill="#E30000"/></svg>'
    },
    {
      slotId: "cam-03", code: "CCTV-PTZ", category: "ptz-thermal",
      catAr: "المتحركة والحرارية", catEn: "PTZ & Thermal",
      titleAr: "كاميرات التحريك والتقريب البصري (PTZ Speed Dome)",
      titleEn: "360° Optical Zoom PTZ Speed Domes",
      descAr: "دوران كامل 360 درجة وتقريب بصري بعيد المدى مع تتبع ذكي للحركة في الميادين والمجمعات الكبرى.",
      descEn: "Continuous 360° pan and high-ratio optical zoom with automated target tracking across expansive yards and campuses.",
      specsAr: ["دوران شامل 360°", "تقريب بصري حتى 36x", "تتبع ذكي للأهداف", "مسارات دورية مجدولة"],
      specsEn: ["360° endless pan", "Up to 36x optical zoom", "Smart auto-tracking", "Scheduled patrol tours"],
      detailsAr: [
        { k: "التقريب والتحريك", v: "تقريب بصري حقيقي (25x إلى 36x) مع دوران أفقي مستمر 360°" },
        { k: "التشغيل التلقائي", v: "برمجة نقاط ومسارات حراسة آلية مع تتبع ذكي للأجسام المتحركة" },
        { k: "الإضاءة والحماية", v: "إضاءة ليزر/IR بعيدة المدى تصل إلى 150–200 متر بمعيار IP66/IK10" },
        { k: "بيئة التركيب المثلى", v: "الساحات اللوجستية الواسعة، المجمعات الصناعية، والميادين المفتوحة" }
      ],
      detailsEn: [
        { k: "Pan, Tilt & Zoom", v: "25x–36x optical zoom lens with endless 360° high-speed pan" },
        { k: "Automated Patrols", v: "Preset tour scheduling & AI auto-tracking on perimeter triggers" },
        { k: "Range & Protection", v: "150m–200m IR illumination in an IP66 / IK10 housing" },
        { k: "Optimal Placement", v: "Large logistics yards, industrial parks & wide open plazas" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><path d="M90 22 V44 M64 22 H116" stroke="#1E2323" stroke-width="4"/><rect x="54" y="44" width="72" height="22" rx="4" fill="#E30000"/><path d="M50 66 H130 V106 C130 132, 112 150, 90 150 C68 150, 50 132, 50 106 Z" fill="#1E2323"/><circle cx="90" cy="112" r="22" fill="#2A3232" stroke="#B9BEBE" stroke-width="1.5"/><circle cx="90" cy="112" r="9" stroke="#E30000" stroke-width="2"/></svg>'
    },
    {
      slotId: "cam-04", code: "CCTV-ANPR", category: "gates-nvr",
      catAr: "البوابات والتسجيل", catEn: "ANPR & Recording",
      titleAr: "كاميرات قراءة اللوحات والتحكم بالبوابات (ANPR)",
      titleEn: "License Plate Recognition & Gate Cameras (ANPR)",
      descAr: "رصد فوري للوحات المركبات وتكامل مباشر مع البوابات والحواجز الأمنية لتنظيم دخول الموظفين والأساطيل.",
      descEn: "High-shutter plate capture integrated directly with barrier gates for automated staff, visitor, and truck access.",
      specsAr: ["قراءة لوحات فورية", "ربط الحواجز الأمنية", "قوائم سماح وتنبيه", "تصوير واضح مع المصابيح"],
      specsEn: ["Embedded ANPR engine", "Barrier relay output", "Allow/block lists", "Headlight glare control"],
      detailsAr: [
        { k: "محرك التعرف المدمج", v: "قراءة عالية الدقة للوحات المركبات والشاحنات ليلاً ونهاراً" },
        { k: "التكامل مع البوابات", v: "مخارج تحكم Relay و Wiegand لفتح الحواجز الأمنية تلقائياً للمصرح لهم" },
        { k: "معالجة وهج الإضاءة", v: "غالق سريع مخصص لمنع تشويش المصابيح الأمامية للمركبات ليلاً" },
        { k: "بيئة التركيب المثلى", v: "بوابات المنشآت، مداخل ومخارج المواقف، وموازين الشاحنات" }
      ],
      detailsEn: [
        { k: "Embedded LPR/ANPR", v: "High-accuracy Arabic/Latin vehicle plate capture day and night" },
        { k: "Barrier Integration", v: "Direct Wiegand & relay triggers for automated gate opening" },
        { k: "Glare Suppression", v: "Specialized shutter control eliminating headlight bloom" },
        { k: "Optimal Placement", v: "Facility checkpoints, parking gates & truck weighbridges" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="46" width="112" height="52" rx="5" fill="#1E2323"/><circle cx="64" cy="72" r="14" stroke="#E30000" stroke-width="2"/><rect x="90" y="64" width="40" height="16" fill="#2A3232" stroke="#B9BEBE"/><rect x="40" y="118" width="100" height="30" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><text x="90" y="137" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#E30000" text-anchor="middle">KSA · 4820</text></svg>'
    },
    {
      slotId: "cam-05", code: "CCTV-THM", category: "ptz-thermal",
      catAr: "المتحركة والحرارية", catEn: "PTZ & Thermal",
      titleAr: "الكاميرات الحرارية وللبيئات الصناعية الحرجة",
      titleEn: "Thermal & Hazardous-Area Industrial Cameras",
      descAr: "استشعار حراري للمحيط في الظلام والغبار والضباب، مع خيارات هياكل مقاومة للتآكل والانفجار للمواقع الصناعية.",
      descEn: "Thermal perimeter detection through zero light, dust, or fog, with optional explosion-proof stainless housings.",
      specsAr: ["استشعار طيف حراري", "إنذار ارتفاع الحرارة", "تعمل بالضباب والغبار", "خيارات مقاومة للتآكل"],
      specsEn: ["Dual thermal/optical", "Overheat fire pre-alarm", "Dust & fog immunity", "316L corrosion-proof option"],
      detailsAr: [
        { k: "تقنية الاستشعار", v: "عدسة حرارية مزدوجة الطيف تكشف الأفراد والمركبات في الظلام والغبار" },
        { k: "السلامة والوقاية", v: "رصد الارتفاع غير الطبيعي في حرارة المحولات والمستودعات قبل نشوب الحريق" },
        { k: "الخيارات الصناعية", v: "تتوفر بهياكل ستانلس ستيل 316L مقاومة للتآكل أو معتمدة للمناطق الخطرة" },
        { k: "بيئة التركيب المثلى", v: "المنشآت الصناعية، محطات الطاقة، الموانئ، والأسوار البعيدة" }
      ],
      detailsEn: [
        { k: "Bi-Spectrum Sensing", v: "Thermal + optical imaging detecting targets in total darkness/dust" },
        { k: "Fire Prevention", v: "Thermographic anomaly pre-alarm for substations & storage yards" },
        { k: "Industrial Housings", v: "Available in 316L stainless steel & explosion-proof enclosures" },
        { k: "Optimal Placement", v: "Industrial plants, power substations, marine ports & long borders" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="30" y="56" width="120" height="62" rx="6" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><circle cx="66" cy="87" r="17" fill="#2A3232" stroke="#E30000" stroke-width="2.2"/><circle cx="66" cy="87" r="6" fill="#E30000"/><circle cx="114" cy="87" r="17" fill="#2A3232" stroke="#B9BEBE" stroke-width="1.8"/><path d="M78 118 L66 146 H114 L102 118" stroke="#1E2323" stroke-width="3"/></svg>'
    },
    {
      slotId: "cam-06", code: "CCTV-NVR", category: "gates-nvr",
      catAr: "البوابات والتسجيل", catEn: "ANPR & Recording",
      titleAr: "وحدات التسجيل الشبكي وخوادم الفيديو (Enterprise NVR)",
      titleEn: "Enterprise NVR Recorders & Video Servers",
      descAr: "تسجيل متزامن متعدد القنوات بدقة تصل إلى 4K مع ضغط H.265+ ومصفوفات أقراص RAID للتشغيل المتواصل.",
      descEn: "High-throughput multi-channel 4K NVR servers featuring H.265+ compression and hot-swappable RAID arrays.",
      specsAr: ["قنوات تسجيل قابلة للتوسع", "مصفوفات حماية RAID", "ترميز H.265+ ذكي", "مخارج عرض HDMI 4K"],
      specsEn: ["16 to 128+ IP channels", "Hot-swap RAID 5/6/10", "Smart H.265+ storage", "Dual 4K HDMI outputs"],
      detailsAr: [
        { k: "سعة القنوات والتسجيل", v: "وحدات تبدأ من 16 و32 و64 قناة وتصل إلى خوادم مركزية مجمّعة" },
        { k: "أمان وحماية التسجيلات", v: "دعم مصفوفات RAID 5 / RAID 6 مع أقراص مراقبة مخصصة للعمل 24/7" },
        { k: "التوافق القياسي", v: "توافق مع معيار ONVIF لدمج مختلف الكاميرات الشبكية بسلاسة" },
        { k: "بيئة التركيب المثلى", v: "كبائن الاتصالات، غرف الخوادم، ومراكز التحكم الأمني" }
      ],
      detailsEn: [
        { k: "Channel Scalability", v: "16 / 32 / 64 / 128-channel rackmount NVRs & clustered servers" },
        { k: "Storage Resiliency", v: "Hardware RAID 5/6 protection with surveillance-grade 24/7 drives" },
        { k: "Interoperability", v: "Full ONVIF compliance supporting multi-vendor IP cameras" },
        { k: "Optimal Placement", v: "IDF/MDF server racks and central security control rooms" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="22" y="52" width="136" height="34" fill="#1E2323" stroke="#3C4444" stroke-width="1.6"/><rect x="22" y="96" width="136" height="34" fill="#1E2323" stroke="#E30000" stroke-width="1.8"/><g fill="#B9BEBE"><rect x="34" y="62" width="18" height="14"/><rect x="58" y="62" width="18" height="14"/><rect x="82" y="62" width="18" height="14"/><rect x="34" y="106" width="18" height="14"/><rect x="58" y="106" width="18" height="14"/><rect x="82" y="106" width="18" height="14"/></g><circle cx="132" cy="69" r="3.5" fill="#1E8A4C"/><circle cx="144" cy="69" r="3.5" fill="#1E8A4C"/><circle cx="132" cy="113" r="3.5" fill="#E30000"/><circle cx="144" cy="113" r="3.5" fill="#1E8A4C"/></svg>'
    }
  ];

  /* 4 Dark VMS & Analytics Screen Modules (vms-01 .. vms-04 · 1420 × 1000 px) */
  const vmsModules = [
    {
      slotId: "vms-01",
      titleAr: "منصة الإدارة المرئية المركزية (VMS)",
      titleEn: "Unified Video Management Platform (VMS)",
      descAr: "ربط الفروع والمواقع المتعددة في شاشة تحكم موحدة مع إدارة دقيقة لصلاحيات المشغلين وجدران الفيديو.",
      descEn: "Connect multi-branch cameras into one command workspace with role-based operator permissions and video wall layouts.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="144" height="392" fill="#1B2020" stroke="#3C4444"/><rect x="24" y="26" width="124" height="28" fill="#E30000"/><text x="86" y="44" font-family="IBM Plex Sans, monospace" font-size="10" font-weight="700" fill="#FFF" text-anchor="middle">VMS · LIVE TREE</text><rect x="24" y="68" width="124" height="24" fill="#272F2F"/><rect x="24" y="100" width="124" height="24" fill="#272F2F"/><rect x="24" y="132" width="124" height="24" fill="#272F2F"/><rect x="172" y="14" width="210" height="190" fill="#181D1D" stroke="#E30000" stroke-width="1.6"/><rect x="394" y="14" width="212" height="190" fill="#181D1D" stroke="#3C4444"/><rect x="172" y="216" width="210" height="190" fill="#181D1D" stroke="#3C4444"/><rect x="394" y="216" width="212" height="190" fill="#181D1D" stroke="#3C4444"/><circle cx="192" cy="34" r="5" fill="#E30000"/><text x="234" y="38" font-family="IBM Plex Sans, monospace" font-size="10" fill="#FFF">CAM-01 · 4K</text><circle cx="414" cy="34" r="5" fill="#1E8A4C"/><circle cx="192" cy="236" r="5" fill="#1E8A4C"/><circle cx="414" cy="236" r="5" fill="#1E8A4C"/></svg>'
    },
    {
      slotId: "vms-02",
      titleAr: "حماية المحيط وكشف التسلل",
      titleEn: "Perimeter Protection & Intrusion Detection",
      descAr: "تحديد خطوط العبور والمناطق المحظورة لإطلاق تنبيهات فورية عند رصد حركة غير مصرح بها وتقليل الإنذارات الكاذبة.",
      descEn: "Virtual tripwires and restricted intrusion zones triggering instant command alarms while filtering false motion.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><polygon points="110,120 510,95 545,335 85,350" fill="rgba(227,0,0,0.09)" stroke="#E30000" stroke-width="2" stroke-dasharray="7 5"/><rect x="328" y="164" width="76" height="122" stroke="#E30000" stroke-width="2"/><rect x="328" y="144" width="98" height="20" fill="#E30000"/><text x="377" y="158" font-family="IBM Plex Sans, monospace" font-size="9.5" font-weight="700" fill="#FFF" text-anchor="middle">INTRUSION · Z02</text><rect x="34" y="34" width="184" height="34" fill="#1E2323" stroke="#E30000"/><text x="126" y="55" font-family="IBM Plex Sans, monospace" font-size="10.5" font-weight="700" fill="#FFF" text-anchor="middle">PERIMETER ALERT</text></svg>'
    },
    {
      slotId: "vms-03",
      titleAr: "سجل المركبات وتصاريح الدخول (ANPR)",
      titleEn: "Automated Vehicle Logs & Gate Access (ANPR)",
      descAr: "توثيق حركة المركبات والشاحنات آلياً بالصورة والوقت ومطابقتها مع قوائم السماح والتنبيه لفتح البوابات تلقائياً.",
      descEn: "Timestamped vehicle plate capture matched against authorized fleet lists for automated barrier actuation.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="356" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="84" y="136" width="216" height="116" stroke="#1E8A4C" stroke-width="2"/><rect x="132" y="206" width="120" height="30" fill="#FFF"/><text x="192" y="226" font-family="IBM Plex Sans, monospace" font-size="12" font-weight="700" fill="#1E2323" text-anchor="middle">KSA · 4820</text><rect x="384" y="14" width="222" height="392" fill="#1B2020" stroke="#3C4444"/><rect x="400" y="32" width="190" height="32" fill="#1E8A4C"/><text x="495" y="52" font-family="IBM Plex Sans, monospace" font-size="10.5" font-weight="700" fill="#FFF" text-anchor="middle">GATE OPEN · ALLOWED</text><rect x="400" y="82" width="190" height="54" fill="#262E2E"/><rect x="400" y="148" width="190" height="54" fill="#262E2E"/><rect x="400" y="214" width="190" height="54" fill="#262E2E" stroke="#E30000"/></svg>'
    },
    {
      slotId: "vms-04",
      titleAr: "البحث الذكي وتوثيق الوقائع",
      titleEn: "Smart Forensic Search & Incident Export",
      descAr: "استرجاع اللقطات خلال ثوانٍ عبر الفلترة بالحركة أو المنطقة الزمنية وتصدير الأدلة المرئية الموثقة والمشفرة.",
      descEn: "Retrieve target footage in seconds using region-of-interest motion timelines and watermarked evidence export.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="272" fill="#181D1D" stroke="#3C4444"/><rect x="190" y="64" width="240" height="168" stroke="#E30000" stroke-dasharray="5 4"/><rect x="14" y="300" width="592" height="106" fill="#1B2020" stroke="#3C4444"/><line x1="38" y1="352" x2="582" y2="352" stroke="#6B7272" stroke-width="2"/><g fill="#E30000"><rect x="120" y="334" width="22" height="36"/><rect x="264" y="328" width="46" height="48"/><rect x="430" y="336" width="18" height="32"/></g><line x1="287" y1="308" x2="287" y2="396" stroke="#FFFFFF" stroke-width="2"/></svg>'
    }
  ];

  /* 4 Infrastructure & Storage Cards (infra-01 .. infra-04 · 800 × 600 px) */
  const infraCatalog = [
    {
      slotId: "infra-01",
      titleAr: "شاشات المراقبة وجدران الفيديو (Video Walls)",
      titleEn: "Control Room Video Walls",
      descAr: "شاشات عرض صناعية بحواف فائقة النحافة مصممة للعمل المتواصل 24/7 في مراكز العمليات والأمن.",
      descEn: "Ultra-narrow-bezel industrial displays rated for continuous 24/7 security operations centers.",
      svg: '<svg class="infra-vector" viewBox="0 0 160 110" fill="none"><rect x="16" y="18" width="128" height="70" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><line x1="80" y1="18" x2="80" y2="88" stroke="#6B7272"/><line x1="16" y1="53" x2="144" y2="53" stroke="#6B7272"/><rect x="20" y="22" width="56" height="27" fill="#E30000" opacity=".85"/><line x1="56" y1="98" x2="104" y2="98" stroke="#1E2323" stroke-width="3"/></svg>'
    },
    {
      slotId: "infra-02",
      titleAr: "مبدلات الشبكة والألياف الضوئية (Industrial PoE)",
      titleEn: "Industrial PoE+ & Fiber Switches",
      descAr: "مبدلات طاقة وبيانات عالية الاعتمادية للربط الداخلي والخارجي بعيد المدى مع منافذ SFP للألياف.",
      descEn: "Hardened DIN-rail and rackmount PoE+ switches with gigabit SFP fiber uplinks for long perimeters.",
      svg: '<svg class="infra-vector" viewBox="0 0 160 110" fill="none"><rect x="16" y="38" width="128" height="36" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><g fill="#B9BEBE"><rect x="28" y="50" width="12" height="12"/><rect x="46" y="50" width="12" height="12"/><rect x="64" y="50" width="12" height="12"/><rect x="82" y="50" width="12" height="12"/></g><rect x="110" y="48" width="22" height="16" stroke="#E30000" stroke-width="1.8"/></svg>'
    },
    {
      slotId: "infra-03",
      titleAr: "مصفوفات التخزين والأرشفة (SAN / NAS)",
      titleEn: "Enterprise SAN / NAS Storage Arrays",
      descAr: "سعات تخزين مرنة وقابلة للتوسع بتكرار RAID لتلبية فترات الحفظ المطلوبة تنظيمياً وتشغيلياً.",
      descEn: "High-density RAID storage expansion shelves sized for 30, 90, 180, or 365-day video retention.",
      svg: '<svg class="infra-vector" viewBox="0 0 160 110" fill="none"><rect x="24" y="20" width="112" height="20" fill="#1E2323"/><rect x="24" y="45" width="112" height="20" fill="#1E2323"/><rect x="24" y="70" width="112" height="20" fill="#1E2323" stroke="#E30000" stroke-width="1.5"/><circle cx="122" cy="30" r="3" fill="#1E8A4C"/><circle cx="122" cy="55" r="3" fill="#1E8A4C"/><circle cx="122" cy="80" r="3" fill="#E30000"/></svg>'
    },
    {
      slotId: "infra-04",
      titleAr: "الطاقة الاحتياطية والكبائن الخارجية (UPS)",
      titleEn: "UPS Backup & Outdoor NEMA Cabinets",
      descAr: "صناديق ميدانية محمية ووحدات تغذية غير منقطعة لاستمرارية التصوير والتسجيل في الظروف الطارئة.",
      descEn: "Weatherproof field enclosures and online UPS systems keeping cameras and NVRs active during outages.",
      svg: '<svg class="infra-vector" viewBox="0 0 160 110" fill="none"><rect x="44" y="16" width="72" height="78" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><path d="M84 36 L72 56 H84 L76 74" stroke="#E30000" stroke-width="2.4"/><circle cx="102" cy="55" r="3" fill="#1E2323"/></svg>'
    }
  ];

  /* Technical Comparison Matrix Rows */
  const comparisonRows = [
    {
      id: "cmp-1",
      kAr: "الدقة المعتادة", kEn: "Typical Resolution",
      c1Ar: "4MP حتى 4K (8MP) بزاوية عريضة", c1En: "4MP to 4K (8MP) wide-angle",
      c2Ar: "4MP حتى 4K (8MP) بعدسة موجهة", c2En: "4MP to 4K (8MP) directional",
      c3Ar: "4MP / 4K مع تقريب بصري 25x–36x", c3En: "4MP / 4K with 25x–36x optical zoom",
      c4Ar: "طيف حراري مزدوج أو مستشعر ANPR مخصص", c4En: "Dual thermal/optical or high-FPS ANPR"
    },
    {
      id: "cmp-2",
      kAr: "الرؤية الليلية والإضاءة", kEn: "Night Vision & WDR",
      c1Ar: "أشعة تحت حمراء حتى 30–40 م + True WDR", c1En: "30m–40m Smart IR + 120dB WDR",
      c2Ar: "أشعة تحت حمراء بعيدة حتى 60–80 م", c2En: "60m–80m long-range Smart IR",
      c3Ar: "إضاءة IR / ليزر بعيدة تصل إلى 150–200 م", c3En: "150m–200m synchronized zoom IR",
      c4Ar: "رصد حراري بدون إضاءة / عزل وهج المصابيح", c4En: "Zero-light thermal / headlight glare control"
    },
    {
      id: "cmp-3",
      kAr: "معيار الحماية والمتانة", kEn: "Protection Rating",
      c1Ar: "مقاومة الصدمات IK10 وحماية IP67", c1En: "IK10 vandal-proof & IP67",
      c2Ar: "هيكل معدني خارجي محكم IP67", c2En: "IP67 weather-sealed metal body",
      c3Ar: "حماية خارجية IP66 / IK10 مع مانع اهتزاز", c3En: "IP66 / IK10 with image stabilization",
      c4Ar: "IP67 وخيارات 316L مقاومة للتآكل والانفجار", c4En: "IP67 & optional 316L / explosion-proof"
    },
    {
      id: "cmp-4",
      kAr: "التوصيل والتغذية", kEn: "Power & Connectivity",
      c1Ar: "كابل شبكة واحد PoE (802.3af) و ONVIF", c1En: "Single-cable PoE (802.3af) & ONVIF",
      c2Ar: "تغذية PoE / PoE+ مع دعم تمديد الألياف", c2En: "PoE / PoE+ with fiber media uplink",
      c3Ar: "تغذية عالية القدرة Hi-PoE أو 24V AC", c3En: "Hi-PoE (802.3bt) or 24V AC power",
      c4Ar: "PoE+ ومخارج Relay/Wiegand لبوابات الدخول", c4En: "PoE+ with Wiegand/Relay barrier I/O"
    },
    {
      id: "cmp-5",
      kAr: "التحليلات الذكية المدعومة", kEn: "Supported Analytics",
      c1Ar: "كشف الحركة، التجمعات، والعبور الافتراضي", c1En: "Intrusion, loitering & line crossing",
      c2Ar: "تصنيف الأفراد والمركبات وحماية الأسوار", c2En: "Human/vehicle classification & fence guard",
      c3Ar: "التتبع الذكي التلقائي للأهداف المتحركة", c3En: "Automated target tracking & preset tours",
      c4Ar: "قراءة اللوحات ANPR وإنذار ارتفاع الحرارة", c4En: "Embedded ANPR & thermal fire pre-alarm"
    }
  ];

  /* Complete 18-Slot Registry */
  function getSlotRegistry() {
    const list = [
      { id: "logo-header", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "شعار الهيدر العلوي", nameEn: "Header Logo", dims: "480 × 100 px", fit: "contain", sel: ".header" },
      { id: "logo-footer", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "شعار الفوتر الأبيض", nameEn: "Footer White Logo", dims: "480 × 100 px", fit: "contain", sel: ".footer" },
      { id: "hero-cctv", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "صورة واجهة أنظمة المراقبة", nameEn: "CCTV Hero Visual", dims: "1280 × 1120 px", fit: "cover", sel: ".hero" },
      { id: "arch-photo", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "صورة معمارية المنظومة (01)", nameEn: "System Architecture Diagram (01)", dims: "1920 × 900 px", fit: "cover", sel: "#architecture" }
    ];

    camerasCatalog.forEach(function (c) {
      list.push({ id: c.slotId, groupAr: "الكاميرات وأجهزة التسجيل (02)", groupEn: "6 Camera & NVR Slots (02)", nameAr: c.titleAr, nameEn: c.titleEn, dims: "1000 × 1000 px", fit: "contain", sel: "#cameras" });
    });

    vmsModules.forEach(function (v, idx) {
      list.push({ id: v.slotId, groupAr: "شاشات التحليلات وغرف التحكم (03)", groupEn: "4 VMS Screen Slots (03)", nameAr: v.titleAr, nameEn: v.titleEn, dims: "1420 × 1000 px", fit: "cover", sel: "#vms", vmsIdx: idx });
    });

    infraCatalog.forEach(function (inf) {
      list.push({ id: inf.slotId, groupAr: "البنية التحتية والتخزين (04)", groupEn: "4 Infrastructure Slots (04)", nameAr: inf.titleAr, nameEn: inf.titleEn, dims: "800 × 600 px", fit: "contain", sel: "#infrastructure" });
    });

    return list;
  }

  /* Persistence (shared store, see site.js) */
  async function loadState() { appState = await AAG.load(PAGE); }

  async function saveState() { await AAG.save(PAGE, appState); }

  let toastTimer = null;
  function showToast(tAr, bAr, tEn, bEn) {
    const el = document.getElementById("aag-toast");
    document.getElementById("toast-title").textContent = currentLang === "ar" ? tAr : (tEn || tAr);
    document.getElementById("toast-body").textContent = currentLang === "ar" ? bAr : (bEn || bAr);
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("visible"); }, 2800);
  }

  function syncSlot(slotEl, imgEl, rec, defaultFit) {
    if (!slotEl || !imgEl) return;
    if (rec && rec.dataUrl) {
      slotEl.classList.add("has-image");
      imgEl.classList.add("is-loaded");
      imgEl.src = rec.dataUrl;
      imgEl.style.objectFit = rec.fit || defaultFit;
      imgEl.style.objectPosition = POSITIONS[rec.posIndex || 0];
    } else {
      slotEl.classList.remove("has-image");
      imgEl.classList.remove("is-loaded");
      imgEl.src = EMPTY_GIF;
    }
  }

  function getTextVal(keySuffix, fallback) {
    const k = currentLang + "_" + keySuffix;
    return appState.texts[k] !== undefined ? appState.texts[k] : fallback;
  }

  function updateCartBadge() {
    const badge = document.getElementById("header-cart-count");
    if (!badge) return;
    badge.textContent = String(projectCart.length);
    badge.classList.toggle("has-items", projectCart.length > 0);
  }

  /* Render Functions */
  function renderMarquee() {
    const grp = '<div class="marquee-group">' +
      marqueeWords[currentLang].map(function (w) { return '<span>' + w + '</span><i></i>'; }).join("") +
      '</div>';
    document.getElementById("marquee-track").innerHTML = grp + grp;
  }

  function renderCamerasGrid() {
    const grid = document.getElementById("cameras-grid");
    const q = searchQuery.trim().toLowerCase();
    const filtered = camerasCatalog.filter(function (c) {
      const catOk = activeFilter === "all" || c.category === activeFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [c.code, c.titleAr, c.titleEn, c.descAr, c.descEn, c.specsAr.join(" "), c.specsEn.join(" ")].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-results">' +
          '<p style="margin:0 0 12px;font-weight:700;">' + (currentLang === "ar" ? "لا توجد كاميرات أو أجهزة مطابقة للبحث الحالي." : "No cameras or recorders match your search.") + '</p>' +
          '<button type="button" class="btn-spec" id="reset-cam-filter">' + (currentLang === "ar" ? "عرض جميع الفئات" : "Show All Categories") + '</button>' +
        '</div>';
      document.getElementById("reset-cam-filter").addEventListener("click", function () {
        activeFilter = "all";
        searchQuery = "";
        document.getElementById("camera-search-input").value = "";
        document.getElementById("camera-search-clear").classList.remove("visible");
        syncFilterTabsUI();
        renderCamerasGrid();
      });
      return;
    }

    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload Image";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tPos = currentLang === "ar" ? "الموضع" : "Align";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";
    const tSpec = currentLang === "ar" ? "المواصفات التفصيلية" : "Detailed Specs";
    const ce = isEditMode ? ' contenteditable="true" spellcheck="false"' : '';

    grid.innerHTML = filtered.map(function (c) {
      const rec = appState.images[c.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const added = projectCart.includes(c.slotId);
      const title = getTextVal(c.slotId + "_t", currentLang === "ar" ? c.titleAr : c.titleEn);
      const desc = getTextVal(c.slotId + "_d", currentLang === "ar" ? c.descAr : c.descEn);
      const cat = currentLang === "ar" ? c.catAr : c.catEn;
      const bullets = currentLang === "ar" ? c.specsAr : c.specsEn;
      const pos = POSITIONS[(rec && rec.posIndex) || 0];
      const addTxt = added
        ? (currentLang === "ar" ? "✓ مضاف للمشروع" : "✓ Added to Survey")
        : (currentLang === "ar" ? "+ أضف لدراسة المشروع" : "+ Add to Survey");

      return (
        '<article class="device-card' + (added ? ' bundled' : '') + '">' +
          '<div class="device-canvas' + (has ? ' has-image' : '') + '" data-slot-id="' + c.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';object-position:' + pos + ';" alt="" />' +
            '<div class="device-vector">' + c.svg + '</div>' +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="pos">' + tPos + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>1000 × 1000 px</span>' +
          '</div>' +
          '<div class="device-body">' +
            '<div class="device-meta-top"><span class="device-cat-pill">' + cat + '</span><span class="device-code">' + c.code + '</span></div>' +
            '<h3 class="device-title" data-editable-key="' + c.slotId + '_t"' + ce + '>' + title + '</h3>' +
            '<p class="device-desc" data-editable-key="' + c.slotId + '_d"' + ce + '>' + desc + '</p>' +
            '<ul class="device-specs-mini">' + bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("") + '</ul>' +
            '<div class="device-actions">' +
              '<button type="button" class="btn-spec" data-open-hw="' + c.slotId + '">' + tSpec + '</button>' +
              '<button type="button" class="btn-bundle-item" data-cart-toggle="' + c.slotId + '">' + addTxt + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderVmsSection() {
    const v = vmsModules[activeVmsIdx] || vmsModules[0];
    document.getElementById("vms-title").textContent = currentLang === "ar" ? v.titleAr : v.titleEn;
    document.getElementById("vms-desc").textContent = currentLang === "ar" ? v.descAr : v.descEn;
    document.getElementById("vms-wireframe-holder").innerHTML = v.svg;
    document.getElementById("vms-upload-cue").textContent = currentLang === "ar" ? "+ رفع شاشة (" + v.titleAr + ")" : "+ Upload VMS Screen";

    document.querySelectorAll("#vms-tablist .product-tab").forEach(function (btn, idx) {
      const sel = idx === activeVmsIdx;
      btn.setAttribute("aria-selected", sel ? "true" : "false");
      btn.setAttribute("tabindex", sel ? "0" : "-1");
      btn.classList.toggle("slot-filled", Boolean(appState.images[vmsModules[idx].slotId]));
    });

    document.getElementById("vms-tabpanel").setAttribute("aria-labelledby", "vtab-" + activeVmsIdx);
    document.querySelectorAll("#vms-pager i").forEach(function (bar, idx) {
      bar.classList.toggle("active", idx === activeVmsIdx);
    });

    const screenSlot = document.getElementById("vms-screen-slot");
    screenSlot.setAttribute("data-slot-id", v.slotId);
    syncSlot(screenSlot, document.getElementById("custom-vms-img"), appState.images[v.slotId], "cover");
  }

  function renderInfraGrid() {
    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tPos = currentLang === "ar" ? "الموضع" : "Align";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";
    const ce = isEditMode ? ' contenteditable="true" spellcheck="false"' : '';

    document.getElementById("infra-grid").innerHTML = infraCatalog.map(function (inf) {
      const rec = appState.images[inf.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const added = projectCart.includes(inf.slotId);
      const title = getTextVal(inf.slotId + "_t", currentLang === "ar" ? inf.titleAr : inf.titleEn);
      const desc = getTextVal(inf.slotId + "_d", currentLang === "ar" ? inf.descAr : inf.descEn);
      const pos = POSITIONS[(rec && rec.posIndex) || 0];
      const btnTxt = added
        ? (currentLang === "ar" ? "✓ مضاف للمشروع" : "✓ Added to Survey")
        : (currentLang === "ar" ? "+ أضف لدراسة المشروع" : "+ Add to Survey");

      return (
        '<article class="infra-card' + (added ? ' bundled' : '') + '">' +
          '<div class="infra-media' + (has ? ' has-image' : '') + '" data-slot-id="' + inf.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';object-position:' + pos + ';" alt="" />' +
            inf.svg +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="pos">' + tPos + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>800 × 600 px</span>' +
          '</div>' +
          '<div class="infra-body">' +
            '<h3 data-editable-key="' + inf.slotId + '_t"' + ce + '>' + title + '</h3>' +
            '<p data-editable-key="' + inf.slotId + '_d"' + ce + '>' + desc + '</p>' +
            '<button type="button" class="infra-bundle-btn" data-cart-toggle="' + inf.slotId + '">' + btnTxt + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderSpecsTable() {
    const ce = isEditMode ? ' contenteditable="true" spellcheck="false"' : '';
    document.getElementById("specs-tbody").innerHTML = comparisonRows.map(function (r) {
      const k = currentLang === "ar" ? r.kAr : r.kEn;
      const v1 = getTextVal(r.id + "_1", currentLang === "ar" ? r.c1Ar : r.c1En);
      const v2 = getTextVal(r.id + "_2", currentLang === "ar" ? r.c2Ar : r.c2En);
      const v3 = getTextVal(r.id + "_3", currentLang === "ar" ? r.c3Ar : r.c3En);
      const v4 = getTextVal(r.id + "_4", currentLang === "ar" ? r.c4Ar : r.c4En);
      return (
        '<tr>' +
          '<th scope="row">' + k + '</th>' +
          '<td data-editable-key="' + r.id + '_1"' + ce + '>' + v1 + '</td>' +
          '<td data-editable-key="' + r.id + '_2"' + ce + '>' + v2 + '</td>' +
          '<td data-editable-key="' + r.id + '_3"' + ce + '>' + v3 + '</td>' +
          '<td data-editable-key="' + r.id + '_4"' + ce + '>' + v4 + '</td>' +
        '</tr>'
      );
    }).join("");
  }

  function syncStaticEditable() {
    document.querySelectorAll("[data-editable-key]").forEach(function (el) {
      const k = el.getAttribute("data-editable-key");
      if (k.startsWith("cam-") || k.startsWith("infra-") || k.startsWith("cmp-")) return;
      el.setAttribute("contenteditable", isEditMode ? "true" : "false");
      el.setAttribute("spellcheck", "false");
      const sk = currentLang + "_" + k;
      if (appState.texts[sk] !== undefined) {
        if (el.hasAttribute("data-html-ar")) el.innerHTML = appState.texts[sk];
        else el.textContent = appState.texts[sk];
      } else {
        if (el.hasAttribute("data-html-ar")) el.innerHTML = el.getAttribute(currentLang === "ar" ? "data-html-ar" : "data-html-en");
        else if (el.hasAttribute("data-ar")) el.textContent = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
      }
    });
  }

  function renderDrawer() {
    const reg = getSlotRegistry();
    const filled = reg.filter(function (x) { return Boolean(appState.images[x.id]); }).length;
    document.getElementById("studio-progress-pill").textContent = filled + " / " + reg.length;

    const box = document.getElementById("drawer-slots-container");
    box.innerHTML = "";

    const guide = document.createElement("div");
    guide.className = "drawer-dims-guide";
    guide.innerHTML =
      '<strong>' + (currentLang === "ar" ? "دليل مقاسات تصميم الصور (18 موضعاً):" : "Exact Pixel Dimensions Guide (18 Slots):") + '</strong>' +
      '<div class="drawer-dims-row"><span>شعار الهيدر والفوتر (PNG/SVG)</span><code>480 × 100 px</code></div>' +
      '<div class="drawer-dims-row"><span>صورة الواجهة الرئيسية (8:7)</span><code>1280 × 1120 px</code></div>' +
      '<div class="drawer-dims-row"><span>معمارية منظومة المراقبة (01)</span><code>1920 × 900 px</code></div>' +
      '<div class="drawer-dims-row"><span>صور الكاميرات والتسجيل الست (1:1)</span><code>1000 × 1000 px</code></div>' +
      '<div class="drawer-dims-row"><span>شاشات التحليلات و VMS الأربع (03)</span><code>1420 × 1000 px</code></div>' +
      '<div class="drawer-dims-row"><span>البنية التحتية والتخزين (4:3)</span><code>800 × 600 px</code></div>';
    box.appendChild(guide);

    const groups = [];
    const map = {};
    reg.forEach(function (item) {
      const g = currentLang === "ar" ? item.groupAr : item.groupEn;
      if (!map[g]) { map[g] = []; groups.push({ title: g, items: map[g] }); }
      map[g].push(item);
    });

    groups.forEach(function (grp) {
      const c = grp.items.filter(function (x) { return Boolean(appState.images[x.id]); }).length;
      const div = document.createElement("div");
      let html = '<h4 class="drawer-group-title"><span>' + grp.title + '</span><span>' + c + '/' + grp.items.length + '</span></h4><div class="drawer-slot-list">';
      grp.items.forEach(function (item) {
        const rec = appState.images[item.id];
        const thumb = rec && rec.dataUrl ? '<img src="' + rec.dataUrl + '" alt="" />' : '<span>' + item.id.slice(0, 6).toUpperCase() + '</span>';
        html +=
          '<div class="drawer-item' + (rec ? ' filled' : '') + '">' +
            '<div class="drawer-thumb">' + thumb + '</div>' +
            '<div class="drawer-meta"><strong>' + (currentLang === "ar" ? item.nameAr : item.nameEn) + '</strong><span>' + item.dims + '</span></div>' +
            '<div class="drawer-btns">' +
              '<button type="button" class="d-btn upload" data-d-up="' + item.id + '">' + (currentLang === "ar" ? "رفع" : "Upload") + '</button>' +
              '<button type="button" class="d-btn" data-d-go="' + item.id + '">' + (currentLang === "ar" ? "انتقال" : "Locate") + '</button>' +
            '</div>' +
          '</div>';
      });
      div.innerHTML = html + '</div>';
      box.appendChild(div);
    });
  }

  function renderAll() {
    syncSlot(document.querySelector('[data-slot-id="logo-header"]'), document.getElementById("custom-logo-header"), appState.images["logo-header"], "contain");
    syncSlot(document.querySelector('[data-slot-id="logo-footer"]'), document.getElementById("custom-logo-footer"), appState.images["logo-footer"], "contain");
    syncSlot(document.querySelector('[data-slot-id="hero-cctv"]'), document.getElementById("custom-hero-cctv"), appState.images["hero-cctv"], "cover");
    syncSlot(document.querySelector('[data-slot-id="arch-photo"]'), document.getElementById("custom-arch-photo"), appState.images["arch-photo"], "cover");
    syncStaticEditable();
    renderMarquee();
    renderCamerasGrid();
    renderVmsSection();
    renderInfraGrid();
    renderSpecsTable();
    renderDrawer();
    updateCartBadge();
  }

  /* File Upload & Drag-Drop */
  const fileInput = document.getElementById("universal-file-input");

  function openPicker(slotId) {
    pendingSlotId = slotId;
    fileInput.value = "";
    fileInput.click();
  }

  async function handleFile(slotId, file) {
    if (!slotId || !file) return;
    let dataUrl;
    try {
      dataUrl = await AAG.prepareImage(file, (getSlotRegistry().find(function (x) { return x.id === slotId; }) || {}).dims);
    } catch (err) {
      showToast("تعذّر قراءة الصورة", "استخدم PNG أو JPG أو WebP أو SVG.", "Unsupported Image", "Use PNG, JPG, WebP or SVG.");
      return;
    }
    const def = getSlotRegistry().find(function (x) { return x.id === slotId; });
    const prev = appState.images[slotId] || {};
    appState.images[slotId] = {
      dataUrl: dataUrl,
      fit: prev.fit || (def ? def.fit : "contain"),
      posIndex: typeof prev.posIndex === "number" ? prev.posIndex : 0
    };
    await saveState();
    renderAll();
    showToast("تم وضع الصورة", "تم حفظ الصورة تلقائياً في مكانها.", "Image Saved", "Image placed and auto-saved.");
  }

  fileInput.addEventListener("change", function () {
    if (fileInput.files && fileInput.files[0] && pendingSlotId) {
      handleFile(pendingSlotId, fileInput.files[0]);
    }
    pendingSlotId = null;
  });

  document.addEventListener("focusout", async function (e) {
    if (!isEditMode) return;
    const ed = e.target.closest("[data-editable-key]");
    if (!ed) return;
    const k = ed.getAttribute("data-editable-key");
    const sk = currentLang + "_" + k;
    const val = ed.hasAttribute("data-html-ar") ? ed.innerHTML.trim() : ed.textContent.trim();
    if (val && appState.texts[sk] !== val) {
      appState.texts[sk] = val;
      await saveState();
    }
  });

  /* Modals: Hardware Detail & Site Survey */
  const surveyDialog = document.getElementById("survey-dialog");
  const hwDialog = document.getElementById("hw-spec-dialog");

  function getCartLabels() {
    const allItems = camerasCatalog.concat(infraCatalog);
    return projectCart.map(function (id) {
      const found = allItems.find(function (x) { return x.slotId === id; });
      return found ? (currentLang === "ar" ? found.titleAr : found.titleEn) : "";
    }).filter(Boolean);
  }

  function openSurveyModal(prefillSector) {
    const facInput = document.getElementById("s-facility");
    const itemsInput = document.getElementById("s-items");
    if (prefillSector) {
      facInput.value = prefillSector;
    } else if (!facInput.value) {
      facInput.value = currentLang === "ar" ? "منشأة مؤسسية / صناعية" : "Enterprise / Industrial Facility";
    }
    const selectedNames = getCartLabels();
    itemsInput.value = selectedNames.length
      ? selectedNames.join(" + ")
      : (currentLang === "ar" ? "منظومة مراقبة متكاملة (تُحدد بالمعاينة الميدانية)" : "Turnkey CCTV System (Sized via site survey)");
    surveyDialog.showModal();
  }

  function openHwModal(slotId) {
    const cam = camerasCatalog.find(function (x) { return x.slotId === slotId; });
    if (!cam) return;
    currentModalHw = cam;
    const title = getTextVal(cam.slotId + "_t", currentLang === "ar" ? cam.titleAr : cam.titleEn);
    const desc = getTextVal(cam.slotId + "_d", currentLang === "ar" ? cam.descAr : cam.descEn);

    document.getElementById("hw-modal-title").textContent = (currentLang === "ar" ? "المواصفات التفصيلية — " : "Detailed Specs — ") + cam.code;
    document.getElementById("hw-modal-cat").textContent = currentLang === "ar" ? cam.catAr : cam.catEn;
    document.getElementById("hw-modal-name").textContent = title;
    document.getElementById("hw-modal-desc").textContent = desc;

    const preview = document.getElementById("hw-modal-preview");
    const rec = appState.images[cam.slotId];
    preview.innerHTML = rec && rec.dataUrl
      ? '<img src="' + rec.dataUrl + '" alt="" />'
      : '<div style="width:115px;height:115px;">' + cam.svg + '</div>';

    const rows = currentLang === "ar" ? cam.detailsAr : cam.detailsEn;
    document.getElementById("hw-modal-grid").innerHTML = rows.map(function (r) {
      return '<div class="spec-detail-box"><small>' + r.k + '</small><strong>' + r.v + '</strong></div>';
    }).join("");

    hwDialog.showModal();
  }

  /* Filter Tabs Roving Tabindex & Live Search */
  function syncFilterTabsUI() {
    document.querySelectorAll("#camera-filter-tablist .filter-tab").forEach(function (b) {
      const active = b.getAttribute("data-filter") === activeFilter;
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
  }

  const filterTablist = document.getElementById("camera-filter-tablist");
  filterTablist.addEventListener("click", function (e) {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    activeFilter = tab.getAttribute("data-filter") || "all";
    syncFilterTabsUI();
    renderCamerasGrid();
  });

  filterTablist.addEventListener("keydown", function (e) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const tabs = Array.from(filterTablist.querySelectorAll(".filter-tab"));
    let idx = tabs.findIndex(function (t) { return t.getAttribute("data-filter") === activeFilter; });
    if (e.key === "Home") idx = 0;
    else if (e.key === "End") idx = tabs.length - 1;
    else if (currentLang === "ar" ? e.key === "ArrowLeft" : e.key === "ArrowRight") idx = (idx + 1) % tabs.length;
    else idx = (idx - 1 + tabs.length) % tabs.length;
    activeFilter = tabs[idx].getAttribute("data-filter");
    syncFilterTabsUI();
    renderCamerasGrid();
    tabs[idx].focus();
  });

  const searchInp = document.getElementById("camera-search-input");
  const searchClr = document.getElementById("camera-search-clear");
  searchInp.addEventListener("input", function () {
    searchQuery = searchInp.value || "";
    searchClr.classList.toggle("visible", searchQuery.length > 0);
    renderCamerasGrid();
  });
  searchClr.addEventListener("click", function () {
    searchQuery = "";
    searchInp.value = "";
    searchClr.classList.remove("visible");
    renderCamerasGrid();
  });

  /* VMS Tabs Roving Tabindex */
  const vmsTablist = document.getElementById("vms-tablist");
  vmsTablist.addEventListener("click", function (e) {
    const tab = e.target.closest(".product-tab");
    if (!tab) return;
    activeVmsIdx = Number(tab.getAttribute("data-vindex")) || 0;
    renderVmsSection();
  });

  vmsTablist.addEventListener("keydown", function (e) {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "Home") activeVmsIdx = 0;
    else if (e.key === "End") activeVmsIdx = vmsModules.length - 1;
    else if (e.key === "ArrowDown") activeVmsIdx = (activeVmsIdx + 1) % vmsModules.length;
    else activeVmsIdx = (activeVmsIdx - 1 + vmsModules.length) % vmsModules.length;
    renderVmsSection();
    document.getElementById("vtab-" + activeVmsIdx).focus();
  });

  /* Global Delegated Clicks */
  document.addEventListener("click", async function (e) {
    const hwBtn = e.target.closest("[data-open-hw]");
    if (hwBtn) { openHwModal(hwBtn.getAttribute("data-open-hw")); return; }

    const cartBtn = e.target.closest("[data-cart-toggle]");
    if (cartBtn) {
      const id = cartBtn.getAttribute("data-cart-toggle");
      const exists = projectCart.includes(id);
      projectCart = exists ? projectCart.filter(function (x) { return x !== id; }) : projectCart.concat(id);
      renderCamerasGrid();
      renderInfraGrid();
      updateCartBadge();
      showToast(
        exists ? "تمت الإزالة من القائمة" : "تمت الإضافة لدراسة المشروع",
        exists ? "تم تحديث قائمة تجهيزات المشروع." : "يمكنك استعراضها عند طلب المعاينة وعرض السعر.",
        exists ? "Removed from Survey" : "Added to Site Survey",
        exists ? "Updated project equipment list." : "Included in your site survey & quote request."
      );
      return;
    }

    const secRow = e.target.closest("[data-sector-name]");
    if (secRow) { openSurveyModal(secRow.getAttribute("data-sector-name")); return; }

    const dUp = e.target.closest("[data-d-up]");
    if (dUp) { openPicker(dUp.getAttribute("data-d-up")); return; }

    const dGo = e.target.closest("[data-d-go]");
    if (dGo) {
      const id = dGo.getAttribute("data-d-go");
      closeDrawer();
      const def = getSlotRegistry().find(function (x) { return x.id === id; });
      if (id.startsWith("cam-") && (activeFilter !== "all" || searchQuery)) {
        activeFilter = "all";
        searchQuery = "";
        searchInp.value = "";
        syncFilterTabsUI();
        renderCamerasGrid();
      }
      if (def && typeof def.vmsIdx === "number") {
        activeVmsIdx = def.vmsIdx;
        renderVmsSection();
      }
      const el = document.querySelector('[data-slot-id="' + id + '"]') || (def && document.querySelector(def.sel));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const actBtn = e.target.closest("[data-action]");
    if (actBtn) {
      e.preventDefault();
      e.stopPropagation();
      const slotEl = actBtn.closest("[data-slot-id]");
      if (!slotEl) return;
      const slotId = slotEl.getAttribute("data-slot-id");
      const act = actBtn.getAttribute("data-action");
      if (act === "upload") {
        openPicker(slotId);
      } else if (act === "fit" && appState.images[slotId]) {
        appState.images[slotId].fit = appState.images[slotId].fit === "contain" ? "cover" : "contain";
        await saveState();
        renderAll();
      } else if (act === "pos" && appState.images[slotId]) {
        appState.images[slotId].posIndex = ((appState.images[slotId].posIndex || 0) + 1) % POSITIONS.length;
        await saveState();
        renderAll();
      } else if (act === "reset" && appState.images[slotId]) {
        delete appState.images[slotId];
        await saveState();
        renderAll();
        showToast("تم الحذف", "تمت استعادة المخطط الهندسي الافتراضي.", "Removed", "Restored default schematic.");
      }
      return;
    }

    if (isEditMode && !e.target.closest("[data-editable-key]")) {
      const slotEl = e.target.closest("[data-slot-id]");
      if (slotEl) {
        e.preventDefault();
        openPicker(slotEl.getAttribute("data-slot-id"));
      }
    }
  });

  document.addEventListener("dragover", function (e) {
    if (!isEditMode) return;
    const s = e.target.closest("[data-slot-id]");
    if (s) { e.preventDefault(); s.classList.add("is-dragover"); }
  });

  document.addEventListener("dragleave", function (e) {
    const s = e.target.closest("[data-slot-id]");
    if (s && !s.contains(e.relatedTarget)) s.classList.remove("is-dragover");
  });

  document.addEventListener("drop", function (e) {
    if (!isEditMode) return;
    const s = e.target.closest("[data-slot-id]");
    if (!s) return;
    e.preventDefault();
    s.classList.remove("is-dragover");
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(s.getAttribute("data-slot-id"), e.dataTransfer.files[0]);
    }
  });

  /* Studio Bar Controls */
  function setEditMode(on) {
    isEditMode = on;
    document.body.classList.toggle("edit-mode", on);
    document.body.classList.toggle("preview-mode", !on);
    document.getElementById("btn-mode-edit").classList.toggle("active", on);
    document.getElementById("btn-mode-preview").classList.toggle("active", !on);
    renderAll();
  }

  document.getElementById("btn-mode-edit").addEventListener("click", function () { setEditMode(true); });
  document.getElementById("btn-mode-preview").addEventListener("click", function () { setEditMode(false); });

  const drawer = document.getElementById("aag-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  function openDrawer() { renderDrawer(); drawer.classList.add("open"); backdrop.classList.add("open"); }
  function closeDrawer() { drawer.classList.remove("open"); backdrop.classList.remove("open"); }

  document.getElementById("btn-open-drawer").addEventListener("click", openDrawer);
  document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  const resetDialog = document.getElementById("reset-dialog");
  document.getElementById("btn-reset-all").addEventListener("click", function () { resetDialog.showModal(); });
  document.getElementById("close-reset-dialog").addEventListener("click", function () { resetDialog.close(); });
  document.getElementById("cancel-reset-btn").addEventListener("click", function () { resetDialog.close(); });
  document.getElementById("confirm-reset-btn").addEventListener("click", async function () {
    appState = await AAG.reset(PAGE);
    resetDialog.close();
    renderAll();
    showToast("تمت إعادة الضبط", "عادت الصفحة للمخططات والنصوص الافتراضية.", "Reset Complete", "Restored to default.");
  });

  document.getElementById("btn-export-html").addEventListener("click", function () { AAG.publish(); });

  /* Bilingual AR / EN Switcher */
  document.getElementById("language-toggle").addEventListener("click", function () {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = currentLang === "ar"
      ? "AAG | أنظمة المراقبة بالكاميرات — مجموعة عبدالرحمن الشريف التجارية"
      : "AAG | CCTV & Video Surveillance Systems — Abdulrahman Al-Shareef Group";

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      if (!el.hasAttribute("data-editable-key")) {
        el.textContent = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
      }
    });

    searchInp.placeholder = searchInp.getAttribute(currentLang === "ar" ? "data-placeholder-ar" : "data-placeholder-en") || "";
    document.getElementById("language-toggle").textContent = currentLang === "ar" ? "EN" : "عربي";
    renderAll();
  });

  /* Mobile Navigation & Survey Modal Triggers */
  const menuBtn = document.getElementById("menu-toggle");
  const navList = document.getElementById("primary-nav");
  menuBtn.addEventListener("click", function () {
    const open = navList.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "✕" : "☰";
  });
  navList.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { navList.classList.remove("open"); menuBtn.textContent = "☰"; });
  });

  ["header-survey-btn", "hero-survey-btn", "cta-survey-btn", "footer-survey-btn", "vms-quote-btn"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { openSurveyModal(); });
  });

  document.getElementById("close-survey-dialog").addEventListener("click", function () { surveyDialog.close(); });
  document.getElementById("cancel-survey-btn").addEventListener("click", function () { surveyDialog.close(); });
  document.getElementById("close-hw-dialog").addEventListener("click", function () { hwDialog.close(); });
  document.getElementById("cancel-hw-btn").addEventListener("click", function () { hwDialog.close(); });

  document.getElementById("hw-modal-survey-btn").addEventListener("click", function () {
    hwDialog.close();
    if (currentModalHw && !projectCart.includes(currentModalHw.slotId)) {
      projectCart.push(currentModalHw.slotId);
      renderCamerasGrid();
      updateCartBadge();
    }
    openSurveyModal();
  });

  document.getElementById("survey-form").addEventListener("submit", function (e) {
    e.preventDefault();
    surveyDialog.close();
    e.target.reset();
    showToast(
      "تم استلام طلب المعاينة",
      "سيتواصل معكم مهندسو الأمن والسلامة في مجموعة عبدالرحمن الشريف التجارية قريباً.",
      "Survey Request Received",
      "Our Security & Safety engineering team at AAG will contact you shortly."
    );
  });

  [surveyDialog, hwDialog, resetDialog].forEach(function (dlg) {
    dlg.addEventListener("click", function (e) {
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
  });

  /* Scroll Reveal */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Startup */
  (async function init() {
    await loadState();
    if (document.body.classList.contains("clean-exported")) setEditMode(false);
    renderAll();
  })();
})();
