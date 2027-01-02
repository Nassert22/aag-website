(function () {
  "use strict";

  const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const PAGE = "talk-ptt";

  let currentLang = "ar";
  let isEditMode = AAG.editor;
  let activeFilter = "all";
  let searchQuery = "";
  let activeDispatchIdx = 0;
  let pendingSlotId = null;
  let currentSpecDevice = null;

  let appState = {
    images: {} // { [slotId]: { dataUrl, fit: 'contain'|'cover' } }
  };

  /* 1. Marquee Capabilities */
  const marqueeData = {
    ar: [
      "اتصال فوري بضغطة زر",
      "تغطية 4G LTE و5G وWi-Fi",
      "تتبع المواقع GPS المباشر",
      "تشفير القنوات الصوتية",
      "عزل الضوضاء الصناعية",
      "معيار حماية IP68",
      "نداء طوارئ SOS فوري"
    ],
    en: [
      "INSTANT PUSH-TO-TALK",
      "4G LTE / 5G / WI-FI COVERAGE",
      "LIVE GPS TRACKING",
      "ENCRYPTED VOICE CHANNELS",
      "INDUSTRIAL NOISE CANCELLATION",
      "IP68 RUGGED PROTECTION",
      "INSTANT SOS ALERT"
    ]
  };

  /* 2. 6 Talk PTT Devices Data Array */
  const devicesCatalog = [
    {
      slotId: "device-01",
      code: "PTT-H100",
      category: "handheld",
      catAr: "الأجهزة اليدوية",
      catEn: "Handheld Radios",
      titleAr: "جهاز Talk PTT اليدوي المدمج",
      titleEn: "Talk PTT Compact Handheld Radio",
      descAr: "خفيف الوزن وعالي الاعتمادية للفرق الميدانية والأمنية مع صوت نقي عالي الجهارة واستجابة فورية.",
      descEn: "Lightweight, high-reliability handheld terminal for frontline and security teams with crisp high-output audio.",
      specsAr: ["4G LTE / Wi-Fi", "بطارية ممتدة", "عزل ضوضاء رقمي", "زر طوارئ SOS"],
      specsEn: ["4G LTE / Wi-Fi", "Extended battery", "Noise suppression", "Dedicated SOS key"],
      detailsAr: [
        { k: "الشبكات المدعومة", v: "4G LTE / 3G / Wi-Fi / Bluetooth" },
        { k: "النظام الصوتي", v: "سماعة أمامية عالية القدرة مع عزل ضوضاء رقمي" },
        { k: "الملاحة والأمان", v: "GPS مدمج + زر استغاثة SOS مخصص" },
        { k: "بيئة العمل", v: "الحراسات الأمنية، الفنادق، والمرافق" }
      ],
      detailsEn: [
        { k: "Networks", v: "4G LTE / 3G / Wi-Fi / Bluetooth" },
        { k: "Audio", v: "High-output speaker with digital noise suppression" },
        { k: "Safety & GPS", v: "Built-in GPS + dedicated SOS emergency button" },
        { k: "Ideal Use", v: "Security patrols, hospitality & facilities" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="64" y="18" width="12" height="38" rx="3" fill="#1E2323"/><rect x="102" y="42" width="12" height="14" fill="#3C4444"/><rect x="52" y="72" width="6" height="34" rx="1" fill="#E30000"/><rect x="58" y="56" width="64" height="104" rx="8" fill="#1E2323" stroke="#3C4444" stroke-width="1.6"/><rect x="68" y="68" width="44" height="22" fill="#2A3232" stroke="#6B7272"/><circle cx="76" cy="79" r="2.5" fill="#E30000"/><line x1="84" y1="79" x2="104" y2="79" stroke="#E4E7E7" stroke-width="2"/><g stroke="#6B7272" stroke-width="2" stroke-linecap="round"><line x1="70" y1="108" x2="110" y2="108"/><line x1="68" y1="117" x2="112" y2="117"/><line x1="68" y1="126" x2="112" y2="126"/><line x1="70" y1="135" x2="110" y2="135"/></g></svg>'
    },
    {
      slotId: "device-02",
      code: "PTT-R680",
      category: "handheld",
      catAr: "الأجهزة اليدوية",
      catEn: "Handheld Radios",
      titleAr: "جهاز Talk PTT للمهام الشاقة IP68",
      titleEn: "Talk PTT Heavy-Duty IP68 Radio",
      descAr: "هيكل صناعي مقوّى مقاوم للصدمات والماء والغبار لبيئات الإنشاءات والمصانع والموانئ والمشاريع الحيوية.",
      descEn: "Reinforced industrial housing sealed against water, dust, and drops for construction, plants, and ports.",
      specsAr: ["4G LTE / Wi-Fi / GPS", "حماية قصوى IP68", "سماعة عالية القدرة", "بطارية عالية السعة"],
      specsEn: ["4G LTE / Wi-Fi / GPS", "Full IP68 protection", "High-decibel speaker", "High-capacity battery"],
      detailsAr: [
        { k: "معيار المتانة", v: "IP68 مقاومة كاملة للغمر بالماء والغبار والصدمات" },
        { k: "الشبكات والملاحة", v: "4G LTE / Wi-Fi / Bluetooth / GPS متعدد الأقمار" },
        { k: "البطارية", v: "بطارية عالية السعة للمناوبات الميدانية الممتدة" },
        { k: "بيئة العمل", v: "المقاولات، المصانع، الموانئ، والطاقة" }
      ],
      detailsEn: [
        { k: "Durability", v: "IP68 water immersion, dustproof & shock resistant" },
        { k: "Connectivity", v: "4G LTE / Wi-Fi / Bluetooth / Multi-GNSS" },
        { k: "Battery", v: "High-capacity pack for extended field shifts" },
        { k: "Ideal Use", v: "Construction, industrial plants, ports & energy" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="60" y="12" width="14" height="44" rx="3" fill="#1E2323"/><rect x="86" y="44" width="10" height="12" fill="#E30000"/><rect x="104" y="38" width="14" height="18" fill="#3C4444"/><rect x="48" y="70" width="7" height="40" rx="1" fill="#E30000"/><path d="M55 56 H125 L131 66 V152 L123 162 H57 L51 152 V66 Z" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="65" y="68" width="50" height="30" fill="#262E2E" stroke="#E30000" stroke-width="1.2"/><text x="90" y="86" font-family="IBM Plex Sans, monospace" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">IP68 · PTT</text><g stroke="#B9BEBE" stroke-width="2.2"><line x1="66" y1="114" x2="114" y2="114"/><line x1="66" y1="123" x2="114" y2="123"/><line x1="66" y1="132" x2="114" y2="132"/><line x1="66" y1="141" x2="114" y2="141"/></g></svg>'
    },
    {
      slotId: "device-03",
      code: "PTT-S400",
      category: "smart",
      catAr: "الأجهزة الذكية",
      catEn: "Smart Terminals",
      titleAr: "جهاز Talk PTT الذكي بشاشة لمس",
      titleEn: "Talk PTT Smart Touch Terminal",
      descAr: "يجمع سرعة النداء الفوري بضغطة زر مع شاشة لمس واضحة وكاميرا عالية الدقة لتوثيق البلاغات الميدانية.",
      descEn: "Combines physical push-to-talk speed with a bright industrial touch screen and HD cameras for incident reporting.",
      specsAr: ["4G / 5G / Wi-Fi", "شاشة لمس صناعية", "كاميرا مزدوجة", "تطبيقات أعمال"],
      specsEn: ["4G / 5G / Wi-Fi", "Industrial touch display", "Dual HD cameras", "Enterprise apps"],
      detailsAr: [
        { k: "الشاشة والنظام", v: "شاشة لمس صناعية عالية السطوع + نظام ذكي للأعمال" },
        { k: "التوثيق الميداني", v: "كاميرا خلفية وأمامية لإرسال الصور وتقارير البلاغات" },
        { k: "الاتصال والقراءة", v: "4G / 5G / Wi-Fi + قارئ NFC لنقاط التفتيش" },
        { k: "بيئة العمل", v: "فرق الصيانة، التفتيش الميداني، وإدارة المرافق" }
      ],
      detailsEn: [
        { k: "Display & OS", v: "High-brightness industrial touch + smart enterprise OS" },
        { k: "Visual Capture", v: "Dual HD cameras for live field ticket verification" },
        { k: "Connectivity", v: "4G / 5G / Wi-Fi + NFC checkpoint scanning" },
        { k: "Ideal Use", v: "Maintenance crews, field inspection & FM" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="62" y="16" width="11" height="26" rx="3" fill="#1E2323"/><rect x="49" y="68" width="6" height="36" rx="1" fill="#E30000"/><rect x="55" y="42" width="70" height="122" rx="9" fill="#1E2323" stroke="#3C4444" stroke-width="1.8"/><rect x="63" y="54" width="54" height="84" rx="3" fill="#272F2F" stroke="#6B7272" stroke-width="1.2"/><rect x="69" y="62" width="42" height="12" fill="#E30000"/><rect x="69" y="80" width="19" height="22" fill="#3C4444"/><rect x="92" y="80" width="19" height="22" fill="#3C4444"/><rect x="69" y="107" width="42" height="22" fill="#1E2323" stroke="#6B7272" stroke-width=".8"/><line x1="78" y1="150" x2="102" y2="150" stroke="#B9BEBE" stroke-width="2.2"/></svg>'
    },
    {
      slotId: "device-04",
      code: "PTT-S700",
      category: "smart",
      catAr: "الأجهزة الذكية",
      catEn: "Smart Terminals",
      titleAr: "جهاز Talk PTT الإشرافي المتقدم",
      titleEn: "Talk PTT Supervisory 5G Terminal",
      descAr: "مخصص للمشرفين وقادة الفرق لمتابعة القنوات المتعددة واستقبال الصور والمواقع الميدانية مباشرة.",
      descEn: "Designed for field supervisors and commanders to monitor multiple talkgroups and view live team coordinates.",
      specsAr: ["5G / 4G LTE / NFC", "شاشة عالية السطوع", "مراقبة عدة قنوات", "GPS دقيق"],
      specsEn: ["5G / 4G LTE / NFC", "Sunlight-readable display", "Multi-channel monitor", "Precision GNSS"],
      detailsAr: [
        { k: "قدرات الإشراف", v: "مراقبة قنوات متعددة وعرض مواقع الفريق على الخريطة" },
        { k: "الاتصال السريع", v: "5G / 4G LTE / Wi-Fi ثنائي النطاق / Bluetooth / NFC" },
        { k: "المتانة والحماية", v: "معيار IP68 مع شاشة مقوّاة مقاومة للخدش والصدمات" },
        { k: "بيئة العمل", v: "قادة الفرق، مهندسو المشاريع، ومشرفو العمليات" }
      ],
      detailsEn: [
        { k: "Supervisory Tools", v: "Multi-group scan & on-device live team map" },
        { k: "Connectivity", v: "5G / 4G LTE / Dual-band Wi-Fi / Bluetooth / NFC" },
        { k: "Rugged Rating", v: "IP68 sealed chassis with impact-resistant glass" },
        { k: "Ideal Use", v: "Team leaders, site engineers & duty supervisors" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="60" y="14" width="12" height="24" rx="3" fill="#1E2323"/><rect x="108" y="30" width="12" height="8" fill="#E30000"/><rect x="47" y="64" width="6" height="42" rx="1" fill="#E30000"/><rect x="53" y="38" width="74" height="126" rx="8" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="61" y="49" width="58" height="92" fill="#222929" stroke="#E30000" stroke-width="1.1"/><path d="M67 74 L84 62 L98 78 L113 64" stroke="#E30000" stroke-width="1.8" fill="none"/><circle cx="84" cy="62" r="2.5" fill="#FFFFFF"/><circle cx="113" cy="64" r="2.5" fill="#E30000"/><rect x="67" y="92" width="46" height="14" fill="#3C4444"/><rect x="67" y="111" width="46" height="20" fill="#2F3737"/><line x1="76" y1="152" x2="104" y2="152" stroke="#B9BEBE" stroke-width="2.4"/></svg>'
    },
    {
      slotId: "device-05",
      code: "PTT-M900",
      category: "vehicle",
      catAr: "المركبات والمكاتب",
      catEn: "Vehicle & Desk",
      titleAr: "وحدة Talk PTT للمركبات والأساطيل",
      titleEn: "Talk PTT Vehicle & Fleet Mobile Unit",
      descAr: "جهاز ثابت للمركبات والشاحنات بشاشة واضحة وميكروفون كف مقوّى وتغذية مباشرة من المركبة.",
      descEn: "Dash-mounted mobile console for trucks and patrol vehicles with heavy-duty palm mic and direct power.",
      specsAr: ["4G LTE / Wi-Fi / GPS", "تثبيت بالمركبة", "ميكروفون كف متين", "هوائي خارجي"],
      specsEn: ["4G LTE / Wi-Fi / GPS", "Dash/console mount", "Rugged palm mic", "External antenna"],
      detailsAr: [
        { k: "التغذية والتثبيت", v: "توصيل مباشر ببطارية المركبة 12V/24V مع قاعدة تثبيت" },
        { k: "استقبال الإشارة", v: "منافذ هوائي LTE وهوائي GPS خارجيين لتغطية الطرق" },
        { k: "الصوت والتحكم", v: "ميكروفون كف خارجي مقوّى + أزرار قنوات أمامية" },
        { k: "بيئة العمل", v: "أساطيل الشحن، الحافلات، ومركبات الدوريات" }
      ],
      detailsEn: [
        { k: "Power & Mount", v: "Direct 12V/24V vehicle power with dash bracket" },
        { k: "Antenna System", v: "External LTE & GPS antennas for highway stability" },
        { k: "Audio & Control", v: "Heavy-duty palm mic + programmable channel keys" },
        { k: "Ideal Use", v: "Logistics trucks, transit buses & patrol vehicles" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="24" y="54" width="114" height="62" rx="5" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="34" y="64" width="58" height="36" fill="#262E2E" stroke="#E30000" stroke-width="1.2"/><text x="63" y="85" font-family="IBM Plex Sans, monospace" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">FLEET PTT</text><circle cx="114" cy="82" r="11" fill="#3C4444" stroke="#B9BEBE" stroke-width="1.3"/><path d="M138 92 C152 92, 146 126, 132 132" stroke="#3C4444" stroke-width="3" fill="none"/><rect x="112" y="122" width="24" height="34" rx="5" fill="#1E2323" stroke="#3C4444" stroke-width="1.5"/><rect x="109" y="130" width="4" height="14" fill="#E30000"/></svg>'
    },
    {
      slotId: "device-06",
      code: "PTT-D500",
      category: "vehicle",
      catAr: "المركبات والمكاتب",
      catEn: "Vehicle & Desk",
      titleAr: "محطة Talk PTT المكتبية لغرف المراقبة",
      titleEn: "Talk PTT Desktop Control Station",
      descAr: "وحدة اتصال مكتبية ثابتة تتيح لمشرفي المواقع وغرف المراقبة التواصل المباشر مع المجموعات على مدار الساعة.",
      descEn: "Fixed desktop dispatch station enabling site supervisors and control desks to communicate with groups 24/7.",
      specsAr: ["LTE / Wi-Fi / Ethernet", "صوت مكتبي نقي", "أزرار قنوات سريعة", "تشغيل 24/7"],
      specsEn: ["LTE / Wi-Fi / Ethernet", "Clear desk audio", "Quick group keys", "24/7 AC operation"],
      detailsAr: [
        { k: "خيارات الاتصال", v: "شبكة سلكية Ethernet + شريحة 4G LTE + Wi-Fi احتياطي" },
        { k: "التصميم الصوتي", v: "ميكروفون مكتبي عنقي واضح مع سماعة أمامية نقية" },
        { k: "استمرارية التشغيل", v: "مصممة للعمل المتواصل 24/7 في مكاتب الإشراف" },
        { k: "بيئة العمل", v: "غرف الأمن، بوابات المنشآت، ومكاتب الحركة" }
      ],
      detailsEn: [
        { k: "Connectivity", v: "Ethernet LAN + 4G LTE SIM + Wi-Fi redundancy" },
        { k: "Audio Design", v: "Gooseneck desktop microphone & front speaker" },
        { k: "Duty Cycle", v: "Engineered for continuous 24/7 control desk operation" },
        { k: "Ideal Use", v: "Security desks, facility gates & dispatch offices" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="28" y="84" width="124" height="54" rx="5" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><path d="M62 84 V40 C62 32, 74 28, 86 28" stroke="#3C4444" stroke-width="3.2" fill="none"/><ellipse cx="90" cy="28" rx="8" ry="5" fill="#E30000"/><rect x="38" y="94" width="56" height="28" fill="#262E2E" stroke="#6B7272" stroke-width="1.2"/><rect x="104" y="94" width="36" height="14" fill="#E30000"/><text x="122" y="104" font-family="IBM Plex Sans, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">PTT</text><rect x="104" y="113" width="16" height="9" fill="#3C4444"/><rect x="124" y="113" width="16" height="9" fill="#3C4444"/></svg>'
    }
  ];

  /* 3. 4 Field Accessories Data Array */
  const accessoriesCatalog = [
    {
      slotId: "acc-01",
      titleAr: "قواعد الشحن المتعددة",
      titleEn: "Multi-Unit Charging Docks",
      descAr: "شحن متزامن ومنظم لعدة أجهزة أو بطاريات احتياطية في مقرات التسليم وغرف المناوبات.",
      descEn: "Simultaneous organized charging for multiple terminals and spare batteries at shift stations.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><rect x="18" y="68" width="124" height="22" fill="#1E2323" stroke="#3C4444" stroke-width="1.5"/><rect x="28" y="32" width="26" height="36" fill="#FFFFFF" stroke="#3C4444" stroke-width="1.4"/><rect x="67" y="32" width="26" height="36" fill="#FFFFFF" stroke="#3C4444" stroke-width="1.4"/><rect x="106" y="32" width="26" height="36" fill="#FFFFFF" stroke="#3C4444" stroke-width="1.4"/><circle cx="41" cy="79" r="3" fill="#E30000"/><circle cx="80" cy="79" r="3" fill="#1E8A4C"/><circle cx="119" cy="79" r="3" fill="#1E8A4C"/></svg>'
    },
    {
      slotId: "acc-02",
      titleAr: "ميكروفون الكتف الميداني",
      titleEn: "Remote Speaker Microphone",
      descAr: "تحدث واستماع فوري بصوت جهوري دون إخراج الجهاز من الحزام، مع مقاومة للغبار ورذاذ الماء.",
      descEn: "Instant high-output lapel voice transmit and receive without unholstering the terminal.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><rect x="52" y="18" width="56" height="58" rx="6" fill="#1E2323" stroke="#3C4444" stroke-width="1.5"/><rect x="46" y="32" width="6" height="22" fill="#E30000"/><line x1="64" y1="36" x2="96" y2="36" stroke="#B9BEBE" stroke-width="2"/><line x1="64" y1="45" x2="96" y2="45" stroke="#B9BEBE" stroke-width="2"/><line x1="64" y1="54" x2="96" y2="54" stroke="#B9BEBE" stroke-width="2"/><path d="M80 76 C80 92, 108 82, 108 98" stroke="#3C4444" stroke-width="3" fill="none"/></svg>'
    },
    {
      slotId: "acc-03",
      titleAr: "سماعات الحراسات والأمن",
      titleEn: "Acoustic Security Earpieces",
      descAr: "سماعات أذن مريحة بأنبوب صوتي شفاف مع زر تحدث مدمج للاتصالات الهادئة في المواقع الحساسة.",
      descEn: "Discreet acoustic tube earpieces with inline PTT button for quiet communications at sensitive sites.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><path d="M52 68 V46 C52 28, 108 28, 108 46 V68" stroke="#1E2323" stroke-width="2.4" fill="none"/><rect x="44" y="60" width="14" height="24" rx="4" fill="#1E2323"/><rect x="102" y="60" width="14" height="24" rx="4" fill="#1E2323"/><circle cx="80" cy="86" r="7" fill="#E30000"/><path d="M51 84 C51 94, 73 86, 73 86" stroke="#6B7272" stroke-width="1.6"/></svg>'
    },
    {
      slotId: "acc-04",
      titleAr: "أطقم تثبيت وهوائيات المركبات",
      titleEn: "Vehicle Mounts & External Antennas",
      descAr: "قواعد تثبيت محكمة وهوائيات خارجية مقوّاة لتعزيز استقبال الشبكة واستقرار إشارة GPS على الطرق.",
      descEn: "Heavy-duty dash brackets and external high-gain antennas boosting LTE and GPS signal stability.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><line x1="80" y1="16" x2="80" y2="74" stroke="#1E2323" stroke-width="3"/><circle cx="80" cy="16" r="4" fill="#E30000"/><path d="M54 88 H106 L98 74 H62 Z" fill="#1E2323"/><path d="M62 34 C50 42, 50 56, 62 64 M98 34 C110 42, 110 56, 98 64" stroke="#E30000" stroke-width="1.4" stroke-dasharray="3 3"/></svg>'
    }
  ];

  /* 4. Dispatch Console SVG Wireframes (4 Modes) */
  const dispatchWireframes = [
    '<svg viewBox="0 0 640 400" fill="none"><rect x="16" y="16" width="180" height="368" fill="#1E2323" stroke="#3C4444"/><rect x="28" y="30" width="156" height="34" fill="#E30000"/><text x="106" y="51" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">GROUP CH-01 · LIVE</text><rect x="28" y="76" width="156" height="28" fill="#2A3131"/><rect x="28" y="112" width="156" height="28" fill="#2A3131"/><rect x="28" y="148" width="156" height="28" fill="#2A3131"/><rect x="212" y="16" width="412" height="244" fill="#1B2020" stroke="#3C4444"/><g stroke="#2F3737"><line x1="212" y1="96" x2="624" y2="96"/><line x1="212" y1="176" x2="624" y2="176"/><line x1="348" y1="16" x2="348" y2="260"/><line x1="484" y1="16" x2="484" y2="260"/></g><circle cx="330" cy="120" r="8" fill="#E30000"/><circle cx="460" cy="165" r="7" fill="#1E8A4C"/><circle cx="530" cy="88" r="7" fill="#1E8A4C"/><rect x="212" y="274" width="412" height="110" fill="#1E2323" stroke="#3C4444"/><g stroke="#E30000" stroke-width="3"><line x1="260" y1="330" x2="260" y2="306"/><line x1="276" y1="338" x2="276" y2="298"/><line x1="292" y1="344" x2="292" y2="292"/><line x1="308" y1="332" x2="308" y2="304"/><line x1="324" y1="340" x2="324" y2="296"/></g><rect x="490" y="306" width="110" height="44" fill="#E30000"/><text x="545" y="332" font-family="IBM Plex Sans, monospace" font-size="12" font-weight="700" fill="#FFF" text-anchor="middle">PTT TRANSMIT</text></svg>',
    '<svg viewBox="0 0 640 400" fill="none"><rect x="16" y="16" width="608" height="368" fill="#1B2020" stroke="#3C4444"/><g stroke="#2B3333"><line x1="16" y1="110" x2="624" y2="110"/><line x1="16" y1="200" x2="624" y2="200"/><line x1="16" y1="290" x2="624" y2="290"/><line x1="168" y1="16" x2="168" y2="384"/><line x1="320" y1="16" x2="320" y2="384"/><line x1="472" y1="16" x2="472" y2="384"/></g><polygon points="210,95 455,80 495,275 190,295" fill="rgba(227,0,0,0.09)" stroke="#E30000" stroke-width="1.6" stroke-dasharray="6 4"/><path d="M240 240 L315 180 L415 195 L450 130" stroke="#1E8A4C" stroke-width="2.2"/><circle cx="240" cy="240" r="6" fill="#FFFFFF"/><circle cx="315" cy="180" r="6" fill="#1E8A4C"/><circle cx="450" cy="130" r="8" fill="#E30000"/><rect x="34" y="34" width="170" height="44" fill="#1E2323" stroke="#E30000"/><text x="119" y="60" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">GEOFENCE ACTIVE · GPS</text></svg>',
    '<svg viewBox="0 0 640 400" fill="none"><rect x="16" y="16" width="380" height="368" fill="#1E2323" stroke="#3C4444"/><rect x="34" y="42" width="344" height="48" fill="#272F2F"/><rect x="34" y="104" width="344" height="48" fill="#272F2F" stroke="#E30000"/><rect x="34" y="166" width="344" height="48" fill="#272F2F"/><rect x="34" y="228" width="344" height="48" fill="#272F2F"/><circle cx="58" cy="128" r="6" fill="#E30000"/><line x1="80" y1="128" x2="310" y2="128" stroke="#E4E7E7" stroke-width="2"/><rect x="412" y="16" width="212" height="368" fill="#1B2020" stroke="#3C4444"/><rect x="430" y="38" width="176" height="128" fill="#272F2F" stroke="#6B7272"/><circle cx="518" cy="102" r="22" stroke="#E30000" stroke-width="1.6"/><rect x="430" y="186" width="176" height="24" fill="#E30000"/><text x="518" y="202" font-family="IBM Plex Sans, monospace" font-size="10" font-weight="700" fill="#FFF" text-anchor="middle">INCIDENT REPORT #04</text></svg>',
    '<svg viewBox="0 0 640 400" fill="none"><rect x="16" y="16" width="608" height="368" fill="#1B2020" stroke="#E30000" stroke-width="1.6"/><circle cx="320" cy="200" r="115" stroke="rgba(227,0,0,0.35)" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="320" cy="200" r="70" fill="rgba(227,0,0,0.12)" stroke="#E30000" stroke-width="1.8"/><circle cx="320" cy="200" r="14" fill="#E30000"/><rect x="215" y="34" width="210" height="38" fill="#E30000"/><text x="320" y="57" font-family="IBM Plex Sans, monospace" font-size="12" font-weight="700" fill="#FFF" text-anchor="middle">SOS PRIORITY OVERRIDE</text></svg>'
  ];

  /* 5. Complete 14-Slot Registry */
  function getSlotRegistry() {
    const list = [
      { id: "logo-header", groupAr: "الشعارات والواجهة", groupEn: "Logos & Hero", nameAr: "شعار الهيدر العلوي", nameEn: "Header Logo", dims: "480 × 100 px", defaultFit: "contain", selector: ".header" },
      { id: "logo-footer", groupAr: "الشعارات والواجهة", groupEn: "Logos & Hero", nameAr: "شعار الفوتر الأبيض", nameEn: "Footer White Logo", dims: "480 × 100 px", defaultFit: "contain", selector: ".footer" },
      { id: "hero-ptt", groupAr: "الشعارات والواجهة", groupEn: "Logos & Hero", nameAr: "صورة واجهة أجهزة Talk PTT", nameEn: "Talk PTT Hero Visual", dims: "1500 × 1130 px", defaultFit: "contain", selector: ".hero" }
    ];

    devicesCatalog.forEach(function (d) {
      list.push({
        id: d.slotId,
        groupAr: "صور الأجهزة الستة (02)",
        groupEn: "6 Device Slots (02)",
        nameAr: d.titleAr,
        nameEn: d.titleEn,
        dims: "1000 × 1000 px",
        defaultFit: "contain",
        selector: "#devices"
      });
    });

    list.push({
      id: "dispatch-console",
      groupAr: "منصة التحكم والإرسال (03)",
      groupEn: "Dispatch Console (03)",
      nameAr: "شاشة منصة التحكم والإرسال",
      nameEn: "Central Dispatch Console Screen",
      dims: "1600 × 1000 px",
      defaultFit: "cover",
      selector: "#dispatch"
    });

    accessoriesCatalog.forEach(function (a) {
      list.push({
        id: a.slotId,
        groupAr: "صور الملحقات الميدانية (05)",
        groupEn: "4 Accessory Slots (05)",
        nameAr: a.titleAr,
        nameEn: a.titleEn,
        dims: "800 × 600 px",
        defaultFit: "contain",
        selector: "#accessories"
      });
    });

    return list;
  }

  /* 6. Persistence (shared store, see site.js) */
  async function loadState() { appState = await AAG.load(PAGE); }

  async function saveState() { await AAG.save(PAGE, appState); }

  /* 7. Toast Notification */
  let toastTimer = null;
  function showToast(titleAr, bodyAr, titleEn, bodyEn) {
    const toast = document.getElementById("aag-toast");
    const t1 = document.getElementById("toast-title");
    const t2 = document.getElementById("toast-body");
    if (!toast || !t1 || !t2) return;
    t1.textContent = currentLang === "ar" ? titleAr : (titleEn || titleAr);
    t2.textContent = currentLang === "ar" ? bodyAr : (bodyEn || bodyAr);
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("visible");
    }, 2800);
  }

  /* 8. Apply Image Helper */
  function syncSlotElement(slotEl, imgEl, rec, defaultFit) {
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

  /* 9. Render Marquee, Devices Grid, Dispatch Stage, Accessories Grid & Drawer */
  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const items = marqueeData[currentLang];
    const grp = '<div class="marquee-group">' +
      items.map(function (w) { return '<span>' + w + '</span><i></i>'; }).join("") +
      '</div>';
    track.innerHTML = grp + grp;
  }

  function renderDevicesGrid() {
    const grid = document.getElementById("devices-grid");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = devicesCatalog.filter(function (d) {
      const catOk = activeFilter === "all" || d.category === activeFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        d.code, d.titleAr, d.titleEn, d.descAr, d.descEn,
        d.specsAr.join(" "), d.specsEn.join(" ")
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-results">' +
          '<p style="margin:0 0 12px;font-weight:700;">' +
            (currentLang === "ar" ? "لا توجد أجهزة مطابقة للبحث الحالي." : "No devices match your current search.") +
          '</p>' +
          '<button type="button" class="btn-spec" id="reset-filter-btn">' +
            (currentLang === "ar" ? "عرض جميع الأجهزة" : "Show All Devices") +
          '</button>' +
        '</div>';
      const rBtn = document.getElementById("reset-filter-btn");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          activeFilter = "all";
          searchQuery = "";
          const inp = document.getElementById("device-search-input");
          if (inp) inp.value = "";
          document.getElementById("device-search-clear").classList.remove("visible");
          updateFilterTabsUI();
          renderDevicesGrid();
        });
      }
      return;
    }

    const tUpload = currentLang === "ar" ? "+ رفع صورة الجهاز" : "+ Upload Image";
    const tReplace = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRemove = currentLang === "ar" ? "حذف" : "Remove";
    const tSpecs = currentLang === "ar" ? "المواصفات" : "Specifications";
    const tQuote = currentLang === "ar" ? "اطلب عرض سعر ↗" : "Request Quote ↗";

    grid.innerHTML = filtered.map(function (d) {
      const rec = appState.images[d.slotId];
      const hasImg = Boolean(rec && rec.dataUrl);
      const fit = (rec && rec.fit) || "contain";
      const title = currentLang === "ar" ? d.titleAr : d.titleEn;
      const desc = currentLang === "ar" ? d.descAr : d.descEn;
      const cat = currentLang === "ar" ? d.catAr : d.catEn;
      const bullets = currentLang === "ar" ? d.specsAr : d.specsEn;

      return (
        '<article class="device-card">' +
          '<div class="device-canvas' + (hasImg ? ' has-image' : '') + '" data-slot-id="' + d.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUpload + '</span>' +
            '<img class="slot-custom-img' + (hasImg ? ' is-loaded' : '') + '" src="' + (hasImg ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + fit + ';" alt="' + title + '" />' +
            '<div class="device-vector">' + d.svg + '</div>' +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tReplace + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRemove + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>1000 × 1000 px</span>' +
          '</div>' +
          '<div class="device-body">' +
            '<div class="device-meta-top">' +
              '<span class="device-cat-pill">' + cat + '</span>' +
              '<span class="device-code">' + d.code + '</span>' +
            '</div>' +
            '<h3 class="device-title">' + title + '</h3>' +
            '<p class="device-desc">' + desc + '</p>' +
            '<ul class="device-specs-mini">' +
              bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("") +
            '</ul>' +
            '<div class="device-actions">' +
              '<button type="button" class="btn-spec" data-open-spec="' + d.slotId + '">' + tSpecs + '</button>' +
              '<button type="button" class="btn-quote-card" data-open-quote="' + d.slotId + '">' + tQuote + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderAccessoriesGrid() {
    const grid = document.getElementById("accessories-grid");
    if (!grid) return;

    const tUpload = currentLang === "ar" ? "+ رفع صورة" : "+ Upload";
    const tReplace = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRemove = currentLang === "ar" ? "حذف" : "Remove";

    grid.innerHTML = accessoriesCatalog.map(function (a) {
      const rec = appState.images[a.slotId];
      const hasImg = Boolean(rec && rec.dataUrl);
      const fit = (rec && rec.fit) || "contain";
      const title = currentLang === "ar" ? a.titleAr : a.titleEn;
      const desc = currentLang === "ar" ? a.descAr : a.descEn;

      return (
        '<article class="acc-card">' +
          '<div class="acc-media' + (hasImg ? ' has-image' : '') + '" data-slot-id="' + a.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUpload + '</span>' +
            '<img class="slot-custom-img' + (hasImg ? ' is-loaded' : '') + '" src="' + (hasImg ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + fit + ';" alt="' + title + '" />' +
            a.svg +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tReplace + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRemove + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>800 × 600 px</span>' +
          '</div>' +
          '<div class="acc-body">' +
            '<h3>' + title + '</h3>' +
            '<p>' + desc + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderDispatchSection() {
    document.querySelectorAll(".dispatch-tab").forEach(function (tab, idx) {
      tab.setAttribute("aria-selected", idx === activeDispatchIdx ? "true" : "false");
    });
    const holder = document.getElementById("dispatch-wireframe-holder");
    if (holder) {
      holder.innerHTML = dispatchWireframes[activeDispatchIdx] || dispatchWireframes[0];
    }
    syncSlotElement(
      document.querySelector('[data-slot-id="dispatch-console"]'),
      document.getElementById("custom-dispatch-console"),
      appState.images["dispatch-console"],
      "cover"
    );
  }

  function renderDrawerAndCount() {
    const reg = getSlotRegistry();
    const filledCount = reg.filter(function (r) { return Boolean(appState.images[r.id]); }).length;

    const pill = document.getElementById("studio-progress-pill");
    if (pill) pill.textContent = filledCount + " / " + reg.length;

    const container = document.getElementById("drawer-slots-container");
    if (!container) return;
    container.innerHTML = "";

    const guide = document.createElement("div");
    guide.className = "drawer-dims-guide";
    guide.innerHTML = currentLang === "ar"
      ? '<strong>دليل مقاسات تصميم الصور (14 موضعاً):</strong>' +
        '<div class="drawer-dims-row"><span>شعار الهيدر والفوتر (PNG/SVG شفاف)</span><code>480 × 100 px</code></div>' +
        '<div class="drawer-dims-row"><span>صورة الواجهة الرئيسية (Hero)</span><code>1280 × 1120 px</code></div>' +
        '<div class="drawer-dims-row"><span>صور الأجهزة الستة (مربعة 1:1)</span><code>1000 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>شاشة منصة التحكم والإرسال (16:10)</span><code>1600 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>صور الملحقات الميدانية الأربعة (4:3)</span><code>800 × 600 px</code></div>'
      : '<strong>Exact Pixel Dimensions Guide (14 Slots):</strong>' +
        '<div class="drawer-dims-row"><span>Header & Footer Logos (PNG/SVG)</span><code>480 × 100 px</code></div>' +
        '<div class="drawer-dims-row"><span>Talk PTT Hero Visual (8:7)</span><code>1280 × 1120 px</code></div>' +
        '<div class="drawer-dims-row"><span>6 Device Product Cards (1:1)</span><code>1000 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>Dispatch Console Screen (16:10)</span><code>1600 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>4 Field Accessory Cards (4:3)</span><code>800 × 600 px</code></div>';
    container.appendChild(guide);

    const groups = [];
    const map = {};
    reg.forEach(function (item) {
      const gTitle = currentLang === "ar" ? item.groupAr : item.groupEn;
      if (!map[gTitle]) {
        map[gTitle] = [];
        groups.push({ title: gTitle, items: map[gTitle] });
      }
      map[gTitle].push(item);
    });

    groups.forEach(function (grp) {
      const sec = document.createElement("div");
      const c = grp.items.filter(function (x) { return Boolean(appState.images[x.id]); }).length;
      let html = '<h4 class="drawer-group-title"><span>' + grp.title + '</span><span>' + c + '/' + grp.items.length + '</span></h4><div class="drawer-slot-list">';

      grp.items.forEach(function (item) {
        const rec = appState.images[item.id];
        const thumb = rec && rec.dataUrl
          ? '<img src="' + rec.dataUrl + '" alt="" />'
          : '<span>' + item.id.toUpperCase().slice(0, 6) + '</span>';
        const upTxt = currentLang === "ar" ? (rec ? "تغيير" : "رفع") : (rec ? "Replace" : "Upload");
        const goTxt = currentLang === "ar" ? "انتقال" : "Locate";

        html +=
          '<div class="drawer-item' + (rec ? ' filled' : '') + '">' +
            '<div class="drawer-thumb">' + thumb + '</div>' +
            '<div class="drawer-meta">' +
              '<strong>' + (currentLang === "ar" ? item.nameAr : item.nameEn) + '</strong>' +
              '<span>' + item.dims + '</span>' +
            '</div>' +
            '<div class="drawer-btns">' +
              '<button type="button" class="d-btn upload" data-drawer-upload="' + item.id + '">' + upTxt + '</button>' +
              '<button type="button" class="d-btn" data-drawer-jump="' + item.id + '">' + goTxt + '</button>' +
            '</div>' +
          '</div>';
      });

      html += '</div>';
      sec.innerHTML = html;
      container.appendChild(sec);
    });
  }

  function renderAll() {
    syncSlotElement(
      document.querySelector('[data-slot-id="logo-header"]'),
      document.getElementById("custom-logo-header"),
      appState.images["logo-header"],
      "contain"
    );
    syncSlotElement(
      document.querySelector('[data-slot-id="logo-footer"]'),
      document.getElementById("custom-logo-footer"),
      appState.images["logo-footer"],
      "contain"
    );
    syncSlotElement(
      document.querySelector('[data-slot-id="hero-ptt"]'),
      document.getElementById("custom-hero-ptt"),
      appState.images["hero-ptt"],
      "contain"
    );

    renderMarquee();
    renderDevicesGrid();
    renderDispatchSection();
    renderAccessoriesGrid();
    renderDrawerAndCount();
  }

  /* 10. File Picker, Drag & Drop, and Per-Slot Controls */
  const fileInput = document.getElementById("universal-file-input");

  function getDefaultFit(slotId) {
    const found = getSlotRegistry().find(function (r) { return r.id === slotId; });
    return found ? found.defaultFit : "contain";
  }

  function openPicker(slotId) {
    if (!slotId || !fileInput) return;
    pendingSlotId = slotId;
    fileInput.value = "";
    fileInput.click();
  }

  async function handleImageFile(slotId, file) {
    if (!slotId || !file) return;
    if (!file.type.startsWith("image/") && !file.name.toLowerCase().endsWith(".svg")) {
      showToast("ملف غير مدعوم", "يرجى اختيار صورة (PNG, JPG, WebP, SVG).", "Unsupported File", "Please choose an image file.");
      return;
    }
    let dataUrl;
    try {
      dataUrl = await AAG.prepareImage(file, (getSlotRegistry().find(function (x) { return x.id === slotId; }) || {}).dims);
    } catch (err) {
      showToast("تعذّر قراءة الصورة", "استخدم PNG أو JPG أو WebP أو SVG.", "Unsupported Image", "Use PNG, JPG, WebP or SVG.");
      return;
    }
    const prev = appState.images[slotId] || {};
    appState.images[slotId] = {
      dataUrl: dataUrl,
      fit: prev.fit || getDefaultFit(slotId)
    };
    await saveState();
    renderAll();
    showToast("تم وضع الصورة", "تم حفظ الصورة تلقائياً في مكانها.", "Image Placed", "Image placed and auto-saved.");
  }

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      const f = fileInput.files && fileInput.files[0];
      if (f && pendingSlotId) {
        handleImageFile(pendingSlotId, f);
      }
      pendingSlotId = null;
    });
  }

  /* Open Quote & Spec Modals Helpers */
  const quoteDialog = document.getElementById("quote-dialog");
  const quoteDeviceInput = document.getElementById("q-device");
  const specDialog = document.getElementById("device-spec-dialog");

  function openQuoteModal(preselectedLabel) {
    if (!quoteDialog) return;
    if (quoteDeviceInput) {
      quoteDeviceInput.value = preselectedLabel || (currentLang === "ar" ? "منظومة أجهزة Talk PTT" : "Talk PTT Device Ecosystem");
    }
    quoteDialog.showModal();
  }

  function openSpecModal(slotId) {
    const dev = devicesCatalog.find(function (d) { return d.slotId === slotId; });
    if (!dev || !specDialog) return;
    currentSpecDevice = dev;

    const title = currentLang === "ar" ? dev.titleAr : dev.titleEn;
    document.getElementById("spec-modal-title").textContent = (currentLang === "ar" ? "المواصفات الفنية — " : "Technical Specs — ") + dev.code;
    document.getElementById("spec-modal-cat").textContent = currentLang === "ar" ? dev.catAr : dev.catEn;
    document.getElementById("spec-modal-name").textContent = title;
    document.getElementById("spec-modal-desc").textContent = currentLang === "ar" ? dev.descAr : dev.descEn;

    const preview = document.getElementById("spec-modal-preview");
    const rec = appState.images[dev.slotId];
    preview.innerHTML = rec && rec.dataUrl
      ? '<img src="' + rec.dataUrl + '" alt="' + title + '" />'
      : '<div style="width:120px;height:120px;">' + dev.svg + '</div>';

    const rows = currentLang === "ar" ? dev.detailsAr : dev.detailsEn;
    document.getElementById("spec-modal-grid").innerHTML = rows.map(function (r) {
      return '<div class="spec-detail-box"><small>' + r.k + '</small><strong>' + r.v + '</strong></div>';
    }).join("");

    specDialog.showModal();
  }

  /* Global Delegated Click Listener */
  document.addEventListener("click", async function (e) {
    const dUp = e.target.closest("[data-drawer-upload]");
    if (dUp) {
      openPicker(dUp.getAttribute("data-drawer-upload"));
      return;
    }

    const dJump = e.target.closest("[data-drawer-jump]");
    if (dJump) {
      const slotId = dJump.getAttribute("data-drawer-jump");
      closeDrawer();
      if (slotId.startsWith("device-") && (activeFilter !== "all" || searchQuery)) {
        activeFilter = "all";
        searchQuery = "";
        const inp = document.getElementById("device-search-input");
        if (inp) inp.value = "";
        updateFilterTabsUI();
        renderDevicesGrid();
      }
      const el = document.querySelector('[data-slot-id="' + slotId + '"]');
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const specBtn = e.target.closest("[data-open-spec]");
    if (specBtn) {
      openSpecModal(specBtn.getAttribute("data-open-spec"));
      return;
    }

    const qCardBtn = e.target.closest("[data-open-quote]");
    if (qCardBtn) {
      const dev = devicesCatalog.find(function (d) { return d.slotId === qCardBtn.getAttribute("data-open-quote"); });
      const label = dev ? ((currentLang === "ar" ? dev.titleAr : dev.titleEn) + " (" + dev.code + ")") : "";
      openQuoteModal(label);
      return;
    }

    const sectorRow = e.target.closest("[data-quote-item]");
    if (sectorRow) {
      openQuoteModal(sectorRow.getAttribute("data-quote-item"));
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      e.preventDefault();
      e.stopPropagation();
      const slotEl = actionBtn.closest("[data-slot-id]");
      if (!slotEl) return;
      const slotId = slotEl.getAttribute("data-slot-id");
      const act = actionBtn.getAttribute("data-action");

      if (act === "upload") {
        openPicker(slotId);
      } else if (act === "fit") {
        const rec = appState.images[slotId];
        if (rec) {
          rec.fit = rec.fit === "contain" ? "cover" : "contain";
          await saveState();
          renderAll();
        }
      } else if (act === "reset") {
        if (appState.images[slotId]) {
          delete appState.images[slotId];
          await saveState();
          renderAll();
          showToast("تم الحذف", "تمت استعادة الرسم الافتراضي للموضع.", "Removed", "Default schematic restored.");
        }
      }
      return;
    }

    if (isEditMode) {
      const slotEl = e.target.closest("[data-slot-id]");
      if (slotEl) {
        e.preventDefault();
        openPicker(slotEl.getAttribute("data-slot-id"));
      }
    }
  });

  /* Drag & Drop */
  document.addEventListener("dragover", function (e) {
    if (!isEditMode) return;
    const slotEl = e.target.closest("[data-slot-id]");
    if (!slotEl) return;
    e.preventDefault();
    slotEl.classList.add("is-dragover");
  });

  document.addEventListener("dragleave", function (e) {
    const slotEl = e.target.closest("[data-slot-id]");
    if (slotEl && !slotEl.contains(e.relatedTarget)) {
      slotEl.classList.remove("is-dragover");
    }
  });

  document.addEventListener("drop", function (e) {
    if (!isEditMode) return;
    const slotEl = e.target.closest("[data-slot-id]");
    if (!slotEl) return;
    e.preventDefault();
    slotEl.classList.remove("is-dragover");
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) {
      handleImageFile(slotEl.getAttribute("data-slot-id"), f);
    }
  });

  /* 11. Filter Tabs, Search & Dispatch Tabs */
  function updateFilterTabsUI() {
    document.querySelectorAll(".filter-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-filter") === activeFilter;
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  document.querySelectorAll(".filter-tab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "all";
      updateFilterTabsUI();
      renderDevicesGrid();
    });
  });

  const searchInp = document.getElementById("device-search-input");
  const searchClr = document.getElementById("device-search-clear");
  if (searchInp && searchClr) {
    searchInp.addEventListener("input", function () {
      searchQuery = searchInp.value || "";
      searchClr.classList.toggle("visible", searchQuery.length > 0);
      renderDevicesGrid();
    });
    searchClr.addEventListener("click", function () {
      searchQuery = "";
      searchInp.value = "";
      searchClr.classList.remove("visible");
      renderDevicesGrid();
    });
  }

  document.querySelectorAll(".dispatch-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      activeDispatchIdx = Number(tab.getAttribute("data-dindex")) || 0;
      renderDispatchSection();
    });
  });

  /* 12. Studio Bar Mode Switch, Drawer, Reset & Standalone HTML Export */
  const btnModeEdit = document.getElementById("btn-mode-edit");
  const btnModePreview = document.getElementById("btn-mode-preview");

  function setEditMode(on) {
    isEditMode = on;
    document.body.classList.toggle("edit-mode", on);
    document.body.classList.toggle("preview-mode", !on);
    if (btnModeEdit) btnModeEdit.classList.toggle("active", on);
    if (btnModePreview) btnModePreview.classList.toggle("active", !on);
  }

  if (btnModeEdit) btnModeEdit.addEventListener("click", function () { setEditMode(true); });
  if (btnModePreview) btnModePreview.addEventListener("click", function () { setEditMode(false); });

  const drawer = document.getElementById("aag-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  function openDrawer() {
    renderDrawerAndCount();
    if (drawer) drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
  }
  function closeDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
  }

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
    showToast("تمت إعادة الضبط", "عادت جميع المواضع للرسوم الافتراضية.", "Reset Complete", "All slots restored to default.");
  });

  document.getElementById("btn-export-html").addEventListener("click", function () { AAG.publish(); });

  /* 13. Bilingual AR / EN Toggle */
  function setLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const html = document.documentElement;
    html.setAttribute("lang", currentLang);
    html.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = currentLang === "ar"
      ? "AAG | أجهزة Talk PTT — الاتصال الفوري للأعمال"
      : "AAG | Talk PTT Devices — Enterprise Push-to-Talk";

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      const val = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll("[data-html-ar]").forEach(function (el) {
      const val = el.getAttribute(currentLang === "ar" ? "data-html-ar" : "data-html-en");
      if (val !== null) el.innerHTML = val;
    });

    if (searchInp) {
      searchInp.placeholder = searchInp.getAttribute(currentLang === "ar" ? "data-placeholder-ar" : "data-placeholder-en") || "";
    }

    document.getElementById("language-toggle").textContent = currentLang === "ar" ? "EN" : "عربي";
    renderAll();
  }

  document.getElementById("language-toggle").addEventListener("click", function () {
    setLanguage(currentLang === "ar" ? "en" : "ar");
  });

  /* 14. Mobile Nav, Modals & Scroll Reveal */
  const menuBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  menuBtn.addEventListener("click", function () {
    const open = primaryNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "✕" : "☰";
  });
  primaryNav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      primaryNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });

  ["header-quote-btn", "cta-quote-btn", "footer-quote-btn"].forEach(function (id) {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", function () { openQuoteModal(); });
  });

  ["close-quote-dialog", "cancel-quote-btn"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { quoteDialog.close(); });
  });

  ["close-spec-dialog", "cancel-spec-btn"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { specDialog.close(); });
  });

  document.getElementById("spec-modal-quote-btn").addEventListener("click", function () {
    specDialog.close();
    if (currentSpecDevice) {
      const lbl = (currentLang === "ar" ? currentSpecDevice.titleAr : currentSpecDevice.titleEn) + " (" + currentSpecDevice.code + ")";
      openQuoteModal(lbl);
    } else {
      openQuoteModal();
    }
  });

  document.getElementById("quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    quoteDialog.close();
    e.target.reset();
    showToast(
      "تم استلام طلبكم",
      "سيتواصل معكم فريق حلول Talk PTT في مجموعة عبدالرحمن الشريف التجارية قريباً.",
      "Request Received",
      "Our Talk PTT specialists at Abdulrahman Al-Shareef Group will contact you shortly."
    );
  });

  [quoteDialog, specDialog, resetDialog].forEach(function (dlg) {
    if (!dlg) return;
    dlg.addEventListener("click", function (e) {
      const r = dlg.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dlg.close();
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* 15. Initialize */
  (async function init() {
    await loadState();
    if (document.body.classList.contains("clean-exported")) {
      setEditMode(false);
    }
    renderAll();
  })();
})();
