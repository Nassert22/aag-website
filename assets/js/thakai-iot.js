(function () {
  "use strict";

  const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const PAGE = "thakai-iot";

  let currentLang = "ar";
  let isEditMode = AAG.editor;
  let activeFilter = "all";
  let searchQuery = "";
  let activePlatIdx = 0;
  let bundledHw = [];
  let pendingSlotId = null;
  let currentModalSol = null;
  let appState = { images: {}, texts: {} };

  const marqueeWords = {
    ar: [
      "استشعار عن بُعد ومراقبة حية",
      "إدارة الطاقة والمباني الذكية",
      "تتبع الأصول وسلاسل التبريد",
      "شبكات LoRaWAN و NB-IoT و 4G/5G",
      "تنبيهات فورية وصيانة تنبؤية",
      "تكامل مرن عبر MQTT و REST API"
    ],
    en: [
      "LIVE TELEMETRY & MONITORING",
      "SMART BUILDINGS & ENERGY",
      "ASSET & COLD-CHAIN TRACKING",
      "LORAWAN / NB-IOT / 4G-5G CONNECTIVITY",
      "PREDICTIVE ALERTS",
      "MQTT & REST API INTEGRATION"
    ]
  };

  /* 6 Smart IoT Solutions (1200 × 800 px) */
  const solutionsCatalog = [
    {
      slotId: "sol-01", code: "THK-BMS", category: "energy",
      catAr: "المباني والطاقة", catEn: "Buildings & Energy",
      titleAr: "إدارة المباني وكفاءة الطاقة", titleEn: "Smart Buildings & Energy Efficiency",
      descAr: "مراقبة أحمال الكهرباء وأنظمة التكييف والإضاءة لترشيد الاستهلاك وخفض التكاليف التشغيلية للمرافق.",
      descEn: "Real-time power sub-metering, HVAC monitoring, and automated lighting control to cut facility energy costs.",
      tagsAr: ["تحليل أحمال الكهرباء", "مراقبة التكييف HVAC", "تقارير ترشيد الطاقة", "تكامل Modbus / BMS"],
      tagsEn: ["Power load analytics", "HVAC optimization", "Energy KPI reports", "Modbus / BMS sync"],
      detailsAr: [
        { k: "نقاط القياس", v: "عدادات الطاقة ثلاثية الطور، وحدات التكييف، وجودة الهواء الداخلي" },
        { k: "بروتوكول الاتصال", v: "LoRaWAN /RS-485 Modbus / BACnet IP" },
        { k: "مخرجات المنصة", v: "مقارنة استهلاك الفروع وتنبيهات تجاوز الأحمال الذروية" },
        { k: "القطاعات الملائمة", v: "الأبراج الإدارية، المراكز التجارية، والمجمعات الحكومية" }
      ],
      detailsEn: [
        { k: "Telemetry Points", v: "3-phase power meters, HVAC chillers & indoor air quality" },
        { k: "Protocols", v: "LoRaWAN / RS-485 Modbus / BACnet IP" },
        { k: "Platform Output", v: "Multi-branch benchmarking & peak-demand alerts" },
        { k: "Target Facilities", v: "Commercial towers, malls & government complexes" }
      ],
      svg: '<svg viewBox="0 0 240 160" fill="none"><rect x="44" y="28" width="64" height="108" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><rect x="118" y="52" width="76" height="84" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><path d="M150 74 L138 96 H154 L144 118" stroke="#E30000" stroke-width="2.2"/><g fill="#1E2323"><rect x="58" y="44" width="14" height="12"/><rect x="80" y="44" width="14" height="12"/><rect x="58" y="66" width="14" height="12"/><rect x="80" y="66" width="14" height="12"/><rect x="58" y="88" width="14" height="12"/><rect x="80" y="88" width="14" height="12"/></g></svg>'
    },
    {
      slotId: "sol-02", code: "THK-AST", category: "assets",
      catAr: "الأصول واللوجستيات", catEn: "Assets & Logistics",
      titleAr: "تتبع الأصول والمستودعات الذكية", titleEn: "Asset Tracking & Smart Warehousing",
      descAr: "تحديد مواقع المعدات والحاويات والرافعات داخل المنشآت وخارجها مع سجل حركة لحظي وسياج جغرافي.",
      descEn: "Indoor and outdoor localization of high-value equipment, pallets, and containers with geofence alerts.",
      tagsAr: ["تحديد مواقع داخلي وخارجي", "سياج جغرافي ذكي", "جرد آلي للأصول", "تقنية BLE / GPS / LoRa"],
      tagsEn: ["Indoor/outdoor positioning", "Automated geofencing", "Live asset inventory", "BLE / GPS / LoRa tags"],
      detailsAr: [
        { k: "تقنيات التتبع", v: "منارات BLE داخل المستودعات + GPS و LoRaWAN للساحات الخارجية" },
        { k: "التنبيهات الآلية", v: "إشعار فوري عند خروج الأصل من النطاق المحدد أو الحركة غير المصرحة" },
        { k: "عمر بطارية الحساس", v: "بطاريات صناعية تدوم لعدة سنوات مع تقارير حالة الشحن" },
        { k: "القطاعات الملائمة", v: "المستودعات اللوجستية، الموانئ، المستشفيات، ومواقع المشاريع" }
      ],
      detailsEn: [
        { k: "Tracking Tech", v: "Indoor BLE beacons + outdoor GPS & LoRaWAN trackers" },
        { k: "Smart Alerts", v: "Instant notification on unauthorized movement or zone exit" },
        { k: "Tag Endurance", v: "Multi-year industrial battery life with health telemetry" },
        { k: "Target Facilities", v: "Logistics hubs, ports, hospitals & project yards" }
      ],
      svg: '<svg viewBox="0 0 240 160" fill="none"><polygon points="36,44 120,22 204,44 204,132 36,132" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><rect x="66" y="76" width="44" height="40" stroke="#3C4444" stroke-width="1.5"/><rect x="130" y="76" width="44" height="40" stroke="#E30000" stroke-width="1.6"/><circle cx="152" cy="56" r="10" stroke="#E30000" stroke-width="1.6"/><circle cx="152" cy="56" r="3.5" fill="#E30000"/></svg>'
    },
    {
      slotId: "sol-03", code: "THK-CLD", category: "assets",
      catAr: "الأصول واللوجستيات", catEn: "Assets & Logistics",
      titleAr: "مراقبة سلاسل التبريد والتخزين الحساس", titleEn: "Cold-Chain & Sensitive Storage Monitoring",
      descAr: "رصد مستمر لدرجات الحرارة والرطوبة في المستودعات الدوائية والغذائية وأسطول النقل المبرد مع تقارير امتثال آلية.",
      descEn: "24/7 thermal and humidity telemetry across pharma/food cold rooms and refrigerated fleets with audit logs.",
      tagsAr: ["حرارة ورطوبة 24/7", "حساس فتح الأبواب", "تقارير امتثال جودة", "تنبيه انقطاع التبريد"],
      tagsEn: ["24/7 thermal & RH logs", "Door-open detection", "Automated compliance PDF", "Cooling failure alarm"],
      detailsAr: [
        { k: "نطاق القياس", v: "حساسات دقيقة من -40°C حتى +85°C لغرف التبريد والتجميد" },
        { k: "الذاكرة المحلية", v: "تخزين محلي للقراءات عند انقطاع الشبكة ومزامنة تلقائية فور عودتها" },
        { k: "الامتثال والجودة", v: "سجلات تدقيق آلية متوافقة مع اشتراطات تخزين الأدوية والأغذية" },
        { k: "القطاعات الملائمة", v: "المستودعات الدوائية، مصانع الأغذية، والمختبرات الطبية" }
      ],
      detailsEn: [
        { k: "Thermal Range", v: "High-precision probes from -40°C to +85°C" },
        { k: "Data Integrity", v: "On-sensor buffering with automatic cloud resync" },
        { k: "Audit Compliance", v: "Automated compliance reports for food & pharma authorities" },
        { k: "Target Facilities", v: "Pharma cold rooms, food distribution & medical labs" }
      ],
      svg: '<svg viewBox="0 0 240 160" fill="none"><rect x="44" y="28" width="152" height="104" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><line x1="120" y1="46" x2="120" y2="114" stroke="#E30000" stroke-width="3"/><circle cx="120" cy="110" r="9" fill="#E30000"/><path d="M68 94 L90 78 L104 88 M142 74 L162 60 L176 70" stroke="#3C4444" stroke-width="1.6"/></svg>'
    },
    {
      slotId: "sol-04", code: "THK-ENV", category: "safety",
      catAr: "السلامة والبيئة", catEn: "Safety & Environment",
      titleAr: "السلامة الصناعية والرصد البيئي", titleEn: "Industrial Safety & Environmental Sensing",
      descAr: "استشعار الغازات وجودة الهواء ومناسيب الخزانات وكشف تسربات المياه لحماية المرافق الحيوية والعاملين.",
      descEn: "Gas detection, air quality monitoring, ultrasonic tank levels, and water-leak sensing for critical sites.",
      tagsAr: ["استشعار الغازات والهواء", "قياس مناسيب الخزانات", "كشف تسربات المياه", "حماية معيار IP67"],
      tagsEn: ["Gas & AQI monitoring", "Ultrasonic tank levels", "Water leak detection", "IP67 rugged sensors"],
      detailsAr: [
        { k: "عناصر الرصد", v: "الغازات الصناعية، الجسيمات الدقيقة، تسرب المياه، ومناسيب السوائل" },
        { k: "الاستجابة الفورية", v: "إطلاق صافرات تنبيه محلية وإشعار فوري لغرفة التحكم والسلامة" },
        { k: "المتانة الميدانية", v: "حساسات لاسلكية محمية بمعيار IP67 للبيئات القاسية" },
        { k: "القطاعات الملائمة", v: "مراكز البيانات، محطات المياه والوقود، والمرافق الصناعية" }
      ],
      detailsEn: [
        { k: "Sensing Scope", v: "Industrial gases, particulate AQI, water leaks & tank levels" },
        { k: "Rapid Response", v: "Local relay triggers paired with instant command center alerts" },
        { k: "Enclosure", v: "IP67 weatherproof wireless enclosures" },
        { k: "Target Facilities", v: "Data centers, water/fuel stations & industrial plants" }
      ],
      svg: '<svg viewBox="0 0 240 160" fill="none"><path d="M120 26 L186 52 V92 C186 118, 156 134, 120 142 C84 134, 54 118, 54 92 V52 Z" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><circle cx="120" cy="84" r="22" stroke="#E30000" stroke-width="1.8"/><circle cx="120" cy="84" r="6" fill="#E30000"/></svg>'
    },
    {
      slotId: "sol-05", code: "THK-PDM", category: "energy",
      catAr: "المباني والطاقة", catEn: "Buildings & Energy",
      titleAr: "الصيانة التنبؤية للمعدات الحيوية", titleEn: "Predictive Maintenance for Critical Assets",
      descAr: "رصد الاهتزاز وحرارة المحركات والمولدات والمضخات للتنبؤ بالأعطال الميكانيكية قبل توقف خطوط التشغيل.",
      descEn: "3-axis vibration and surface temperature sensing on motors, generators, and pumps to prevent unplanned downtime.",
      tagsAr: ["رصد الاهتزاز ثلاثي المحاور", "مراقبة حرارة المحركات", "حساب ساعات التشغيل", "تقليل التوقف المفاجئ"],
      tagsEn: ["3-axis vibration sensing", "Motor thermal tracking", "Runtime hour metering", "Zero-downtime alerts"],
      detailsAr: [
        { k: "المؤشرات المقاسة", v: "ترددات الاهتزاز، حرارة السطح، التيار المسحوب، وساعات الدوران" },
        { k: "التحليل الذكي", v: "اكتشاف الانحرافات الميكانيكية المبكرة وجدولة أوامر الصيانة الوقائية" },
        { k: "التركيب السريع", v: "تثبيت مغناطيسي أو صناعي مباشر دون تعطيل المعدات القائمة" },
        { k: "القطاعات الملائمة", v: "خطوط الإنتاج، المولدات الاحتياطية، ومحطات الضخ والتبريد" }
      ],
      detailsEn: [
        { k: "Measured Signals", v: "Tri-axial vibration, surface temp, current draw & runtime" },
        { k: "Diagnostics", v: "Early bearing/imbalance anomaly detection & work-order triggers" },
        { k: "Deployment", v: "Non-intrusive retrofit mounting on existing machinery" },
        { k: "Target Facilities", v: "Production lines, backup generators & pumping stations" }
      ],
      svg: '<svg viewBox="0 0 240 160" fill="none"><rect x="38" y="34" width="164" height="92" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><polyline points="52,82 78,82 90,52 106,108 122,44 138,98 152,74 188,74" stroke="#E30000" stroke-width="2.2"/></svg>'
    },
    {
      slotId: "sol-06", code: "THK-PRK", category: "safety",
      catAr: "السلامة والبيئة", catEn: "Safety & Environment",
      titleAr: "المواقف والمداخل والمجمعات الذكية", titleEn: "Smart Parking & Campus Access Flow",
      descAr: "إدارة إشغال المواقف لحظياً وتوجيه المركبات وربط المداخل والمرافق الخارجية بلوحة تشغيل مركزية موحدة.",
      descEn: "Real-time bay occupancy sensors, guidance signage integration, and unified campus access analytics.",
      tagsAr: ["حساسات إشغال المواقف", "لوحات توجيه فورية", "تحليل أوقات الذروة", "ربط أنظمة المداخل"],
      tagsEn: ["Ground occupancy sensors", "Live bay guidance", "Peak traffic analytics", "Gate access integration"],
      detailsAr: [
        { k: "تقنية الاستشعار", v: "حساسات أرضية مغناطيسية ورادارية لاسلكية بمعيار حماية IP68" },
        { k: "تجربة المستفيد", v: "عرض الشواغر لحظياً على شاشات التوجيه وتطبيقات المنشأة" },
        { k: "تحليلات الإدارة", v: "تقارير معدلات الإشغال وأوقات الذروة لتحسين استغلال المساحات" },
        { k: "القطاعات الملائمة", v: "الجامعات، المطارات، المستشفيات، ومقرات الأعمال الكبرى" }
      ],
      detailsEn: [
        { k: "Sensor Tech", v: "Flush-mount dual magnetic/radar wireless sensors (IP68)" },
        { k: "Wayfinding", v: "Live available-bay counts pushed to LED signage & apps" },
        { k: "Space Analytics", v: "Turnover rates and peak-hour occupancy heatmaps" },
        { k: "Target Facilities", v: "Universities, airports, hospitals & corporate headquarters" }
      ],
      svg: '<svg viewBox="0 0 240 160" fill="none"><rect x="36" y="34" width="168" height="92" fill="#FFF" stroke="#1E2323" stroke-width="1.6"/><line x1="92" y1="34" x2="92" y2="126" stroke="#B9BEBE"/><line x1="148" y1="34" x2="148" y2="126" stroke="#B9BEBE"/><circle cx="64" cy="80" r="9" fill="#1E8A4C"/><circle cx="120" cy="80" r="9" fill="#E30000"/><circle cx="176" cy="80" r="9" fill="#1E8A4C"/></svg>'
    }
  ];

  /* 4 Platform Tabs & Wireframes (plat-01 .. plat-04 · 1420 × 1000 px) */
  const platformModules = [
    {
      slotId: "plat-01",
      titleAr: "الخرائط الحية وتوأمة المواقع",
      titleEn: "Live GIS Maps & Site Digital Twins",
      descAr: "متابعة كافة الفروع والمباني ونقاط الاستشعار على خرائط تفاعلية ومخططات هندسية مباشرة مع مؤشرات الحالة اللحظية لكل أصل.",
      descEn: "Monitor all branches, floorplans, and telemetry nodes on interactive GIS maps and architectural site twins.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="160" height="392" fill="#1B2020" stroke="#3C4444"/><rect x="26" y="28" width="136" height="30" fill="#E30000"/><text x="94" y="47" font-family="IBM Plex Sans, monospace" font-size="10" font-weight="700" fill="#FFF" text-anchor="middle">THAKAI · SITES</text><rect x="26" y="72" width="136" height="26" fill="#272F2F"/><rect x="26" y="106" width="136" height="26" fill="#272F2F"/><rect x="26" y="140" width="136" height="26" fill="#272F2F"/><rect x="188" y="14" width="418" height="392" fill="#181D1D" stroke="#3C4444"/><g stroke="#283030"><line x1="188" y1="112" x2="606" y2="112"/><line x1="188" y1="210" x2="606" y2="210"/><line x1="188" y1="308" x2="606" y2="308"/><line x1="326" y1="14" x2="326" y2="406"/><line x1="466" y1="14" x2="466" y2="406"/></g><polygon points="245,86 540,72 566,320 232,338" fill="rgba(227,0,0,0.08)" stroke="#E30000" stroke-dasharray="6 4"/><circle cx="310" cy="160" r="8" fill="#1E8A4C"/><circle cx="435" cy="145" r="8" fill="#1E8A4C"/><circle cx="485" cy="255" r="10" fill="#E30000"/></svg>'
    },
    {
      slotId: "plat-02",
      titleAr: "محرك التنبيهات والأتمتة الذكية",
      titleEn: "Smart Alerts & Rule Automation",
      descAr: "جدولة القواعد التشغيلية وإطلاق تنبيهات فورية عبر المنصة والرسائل عند أي انحراف في القراءات أو تجاوز للحدود الآمنة.",
      descEn: "Configure threshold rules, automated relay actions, and multi-channel escalation workflows in real time.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="44" y="46" width="160" height="72" fill="#232B2B" stroke="#6B7272"/><rect x="234" y="46" width="160" height="72" fill="#232B2B" stroke="#E30000" stroke-width="1.6"/><rect x="424" y="46" width="150" height="72" fill="#E30000"/><line x1="204" y1="82" x2="234" y2="82" stroke="#E30000" stroke-width="2"/><line x1="394" y1="82" x2="424" y2="82" stroke="#E30000" stroke-width="2"/><text x="124" y="86" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">IF TEMP &gt; 8°C</text><text x="314" y="86" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">VERIFY 60 SEC</text><text x="499" y="86" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">TRIGGER ALERT</text><rect x="44" y="154" width="530" height="52" fill="#222929" stroke="#E30000"/><rect x="44" y="220" width="530" height="52" fill="#222929"/><rect x="44" y="286" width="530" height="52" fill="#222929"/></svg>'
    },
    {
      slotId: "plat-03",
      titleAr: "تحليلات الأداء وتقارير الامتثال",
      titleEn: "KPI Analytics & Compliance Reports",
      descAr: "رسوم بيانية تاريخية ومؤشرات كفاءة الطاقة وسلامة التخزين قابلة للتصدير الفوري بصيغ معتمدة للمراجعة والتدقيق.",
      descEn: "Historical trend charts, energy efficiency benchmarks, and audit-ready compliance logs exportable on demand.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="38" y="38" width="170" height="78" fill="#232B2B"/><rect x="225" y="38" width="170" height="78" fill="#232B2B"/><rect x="412" y="38" width="170" height="78" fill="#232B2B" stroke="#E30000"/><rect x="38" y="138" width="544" height="240" fill="#1E2424" stroke="#3C4444"/><polyline points="66,332 146,284 226,302 306,220 386,246 466,184 552,196" stroke="#E30000" stroke-width="3"/><polyline points="66,348 146,326 226,330 306,295 386,288 466,260 552,250" stroke="#1E8A4C" stroke-width="2"/></svg>'
    },
    {
      slotId: "plat-04",
      titleAr: "إدارة الصلاحيات وتعدد المنشآت",
      titleEn: "Multi-Site & Role-Based Governance",
      descAr: "إدارة مركزية لآلاف الأجهزة والبوابات مع تقسيم الصلاحيات حسب المنطقة الجغرافية أو الإدارة أو الفريق الميداني.",
      descEn: "Centralized fleet device management with granular role permissions across regions, departments, and field teams.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="220" y="42" width="180" height="54" fill="#E30000"/><text x="310" y="73" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">HQ COMMAND ADMIN</text><line x1="310" y1="96" x2="310" y2="144" stroke="#B9BEBE" stroke-width="1.6"/><line x1="120" y1="144" x2="500" y2="144" stroke="#B9BEBE" stroke-width="1.6"/><rect x="50" y="164" width="140" height="64" fill="#232B2B" stroke="#6B7272"/><rect x="240" y="164" width="140" height="64" fill="#232B2B" stroke="#6B7272"/><rect x="430" y="164" width="140" height="64" fill="#232B2B" stroke="#6B7272"/><rect x="50" y="264" width="520" height="104" fill="#1F2525" stroke="#3C4444"/></svg>'
    }
  ];

  /* 4 Hardware Gateways & Sensors (hw-01 .. hw-04 · 1000 × 1000 px) */
  const hardwareCatalog = [
    {
      slotId: "hw-01",
      specTag: "LoRaWAN / 4G LTE / Ethernet · IP67",
      titleAr: "بوابة ذكائي الصناعية متعددة الشبكات",
      titleEn: "Thakai Multi-Network Industrial Gateway",
      descAr: "بوابة ربط واسعة التغطية تربط مئات المستشعرات الميدانية بالمنصة عبر الألياف أو الشبكات الخلوية.",
      descEn: "Long-range IP67 gateway linking hundreds of field sensors via Ethernet and 4G LTE cellular backhaul.",
      svg: '<svg class="hw-vector" viewBox="0 0 180 180" fill="none"><line x1="58" y1="22" x2="58" y2="62" stroke="#1E2323" stroke-width="4"/><line x1="122" y1="22" x2="122" y2="62" stroke="#E30000" stroke-width="4"/><rect x="36" y="62" width="108" height="84" rx="8" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="50" y="78" width="80" height="22" fill="#272F2F"/><circle cx="62" cy="89" r="3.5" fill="#1E8A4C"/><circle cx="76" cy="89" r="3.5" fill="#1E8A4C"/><circle cx="90" cy="89" r="3.5" fill="#E30000"/></svg>'
    },
    {
      slotId: "hw-02",
      specTag: "LoRaWAN / BLE · IP67 · Multi-Year",
      titleAr: "مستشعر الحرارة والرطوبة وسلاسل التبريد",
      titleEn: "Cold-Chain Thermal & Humidity Sensor",
      descAr: "حساس لاسلكي عالي الدقة مع ذاكرة داخلية وبطارية طويلة العمر لغرف التبريد والمستودعات.",
      descEn: "High-accuracy wireless thermal/RH probe with local memory buffer for cold rooms and pharma storage.",
      svg: '<svg class="hw-vector" viewBox="0 0 180 180" fill="none"><rect x="48" y="34" width="84" height="112" rx="10" fill="#FFF" stroke="#1E2323" stroke-width="2"/><rect x="62" y="52" width="56" height="36" fill="#1E2323"/><text x="90" y="74" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">-18.4°C</text><circle cx="90" cy="116" r="12" stroke="#E30000" stroke-width="2"/><circle cx="90" cy="116" r="4" fill="#E30000"/></svg>'
    },
    {
      slotId: "hw-03",
      specTag: "3-Phase CT · Modbus / LoRaWAN",
      titleAr: "وحدة قياس وتحليل الطاقة الذكية",
      titleEn: "Smart 3-Phase Energy Sub-Meter",
      descAr: "قياس لحظي للأحمال الكهربائية ومعامل القدرة واستهلاك القواطع الرئيسية والفرعية.",
      descEn: "DIN-rail 3-phase power analyzer tracking kWh consumption, voltage quality, and peak loads.",
      svg: '<svg class="hw-vector" viewBox="0 0 180 180" fill="none"><rect x="42" y="36" width="96" height="108" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="54" y="52" width="72" height="34" fill="#272F2F" stroke="#E30000"/><path d="M94 96 L82 114 H94 L86 130" stroke="#E30000" stroke-width="2.4"/><g fill="#B9BEBE"><rect x="54" y="28" width="12" height="8"/><rect x="84" y="28" width="12" height="8"/><rect x="114" y="28" width="12" height="8"/></g></svg>'
    },
    {
      slotId: "hw-04",
      specTag: "GPS / BLE / LoRa · 3-Axis · IP67",
      titleAr: "حساس تتبع الأصول والاهتزاز الصناعي",
      titleEn: "Industrial Asset & Vibration Tracker",
      descAr: "وحدة متينة لتحديد مواقع المعدات المتحركة ورصد الاهتزاز الميكانيكي وساعات التشغيل.",
      descEn: "Rugged IP67 tracker combining outdoor/indoor localization with 3-axis machine vibration telemetry.",
      svg: '<svg class="hw-vector" viewBox="0 0 180 180" fill="none"><polygon points="90,32 138,60 138,120 90,148 42,120 42,60" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><circle cx="90" cy="90" r="24" stroke="#E30000" stroke-width="1.8"/><circle cx="90" cy="90" r="6" fill="#E30000"/></svg>'
    }
  ];

  /* Technical Architecture Table Rows */
  const specRows = [
    {
      id: "sp-1",
      kAr: "شبكات وبروتوكولات الاستشعار", kEn: "Sensing Networks & Protocols",
      vAr: "LoRaWAN، NB-IoT، 4G LTE / 5G، BLE 5.2، Wi-Fi، وربط صناعي سلكي عبر Modbus RTU/TCP و BACnet.",
      vEn: "LoRaWAN, NB-IoT, 4G LTE / 5G, BLE 5.2, Wi-Fi, plus wired Modbus RTU/TCP and BACnet.",
      aAr: "تغطية مرنة للمسافات البعيدة والأقبية والمواقع الصناعية بأقل استهلاك للطاقة.",
      aEn: "Deep indoor and wide-area industrial coverage with ultra-low sensor power draw."
    },
    {
      id: "sp-2",
      kAr: "واجهات التكامل والربط البرمجي", kEn: "Enterprise APIs & Integration",
      vAr: "واجهات RESTful API، MQTT Broker، Webhooks، وموصلات جاهزة لأنظمة ERP و BMS و SCADA.",
      vEn: "RESTful APIs, secure MQTT Broker, Webhooks, and connectors for ERP, BMS, and SCADA.",
      aAr: "تبادل لحظي للبيانات وأوامر العمل مع الأنظمة القائمة في المنشأة دون ازدواجية.",
      aEn: "Seamless bidirectional telemetry and work-order sync with existing enterprise IT."
    },
    {
      id: "sp-3",
      kAr: "خيارات الاستضافة والنشر", kEn: "Hosting & Deployment Models",
      vAr: "استضافة سحابية وطنية، أو استضافة محلية كاملة داخل خوادم المنشأة (On-Premise)، أو بنية هجينة.",
      vEn: "Managed local cloud, full On-Premise air-gapped server deployment, or hybrid topology.",
      aAr: "امتثال كامل لمتطلبات حوكمة وسيادة البيانات في الجهات الحكومية والمنشآت الحيوية.",
      aEn: "Full alignment with government and critical-infrastructure data sovereignty policies."
    },
    {
      id: "sp-4",
      kAr: "أمن وتشفير البيانات", kEn: "End-to-End Cybersecurity",
      vAr: "تشفير AES-128 / TLS 1.3 من المستشعر حتى المنصة، مع تحكم بالصلاحيات وسجل تدقيق كامل.",
      vEn: "End-to-end AES-128 / TLS 1.3 encryption, RBAC access control, and full audit trails.",
      aAr: "حماية موثوقة لقنوات القياس وأوامر التحكم عن بُعد.",
      aEn: "Hardened protection across edge telemetry links and remote actuation commands."
    },
    {
      id: "sp-5",
      kAr: "إدارة وتحديث الأجهزة عن بُعد", kEn: "Fleet Device Management (OTA)",
      vAr: "مراقبة صحة البطاريات، جودة الإشارة، وتحديث الإعدادات عن بُعد (OTA) لآلاف الوحدات.",
      vEn: "Centralized battery health diagnostics, RSSI monitoring, and over-the-air (OTA) configuration.",
      aAr: "استدامة تشغيلية عالية وتقليل الزيارات الميدانية للصيانة.",
      aEn: "High operational uptime with minimal manual field maintenance visits."
    }
  ];

  /* Complete 18-Slot Registry */
  function getSlotRegistry() {
    const list = [
      { id: "logo-header", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "شعار الهيدر العلوي", nameEn: "Header Logo", dims: "480 × 100 px", fit: "contain", sel: ".header" },
      { id: "logo-footer", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "شعار الفوتر الأبيض", nameEn: "Footer White Logo", dims: "480 × 100 px", fit: "contain", sel: ".footer" },
      { id: "hero-thakai", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "صورة واجهة ذكائي الرئيسية", nameEn: "Thakai Hero Visual", dims: "1280 × 1120 px", fit: "cover", sel: ".hero" },
      { id: "arch-overview", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "معمارية منظومة ذكائي (01)", nameEn: "Thakai 4-Layer Architecture (01)", dims: "1920 × 900 px", fit: "cover", sel: "#pillars" }
    ];

    solutionsCatalog.forEach(function (s) {
      list.push({ id: s.slotId, groupAr: "صور الحلول الذكية الستة (02)", groupEn: "6 Smart Solution Slots (02)", nameAr: s.titleAr, nameEn: s.titleEn, dims: "1200 × 800 px", fit: "cover", sel: "#solutions" });
    });

    platformModules.forEach(function (p, idx) {
      list.push({ id: p.slotId, groupAr: "شاشات منصة التحكم الأربع (03)", groupEn: "4 Platform Screen Slots (03)", nameAr: p.titleAr, nameEn: p.titleEn, dims: "1420 × 1000 px", fit: "cover", sel: "#platform", platIdx: idx });
    });

    hardwareCatalog.forEach(function (h) {
      list.push({ id: h.slotId, groupAr: "البوابات والمستشعرات (04)", groupEn: "4 Hardware Slots (04)", nameAr: h.titleAr, nameEn: h.titleEn, dims: "1000 × 1000 px", fit: "contain", sel: "#hardware" });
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

  /* Render Sections */
  function renderMarquee() {
    const grp = '<div class="marquee-group">' + marqueeWords[currentLang].map(function (w) { return '<span>' + w + '</span><i></i>'; }).join("") + '</div>';
    document.getElementById("marquee-track").innerHTML = grp + grp;
  }

  function renderSolutionsGrid() {
    const grid = document.getElementById("solutions-cards-grid");
    const q = searchQuery.trim().toLowerCase();
    const filtered = solutionsCatalog.filter(function (s) {
      const catOk = activeFilter === "all" || s.category === activeFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [s.code, s.titleAr, s.titleEn, s.descAr, s.descEn, s.tagsAr.join(" "), s.tagsEn.join(" ")].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-results">' +
          '<p style="margin:0 0 12px;font-weight:700;">' + (currentLang === "ar" ? "لا توجد حلول مطابقة للبحث الحالي." : "No solutions match your search.") + '</p>' +
          '<button type="button" class="btn-detail" id="reset-sol-filter">' + (currentLang === "ar" ? "عرض جميع الحلول" : "Show All Solutions") + '</button>' +
        '</div>';
      document.getElementById("reset-sol-filter").addEventListener("click", function () {
        activeFilter = "all";
        searchQuery = "";
        document.getElementById("sol-search-input").value = "";
        document.getElementById("sol-search-clear").classList.remove("visible");
        syncFilterTabsUI();
        renderSolutionsGrid();
      });
      return;
    }

    const tUp = currentLang === "ar" ? "+ رفع صورة الحل" : "+ Upload Image";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";
    const tDet = currentLang === "ar" ? "التفاصيل الفنية" : "Technical Details";
    const tReq = currentLang === "ar" ? "اطلب هذا الحل ↗" : "Request Solution ↗";
    const ce = isEditMode ? ' contenteditable="true" spellcheck="false"' : '';

    grid.innerHTML = filtered.map(function (s) {
      const rec = appState.images[s.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const title = getTextVal(s.slotId + "_t", currentLang === "ar" ? s.titleAr : s.titleEn);
      const desc = getTextVal(s.slotId + "_d", currentLang === "ar" ? s.descAr : s.descEn);
      const cat = currentLang === "ar" ? s.catAr : s.catEn;
      const tags = currentLang === "ar" ? s.tagsAr : s.tagsEn;

      return (
        '<article class="sol-card">' +
          '<div class="sol-media' + (has ? ' has-image' : '') + '" data-slot-id="' + s.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'cover') + ';" alt="" />' +
            '<div class="sol-vector">' + s.svg + '</div>' +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>1200 × 800 px</span>' +
          '</div>' +
          '<div class="sol-body">' +
            '<div class="sol-top-meta"><span class="sol-cat-pill">' + cat + '</span><span class="sol-code">' + s.code + '</span></div>' +
            '<h3 class="sol-title" data-editable-key="' + s.slotId + '_t"' + ce + '>' + title + '</h3>' +
            '<p class="sol-desc" data-editable-key="' + s.slotId + '_d"' + ce + '>' + desc + '</p>' +
            '<ul class="sol-tags">' + tags.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul>' +
            '<div class="sol-actions">' +
              '<button type="button" class="btn-detail" data-sol-detail="' + s.slotId + '">' + tDet + '</button>' +
              '<button type="button" class="btn-sol-quote" data-sol-quote="' + s.slotId + '">' + tReq + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderPlatformSection() {
    const p = platformModules[activePlatIdx] || platformModules[0];
    document.getElementById("plat-title").textContent = currentLang === "ar" ? p.titleAr : p.titleEn;
    document.getElementById("plat-desc").textContent = currentLang === "ar" ? p.descAr : p.descEn;
    document.getElementById("plat-wireframe-holder").innerHTML = p.svg;
    document.getElementById("plat-upload-cue").textContent = currentLang === "ar" ? "+ رفع شاشة (" + p.titleAr + ")" : "+ Upload Screen";

    document.querySelectorAll("#platform-tablist .product-tab").forEach(function (btn, idx) {
      const sel = idx === activePlatIdx;
      btn.setAttribute("aria-selected", sel ? "true" : "false");
      btn.setAttribute("tabindex", sel ? "0" : "-1");
      btn.classList.toggle("slot-filled", Boolean(appState.images[platformModules[idx].slotId]));
    });

    document.getElementById("platform-tabpanel").setAttribute("aria-labelledby", "ptab-" + activePlatIdx);
    document.querySelectorAll("#plat-pager i").forEach(function (bar, idx) {
      bar.classList.toggle("active", idx === activePlatIdx);
    });

    const screenSlot = document.getElementById("platform-screen-slot");
    screenSlot.setAttribute("data-slot-id", p.slotId);
    syncSlot(screenSlot, document.getElementById("custom-plat-img"), appState.images[p.slotId], "cover");
  }

  function renderHardwareGrid() {
    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";

    document.getElementById("hardware-grid").innerHTML = hardwareCatalog.map(function (h) {
      const rec = appState.images[h.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const added = bundledHw.includes(h.slotId);
      const title = currentLang === "ar" ? h.titleAr : h.titleEn;
      const btnTxt = added
        ? (currentLang === "ar" ? "✓ مضاف للطلب" : "✓ Added to Request")
        : (currentLang === "ar" ? "+ أضف لطلب التسعير" : "+ Add to Quote");

      return (
        '<article class="hw-card' + (added ? ' bundled' : '') + '">' +
          '<div class="hw-media' + (has ? ' has-image' : '') + '" data-slot-id="' + h.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';" alt="" />' +
            h.svg +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>1000 × 1000 px</span>' +
          '</div>' +
          '<div class="hw-body">' +
            '<span class="hw-specs-tag">' + h.specTag + '</span>' +
            '<h3>' + title + '</h3>' +
            '<p>' + (currentLang === "ar" ? h.descAr : h.descEn) + '</p>' +
            '<button type="button" class="hw-bundle-btn" data-hw-bundle="' + h.slotId + '">' + btnTxt + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderSpecsTable() {
    const ce = isEditMode ? ' contenteditable="true" spellcheck="false"' : '';
    document.getElementById("specs-tbody").innerHTML = specRows.map(function (r) {
      const k = currentLang === "ar" ? r.kAr : r.kEn;
      const v = getTextVal(r.id + "_v", currentLang === "ar" ? r.vAr : r.vEn);
      const a = getTextVal(r.id + "_a", currentLang === "ar" ? r.aAr : r.aEn);
      return (
        '<tr>' +
          '<th scope="row">' + k + '</th>' +
          '<td data-editable-key="' + r.id + '_v"' + ce + '>' + v + '</td>' +
          '<td data-editable-key="' + r.id + '_a"' + ce + '>' + a + '</td>' +
        '</tr>'
      );
    }).join("");
  }

  function syncStaticEditable() {
    document.querySelectorAll("[data-editable-key]").forEach(function (el) {
      const k = el.getAttribute("data-editable-key");
      if (k.startsWith("sol-") || k.startsWith("sp-")) return;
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
      '<strong>' + (currentLang === "ar" ? "دليل مقاسات تصميم صور ذكائي (18 موضعاً):" : "Exact Pixel Dimensions (18 Slots):") + '</strong>' +
      '<div class="drawer-dims-row"><span>شعار الهيدر والفوتر (PNG/SVG)</span><code>480 × 100 px</code></div>' +
      '<div class="drawer-dims-row"><span>صورة الواجهة الرئيسية (8:7)</span><code>1280 × 1120 px</code></div>' +
      '<div class="drawer-dims-row"><span>معمارية منظومة ذكائي (01)</span><code>1920 × 900 px</code></div>' +
      '<div class="drawer-dims-row"><span>صور الحلول الذكية الستة (3:2)</span><code>1200 × 800 px</code></div>' +
      '<div class="drawer-dims-row"><span>شاشات منصة التحكم الأربع (03)</span><code>1420 × 1000 px</code></div>' +
      '<div class="drawer-dims-row"><span>صور البوابات والمستشعرات (1:1)</span><code>1000 × 1000 px</code></div>';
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
    syncSlot(document.querySelector('[data-slot-id="hero-thakai"]'), document.getElementById("custom-hero-thakai"), appState.images["hero-thakai"], "cover");
    syncSlot(document.querySelector('[data-slot-id="arch-overview"]'), document.getElementById("custom-arch-overview"), appState.images["arch-overview"], "cover");
    syncStaticEditable();
    renderMarquee();
    renderSolutionsGrid();
    renderPlatformSection();
    renderHardwareGrid();
    renderSpecsTable();
    renderDrawer();
  }

  /* File Picker & Drag-and-Drop */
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
    appState.images[slotId] = { dataUrl: dataUrl, fit: prev.fit || (def ? def.fit : "cover") };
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

  /* Modals */
  const quoteDialog = document.getElementById("quote-dialog");
  const solDialog = document.getElementById("sol-detail-dialog");

  function openQuoteModal(preselectedLabel) {
    const solInput = document.getElementById("q-solution");
    const hwInput = document.getElementById("q-hw");
    solInput.value = preselectedLabel || (currentLang === "ar" ? "منصة وحلول ذكائي لإنترنت الأشياء" : "Thakai Enterprise IoT Platform");
    const hwNames = bundledHw.map(function (id) {
      const found = hardwareCatalog.find(function (h) { return h.slotId === id; });
      return found ? (currentLang === "ar" ? found.titleAr : found.titleEn) : "";
    }).filter(Boolean);
    hwInput.value = hwNames.length
      ? hwNames.join(" + ")
      : (currentLang === "ar" ? "تُحدد بعد دراسة الموقع" : "To be sized after site review");
    quoteDialog.showModal();
  }

  function openSolutionDetail(slotId) {
    const s = solutionsCatalog.find(function (x) { return x.slotId === slotId; });
    if (!s) return;
    currentModalSol = s;
    const title = getTextVal(s.slotId + "_t", currentLang === "ar" ? s.titleAr : s.titleEn);
    const desc = getTextVal(s.slotId + "_d", currentLang === "ar" ? s.descAr : s.descEn);
    document.getElementById("sol-modal-title").textContent = (currentLang === "ar" ? "التفاصيل الفنية — " : "Technical Profile — ") + s.code;
    document.getElementById("sol-modal-cat").textContent = currentLang === "ar" ? s.catAr : s.catEn;
    document.getElementById("sol-modal-name").textContent = title;
    document.getElementById("sol-modal-desc").textContent = desc;

    const rows = currentLang === "ar" ? s.detailsAr : s.detailsEn;
    document.getElementById("sol-modal-specs").innerHTML = rows.map(function (r) {
      return '<div class="sol-modal-box"><small>' + r.k + '</small><strong>' + r.v + '</strong></div>';
    }).join("");
    solDialog.showModal();
  }

  /* Filter Tabs Roving Tabindex & Search */
  function syncFilterTabsUI() {
    document.querySelectorAll("#sol-filter-tablist .filter-tab").forEach(function (b) {
      const active = b.getAttribute("data-filter") === activeFilter;
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
  }

  const filterTablist = document.getElementById("sol-filter-tablist");
  filterTablist.addEventListener("click", function (e) {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    activeFilter = tab.getAttribute("data-filter") || "all";
    syncFilterTabsUI();
    renderSolutionsGrid();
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
    renderSolutionsGrid();
    tabs[idx].focus();
  });

  const searchInp = document.getElementById("sol-search-input");
  const searchClr = document.getElementById("sol-search-clear");
  searchInp.addEventListener("input", function () {
    searchQuery = searchInp.value || "";
    searchClr.classList.toggle("visible", searchQuery.length > 0);
    renderSolutionsGrid();
  });
  searchClr.addEventListener("click", function () {
    searchQuery = "";
    searchInp.value = "";
    searchClr.classList.remove("visible");
    renderSolutionsGrid();
  });

  /* Platform Tabs Roving Tabindex */
  const platTablist = document.getElementById("platform-tablist");
  platTablist.addEventListener("click", function (e) {
    const tab = e.target.closest(".product-tab");
    if (!tab) return;
    activePlatIdx = Number(tab.getAttribute("data-pindex")) || 0;
    renderPlatformSection();
  });

  platTablist.addEventListener("keydown", function (e) {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "Home") activePlatIdx = 0;
    else if (e.key === "End") activePlatIdx = platformModules.length - 1;
    else if (e.key === "ArrowDown") activePlatIdx = (activePlatIdx + 1) % platformModules.length;
    else activePlatIdx = (activePlatIdx - 1 + platformModules.length) % platformModules.length;
    renderPlatformSection();
    document.getElementById("ptab-" + activePlatIdx).focus();
  });

  /* Delegated Clicks */
  document.addEventListener("click", async function (e) {
    const detBtn = e.target.closest("[data-sol-detail]");
    if (detBtn) { openSolutionDetail(detBtn.getAttribute("data-sol-detail")); return; }

    const sqBtn = e.target.closest("[data-sol-quote]");
    if (sqBtn) {
      const s = solutionsCatalog.find(function (x) { return x.slotId === sqBtn.getAttribute("data-sol-quote"); });
      openQuoteModal(s ? (currentLang === "ar" ? s.titleAr : s.titleEn) : "");
      return;
    }

    const hwBtn = e.target.closest("[data-hw-bundle]");
    if (hwBtn) {
      const id = hwBtn.getAttribute("data-hw-bundle");
      bundledHw = bundledHw.includes(id) ? bundledHw.filter(function (x) { return x !== id; }) : bundledHw.concat(id);
      renderHardwareGrid();
      return;
    }

    const secRow = e.target.closest("[data-sector-quote]");
    if (secRow) { openQuoteModal(secRow.getAttribute("data-sector-quote")); return; }

    const dUp = e.target.closest("[data-d-up]");
    if (dUp) { openPicker(dUp.getAttribute("data-d-up")); return; }

    const dGo = e.target.closest("[data-d-go]");
    if (dGo) {
      const id = dGo.getAttribute("data-d-go");
      closeDrawer();
      const def = getSlotRegistry().find(function (x) { return x.id === id; });
      if (id.startsWith("sol-") && (activeFilter !== "all" || searchQuery)) {
        activeFilter = "all";
        searchQuery = "";
        searchInp.value = "";
        syncFilterTabsUI();
        renderSolutionsGrid();
      }
      if (def && typeof def.platIdx === "number") {
        activePlatIdx = def.platIdx;
        renderPlatformSection();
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
      if (act === "upload") openPicker(slotId);
      else if (act === "fit" && appState.images[slotId]) {
        appState.images[slotId].fit = appState.images[slotId].fit === "contain" ? "cover" : "contain";
        await saveState();
        renderAll();
      } else if (act === "reset" && appState.images[slotId]) {
        delete appState.images[slotId];
        await saveState();
        renderAll();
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
    showToast("تمت إعادة الضبط", "عادت الصفحة للرسوم والنصوص الافتراضية.", "Reset Complete", "Restored to default.");
  });

  document.getElementById("btn-export-html").addEventListener("click", function () { AAG.publish(); });

  /* Bilingual Switcher */
  document.getElementById("language-toggle").addEventListener("click", function () {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = currentLang === "ar"
      ? "AAG | ذكائي IoT — مجموعة عبدالرحمن الشريف التجارية"
      : "AAG | Thakai IoT — Enterprise Smart Operations";

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      if (!el.hasAttribute("data-editable-key")) {
        el.textContent = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
      }
    });

    searchInp.placeholder = searchInp.getAttribute(currentLang === "ar" ? "data-placeholder-ar" : "data-placeholder-en") || "";
    document.getElementById("language-toggle").textContent = currentLang === "ar" ? "EN" : "عربي";
    renderAll();
  });

  /* Mobile Nav & Modal Triggers */
  const menuBtn = document.getElementById("menu-toggle");
  const navList = document.getElementById("primary-nav");
  menuBtn.addEventListener("click", function () {
    const open = navList.classList.toggle("open");
    menuBtn.textContent = open ? "✕" : "☰";
  });
  navList.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { navList.classList.remove("open"); menuBtn.textContent = "☰"; });
  });

  ["header-demo-btn", "cta-demo-btn", "footer-demo-btn", "plat-demo-btn"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { openQuoteModal(); });
  });

  document.getElementById("close-quote-dialog").addEventListener("click", function () { quoteDialog.close(); });
  document.getElementById("cancel-quote-btn").addEventListener("click", function () { quoteDialog.close(); });
  document.getElementById("close-sol-dialog").addEventListener("click", function () { solDialog.close(); });
  document.getElementById("cancel-sol-btn").addEventListener("click", function () { solDialog.close(); });

  document.getElementById("sol-modal-quote-btn").addEventListener("click", function () {
    solDialog.close();
    openQuoteModal(currentModalSol ? (currentLang === "ar" ? currentModalSol.titleAr : currentModalSol.titleEn) : "");
  });

  document.getElementById("quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    quoteDialog.close();
    e.target.reset();
    showToast(
      "تم استلام طلبكم",
      "سيتواصل معكم فريق حلول ذكائي IoT في مجموعة عبدالرحمن الشريف التجارية قريباً.",
      "Request Received",
      "Our Thakai IoT specialists at Abdulrahman Al-Sharif Group will contact you shortly."
    );
  });

  [quoteDialog, solDialog, resetDialog].forEach(function (dlg) {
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
