(function () {
  "use strict";

  const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const PAGE = "talk-ptt-tp-x1-pro";

  let currentLang = "ar";
  let isEditMode = AAG.editor;
  let activeAngleIdx = 0;
  let activeSpecIdx = 0;
  let selectedQty = "25";
  let bundledAcc = [];
  let pendingSlotId = null;
  let appState = { images: {}, texts: {} };

  const galleryAngles = [
    {
      slotId: "gallery-01", labelAr: "الواجهة الأمامية", labelEn: "Front View",
      svg: '<svg viewBox="0 0 300 300" fill="none"><rect x="110" y="18" width="16" height="58" rx="4" fill="#1E2323"/><rect x="140" y="64" width="13" height="12" fill="#E30000"/><rect x="166" y="54" width="20" height="22" fill="#3C4444"/><rect x="88" y="114" width="9" height="54" rx="2" fill="#E30000"/><rect x="97" y="76" width="106" height="196" rx="13" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="110" y="94" width="80" height="98" rx="4" fill="#272F2F" stroke="#6B7272"/><rect x="116" y="101" width="68" height="15" fill="#E30000"/><text x="150" y="112" font-family="IBM Plex Sans, monospace" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">TALK PTT · 5G</text><g stroke="#E4E7E7" stroke-width="2.3"><line x1="130" y1="148" x2="130" y2="134"/><line x1="140" y1="156" x2="140" y2="128"/><line x1="150" y1="160" x2="150" y2="124" stroke="#E30000"/><line x1="160" y1="152" x2="160" y2="132" stroke="#E30000"/><line x1="170" y1="146" x2="170" y2="136"/></g><g stroke="#B9BEBE" stroke-width="2.3" stroke-linecap="round"><line x1="120" y1="214" x2="180" y2="214"/><line x1="116" y1="227" x2="184" y2="227"/><line x1="116" y1="240" x2="184" y2="240"/><line x1="120" y1="253" x2="180" y2="253"/></g></svg>'
    },
    {
      slotId: "gallery-02", labelAr: "الجانب وزر PTT", labelEn: "Side & PTT Key",
      svg: '<svg viewBox="0 0 300 300" fill="none"><rect x="142" y="18" width="15" height="58" rx="4" fill="#1E2323"/><rect x="128" y="76" width="46" height="196" rx="10" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="118" y="112" width="10" height="68" rx="3" fill="#E30000"/><rect x="122" y="194" width="6" height="20" rx="2" fill="#6B7272"/><rect x="122" y="220" width="6" height="20" rx="2" fill="#6B7272"/><line x1="66" y1="146" x2="114" y2="146" stroke="#E30000" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="24" y="130" width="64" height="32" fill="#FFF" stroke="#3C4444"/><text x="56" y="150" font-family="IBM Plex Sans, monospace" font-size="9.5" font-weight="700" fill="#1E2323" text-anchor="middle">PTT KEY</text></svg>'
    },
    {
      slotId: "gallery-03", labelAr: "الخلفية والبطارية", labelEn: "Rear & Battery",
      svg: '<svg viewBox="0 0 300 300" fill="none"><rect x="174" y="18" width="16" height="58" rx="4" fill="#1E2323"/><rect x="97" y="76" width="106" height="196" rx="13" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><circle cx="150" cy="106" r="12" fill="#272F2F" stroke="#E30000" stroke-width="1.6"/><circle cx="150" cy="106" r="4.5" fill="#E30000"/><rect x="112" y="134" width="76" height="120" rx="6" fill="#262E2E" stroke="#6B7272"/><text x="150" y="194" font-family="IBM Plex Sans, monospace" font-size="9" font-weight="700" fill="#E4E7E7" text-anchor="middle">IP68 BATTERY</text></svg>'
    },
    {
      slotId: "gallery-04", labelAr: "في بيئة العمل", labelEn: "In Field Use",
      svg: '<svg viewBox="0 0 300 300" fill="none"><circle cx="150" cy="154" r="110" stroke="#B9BEBE" stroke-dasharray="5 5"/><circle cx="150" cy="154" r="76" stroke="#E30000" stroke-dasharray="3 4"/><rect x="120" y="92" width="60" height="118" rx="8" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="130" y="106" width="40" height="48" fill="#272F2F" stroke="#E30000"/><rect x="34" y="50" width="62" height="34" fill="#FFF" stroke="#3C4444"/><text x="65" y="71" font-family="IBM Plex Sans, monospace" font-size="9" font-weight="700" fill="#1E2323" text-anchor="middle">4G / 5G</text><rect x="204" y="50" width="62" height="34" fill="#FFF" stroke="#3C4444"/><text x="235" y="71" font-family="IBM Plex Sans, monospace" font-size="9" font-weight="700" fill="#1E2323" text-anchor="middle">WI-FI</text></svg>'
    }
  ];

  const specsTabs = [
    [
      { id: "0-0", kAr: "الشبكات الخلوية", kEn: "Cellular Networks", vAr: "5G NR / 4G LTE FDD & TDD / 3G WCDMA", vEn: "5G NR / 4G LTE FDD & TDD / 3G WCDMA" },
      { id: "0-1", kAr: "الشبكات اللاسلكية", kEn: "Wi-Fi Connectivity", vAr: "Wi-Fi ثنائي النطاق 2.4GHz / 5GHz مع انتقال سلس للمكالمات", vEn: "Dual-Band Wi-Fi 2.4GHz / 5GHz with seamless call handover" },
      { id: "0-2", kAr: "شرائح الاتصال", kEn: "SIM Slots", vAr: "شريحتا اتصال Nano-SIM للتبديل التلقائي بين المشغلين", vEn: "Dual Nano-SIM slots for automatic carrier failover" },
      { id: "0-3", kAr: "البلوتوث و NFC", kEn: "Bluetooth & NFC", vAr: "Bluetooth 5.2 للملحقات اللاسلكية + قارئ NFC لنقاط التفتيش", vEn: "Bluetooth 5.2 + integrated NFC checkpoint reader" }
    ],
    [
      { id: "1-0", kAr: "معيار الحماية الصناعية", kEn: "Ingress Protection", vAr: "IP68 مقاومة كاملة للغبار والغمر في الماء حتى 1.5 متر", vEn: "IP68 certified dustproof & 1.5m water immersion" },
      { id: "1-1", kAr: "مقاومة السقوط", kEn: "Drop Resistance", vAr: "هيكل مقوّى يتحمل السقوط المتكرر من ارتفاع 1.5 متر", vEn: "Reinforced housing rated for 1.5m drops" },
      { id: "1-2", kAr: "البطارية", kEn: "Battery Pack", vAr: "بطارية عالية السعة قابلة للاستبدال للمناوبات الطويلة", vEn: "High-capacity removable battery for multi-shift duty" },
      { id: "1-3", kAr: "طرق الشحن", kEn: "Charging", vAr: "شحن سريع USB-C + نقاط تلامس للقواعد المكتبية المتعددة", vEn: "Fast USB-C charging + desktop multi-bay dock contacts" }
    ],
    [
      { id: "2-0", kAr: "مكبر الصوت", kEn: "Speaker Output", vAr: "سماعة أمامية بقدرة 3 واط لصوت جهوري في البيئات الصاخبة", vEn: "3W front chamber speaker for high-noise clarity" },
      { id: "2-1", kAr: "عزل الضوضاء", kEn: "Noise Cancellation", vAr: "ميكروفون مزدوج مع عزل رقمي للضوضاء الصناعية والرياح", vEn: "Dual-mic array with digital industrial noise suppression" },
      { id: "2-2", kAr: "مفتاح التحدث PTT", kEn: "PTT Key", vAr: "زر جانبي تكتيكي كبير الحجم مهيأ لقفازات العمل", vEn: "Oversized tactile side PTT key operable with gloves" },
      { id: "2-3", kAr: "زر الطوارئ", kEn: "Emergency SOS", vAr: "زر SOS علوي مخصص لإرسال موقع الاستغاثة لغرفة العمليات", vEn: "Dedicated top SOS button transmitting live coordinates" }
    ],
    [
      { id: "3-0", kAr: "الشاشة", kEn: "Display", vAr: "شاشة لمس صناعية عالية السطوع مقروءة تحت أشعة الشمس", vEn: "Sunlight-readable industrial touch screen" },
      { id: "3-1", kAr: "تحديد المواقع", kEn: "GNSS Positioning", vAr: "GPS / GLONASS / Galileo / BeiDou عالي الدقة", vEn: "Multi-constellation GPS / GLONASS / Galileo / BeiDou" },
      { id: "3-2", kAr: "الكاميرات", kEn: "Cameras", vAr: "كاميرا خلفية عالية الدقة مع فلاش LED + كاميرا أمامية", vEn: "HD rear autofocus camera with LED flash + front camera" },
      { id: "3-3", kAr: "الأمان والإدارة", kEn: "Security & MDM", vAr: "تشفير القنوات الصوتية وبرمجة القنوات عن بُعد (OTA)", vEn: "Voice channel encryption & over-the-air provisioning" }
    ]
  ];

  const accessoriesList = [
    {
      slotId: "acc-01", titleAr: "ميكروفون الكتف الميداني", titleEn: "Remote Speaker Microphone",
      descAr: "تحدث واستماع فوري بصوت جهوري دون إخراج الجهاز من الحزام بمعيار IP67.",
      descEn: "High-output IP67 lapel speaker mic with 360° clip and earpiece port.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><rect x="52" y="16" width="56" height="58" rx="6" fill="#1E2323" stroke="#3C4444" stroke-width="1.6"/><rect x="46" y="30" width="6" height="22" fill="#E30000"/><line x1="64" y1="36" x2="96" y2="36" stroke="#B9BEBE" stroke-width="2"/><line x1="64" y1="46" x2="96" y2="46" stroke="#B9BEBE" stroke-width="2"/><path d="M80 74 C80 92, 108 82, 108 98" stroke="#3C4444" stroke-width="3"/></svg>'
    },
    {
      slotId: "acc-02", titleAr: "قاعدة الشحن المتعددة", titleEn: "6-Bay Multi-Unit Charger",
      descAr: "شحن متزامن ومنظم لستة أجهزة أو بطاريات احتياطية في غرف تسليم المناوبات.",
      descEn: "Simultaneous organized charging for 6 terminals or spare batteries.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><rect x="16" y="68" width="128" height="22" fill="#1E2323" stroke="#3C4444"/><rect x="26" y="32" width="26" height="36" fill="#FFF" stroke="#3C4444"/><rect x="67" y="32" width="26" height="36" fill="#FFF" stroke="#3C4444"/><rect x="108" y="32" width="26" height="36" fill="#FFF" stroke="#3C4444"/><circle cx="39" cy="79" r="3" fill="#E30000"/><circle cx="80" cy="79" r="3" fill="#1E8A4C"/><circle cx="121" cy="79" r="3" fill="#1E8A4C"/></svg>'
    },
    {
      slotId: "acc-03", titleAr: "سماعة الأمن والحراسات", titleEn: "Acoustic Security Earpiece",
      descAr: "سماعة خفية مريحة بأنبوب شفاف وزر PTT مدمج للاتصالات الهادئة.",
      descEn: "Discreet acoustic tube earpiece with inline PTT button for security patrols.",
      svg: '<svg class="acc-vector" viewBox="0 0 160 110" fill="none"><path d="M52 68 V46 C52 28, 108 28, 108 46 V68" stroke="#1E2323" stroke-width="2.4"/><rect x="44" y="60" width="14" height="24" rx="4" fill="#1E2323"/><rect x="102" y="60" width="14" height="24" rx="4" fill="#1E2323"/><circle cx="80" cy="86" r="7" fill="#E30000"/></svg>'
    }
  ];

  const relatedList = [
    {
      slotId: "rel-01", tagAr: "الأجهزة اليدوية", tagEn: "Handheld Series",
      titleAr: "جهاز Talk PTT اليدوي المدمج", titleEn: "Talk PTT Compact Handheld",
      descAr: "خفيف الوزن بدون شاشة لمس للمهام اليومية السريعة وفرق الحراسات.",
      descEn: "Streamlined compact radio built for rapid daily voice coordination.",
      svg: '<svg class="related-vector" viewBox="0 0 180 180" fill="none"><rect x="64" y="18" width="12" height="38" rx="3" fill="#1E2323"/><rect x="52" y="72" width="6" height="34" fill="#E30000"/><rect x="58" y="56" width="64" height="104" rx="8" fill="#1E2323" stroke="#3C4444" stroke-width="1.6"/><rect x="68" y="68" width="44" height="22" fill="#2A3232" stroke="#6B7272"/></svg>'
    },
    {
      slotId: "rel-02", tagAr: "وحدات المركبات", tagEn: "Fleet & Vehicle",
      titleAr: "وحدة Talk PTT للمركبات", titleEn: "Talk PTT Vehicle Mobile Unit",
      descAr: "جهاز ثابت للشاحنات والدوريات بتغذية مباشرة وهوائي خارجي وميكروفون كف.",
      descEn: "Dash-mounted mobile console for trucks and patrol fleets.",
      svg: '<svg class="related-vector" viewBox="0 0 180 180" fill="none"><rect x="24" y="54" width="114" height="62" rx="5" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><rect x="34" y="64" width="58" height="36" fill="#262E2E" stroke="#E30000"/><circle cx="114" cy="82" r="11" fill="#3C4444" stroke="#B9BEBE"/><rect x="112" y="122" width="24" height="34" rx="5" fill="#1E2323" stroke="#3C4444"/></svg>'
    },
    {
      slotId: "rel-03", tagAr: "المحطات المكتبية", tagEn: "Control Desk",
      titleAr: "محطة Talk PTT المكتبية", titleEn: "Talk PTT Desktop Station",
      descAr: "وحدة مكتبية ثابتة لغرف الأمن ومشرفي المواقع للتواصل المستمر 24/7.",
      descEn: "Fixed desktop dispatch unit with gooseneck mic for 24/7 supervision.",
      svg: '<svg class="related-vector" viewBox="0 0 180 180" fill="none"><rect x="28" y="84" width="124" height="54" rx="5" fill="#1E2323" stroke="#3C4444" stroke-width="2"/><path d="M62 84 V40 C62 32, 74 28, 86 28" stroke="#3C4444" stroke-width="3.2"/><ellipse cx="90" cy="28" rx="8" ry="5" fill="#E30000"/><rect x="104" y="94" width="36" height="14" fill="#E30000"/></svg>'
    }
  ];

  const marqueeWords = {
    ar: ["نداء فوري بضغطة زر", "تغطية 4G LTE و 5G و Wi-Fi", "حماية صناعية IP68", "تتبع GPS لحظي", "تشفير القنوات الصوتية", "زر طوارئ SOS"],
    en: ["INSTANT ONE-TOUCH PTT", "4G LTE / 5G / WI-FI COVERAGE", "IP68 INDUSTRIAL PROTECTION", "LIVE GPS TELEMETRY", "ENCRYPTED VOICE CHANNELS", "DEDICATED SOS KEY"]
  };

  /* Persistence (shared store, see site.js) */
  async function loadState() { appState = await AAG.load(PAGE); }

  async function saveState() { await AAG.save(PAGE, appState); }

  function getSlotRegistry() {
    const list = [
      { id: "logo-header", groupAr: "الشعارات", groupEn: "Brand Logos", nameAr: "شعار الهيدر العلوي", nameEn: "Header Logo", dims: "480 × 100 px", fit: "contain", sel: ".header" },
      { id: "logo-footer", groupAr: "الشعارات", groupEn: "Brand Logos", nameAr: "شعار الفوتر الأبيض", nameEn: "Footer White Logo", dims: "480 × 100 px", fit: "contain", sel: ".footer" }
    ];
    galleryAngles.forEach(function (g, i) {
      list.push({ id: g.slotId, groupAr: "زوايا المنتج (4 زوايا)", groupEn: "Product Studio (4 Angles)", nameAr: g.labelAr, nameEn: g.labelEn, dims: "1200 × 1200 px", fit: "contain", sel: "#overview", angleIdx: i });
    });
    list.push(
      { id: "feature-photo", groupAr: "المزايا وغرفة العمليات", groupEn: "Engineering & Dispatch", nameAr: "صورة المزايا الهندسية (01)", nameEn: "Engineering Banner (01)", dims: "1600 × 900 px", fit: "cover", sel: "#features" },
      { id: "dispatch-photo", groupAr: "المزايا وغرفة العمليات", groupEn: "Engineering & Dispatch", nameAr: "شاشة غرفة العمليات (03)", nameEn: "Control Room Screen (03)", dims: "1600 × 1000 px", fit: "cover", sel: "#dispatch" }
    );
    accessoriesList.forEach(function (a) {
      list.push({ id: a.slotId, groupAr: "الملحقات المتوافقة (04)", groupEn: "Accessories (04)", nameAr: a.titleAr, nameEn: a.titleEn, dims: "800 × 600 px", fit: "contain", sel: "#accessories" });
    });
    relatedList.forEach(function (r) {
      list.push({ id: r.slotId, groupAr: "أجهزة السلسلة (05)", groupEn: "Related Devices (05)", nameAr: r.titleAr, nameEn: r.titleEn, dims: "1000 × 1000 px", fit: "contain", sel: "#related" });
    });
    return list;
  }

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

  function renderMarquee() {
    const grp = '<div class="marquee-group">' + marqueeWords[currentLang].map(function (w) { return '<span>' + w + '</span><i></i>'; }).join("") + '</div>';
    document.getElementById("marquee-track").innerHTML = grp + grp;
  }

  function renderGallery() {
    const g = galleryAngles[activeAngleIdx] || galleryAngles[0];
    const stage = document.getElementById("gallery-main-stage");
    stage.setAttribute("data-slot-id", g.slotId);
    document.getElementById("gallery-schematic-holder").innerHTML = g.svg;
    document.getElementById("gallery-caption-title").textContent = currentLang === "ar" ? g.labelAr : g.labelEn;
    document.getElementById("gallery-upload-cue").textContent = currentLang === "ar" ? "+ رفع (" + g.labelAr + ")" : "+ Upload (" + g.labelEn + ")";
    syncSlot(stage, document.getElementById("custom-gallery-img"), appState.images[g.slotId], "contain");

    document.getElementById("gallery-thumbs").innerHTML = galleryAngles.map(function (item, idx) {
      const rec = appState.images[item.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const lbl = currentLang === "ar" ? item.labelAr : item.labelEn;
      return (
        '<button type="button" class="gallery-thumb-btn' + (has ? ' slot-filled' : '') + '" role="tab" aria-selected="' + (idx === activeAngleIdx ? 'true' : 'false') + '" data-angle="' + idx + '">' +
          '<span class="thumb-filled-dot"></span>' +
          '<div class="thumb-preview-box">' + (has ? '<img src="' + rec.dataUrl + '" alt="" />' : item.svg) + '</div>' +
          '<span class="thumb-label">' + lbl + '</span>' +
        '</button>'
      );
    }).join("");
  }

  function renderSpecs() {
    const rows = specsTabs[activeSpecIdx] || specsTabs[0];
    document.getElementById("spec-kv-tbody").innerHTML = rows.map(function (r) {
      const k = currentLang === "ar" ? r.kAr : r.kEn;
      const sk = currentLang + "_spec_" + r.id;
      const val = appState.texts[sk] !== undefined ? appState.texts[sk] : (currentLang === "ar" ? r.vAr : r.vEn);
      return '<tr><th scope="row">' + k + '</th><td data-editable-key="spec_' + r.id + '"' + (isEditMode ? ' contenteditable="true" spellcheck="false"' : '') + '>' + val + '</td></tr>';
    }).join("");

    document.querySelectorAll(".spec-tab-btn").forEach(function (b, idx) {
      b.setAttribute("aria-selected", idx === activeSpecIdx ? "true" : "false");
    });
  }

  function renderAccessories() {
    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";

    document.getElementById("accessories-grid").innerHTML = accessoriesList.map(function (a) {
      const rec = appState.images[a.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const added = bundledAcc.includes(a.slotId);
      const title = currentLang === "ar" ? a.titleAr : a.titleEn;
      const btnTxt = added
        ? (currentLang === "ar" ? "✓ مضاف لطلب التسعير" : "✓ Added to Quote")
        : (currentLang === "ar" ? "+ أضف لطلب التسعير" : "+ Add to Quote");

      return (
        '<article class="acc-card' + (added ? ' bundled' : '') + '">' +
          '<div class="acc-media-slot' + (has ? ' has-image' : '') + '" data-slot-id="' + a.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';" alt="' + title + '" />' +
            a.svg +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>800 × 600 px</span>' +
          '</div>' +
          '<div class="acc-card-body">' +
            '<h3>' + title + '</h3>' +
            '<p>' + (currentLang === "ar" ? a.descAr : a.descEn) + '</p>' +
            '<button type="button" class="acc-bundle-btn" data-bundle="' + a.slotId + '">' + btnTxt + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderRelated() {
    const tUp = currentLang === "ar" ? "+ رفع صورة" : "+ Upload";
    const tRep = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "احتواء / ملء" : "Fit";
    const tRem = currentLang === "ar" ? "حذف" : "Remove";
    const tQ = currentLang === "ar" ? "اطلب عرض سعر لهذا الطراز" : "Request Quote for Model";

    document.getElementById("related-grid").innerHTML = relatedList.map(function (r) {
      const rec = appState.images[r.slotId];
      const has = Boolean(rec && rec.dataUrl);
      const title = currentLang === "ar" ? r.titleAr : r.titleEn;
      return (
        '<article class="related-card">' +
          '<div class="related-media-slot' + (has ? ' has-image' : '') + '" data-slot-id="' + r.slotId + '" tabindex="0">' +
            '<span class="slot-upload-cue" data-editor-ui>' + tUp + '</span>' +
            '<img class="slot-custom-img' + (has ? ' is-loaded' : '') + '" src="' + (has ? rec.dataUrl : EMPTY_GIF) + '" style="object-fit:' + ((rec && rec.fit) || 'contain') + ';" alt="' + title + '" />' +
            r.svg +
            '<div class="slot-toolbar" data-editor-ui>' +
              '<button type="button" class="slot-btn" data-action="upload">' + tRep + '</button>' +
              '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
              '<button type="button" class="slot-btn" data-action="reset">' + tRem + '</button>' +
            '</div>' +
            '<span class="slot-size-pill" data-editor-ui>1000 × 1000 px</span>' +
          '</div>' +
          '<div class="related-body">' +
            '<span class="related-cat-tag">' + (currentLang === "ar" ? r.tagAr : r.tagEn) + '</span>' +
            '<h3>' + title + '</h3>' +
            '<p>' + (currentLang === "ar" ? r.descAr : r.descEn) + '</p>' +
            '<button type="button" class="related-quote-btn" data-rel-quote="' + title + '"><span>' + tQ + '</span><span>↗</span></button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function syncStaticEditable() {
    document.querySelectorAll("[data-editable-key]").forEach(function (el) {
      const k = el.getAttribute("data-editable-key");
      if (k.startsWith("spec_")) return;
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
      '<strong>' + (currentLang === "ar" ? "دليل مقاسات تصميم الصور:" : "Exact Image Dimensions:") + '</strong>' +
      '<div class="drawer-dims-row"><span>Logos (PNG/SVG)</span><code>480 × 100 px</code></div>' +
      '<div class="drawer-dims-row"><span>4 Studio Angles (1:1)</span><code>1200 × 1200 px</code></div>' +
      '<div class="drawer-dims-row"><span>Engineering Banner (16:9)</span><code>1600 × 900 px</code></div>' +
      '<div class="drawer-dims-row"><span>Dispatch Console (16:10)</span><code>1600 × 1000 px</code></div>' +
      '<div class="drawer-dims-row"><span>Accessories (4:3)</span><code>800 × 600 px</code></div>' +
      '<div class="drawer-dims-row"><span>Related Devices (1:1)</span><code>1000 × 1000 px</code></div>';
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
    syncSlot(document.querySelector('[data-slot-id="feature-photo"]'), document.getElementById("custom-feature-photo"), appState.images["feature-photo"], "cover");
    syncSlot(document.querySelector('[data-slot-id="dispatch-photo"]'), document.getElementById("custom-dispatch-photo"), appState.images["dispatch-photo"], "cover");
    syncStaticEditable();
    renderMarquee();
    renderGallery();
    renderSpecs();
    renderAccessories();
    renderRelated();
    renderDrawer();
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
    appState.images[slotId] = { dataUrl: dataUrl, fit: prev.fit || (def ? def.fit : "contain") };
    await saveState();
    renderAll();
    showToast("تم وضع الصورة", "تم حفظ الصورة تلقائياً.", "Image Saved", "Image placed and auto-saved.");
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

  /* Quote Modal */
  const quoteDialog = document.getElementById("quote-dialog");
  function openQuote(customModel) {
    const pkgBtn = document.querySelector('.package-option[aria-pressed="true"]');
    const pkg = pkgBtn ? pkgBtn.getAttribute(currentLang === "ar" ? "data-pkg-ar" : "data-pkg-en") : "";
    const modelTxt = customModel || document.querySelector('[data-editable-key="model-code"]').textContent.trim();
    const accTxt = bundledAcc.map(function (id) {
      const f = accessoriesList.find(function (a) { return a.slotId === id; });
      return f ? (currentLang === "ar" ? f.titleAr : f.titleEn) : "";
    }).filter(Boolean);

    let cfg = modelTxt + (customModel ? "" : (" — " + pkg));
    if (!customModel && accTxt.length) cfg += (currentLang === "ar" ? " + ملحقات: " : " + Add-ons: ") + accTxt.join("، ");
    const qtyStr = currentLang === "ar" ? (selectedQty + " جهاز") : (selectedQty + " Units");

    document.getElementById("q-qty-input").value = qtyStr;
    document.getElementById("q-config").value = cfg;
    document.getElementById("quote-summary-banner").innerHTML = "<strong>" + cfg + "</strong> (" + qtyStr + ")";
    quoteDialog.showModal();
  }

  /* Delegated Clicks */
  document.addEventListener("click", async function (e) {
    const angleBtn = e.target.closest("[data-angle]");
    if (angleBtn) {
      activeAngleIdx = Number(angleBtn.getAttribute("data-angle")) || 0;
      renderGallery();
      return;
    }

    const specTab = e.target.closest("[data-sindex]");
    if (specTab) {
      activeSpecIdx = Number(specTab.getAttribute("data-sindex")) || 0;
      renderSpecs();
      return;
    }

    const pkgBtn = e.target.closest(".package-option");
    if (pkgBtn) {
      document.querySelectorAll(".package-option").forEach(function (b) { b.setAttribute("aria-pressed", b === pkgBtn ? "true" : "false"); });
      return;
    }

    const qtyBtn = e.target.closest(".qty-pill");
    if (qtyBtn) {
      selectedQty = qtyBtn.getAttribute("data-qty") || "25";
      document.querySelectorAll(".qty-pill").forEach(function (b) { b.setAttribute("aria-pressed", b === qtyBtn ? "true" : "false"); });
      return;
    }

    const bundleBtn = e.target.closest("[data-bundle]");
    if (bundleBtn) {
      const id = bundleBtn.getAttribute("data-bundle");
      bundledAcc = bundledAcc.includes(id) ? bundledAcc.filter(function (x) { return x !== id; }) : bundledAcc.concat(id);
      renderAccessories();
      return;
    }

    const relQ = e.target.closest("[data-rel-quote]");
    if (relQ) {
      openQuote(relQ.getAttribute("data-rel-quote"));
      return;
    }

    const dUp = e.target.closest("[data-d-up]");
    if (dUp) {
      openPicker(dUp.getAttribute("data-d-up"));
      return;
    }

    const dGo = e.target.closest("[data-d-go]");
    if (dGo) {
      const id = dGo.getAttribute("data-d-go");
      closeDrawer();
      const def = getSlotRegistry().find(function (x) { return x.id === id; });
      if (def && typeof def.angleIdx === "number") {
        activeAngleIdx = def.angleIdx;
        renderGallery();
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

  /* Studio Controls */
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
    showToast("تمت إعادة الضبط", "عادت الصفحة للوضع الافتراضي.", "Reset Complete", "Restored to default.");
  });

  document.getElementById("btn-export-html").addEventListener("click", function () { AAG.publish(); });

  /* Language Switcher */
  document.getElementById("language-toggle").addEventListener("click", function () {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.querySelectorAll("[data-ar]").forEach(function (el) {
      if (!el.hasAttribute("data-editable-key")) {
        el.textContent = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
      }
    });
    document.getElementById("language-toggle").textContent = currentLang === "ar" ? "EN" : "عربي";
    renderAll();
  });

  /* Mobile Menu & Dialogs */
  const menuBtn = document.getElementById("menu-toggle");
  const navList = document.getElementById("primary-nav");
  menuBtn.addEventListener("click", function () {
    const open = navList.classList.toggle("open");
    menuBtn.textContent = open ? "✕" : "☰";
  });
  navList.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { navList.classList.remove("open"); menuBtn.textContent = "☰"; });
  });

  ["header-quote-btn", "hero-quote-btn", "cta-quote-btn", "footer-quote-btn"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { openQuote(); });
  });
  document.getElementById("close-quote-dialog").addEventListener("click", function () { quoteDialog.close(); });
  document.getElementById("cancel-quote-btn").addEventListener("click", function () { quoteDialog.close(); });

  document.getElementById("quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    quoteDialog.close();
    e.target.reset();
    showToast("تم استلام طلبكم", "سيتواصل معكم فريق حلول Talk PTT قريباً.", "Quote Request Sent", "Our Talk PTT team will contact you shortly.");
  });

  [quoteDialog, resetDialog].forEach(function (dlg) {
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

  /* Init */
  (async function init() {
    await loadState();
    if (document.body.classList.contains("clean-exported")) setEditMode(false);
    renderAll();
  })();
})();
