(function () {
  "use strict";

  const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const PAGE = "fire-alarm";

  let currentLang = "ar";
  let isEditMode = AAG.editor;
  let activeFilter = "all";
  let searchQuery = "";
  let activeIntIdx = 0;
  let projectBasket = [];
  let pendingSlotId = null;
  let currentModalHw = null;
  let appState = { images: {} };

  const marqueeWords = {
    ar: [
      "لوحات إنذار معنونة ذكية",
      "كواشف دخان وحرارة متعددة الاستشعار",
      "أنظمة الإخلاء الصوتي الطارئ",
      "كواشف خطية للمستودعات الكبرى",
      "ربط مباشر مع أنظمة الإطفاء والمصاعد",
      "توافق مع كود البناء ومعايير السلامة"
    ],
    en: [
      "INTELLIGENT ADDRESSABLE PANELS",
      "MULTI-SENSOR SMOKE & HEAT DETECTORS",
      "EMERGENCY VOICE EVACUATION",
      "BEAM DETECTION FOR WAREHOUSES",
      "SUPPRESSION & ELEVATOR INTERLOCK",
      "BUILDING & LIFE SAFETY CODE COMPLIANCE"
    ]
  };

  /* 6 Fire Panels, Detectors & Notification Devices (fire-dev-01 .. fire-dev-06 · 1000×1000 px) */
  const devicesCatalog = [
    {
      slotId: "fire-dev-01", code: "FA-FACP", category: "panels",
      catAr: "لوحات التحكم", catEn: "Control Panels",
      titleAr: "لوحة تحكم إنذار الحريق المعنونة الذكية",
      titleEn: "Intelligent Addressable Fire Alarm Panel",
      descAr: "لوحة رئيسية قابلة للتوسع بعدة حلقات لتحديد موقع الحدث بدقة بالطابق والغرفة وإدارة سيناريوهات الإخلاء.",
      descEn: "Expandable multi-loop addressable FACP delivering pinpoint room identification and automated cause-and-effect control.",
      specsAr: ["توسع متعدد الحلقات", "تحديد دقيق لموقع الحدث", "سجل أحداث وأعطال", "ربط شبكي و BMS"],
      specsEn: ["1 to 8+ Class-A loops", "Pinpoint address ID", "Event & fault memory", "Peer network & BMS"],
      detailsAr: [
        { k: "سعة الحلقات", v: "قابلة للتوسع لدعم مئات الكواشف ووحدات المراقبة والتحكم" },
        { k: "المعايير", v: "مصممة وفق متطلبات UL / EN54 / NFPA مع إشراف مستمر على الحلقات" },
        { k: "التحكم التلقائي", v: "برمجة مصفوفة الربط مع التكييف HVAC والمصاعد وأنظمة الإطفاء" },
        { k: "الاستخدام الأمثل", v: "الأبراج، المستشفيات، الفنادق، والمجمعات التجارية والصناعية" }
      ],
      detailsEn: [
        { k: "Loop Capacity", v: "Modular expansion supporting hundreds of addressable points" },
        { k: "Standards", v: "Engineered to UL / EN54 / NFPA life-safety specifications" },
        { k: "Interlock Logic", v: "Programmable cause-and-effect matrix for HVAC, lifts & doors" },
        { k: "Ideal Facilities", v: "Commercial towers, hospitals, hotels & industrial plants" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="24" width="112" height="132" rx="4" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="42" y="32" width="96" height="8" fill="#E30000"/><rect x="46" y="50" width="88" height="40" fill="#272F2F" stroke="#B9BEBE"/><line x1="54" y1="64" x2="116" y2="64" stroke="#FFFFFF" stroke-width="2"/><line x1="54" y1="76" x2="96" y2="76" stroke="#22C55E" stroke-width="2"/><circle cx="54" cy="106" r="4" fill="#E30000"/><circle cx="68" cy="106" r="4" fill="#1E8A4C"/><circle cx="82" cy="106" r="4" fill="#1E8A4C"/><rect x="46" y="120" width="88" height="22" fill="#3C4444"/></svg>'
    },
    {
      slotId: "fire-dev-02", code: "FA-CONV", category: "panels",
      catAr: "لوحات التحكم", catEn: "Control Panels",
      titleAr: "لوحة الإنذار التقليدية ولوحة التكرار الفرعية",
      titleEn: "Conventional Panel & Remote Repeater",
      descAr: "حل معتمد للمنشآت الصغيرة والمتوسطة مع لوحات عرض مكررة لمكاتب الأمن والاستقبال لمتابعة المناطق فورياً.",
      descEn: "Zone-based fire control for small-to-medium buildings paired with remote annunciator panels for guard desks.",
      specsAr: ["مناطق إنذار واضحة", "لوحة تكرار لغرف الأمن", "شاحن وبطارية مدمجة", "وضع فحص وصيانة"],
      specsEn: ["2 to 16 supervised zones", "Remote LCD repeater", "Integral battery backup", "One-person walk test"],
      detailsAr: [
        { k: "تقسيم المناطق", v: "سعات متعددة من 2 وحتى 16 منطقة مراقبة بمؤشرات ضوئية مستقلة" },
        { k: "لوحة التكرار", v: "عرض متزامن لحالات الحريق والأعطال في مكاتب الأمن والاستقبال" },
        { k: "الطاقة الاحتياطية", v: "مزود طاقة مدمج مع بطاريات طوارئ لضمان الاستمرارية عند انقطاع الكهرباء" },
        { k: "الاستخدام الأمثل", v: "المعارض التجارية، المدارس، المستودعات المتوسطة، والعيادات" }
      ],
      detailsEn: [
        { k: "Zone Options", v: "Available in 2, 4, 8, and 16 supervised detection zones" },
        { k: "Repeater Support", v: "Remote status display and silence controls for security lobbies" },
        { k: "Backup Power", v: "Integral charger and sealed lead-acid standby batteries" },
        { k: "Ideal Facilities", v: "Retail outlets, schools, clinics & mid-sized warehouses" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="24" y="42" width="84" height="96" rx="4" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><rect x="32" y="52" width="68" height="10" fill="#E30000"/><g fill="#1E2323"><rect x="34" y="72" width="20" height="8"/><rect x="60" y="72" width="20" height="8"/><rect x="34" y="88" width="20" height="8"/><rect x="60" y="88" width="20" height="8"/></g><rect x="98" y="78" width="58" height="48" rx="3" fill="#1E2323" stroke="#E30000" stroke-width="1.6"/><line x1="108" y1="96" x2="146" y2="96" stroke="#FFFFFF" stroke-width="2"/><line x1="108" y1="108" x2="134" y2="108" stroke="#E30000" stroke-width="2"/></svg>'
    },
    {
      slotId: "fire-dev-03", code: "FA-MSHD", category: "detectors",
      catAr: "الكواشف الميدانية", catEn: "Field Detectors",
      titleAr: "كاشف الدخان والحرارة الضوئي المزدوج",
      titleEn: "Multi-Sensor Optical Smoke & Heat Detector",
      descAr: "مستشعر ذكي يحلل جزيئات الدخان ومعدل ارتفاع الحرارة لاستجابة سريعة ودقيقة مع استبعاد الغبار والبخار العابر.",
      descEn: "Dual optical-thermal sensor combining smoke density and rate-of-rise heat analysis to eliminate false alarms.",
      specsAr: ["استشعار دخان وحرارة", "تعويض تلقائي للغبار", "مؤشر رؤية 360°", "عازل قصر مدمج"],
      specsEn: ["Optical + thermal sensing", "Auto drift compensation", "360° alarm visibility", "Built-in loop isolator"],
      detailsAr: [
        { k: "تقنية الاستشعار", v: "غرفة كشف ضوئية مدمجة مع حساس حرارة ثابت ومعدل الارتفاع" },
        { k: "تقليل الإنذار الكاذب", v: "معايرة تلقائية لتعويض الغبار والتنبيه الوقائي قبل موعد التنظيف" },
        { k: "حماية الحلقة", v: "خيار عازل قصر مدمج يحافظ على عمل باقي الكواشف عند حدوث تماس" },
        { k: "الاستخدام الأمثل", v: "المكاتب، الغرف الفندقية، الممرات، المستشفيات، وقاعات الاجتماعات" }
      ],
      detailsEn: [
        { k: "Sensing Method", v: "Photoelectric smoke chamber paired with dual thermistor elements" },
        { k: "Drift Compensation", v: "Self-calibrating sensitivity with dirty-chamber maintenance warning" },
        { k: "Loop Protection", v: "Available with integral short-circuit isolator base" },
        { k: "Ideal Facilities", v: "Offices, hotel guestrooms, hospitals & public corridors" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><ellipse cx="90" cy="62" rx="58" ry="16" fill="#E4E7E7" stroke="#1E2323" stroke-width="2"/><path d="M38 66 L52 108 C56 120, 124 120, 128 108 L142 66" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><ellipse cx="90" cy="112" rx="28" ry="10" fill="#1E2323"/><circle cx="78" cy="112" r="3.5" fill="#E30000"/><circle cx="102" cy="112" r="3.5" fill="#E30000"/></svg>'
    },
    {
      slotId: "fire-dev-04", code: "FA-BEAM", category: "detectors",
      catAr: "الكواشف الميدانية", catEn: "Field Detectors",
      titleAr: "كاشف الدخان الخطي للمستودعات والأسقف العالية",
      titleEn: "Reflective Linear Beam Smoke Detector",
      descAr: "تغطية خطية بعيدة المدى بالأشعة تحت الحمراء للمستودعات، صالات المصانع، والردهات المرتفعة مع محاذاة ليزرية آلية.",
      descEn: "Long-range infrared beam smoke detector with motorized auto-alignment for high-bay warehouses and atriums.",
      specsAr: ["تغطية حتى 100 متر", "محاذاة ليزرية آلية", "مثالي للأسقف المرتفعة", "تعويض اهتزاز المبنى"],
      specsEn: ["Up to 100m linear span", "Motorized laser alignment", "High-bay warehouse ready", "Building-shift compensation"],
      detailsAr: [
        { k: "نطاق التغطية", v: "يمتد من 10 أمتار حتى 100 متر لتغطية مساحات المستودعات الواسعة بكفاءة" },
        { k: "سهولة المعايرة", v: "محرك توجيه آلي ومؤشر ليزر للضبط الدقيق مع العاكس المنشوري" },
        { k: "الاستقرار الميداني", v: "تعويض تلقائي لتمدد الهياكل المعدنية وتراكم الغبار التدريجي" },
        { k: "الاستخدام الأمثل", v: "المستودعات اللوجستية، المصانع، المطارات، وردهات المجمعات الكبرى" }
      ],
      detailsEn: [
        { k: "Coverage Range", v: "10m to 100m linear infrared path for wide open structures" },
        { k: "Alignment", v: "Motorized optical head with laser pointer & reflective prism" },
        { k: "Environmental Stability", v: "Compensates automatically for steel-frame thermal movement" },
        { k: "Ideal Facilities", v: "Logistics warehouses, manufacturing halls, hangars & atriums" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="20" y="58" width="44" height="64" rx="5" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><circle cx="48" cy="90" r="11" fill="#272F2F" stroke="#E30000" stroke-width="2"/><rect x="132" y="68" width="26" height="44" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><rect x="138" y="74" width="14" height="32" fill="#E30000" opacity=".85"/><line x1="64" y1="86" x2="132" y2="86" stroke="#E30000" stroke-width="2" stroke-dasharray="5 3"/><line x1="132" y1="94" x2="64" y2="94" stroke="#E30000" stroke-width="1.5" stroke-dasharray="3 3"/></svg>'
    },
    {
      slotId: "fire-dev-05", code: "FA-MCP", category: "notification",
      catAr: "نقاط النداء والتنبيه", catEn: "Call Points & Strobes",
      titleAr: "كاسر الإنذار اليدوي المعنون والمقاوم للعوامل",
      titleEn: "Addressable Manual Call Point (Indoor & IP67)",
      descAr: "نقطة إطلاق إنذار يدوية سريعة الاستجابة قابلة لإعادة الضبط بمفتاح الفحص مع غطاء حماية وخيار خارجي IP67.",
      descEn: "Key-resettable addressable manual call point with protective flip cover and weatherproof IP67 outdoor model.",
      specsAr: ["إعادة ضبط دون كسر", "غطاء واقٍ شفاف", "طراز خارجي IP67", "تحديد عنوان الكاسر"],
      specsEn: ["Resettable non-glass plate", "Hinged protective cover", "IP67 weatherproof model", "Instant loop address ID"],
      detailsAr: [
        { k: "آلية التشغيل", v: "لوح ضغط مرن قابل لإعادة الضبط بمفتاح خاص دون الحاجة لتبديل الزجاج" },
        { k: "الحماية من العبث", v: "غطاء شفاف مفصلي يحد من الضغط غير المقصود في الأماكن المزدحمة" },
        { k: "المتانة الخارجية", v: "يتوفر بطراز محكم بمعيار IP67 للساحات والمصانع ومواقف السيارات" },
        { k: "الاستخدام الأمثل", v: "مخارج الطوارئ، سلالم الهروب، الساحات الصناعية، والممرات" }
      ],
      detailsEn: [
        { k: "Activation", v: "Re-settable operating element with dedicated test/reset key" },
        { k: "Tamper Guard", v: "Clear hinged cover preventing accidental activation in public zones" },
        { k: "Outdoor Rating", v: "IP67 sealed enclosure option for industrial yards & open parking" },
        { k: "Ideal Placement", v: "Emergency exits, stairwells, plant corridors & assembly points" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="42" y="36" width="96" height="108" rx="6" fill="#E30000" stroke="#B00000" stroke-width="2"/><rect x="58" y="56" width="64" height="54" fill="#FFFFFF" stroke="#1E2323" stroke-width="1.6"/><circle cx="90" cy="83" r="10" fill="#1E2323"/><path d="M72 83 H78 M102 83 H108" stroke="#E30000" stroke-width="2.5"/><rect x="76" y="122" width="28" height="8" rx="2" fill="#1E2323"/></svg>'
    },
    {
      slotId: "fire-dev-06", code: "FA-AVS", category: "notification",
      catAr: "نقاط النداء والتنبيه", catEn: "Call Points & Strobes",
      titleAr: "وحدة الصافرة والفلاش الضوئي عالي الشدة",
      titleEn: "High-Output Horn & LED Strobe Notification Unit",
      descAr: "تنبيه سمعي وبصري متزامن عالي الوضوح لضمان إشعار جميع المتواجدين في البيئات المكتبية والصناعية الصاخبة.",
      descEn: "Synchronized high-decibel sounder and multi-candela LED strobe for clear audio-visual evacuation alerting.",
      specsAr: ["صوت إنذار عالي الوضوح", "وميض ضوئي متزامن", "استهلاك تيار منخفض", "طرازات داخلية وخارجية"],
      specsEn: ["High-dB multi-tone horn", "Synchronized LED strobe", "Low loop current draw", "Wall/ceiling & IP66 models"],
      detailsAr: [
        { k: "الأداء السمعي والبصري", v: "نغمات إخلاء قياسية عالية الجهارة مع فلاش ضوئي متزامن متعدد الشدة" },
        { k: "كفاءة الطاقة", v: "تقنية LED منخفضة الاستهلاك تتيح تركيب وحدات أكثر على دوائر التنبيه" },
        { k: "خيارات التركيب", v: "طرازات جدارية وسقفية بالإضافة إلى وحدات خارجية مقاومة للماء والغبار" },
        { k: "الاستخدام الأمثل", v: "الممرات، الصالات المفتوحة، المستودعات، ومناطق الضوضاء العالية" }
      ],
      detailsEn: [
        { k: "Audio-Visual Output", v: "Selectable evacuation tones paired with synchronized candela strobe" },
        { k: "Power Efficiency", v: "Ultra-low current LED optics maximizing NAC circuit capacity" },
        { k: "Mounting Variants", v: "Wall and ceiling bases plus IP66 weatherproof industrial horns" },
        { k: "Ideal Placement", v: "Corridors, public halls, noisy plant floors & accessible spaces" }
      ],
      svg: '<svg viewBox="0 0 180 180" fill="none"><rect x="44" y="34" width="92" height="112" rx="8" fill="#E30000" stroke="#B00000" stroke-width="2"/><circle cx="90" cy="72" r="22" fill="#1E2323"/><circle cx="90" cy="72" r="14" stroke="#B9BEBE" stroke-width="1.5"/><circle cx="90" cy="72" r="6" stroke="#B9BEBE" stroke-width="1.5"/><rect x="64" y="108" width="52" height="24" rx="4" fill="#FFFFFF" stroke="#1E2323" stroke-width="1.6"/><text x="90" y="124" font-family="IBM Plex Sans, monospace" font-size="10" font-weight="700" fill="#E30000" text-anchor="middle">FIRE</text></svg>'
    }
  ];

  /* 4 Dark Engineering Integration Tabs (fire-int-01 .. fire-int-04 · 1420×1000 px) */
  const integrationModules = [
    {
      slotId: "fire-int-01",
      titleAr: "برنامج المراقبة الرسومي للخرائط",
      titleEn: "Graphical Floorplan Monitoring Workstation",
      descAr: "استعراض مخططات الطوابق والمباني تفاعلياً وتحديد موقع الكاشف المفعّل لحظياً مع سجل إجراءات المشغلين في غرفة التحكم.",
      descEn: "Interactive CAD floorplan visualization zooming automatically to active detectors with full operator event logging.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="150" height="392" fill="#1B2020" stroke="#3C4444"/><rect x="26" y="26" width="126" height="30" fill="#E30000"/><text x="89" y="45" font-family="IBM Plex Sans, monospace" font-size="10" font-weight="700" fill="#FFF" text-anchor="middle">ALARM · FLOOR 04</text><rect x="26" y="70" width="126" height="26" fill="#272F2F"/><rect x="26" y="104" width="126" height="26" fill="#272F2F"/><rect x="26" y="138" width="126" height="26" fill="#272F2F"/><rect x="178" y="14" width="428" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="214" y="56" width="356" height="308" stroke="#6B7272" stroke-width="1.5"/><line x1="392" y1="56" x2="392" y2="364" stroke="#6B7272"/><line x1="214" y1="210" x2="570" y2="210" stroke="#6B7272"/><circle cx="300" cy="132" r="7" fill="#1E8A4C"/><circle cx="480" cy="285" r="7" fill="#1E8A4C"/><circle cx="480" cy="132" r="22" fill="rgba(227,0,0,0.22)" stroke="#E30000" stroke-width="1.8"/><circle cx="480" cy="132" r="8" fill="#E30000"/></svg>'
    },
    {
      slotId: "fire-int-02",
      titleAr: "مصفوفة التحكم والربط (HVAC والمصاعد والأبواب)",
      titleEn: "Cause & Effect Building Interlock Matrix",
      descAr: "تنفيذ آلي فوري لسيناريوهات السلامة يشمل إيقاف وحدات التكييف ومراوح الدخان، إنزال المصاعد لطابق الإخلاء، وتحرير أبواب الطوارئ.",
      descEn: "Automated life-safety execution shutting down AHU/HVAC dampers, recalling elevators to ground, and unlocking mag-lock exits.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="220" y="42" width="180" height="58" fill="#E30000"/><text x="310" y="75" font-family="IBM Plex Sans, monospace" font-size="11.5" font-weight="700" fill="#FFF" text-anchor="middle">FACP ALARM TRIGGER</text><g stroke="#E30000" stroke-width="2"><line x1="310" y1="100" x2="310" y2="156"/><line x1="115" y1="156" x2="505" y2="156"/><line x1="115" y1="156" x2="115" y2="206"/><line x1="310" y1="156" x2="310" y2="206"/><line x1="505" y1="156" x2="505" y2="206"/></g><g fill="#232B2B" stroke="#B9BEBE" stroke-width="1.4"><rect x="40" y="206" width="150" height="120"/><rect x="235" y="206" width="150" height="120"/><rect x="430" y="206" width="150" height="120"/></g><g font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle"><text x="115" y="258">HVAC &amp; DAMPERS</text><text x="115" y="280" fill="#22C55E" font-size="9.5">SHUTDOWN ACTIVE</text><text x="310" y="258">ELEVATOR RECALL</text><text x="310" y="280" fill="#22C55E" font-size="9.5">GROUND HOMING</text><text x="505" y="258">ACCESS DOORS</text><text x="505" y="280" fill="#22C55E" font-size="9.5">FAIL-SAFE OPEN</text></g></svg>'
    },
    {
      slotId: "fire-int-03",
      titleAr: "التكامل مع أنظمة الإطفاء ومضخات الحريق",
      titleEn: "Suppression & Fire Pump Supervisory",
      descAr: "مراقبة محابس التدفق (Flow Switches) وحالة مضخات الحريق ولوحات الإطفاء بالغاز النظيف FM-200 / Novec في غرف الخوادم والكهرباء.",
      descEn: "Continuous supervision of sprinkler flow/tamper switches, fire pump controllers, and FM-200 / Novec clean-agent release panels.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><rect x="48" y="64" width="224" height="292" fill="#222929" stroke="#E30000" stroke-width="1.6"/><text x="160" y="102" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">FM-200 / NOVEC PANEL</text><rect x="98" y="142" width="52" height="170" rx="10" fill="#E30000"/><rect x="170" y="142" width="52" height="170" rx="10" fill="#E30000"/><rect x="336" y="64" width="236" height="134" fill="#222929" stroke="#B9BEBE"/><text x="454" y="114" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">SPRINKLER FLOW &amp; TAMPER</text><text x="454" y="142" font-family="IBM Plex Sans, monospace" font-size="10" fill="#22C55E" text-anchor="middle">SUPERVISED · NORMAL</text><rect x="336" y="222" width="236" height="134" fill="#222929" stroke="#B9BEBE"/><text x="454" y="274" font-family="IBM Plex Sans, monospace" font-size="11" font-weight="700" fill="#FFF" text-anchor="middle">FIRE PUMP TELEMETRY</text><text x="454" y="302" font-family="IBM Plex Sans, monospace" font-size="10" fill="#22C55E" text-anchor="middle">PRESSURE READY</text></svg>'
    },
    {
      slotId: "fire-int-04",
      titleAr: "ربط المجمعات متعددة المباني عبر الألياف",
      titleEn: "Multi-Building Fiber-Optic Campus Ring",
      descAr: "ربط شبكي حلقي (Peer-to-Peer) عبر الألياف الضوئية يجمع لوحات الإنذار في الجامعات والمجمعات الصناعية تحت مركز قيادة موحد.",
      descEn: "Fault-tolerant fiber-optic ring networking multiple building FACPs across campuses and industrial cities into one command room.",
      svg: '<svg viewBox="0 0 620 420" fill="none"><rect x="14" y="14" width="592" height="392" fill="#181D1D" stroke="#3C4444"/><ellipse cx="310" cy="210" rx="195" ry="118" stroke="#E30000" stroke-width="2" stroke-dasharray="7 5"/><rect x="242" y="60" width="136" height="54" fill="#E30000"/><text x="310" y="91" font-family="IBM Plex Sans, monospace" font-size="10.5" font-weight="700" fill="#FFF" text-anchor="middle">CENTRAL COMMAND</text><g fill="#232B2B" stroke="#B9BEBE" stroke-width="1.4"><rect x="54" y="183" width="124" height="54"/><rect x="442" y="183" width="124" height="54"/><rect x="248" y="302" width="124" height="54"/></g><g font-family="IBM Plex Sans, monospace" font-size="10" font-weight="700" fill="#FFF" text-anchor="middle"><text x="116" y="214">BUILDING A · FACP</text><text x="504" y="214">BUILDING B · FACP</text><text x="310" y="333">WAREHOUSE · FACP</text></g></svg>'
    }
  ];

  /* 4 Evacuation & Field Accessories Cards (fire-acc-01 .. fire-acc-04 · 800×600 px) */
  const evacuationCatalog = [
    {
      slotId: "fire-acc-01",
      titleAr: "نظام الإخلاء الصوتي وهواتف رجال الإطفاء",
      titleEn: "Voice Evacuation & Firefighter Telephones",
      descAr: "مضخمات وسماعات إخلاء صوتي مقاوم للحرارة مع هواتف طوارئ مخصصة لتواصل فرق الدفاع المدني بين الطوابق.",
      descEn: "Zoned voice evacuation amplifiers, fire-rated speakers, and dedicated firefighter emergency handset jacks.",
      svg: '<svg class="evac-vector" viewBox="0 0 160 110" fill="none"><rect x="26" y="16" width="54" height="78" rx="4" fill="#1E2323" stroke="#3C4444" stroke-width="1.8"/><rect x="34" y="26" width="38" height="16" fill="#E30000"/><path d="M52 54 C46 58, 46 74, 52 78" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="55" r="24" fill="#FFFFFF" stroke="#1E2323" stroke-width="1.8"/><circle cx="114" cy="55" r="9" fill="#E30000"/></svg>'
    },
    {
      slotId: "fire-acc-02",
      titleAr: "وحدات الإدخال والإخراج وعزل القصر",
      titleEn: "I/O Interface & Short-Circuit Isolator Modules",
      descAr: "وحدات معنونة لمراقبة إشارات الأنظمة الخارجية وتفعيل أوامر الفصل الآلي مع عزل أعطال التماس الكهربائي.",
      descEn: "Addressable monitor/control relay modules supervising external systems and isolating wiring short circuits.",
      svg: '<svg class="evac-vector" viewBox="0 0 160 110" fill="none"><rect x="34" y="20" width="92" height="70" rx="4" fill="#FFFFFF" stroke="#1E2323" stroke-width="2"/><rect x="48" y="34" width="64" height="42" fill="#1E2323"/><circle cx="62" cy="48" r="3.5" fill="#1E8A4C"/><circle cx="76" cy="48" r="3.5" fill="#E30000"/><line x1="58" y1="64" x2="102" y2="64" stroke="#B9BEBE" stroke-width="2"/></svg>'
    },
    {
      slotId: "fire-acc-03",
      titleAr: "كواشف الغازات واللهب الصناعية",
      titleEn: "Industrial Gas & Flame Detectors",
      descAr: "كواشف متخصصة لرصد تسرب الغازات القابلة للاشتعال وألسنة اللهب بالأشعة تحت الحمراء وفوق البنفسجية في المواقع الصناعية.",
      descEn: "Heavy-duty UV/IR flame sensors and combustible/toxic gas detectors for plants, kitchens, and boiler rooms.",
      svg: '<svg class="evac-vector" viewBox="0 0 160 110" fill="none"><polygon points="80,18 122,42 122,82 80,98 38,82 38,42" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><circle cx="80" cy="58" r="18" fill="#272F2F" stroke="#E30000" stroke-width="2"/><path d="M80 47 C86 55, 86 64, 80 68 C74 64, 74 55, 80 47 Z" fill="#E30000"/></svg>'
    },
    {
      slotId: "fire-acc-04",
      titleAr: "مزودات الطاقة والبطاريات والكوابل المقاومة للحريق",
      titleEn: "Power Supplies, Batteries & Fire-Rated Cables",
      descAr: "كوابل إنذار معتمدة مقاومة للحريق ومزودات طاقة احتياطية تضمن بقاء المنظومة عاملة أثناء حالات الطوارئ.",
      descEn: "Fire-resistant red signaling cables and supervised NAC power boosters with standby emergency batteries.",
      svg: '<svg class="evac-vector" viewBox="0 0 160 110" fill="none"><rect x="24" y="26" width="66" height="60" fill="#1E2323" stroke="#3C4444" stroke-width="1.8"/><path d="M59 42 L49 56 H59 L53 70" stroke="#E30000" stroke-width="2.2"/><circle cx="118" cy="58" r="22" stroke="#E30000" stroke-width="5" fill="none"/><circle cx="118" cy="58" r="13" stroke="#B00000" stroke-width="3" fill="none"/></svg>'
    }
  ];

  /* Technical Comparison Matrix Rows */
  const comparisonRows = [
    {
      kAr: "نطاق المنشأة الملائم", kEn: "Recommended Facility Scale",
      c1Ar: "المباني الصغيرة والفروع التجارية المحدودة", c1En: "Small buildings & compact retail branches",
      c2Ar: "المباني المتوسطة والكبيرة والأبراج الإدارية", c2En: "Mid-to-large buildings & corporate towers",
      c3Ar: "المباني القائمة أو التراثية وتوسعات المواقع", c3En: "Retrofit sites, heritage buildings & expansions",
      c4Ar: "المجمعات الكبرى، المستشفيات، المولات، والمطارات", c4En: "Campuses, hospitals, malls & high-occupancy hubs"
    },
    {
      kAr: "تحديد موقع الحدث", kEn: "Alarm Location Precision",
      c1Ar: "تحديد على مستوى المنطقة أو الطابق (Zone)", c1ArEn: "Zone / floor-level indication",
      c2Ar: "تحديد دقيق لعنوان ورقم كل كاشف أو غرفة", c2En: "Exact detector address & room text label",
      c3Ar: "تحديد دقيق لكل نقطة لاسلكية أو هجينة", c3En: "Exact wireless/hybrid point identification",
      c4Ar: "تحديد نقطي مع خرائط رسومية مركزية للمجمع", c4En: "Point-level ID across multi-building GIS maps"
    },
    {
      kAr: "سعة التوسع المستقبلي", kEn: "Expansion Flexibility",
      c1Ar: "محدودة بعدد المناطق الثابتة في اللوحة", c1ArEn: "Fixed to panel zone capacity",
      c2Ar: "مرونة عالية بإضافة كواشف وكروت حلقات جديدة", c2En: "High scalability via plug-in loop cards",
      c3Ar: "سريعة الإضافة دون تمديدات إنشائية معقدة", c3En: "Rapid expansion without invasive cabling",
      c4Ar: "توسع شبكي يربط عشرات اللوحات عبر الألياف", c4En: "Peer-to-peer fiber ring up to dozens of panels"
    },
    {
      kAr: "الربط مع أنظمة المبنى", kEn: "Building System Interlocks",
      c1Ar: "مخارج Relay أساسية للتنبيه العام", c1ArEn: "Basic general-alarm relay contacts",
      c2Ar: "مصفوفة تحكم كاملة (HVAC، مصاعد، أبواب، إطفاء)", c2En: "Full cause-and-effect (HVAC, lifts, BMS, FM-200)",
      c3Ar: "تكامل كامل عبر اللوحة المعنونة المضيفة", c3En: "Full matrix integration via host addressable FACP",
      c4Ar: "سيناريوهات إخلاء صوتي مرحلي وتكامل BMS مركزي", c4En: "Phased voice evacuation & enterprise BMS/SCADA"
    },
    {
      kAr: "التمديدات والكوابل", kEn: "Cabling & Topology",
      c1Ar: "خط مستقل لكل منطقة إنذار + خط أجراس", c1ArEn: "Radial zone wiring + separate sounder lines",
      c2Ar: "حلقة معنونة مزدوجة المسار (Class-A Loop) موفرة", c2En: "Redundant 2-wire Class-A loop topology",
      c3Ar: "بوابات لاسلكية معتمدة تقلل أعمال التمديد", c3En: "Mesh RF translators minimizing conduit work",
      c4Ar: "حلقات مقاومة للحريق + شبكة ألياف ضوئية", c4En: "Fire-rated loops + fault-tolerant fiber backbone"
    }
  ];

  /* Complete 18-Slot Registry */
  function getSlotRegistry() {
    const list = [
      { id: "logo-header", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "شعار الهيدر العلوي", nameEn: "Header Logo", dims: "480 × 100 px", fit: "contain", sel: ".header" },
      { id: "logo-footer", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "شعار الفوتر الأبيض", nameEn: "Footer White Logo", dims: "480 × 100 px", fit: "contain", sel: ".footer" },
      { id: "hero-fire", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "صورة واجهة أنظمة الإنذار", nameEn: "Fire Alarm Hero Visual", dims: "1280 × 1120 px", fit: "cover", sel: ".hero" },
      { id: "arch-photo", groupAr: "الشعارات والواجهة والمعمارية", groupEn: "Logos, Hero & Architecture", nameAr: "صورة معمارية المنظومة (01)", nameEn: "System Architecture Diagram (01)", dims: "1920 × 900 px", fit: "cover", sel: "#architecture" }
    ];

    devicesCatalog.forEach(function (d) {
      list.push({ id: d.slotId, groupAr: "اللوحات والكواشف الستة (02)", groupEn: "6 Panels & Detectors (02)", nameAr: d.titleAr, nameEn: d.titleEn, dims: "1000 × 1000 px", fit: "contain", sel: "#devices" });
    });

    integrationModules.forEach(function (m, idx) {
      list.push({ id: m.slotId, groupAr: "شاشات المراقبة والربط الأربع (03)", groupEn: "4 Integration Screens (03)", nameAr: m.titleAr, nameEn: m.titleEn, dims: "1420 × 1000 px", fit: "cover", sel: "#integration", intIdx: idx });
    });

    evacuationCatalog.forEach(function (e) {
      list.push({ id: e.slotId, groupAr: "أنظمة الإخلاء والملحقات (04)", groupEn: "4 Evacuation & Accessories (04)", nameAr: e.titleAr, nameEn: e.titleEn, dims: "800 × 600 px", fit: "contain", sel: "#evacuation" });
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

  function updateBasketCount() {
    const badge = document.getElementById("header-basket-count");
    if (!badge) return;
    badge.textContent = String(projectBasket.length);
    badge.classList.toggle("has-items", projectBasket.length > 0);
  }

  /* Render Sections */
  function renderMarquee() {
    const grp = '<div class="marquee-group">' +
      marqueeWords[currentLang].map(function (w) { return '<span>' + w + '</span><i></i>'; }).join("") +
      '</div>';
    document.getElementById("marquee-track").innerHTML = grp + grp;
  }

  function renderDevicesGrid() {
    const grid = document.getElementById("devices-grid");
    const q = searchQuery.trim().toLowerCase();
    const filtered = devicesCatalog.filter(function (d) {
      const catOk = activeFilter === "all" || d.category === activeFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [d.code, d.titleAr, d.titleEn, d.descAr, d.descEn, d.specsAr.join(" "), d.specsEn.join(" ")].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-results">' +
          '<p style="margin:0 0 12px;font-weight:700;">' + (currentLang === "ar" ? "لا توجد تجهيزات مطابقة للبحث الحالي." : "No devices match your current search.") + '</p>' +
          '<button type="button" class="btn-spec" id="reset-dev-filter">' + (currentLang === "ar" ? "عرض جميع التجهيزات" : "Show All Devices") + '</button>' +
        '</div>';
      document.getElementById("reset-dev-filter").addEventListener("click", function () {
        activeFilter = "all";
        searchQuery = "";
        document.getElementById("device-search-input").value = "";
        document.getElementById("device-search-clear").classList.remove("visible");
        syncFilterTabsUI();
        renderDevicesGrid();
      });
      return;
    }

    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload Image";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";
    const tSpec = currentLang === "ar" ? "المواصفات الفنية" : "Technical Specs";

    grid.innerHTML = filtered.map(function (d) {
      const rec = appState.images[d.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const added = projectBasket.includes(d.slotId);
      const title = currentLang === "ar" ? d.titleAr : d.titleEn;
      const desc = currentLang === "ar" ? d.descAr : d.descEn;
      const cat = currentLang === "ar" ? d.catAr : d.catEn;
      const bullets = currentLang === "ar" ? d.specsAr : d.specsEn;
      const addTxt = added
        ? (currentLang === "ar" ? "✓ مضاف للمشروع" : "✓ Added to Study")
        : (currentLang === "ar" ? "+ أضف لدراسة المشروع" : "+ Add to Project");

      return (
        '<article class="device-card' + (added ? ' bundled' : '') + '">' +
          '<div class="device-canvas' + (has ? ' has-image' : '') + '" data-slot-id="' + d.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';" alt="' + title + '" />' +
            '<div class="device-vector">' + d.svg + '</div>' +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>1000 × 1000 px</span>' +
          '</div>' +
          '<div class="device-body">' +
            '<div class="device-meta-top"><span class="device-cat-pill">' + cat + '</span><span class="device-code">' + d.code + '</span></div>' +
            '<h3 class="device-title">' + title + '</h3>' +
            '<p class="device-desc">' + desc + '</p>' +
            '<ul class="device-specs-mini">' + bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("") + '</ul>' +
            '<div class="device-actions">' +
              '<button type="button" class="btn-spec" data-open-hw="' + d.slotId + '">' + tSpec + '</button>' +
              '<button type="button" class="btn-bundle-item" data-basket-toggle="' + d.slotId + '">' + addTxt + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderIntegrationSection() {
    const m = integrationModules[activeIntIdx] || integrationModules[0];
    document.getElementById("int-title").textContent = currentLang === "ar" ? m.titleAr : m.titleEn;
    document.getElementById("int-desc").textContent = currentLang === "ar" ? m.descAr : m.descEn;
    document.getElementById("int-wireframe-holder").innerHTML = m.svg;
    document.getElementById("int-upload-cue").textContent = currentLang === "ar" ? "+ رفع صورة (" + m.titleAr + ")" : "+ Upload Screen";

    document.querySelectorAll("#int-tablist .product-tab").forEach(function (btn, idx) {
      const sel = idx === activeIntIdx;
      btn.setAttribute("aria-selected", sel ? "true" : "false");
      btn.setAttribute("tabindex", sel ? "0" : "-1");
      btn.classList.toggle("slot-filled", Boolean(appState.images[integrationModules[idx].slotId]));
    });

    document.getElementById("int-tabpanel").setAttribute("aria-labelledby", "itab-" + activeIntIdx);
    document.querySelectorAll("#int-pager i").forEach(function (bar, idx) {
      bar.classList.toggle("active", idx === activeIntIdx);
    });

    const screenSlot = document.getElementById("int-screen-slot");
    screenSlot.setAttribute("data-slot-id", m.slotId);
    syncSlot(screenSlot, document.getElementById("custom-int-img"), appState.images[m.slotId], "cover");
  }

  function renderEvacuationGrid() {
    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";

    document.getElementById("evacuation-grid").innerHTML = evacuationCatalog.map(function (ev) {
      const rec = appState.images[ev.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const added = projectBasket.includes(ev.slotId);
      const title = currentLang === "ar" ? ev.titleAr : ev.titleEn;
      const desc = currentLang === "ar" ? ev.descAr : ev.descEn;
      const btnTxt = added
        ? (currentLang === "ar" ? "✓ مضاف للمشروع" : "✓ Added to Study")
        : (currentLang === "ar" ? "+ أضف لدراسة المشروع" : "+ Add to Project");

      return (
        '<article class="evac-card' + (added ? ' bundled' : '') + '">' +
          '<div class="evac-media' + (has ? ' has-image' : '') + '" data-slot-id="' + ev.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';" alt="' + title + '" />' +
            ev.svg +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>800 × 600 px</span>' +
          '</div>' +
          '<div class="evac-body">' +
            '<h3>' + title + '</h3>' +
            '<p>' + desc + '</p>' +
            '<button type="button" class="evac-bundle-btn" data-basket-toggle="' + ev.slotId + '">' + btnTxt + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderComparisonTable() {
    document.getElementById("comparison-tbody").innerHTML = comparisonRows.map(function (r) {
      const k = currentLang === "ar" ? r.kAr : r.kEn;
      const c1 = currentLang === "ar" ? r.c1Ar : (r.c1En || r.c1ArEn);
      const c2 = currentLang === "ar" ? r.c2Ar : r.c2En;
      const c3 = currentLang === "ar" ? r.c3Ar : r.c3En;
      const c4 = currentLang === "ar" ? r.c4Ar : r.c4En;
      return '<tr><th scope="row">' + k + '</th><td>' + c1 + '</td><td>' + c2 + '</td><td>' + c3 + '</td><td>' + c4 + '</td></tr>';
    }).join("");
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
      '<div class="drawer-dims-row"><span>معمارية منظومة الإنذار (01)</span><code>1920 × 900 px</code></div>' +
      '<div class="drawer-dims-row"><span>اللوحات والكواشف الستة (1:1)</span><code>1000 × 1000 px</code></div>' +
      '<div class="drawer-dims-row"><span>شاشات المراقبة والربط الأربع (03)</span><code>1420 × 1000 px</code></div>' +
      '<div class="drawer-dims-row"><span>أنظمة الإخلاء والملحقات (4:3)</span><code>800 × 600 px</code></div>';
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
        const thumb = rec && rec.dataUrl ? '<img src="' + rec.dataUrl + '" alt="" />' : '<span>' + item.id.slice(0, 7).toUpperCase() + '</span>';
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
    syncSlot(document.querySelector('[data-slot-id="hero-fire"]'), document.getElementById("custom-hero-fire"), appState.images["hero-fire"], "cover");
    syncSlot(document.querySelector('[data-slot-id="arch-photo"]'), document.getElementById("custom-arch-photo"), appState.images["arch-photo"], "cover");
    renderMarquee();
    renderDevicesGrid();
    renderIntegrationSection();
    renderEvacuationGrid();
    renderComparisonTable();
    renderDrawer();
    updateBasketCount();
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
      fit: prev.fit || (def ? def.fit : "contain")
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

  /* Modals: Hardware Detail & Engineering Survey */
  const surveyDialog = document.getElementById("survey-dialog");
  const hwDialog = document.getElementById("hw-spec-dialog");

  function getBasketLabels() {
    const all = devicesCatalog.concat(evacuationCatalog);
    return projectBasket.map(function (id) {
      const found = all.find(function (x) { return x.slotId === id; });
      return found ? (currentLang === "ar" ? found.titleAr : found.titleEn) : "";
    }).filter(Boolean);
  }

  function openSurveyModal(prefillSector) {
    const facInput = document.getElementById("s-facility");
    const itemsInput = document.getElementById("s-items");
    if (prefillSector) {
      facInput.value = prefillSector;
    } else if (!facInput.value) {
      facInput.value = currentLang === "ar" ? "منشأة تجارية / صناعية" : "Commercial / Industrial Facility";
    }
    const names = getBasketLabels();
    itemsInput.value = names.length
      ? names.join(" + ")
      : (currentLang === "ar" ? "منظومة إنذار متكاملة (تُحدد بدراسة المخططات)" : "Complete Fire Alarm System (Sized via drawing review)");
    surveyDialog.showModal();
  }

  function openHwModal(slotId) {
    const dev = devicesCatalog.find(function (x) { return x.slotId === slotId; });
    if (!dev) return;
    currentModalHw = dev;
    const title = currentLang === "ar" ? dev.titleAr : dev.titleEn;
    document.getElementById("hw-modal-title").textContent = (currentLang === "ar" ? "المواصفات الفنية — " : "Technical Specs — ") + dev.code;
    document.getElementById("hw-modal-cat").textContent = currentLang === "ar" ? dev.catAr : dev.catEn;
    document.getElementById("hw-modal-name").textContent = title;
    document.getElementById("hw-modal-desc").textContent = currentLang === "ar" ? dev.descAr : dev.descEn;

    const preview = document.getElementById("hw-modal-preview");
    const rec = appState.images[dev.slotId];
    preview.innerHTML = rec && rec.dataUrl
      ? '<img src="' + rec.dataUrl + '" alt="" />'
      : '<div style="width:115px;height:115px;">' + dev.svg + '</div>';

    const rows = currentLang === "ar" ? dev.detailsAr : dev.detailsEn;
    document.getElementById("hw-modal-grid").innerHTML = rows.map(function (r) {
      return '<div class="spec-detail-box"><small>' + r.k + '</small><strong>' + r.v + '</strong></div>';
    }).join("");
    hwDialog.showModal();
  }

  /* Filter Tabs & Search */
  function syncFilterTabsUI() {
    document.querySelectorAll("#device-filter-tablist .filter-tab").forEach(function (b) {
      const active = b.getAttribute("data-filter") === activeFilter;
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
  }

  const filterTablist = document.getElementById("device-filter-tablist");
  filterTablist.addEventListener("click", function (e) {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    activeFilter = tab.getAttribute("data-filter") || "all";
    syncFilterTabsUI();
    renderDevicesGrid();
  });

  const searchInp = document.getElementById("device-search-input");
  const searchClr = document.getElementById("device-search-clear");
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

  /* Integration Tabs Roving Tabindex */
  const intTablist = document.getElementById("int-tablist");
  intTablist.addEventListener("click", function (e) {
    const tab = e.target.closest(".product-tab");
    if (!tab) return;
    activeIntIdx = Number(tab.getAttribute("data-iindex")) || 0;
    renderIntegrationSection();
  });

  intTablist.addEventListener("keydown", function (e) {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "Home") activeIntIdx = 0;
    else if (e.key === "End") activeIntIdx = integrationModules.length - 1;
    else if (e.key === "ArrowDown") activeIntIdx = (activeIntIdx + 1) % integrationModules.length;
    else activeIntIdx = (activeIntIdx - 1 + integrationModules.length) % integrationModules.length;
    renderIntegrationSection();
    document.getElementById("itab-" + activeIntIdx).focus();
  });

  /* Delegated Clicks */
  document.addEventListener("click", async function (e) {
    const hwBtn = e.target.closest("[data-open-hw]");
    if (hwBtn) { openHwModal(hwBtn.getAttribute("data-open-hw")); return; }

    const bskBtn = e.target.closest("[data-basket-toggle]");
    if (bskBtn) {
      const id = bskBtn.getAttribute("data-basket-toggle");
      const exists = projectBasket.includes(id);
      projectBasket = exists ? projectBasket.filter(function (x) { return x !== id; }) : projectBasket.concat(id);
      renderDevicesGrid();
      renderEvacuationGrid();
      updateBasketCount();
      showToast(
        exists ? "تمت الإزالة من القائمة" : "تمت الإضافة لدراسة المشروع",
        exists ? "تم تحديث قائمة تجهيزات المشروع." : "مشمولة في نموذج طلب المعاينة الهندسية.",
        exists ? "Removed from Study" : "Added to Project Study",
        exists ? "Updated project equipment list." : "Included in your engineering survey request."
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
      if (id.startsWith("fire-dev-") && (activeFilter !== "all" || searchQuery)) {
        activeFilter = "all";
        searchQuery = "";
        searchInp.value = "";
        syncFilterTabsUI();
        renderDevicesGrid();
      }
      if (def && typeof def.intIdx === "number") {
        activeIntIdx = def.intIdx;
        renderIntegrationSection();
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
      } else if (act === "reset" && appState.images[slotId]) {
        delete appState.images[slotId];
        await saveState();
        renderAll();
        showToast("تم الحذف", "تمت استعادة المخطط الهندسي الافتراضي.", "Removed", "Restored default schematic.");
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

  /* Studio Bar Controls & Clean Standalone Export */
  function setEditMode(on) {
    isEditMode = on;
    document.body.classList.toggle("edit-mode", on);
    document.body.classList.toggle("preview-mode", !on);
    document.getElementById("btn-mode-edit").classList.toggle("active", on);
    document.getElementById("btn-mode-preview").classList.toggle("active", !on);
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
    showToast("تمت إعادة الضبط", "عادت جميع المواضع للمخططات الافتراضية.", "Reset Complete", "Restored default schematics.");
  });

  document.getElementById("btn-export-html").addEventListener("click", function () { AAG.publish(); });

  /* Bilingual AR / EN Switcher */
  document.getElementById("language-toggle").addEventListener("click", function () {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = currentLang === "ar"
      ? "AAG | أنظمة الإنذار من الحريق — مجموعة عبدالرحمن الشريف التجارية"
      : "AAG | Fire Alarm & Life Safety Systems — Abdulrahman Al-Shareef Group";

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      el.textContent = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
    });

    document.querySelectorAll("[data-html-ar]").forEach(function (el) {
      el.innerHTML = el.getAttribute(currentLang === "ar" ? "data-html-ar" : "data-html-en");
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

  ["header-basket-btn", "header-survey-btn", "hero-survey-btn", "cta-survey-btn", "footer-survey-btn", "int-quote-btn"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { openSurveyModal(); });
  });

  document.getElementById("close-survey-dialog").addEventListener("click", function () { surveyDialog.close(); });
  document.getElementById("cancel-survey-btn").addEventListener("click", function () { surveyDialog.close(); });
  document.getElementById("close-hw-dialog").addEventListener("click", function () { hwDialog.close(); });
  document.getElementById("cancel-hw-btn").addEventListener("click", function () { hwDialog.close(); });

  document.getElementById("hw-modal-survey-btn").addEventListener("click", function () {
    hwDialog.close();
    if (currentModalHw && !projectBasket.includes(currentModalHw.slotId)) {
      projectBasket.push(currentModalHw.slotId);
      renderDevicesGrid();
      updateBasketCount();
    }
    openSurveyModal();
  });

  document.getElementById("survey-form").addEventListener("submit", function (e) {
    e.preventDefault();
    surveyDialog.close();
    e.target.reset();
    showToast(
      "تم استلام طلب المعاينة",
      "سيتواصل معكم مهندسو أنظمة الإنذار والسلامة في مجموعة عبدالرحمن الشريف التجارية قريباً.",
      "Survey Request Received",
      "Our Fire & Life Safety engineering team at AAG will contact you shortly."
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

  /* Initialize */
  (async function init() {
    await loadState();
    if (document.body.classList.contains("clean-exported")) setEditMode(false);
    renderAll();
  })();
})();
