(function () {
  "use strict";

  /* 1. Official logos */
  const HEADER_LOGO_URI = "assets/images/brand/aag-logo.svg";
  const FOOTER_LOGO_URI = "assets/images/brand/aag-logo-white.svg";

  /* 2. Marquee Items (Pure Arabic in AR, Pure English in EN) */
  const marqueeItems = {
    ar: [
      "الاتصالات",
      "إنترنت الأشياء",
      "أنظمة ICT وELV",
      "الهندسة والمقاولات",
      "الأمن والسلامة",
      "التشغيل والصيانة",
      "الخدمات اللوجستية",
      "السفر والسياحة",
      "الوساطة البحرية"
    ],
    en: [
      "TELECOMMUNICATIONS",
      "IOT",
      "ICT & ELV",
      "ENGINEERING",
      "SECURITY",
      "OPERATIONS",
      "LOGISTICS",
      "TRAVEL",
      "MARINE"
    ]
  };

  /* 3. Products (04) & Projects (06) Data */
  const productsData = [
    {
      slotId: "solution-01",
      eyebrowAr: "الاتصال الفوري للأعمال",
      eyebrowEn: "TELECOM / CRITICAL COMMS",
      glyph: "TALK-PTT",
      sector: "telecom",
      page: "talk-ptt.html",
      promptAr: "صورة المنتج 01: Talk PTT",
      promptEn: "Product 01 Visual: Talk PTT",
      titleAr: "Talk PTT",
      titleEn: "Talk PTT",
      descAr: "منظومة اتصال لاسلكي فوري عبر الشبكات الخلوية وWi-Fi لربط الفرق الميدانية بغرف العمليات مع إدارة مركزية للمجموعات وتحديد المواقع.",
      descEn: "Instant push-to-talk communications over cellular and Wi-Fi networks, linking field teams with dispatch rooms and live fleet tracking.",
      svg: '<svg class="product-schematic-svg" viewBox="0 0 220 130" fill="none"><rect x="82" y="22" width="56" height="88" stroke="#B9BEBE" stroke-width="1.3" fill="#1E2323"/><rect x="90" y="32" width="40" height="34" stroke="#E30000" stroke-width="1.2"/><line x1="97" y1="8" x2="97" y2="22" stroke="#B9BEBE" stroke-width="2"/><circle cx="110" cy="86" r="9" stroke="#6B7272" stroke-width="1.2"/><circle cx="110" cy="86" r="3" fill="#E30000"/><path d="M58 46c-10 10-10 28 0 38M44 36c-17 17-17 41 0 58" stroke="#E30000" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M162 46c10 10 10 28 0 38M176 36c17 17 17 41 0 58" stroke="#E30000" stroke-width="1.2" stroke-dasharray="3 3"/></svg>'
    },
    {
      slotId: "solution-02",
      eyebrowAr: "إنترنت الأشياء والتشغيل الذكي",
      eyebrowEn: "IOT / SMART OPERATIONS",
      glyph: "THAKAI IOT",
      sector: "iot",
      page: "thakai-iot.html",
      promptAr: "صورة المنتج 02: ذكائي — Thakai",
      promptEn: "Product 02 Visual: Thakai IoT",
      titleAr: "ذكائي IoT",
      titleEn: "Thakai IoT",
      descAr: "منصات استشعار وربط ذكي لمراقبة الأصول والمرافق والبيئات التشغيلية لحظياً، مع لوحات بيانات تحليلية وتنبيهات استباقية.",
      descEn: "Connected sensor networks and telemetry platforms delivering real-time asset monitoring, facility intelligence, and automated alerts.",
      svg: '<svg class="product-schematic-svg" viewBox="0 0 220 130" fill="none"><polygon points="110,24 152,48 152,88 110,112 68,88 68,48" stroke="#B9BEBE" stroke-width="1.3" fill="#1E2323"/><polygon points="110,44 134,58 134,78 110,92 86,78 86,58" stroke="#E30000" stroke-width="1.3"/><circle cx="110" cy="68" r="5" fill="#E30000"/><line x1="34" y1="36" x2="68" y2="48" stroke="#6B7272" stroke-dasharray="3 3"/><line x1="186" y1="36" x2="152" y2="48" stroke="#6B7272" stroke-dasharray="3 3"/><line x1="34" y1="98" x2="68" y2="88" stroke="#6B7272" stroke-dasharray="3 3"/><line x1="186" y1="98" x2="152" y2="88" stroke="#6B7272" stroke-dasharray="3 3"/><circle cx="34" cy="36" r="3.5" fill="#B9BEBE"/><circle cx="186" cy="36" r="3.5" fill="#B9BEBE"/><circle cx="34" cy="98" r="3.5" fill="#E30000"/><circle cx="186" cy="98" r="3.5" fill="#E30000"/></svg>'
    },
    {
      slotId: "solution-03",
      eyebrowAr: "الطائرات بدون طيار للمؤسسات",
      eyebrowEn: "UAS / COMMERCIAL & INDUSTRIAL",
      glyph: "DJI ENTERPRISE",
      sector: "drones",
      promptAr: "صورة المنتج 03: DJI Enterprise",
      promptEn: "Product 03 Visual: DJI Enterprise",
      titleAr: "DJI Enterprise",
      titleEn: "DJI Enterprise",
      descAr: "حلول مسح جوي وفحص فني ومراقبة ميدانية للمشاريع الهندسية وخطوط البنية التحتية والمواقع الواسعة بدقة وأمان عاليين.",
      descEn: "Enterprise unmanned aerial systems equipped for infrastructure inspection, geospatial mapping, and perimeter situational awareness.",
      svg: '<svg class="product-schematic-svg" viewBox="0 0 220 130" fill="none"><line x1="60" y1="35" x2="160" y2="95" stroke="#B9BEBE" stroke-width="1.5"/><line x1="160" y1="35" x2="60" y2="95" stroke="#B9BEBE" stroke-width="1.5"/><rect x="94" y="51" width="32" height="28" fill="#1E2323" stroke="#E30000" stroke-width="1.4"/><circle cx="60" cy="35" r="18" stroke="#6B7272" stroke-dasharray="4 3"/><circle cx="160" cy="35" r="18" stroke="#6B7272" stroke-dasharray="4 3"/><circle cx="60" cy="95" r="18" stroke="#6B7272" stroke-dasharray="4 3"/><circle cx="160" cy="95" r="18" stroke="#6B7272" stroke-dasharray="4 3"/><circle cx="110" cy="65" r="4" fill="#E30000"/></svg>'
    },
    {
      slotId: "solution-04",
      eyebrowAr: "البنية الرقمية والأنظمة منخفضة الجهد",
      eyebrowEn: "INFRASTRUCTURE / ICT & ELV",
      glyph: "ICT & ELV",
      sector: "ict-elv",
      promptAr: "صورة المنتج 04: أنظمة ICT وELV",
      promptEn: "Product 04 Visual: ICT & ELV Systems",
      titleAr: "أنظمة ICT وELV",
      titleEn: "ICT & ELV Systems",
      descAr: "تصميم وتنفيذ شبكات البيانات والتيار المنخفض وأنظمة التحكم في الدخول والنداء الصوتي وإدارة المباني ضمن بنية موحدة.",
      descEn: "End-to-end structured cabling, extra-low-voltage systems, access control, public address, and building management backbone.",
      svg: '<svg class="product-schematic-svg" viewBox="0 0 220 130" fill="none"><rect x="38" y="24" width="144" height="22" stroke="#B9BEBE" stroke-width="1.2" fill="#1E2323"/><rect x="38" y="54" width="144" height="22" stroke="#E30000" stroke-width="1.3" fill="#1E2323"/><rect x="38" y="84" width="144" height="22" stroke="#B9BEBE" stroke-width="1.2" fill="#1E2323"/><circle cx="52" cy="35" r="3" fill="#B9BEBE"/><circle cx="64" cy="35" r="3" fill="#6B7272"/><circle cx="52" cy="65" r="3" fill="#E30000"/><circle cx="64" cy="65" r="3" fill="#E30000"/><circle cx="52" cy="95" r="3" fill="#B9BEBE"/><circle cx="64" cy="95" r="3" fill="#6B7272"/><path d="M120 35h48M120 65h48M120 95h48" stroke="#6B7272" stroke-width="2" stroke-dasharray="6 4"/></svg>'
    }
  ];

  const projectsData = [
    {
      slotId: "project-01",
      codeAr: "مشروع / 01",
      codeEn: "PROJECT / 01",
      promptAr: "صورة المشروع 01: البنية التحتية والأنظمة المتكاملة",
      promptEn: "Project 01 Photo: Integrated Infrastructure & ELV Systems",
      titleAr: "البنية التحتية والأنظمة المتكاملة",
      titleEn: "Integrated Infrastructure & ELV Systems",
      descAr: "تنفيذ وتكامل شبكات البيانات وأنظمة التيار المنخفض والأمن والسلامة للمنشآت والمرافق المؤسسية وفق أعلى المعايير الهندسية.",
      descEn: "Turnkey delivery of structured data networks, extra-low-voltage systems, and integrated safety infrastructure for enterprise facilities.",
      svg: '<svg viewBox="0 0 680 340"><rect x="24" y="24" width="632" height="292" fill="none" stroke="#B9BEBE" stroke-width="1"/><g stroke="#3C4444" stroke-width="1.4" fill="#FFFFFF"><rect x="70" y="70" width="140" height="86"/><rect x="270" y="70" width="140" height="86"/><rect x="470" y="70" width="140" height="86"/><rect x="190" y="210" width="300" height="68" fill="#1E2323"/></g><g stroke="#E30000" stroke-width="1.6" fill="none"><path d="M140 156v28h200v26"/><path d="M340 156v54"/><path d="M540 156v28H340"/></g><circle cx="140" cy="156" r="4" fill="#E30000"/><circle cx="340" cy="156" r="4" fill="#E30000"/><circle cx="540" cy="156" r="4" fill="#E30000"/></svg>'
    },
    {
      slotId: "project-02",
      codeAr: "مشروع / 02",
      codeEn: "PROJECT / 02",
      promptAr: "صورة المشروع 02: شبكات الاتصالات ومراكز التحكم",
      promptEn: "Project 02 Photo: Telecom Networks & Command Centers",
      titleAr: "شبكات الاتصالات ومراكز التحكم",
      titleEn: "Telecom Networks & Command Centers",
      descAr: "تجهيز غرف العمليات ومراكز المراقبة والتحكم وربطها بشبكات الاتصال اللاسلكي الحرجة لضمان استمرارية الأعمال والاستجابة الفورية.",
      descEn: "Equipping command rooms and security operations centers linked with mission-critical wireless networks for continuous situational awareness.",
      svg: '<svg viewBox="0 0 680 340"><rect x="24" y="24" width="632" height="292" fill="none" stroke="#B9BEBE" stroke-width="1"/><circle cx="340" cy="170" r="108" fill="none" stroke="#B9BEBE" stroke-dasharray="5 5"/><circle cx="340" cy="170" r="68" fill="#FFFFFF" stroke="#3C4444" stroke-width="1.5"/><rect x="288" y="146" width="104" height="48" fill="#1E2323"/><g stroke="#E30000" stroke-width="1.5"><line x1="150" y1="85" x2="276" y2="152"/><line x1="530" y1="85" x2="404" y2="152"/><line x1="150" y1="255" x2="276" y2="188"/><line x1="530" y1="255" x2="404" y2="188"/></g><g fill="#FFFFFF" stroke="#3C4444" stroke-width="1.3"><rect x="68" y="64" width="110" height="40"/><rect x="502" y="64" width="110" height="40"/><rect x="68" y="236" width="110" height="40"/><rect x="502" y="236" width="110" height="40"/></g></svg>'
    },
    {
      slotId: "project-03",
      codeAr: "مشروع / 03",
      codeEn: "PROJECT / 03",
      promptAr: "صورة المشروع 03: المشاريع الهندسية والتشغيل الميداني",
      promptEn: "Project 03 Photo: Engineering Contracting & Field Operations",
      titleAr: "المشاريع الهندسية والتشغيل الميداني",
      titleEn: "Engineering Contracting & Field Operations",
      descAr: "أعمال المقاولات العامة وأنظمة الأرضيات الصناعية المتخصصة وإدارة عقود التشغيل والصيانة للمرافق والمواقع الميدانية.",
      descEn: "General contracting works, specialized industrial flooring systems, and comprehensive facility operation and maintenance services.",
      svg: '<svg viewBox="0 0 680 340"><rect x="24" y="24" width="632" height="292" fill="none" stroke="#B9BEBE" stroke-width="1"/><path d="M80 256H600" stroke="#1E2323" stroke-width="2"/><g fill="#FFFFFF" stroke="#3C4444" stroke-width="1.4"><polygon points="110,256 110,136 220,96 220,256"/><rect x="255" y="120" width="165" height="136"/><polygon points="455,256 455,152 570,152 570,256"/></g><g stroke="#E30000" stroke-width="1.5" stroke-dasharray="4 4" fill="none"><path d="M110 74H570"/><line x1="165" y1="74" x2="165" y2="112"/><line x1="338" y1="74" x2="338" y2="120"/><line x1="512" y1="74" x2="512" y2="152"/></g></svg>'
    }
  ];

  function buildDefaultPartnerMark(idx) {
    if (idx === 1) {
      return '<svg width="132" height="38" viewBox="0 0 132 38" fill="none"><rect x="6" y="7" width="24" height="24" stroke="#006C35" stroke-width="1.8"/><path d="M13 19h10M18 14v10" stroke="#006C35" stroke-width="1.8"/><text x="38" y="23" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#006C35" letter-spacing="0.07em">SAUDI TECH</text></svg>';
    }
    const names = ["", "", "DJI ENTERPRISE", "TALK-PTT", "THAKAI IOT", "GLOBAL OEM", "PARTNER 06", "PARTNER 07", "PARTNER 08", "PARTNER 09", "PARTNER 10"];
    const label = names[idx] || ("PARTNER 0" + idx);
    return '<svg width="136" height="38" viewBox="0 0 136 38" fill="none"><polygon points="18,8 29,19 18,30 7,19" stroke="#6B7272" stroke-width="1.4"/><circle cx="18" cy="19" r="2.5" fill="#E30000"/><text x="36" y="23" font-family="IBM Plex Sans, monospace" font-size="10.5" font-weight="600" fill="#3C4444" letter-spacing="0.06em">' + label + '</text></svg>';
  }

  /* 4. Persistence (shared store, see site.js) */
  const PAGE = "home";
  const POSITIONS = ["center center", "center top", "center bottom"];

  let currentLang = "ar";
  let isEditMode = AAG.editor;
  let activeProductIdx = 0;
  let activeProjectIdx = 0;
  let pendingSlotId = null;

  let appState = {
    partnerCount: 5,
    images: {} // { [slotId]: { dataUrl, fit: 'cover'|'contain', posIndex: 0 } }
  };

  async function loadState() { appState = await AAG.load(PAGE); }

  async function saveState() { await AAG.save(PAGE, appState); }

  /* 5. Toast Notification */
  let toastTimeout = null;
  function showToast(titleAr, bodyAr, titleEn, bodyEn) {
    const toast = document.getElementById("aag-toast");
    const t1 = document.getElementById("toast-title");
    const t2 = document.getElementById("toast-body");
    if (!toast || !t1 || !t2) return;
    t1.textContent = currentLang === "ar" ? titleAr : (titleEn || titleAr);
    t2.textContent = currentLang === "ar" ? bodyAr : (bodyEn || bodyAr);
    toast.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.remove("visible");
    }, 3000);
  }

  /* 6. Complete Slot Registry */
  function getSlotRegistry() {
    const list = [
      { id: "logo-header", groupAr: "الشعارات الرسمية", groupEn: "Brand Logos", nameAr: "شعار الهيدر العلوي", nameEn: "Header Logo", dims: "480 × 100 px", defaultFit: "contain", selector: ".header" },
      { id: "logo-footer", groupAr: "الشعارات الرسمية", groupEn: "Brand Logos", nameAr: "شعار الفوتر الأبيض", nameEn: "Footer White Logo", dims: "480 × 100 px", defaultFit: "contain", selector: ".footer" },
      { id: "hero-visual", groupAr: "الواجهة والمجموعة والتحكم", groupEn: "Hero, Group & Control", nameAr: "صورة الواجهة الرئيسية", nameEn: "Hero Main Visual", dims: "1280 × 1120 px", defaultFit: "cover", selector: ".hero" },
      { id: "about-photo", groupAr: "الواجهة والمجموعة والتحكم", groupEn: "Hero, Group & Control", nameAr: "صورة قسم المجموعة (01)", nameEn: "Group Section Photo (01)", dims: "1920 × 1000 px", defaultFit: "cover", selector: "#about" },
      { id: "control-photo", groupAr: "الواجهة والمجموعة والتحكم", groupEn: "Hero, Group & Control", nameAr: "صورة مركز العمليات (03)", nameEn: "Control Room Photo (03)", dims: "1920 × 1000 px", defaultFit: "cover", selector: "#control-security" }
    ];

    productsData.forEach(function (p, idx) {
      list.push({
        id: p.slotId,
        groupAr: "صور المنتجات الأربعة (05)",
        groupEn: "4 Product Slots (05)",
        nameAr: p.promptAr,
        nameEn: p.promptEn,
        dims: "1420 × 1000 px",
        defaultFit: "cover",
        selector: "#solutions",
        productIndex: idx
      });
    });

    projectsData.forEach(function (pr, idx) {
      list.push({
        id: pr.slotId,
        groupAr: "صور المشاريع الثلاثة (06)",
        groupEn: "3 Project Slots (06)",
        nameAr: pr.promptAr,
        nameEn: pr.promptEn,
        dims: "1840 × 1000 px",
        defaultFit: "cover",
        selector: "#projects",
        projectIndex: idx
      });
    });

    for (let i = 1; i <= appState.partnerCount; i++) {
      const num = i < 10 ? "0" + i : String(i);
      list.push({
        id: "partner-" + num,
        groupAr: "شعارات الشركاء",
        groupEn: "Partner Logos",
        nameAr: "شعار الشريك " + num,
        nameEn: "Partner Logo " + num,
        dims: "400 × 160 px",
        defaultFit: "contain",
        selector: "#partners"
      });
    }

    return list;
  }

  /* 7. Render Marquee, Partners, Active Product, Active Project & Static Slots */
  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const words = marqueeItems[currentLang];
    const groupHtml = '<div class="marquee-group">' +
      words.map(function (w) { return '<span>' + w + '</span><i></i>'; }).join("") +
      '</div>';
    track.innerHTML = groupHtml + groupHtml;
  }

  function applyImageToSlotElement(slotEl, imgEl, rec, defaultFit) {
    if (!slotEl || !imgEl) return;
    if (rec && rec.dataUrl) {
      slotEl.classList.add("has-image");
      imgEl.src = rec.dataUrl;
      imgEl.style.objectFit = rec.fit || defaultFit;
      imgEl.style.objectPosition = POSITIONS[rec.posIndex || 0];
    } else {
      slotEl.classList.remove("has-image");
      imgEl.removeAttribute("src");
    }
  }

  function renderPartners() {
    const grid = document.getElementById("partner-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const tReplace = currentLang === "ar" ? "تغيير" : "Replace";
    const tFit = currentLang === "ar" ? "ملء / احتواء" : "Fit";
    const tRemove = currentLang === "ar" ? "حذف" : "Remove";

    for (let i = 1; i <= appState.partnerCount; i++) {
      const num = i < 10 ? "0" + i : String(i);
      const slotId = "partner-" + num;
      const rec = appState.images[slotId];

      const slot = document.createElement("div");
      slot.className = "partner-slot" + (rec && rec.dataUrl ? " has-image" : "");
      slot.setAttribute("data-slot-id", slotId);
      slot.setAttribute("tabindex", "0");

      const imgTag = document.createElement("img");
      imgTag.className = "custom-slot-img";
      imgTag.alt = "Partner " + num;
      if (rec && rec.dataUrl) {
        imgTag.src = rec.dataUrl;
        imgTag.style.objectFit = rec.fit || "contain";
        imgTag.style.objectPosition = POSITIONS[rec.posIndex || 0];
      }

      const markWrap = document.createElement("div");
      markWrap.className = "partner-default-mark";
      markWrap.innerHTML = buildDefaultPartnerMark(i);

      const sub = document.createElement("span");
      sub.className = "partner-size-sub";
      sub.textContent = (currentLang === "ar" ? "شريك " + num : "PARTNER " + num);

      const toolbar = document.createElement("div");
      toolbar.className = "slot-toolbar";
      toolbar.setAttribute("data-editor-ui", "");
      toolbar.innerHTML =
        '<button type="button" class="slot-btn" data-action="upload">' + tReplace + '</button>' +
        '<button type="button" class="slot-btn" data-action="fit">' + tFit + '</button>' +
        '<button type="button" class="slot-btn" data-action="reset">' + tRemove + '</button>';

      const pill = document.createElement("span");
      pill.className = "slot-size-pill";
      pill.setAttribute("data-editor-ui", "");
      pill.textContent = "400 × 160 px";

      slot.appendChild(imgTag);
      slot.appendChild(markWrap);
      slot.appendChild(sub);
      slot.appendChild(toolbar);
      slot.appendChild(pill);
      grid.appendChild(slot);
    }

    const addBtn = document.getElementById("add-partner-btn");
    if (addBtn) {
      addBtn.style.display = appState.partnerCount >= 10 ? "none" : "inline-block";
    }
  }

  function renderActiveProduct() {
    const p = productsData[activeProductIdx];
    if (!p) return;

    document.getElementById("prod-eyebrow").textContent = currentLang === "ar" ? p.eyebrowAr : p.eyebrowEn;
    document.getElementById("prod-title").textContent = currentLang === "ar" ? p.titleAr : p.titleEn;
    document.getElementById("prod-desc").textContent = currentLang === "ar" ? p.descAr : p.descEn;
    document.getElementById("prod-glyph").textContent = p.glyph;
    const pageLink = document.getElementById("prod-page");
    pageLink.hidden = !p.page;
    if (p.page) pageLink.setAttribute("href", p.page);
    document.getElementById("prod-svg-holder").innerHTML = p.svg;
    document.getElementById("prod-prompt-title").textContent = currentLang === "ar" ? p.promptAr : p.promptEn;

    document.querySelectorAll(".product-tab").forEach(function (tab, idx) {
      const selected = idx === activeProductIdx;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
      tab.classList.toggle("slot-filled", Boolean(appState.images[productsData[idx].slotId]));
    });

    const panel = document.getElementById("product-panel");
    if (panel) panel.setAttribute("aria-labelledby", "ptab-" + activeProductIdx);

    document.querySelectorAll("#prod-pager i").forEach(function (bar, idx) {
      bar.classList.toggle("active", idx === activeProductIdx);
    });

    const artSlot = document.getElementById("product-art-slot");
    const imgEl = document.getElementById("custom-solution-img");
    artSlot.setAttribute("data-slot-id", p.slotId);
    applyImageToSlotElement(artSlot, imgEl, appState.images[p.slotId], "cover");
  }

  function renderActiveProject() {
    const pr = projectsData[activeProjectIdx];
    if (!pr) return;

    const titleTxt = currentLang === "ar" ? pr.titleAr : pr.titleEn;
    document.getElementById("proj-asset-title").textContent = titleTxt;
    document.getElementById("proj-asset-code").textContent = currentLang === "ar" ? pr.codeAr : pr.codeEn;
    document.getElementById("proj-title").textContent = titleTxt;
    document.getElementById("proj-desc").textContent = currentLang === "ar" ? pr.descAr : pr.descEn;
    document.getElementById("proj-prompt-title").textContent = currentLang === "ar" ? pr.promptAr : pr.promptEn;
    document.getElementById("proj-blueprint-holder").innerHTML = pr.svg;

    document.querySelectorAll(".project-option").forEach(function (btn, idx) {
      btn.setAttribute("aria-pressed", idx === activeProjectIdx ? "true" : "false");
      btn.classList.toggle("slot-filled", Boolean(appState.images[projectsData[idx].slotId]));
    });

    const stageSlot = document.getElementById("project-stage-slot");
    const imgEl = document.getElementById("custom-project-img");
    stageSlot.setAttribute("data-slot-id", pr.slotId);
    applyImageToSlotElement(stageSlot, imgEl, appState.images[pr.slotId], "cover");
  }

  function renderDrawerAndProgress() {
    const reg = getSlotRegistry();
    const filled = reg.filter(function (r) { return Boolean(appState.images[r.id]); }).length;

    const pill = document.getElementById("studio-progress-pill");
    if (pill) pill.textContent = filled + " / " + reg.length;

    const container = document.getElementById("drawer-slots-container");
    if (!container) return;
    container.innerHTML = "";

    const guide = document.createElement("div");
    guide.className = "drawer-dims-guide";
    guide.innerHTML = currentLang === "ar"
      ? '<strong>دليل مقاسات تصميم الصور (للتطابق التام):</strong>' +
        '<div class="drawer-dims-row"><span>شعار الهيدر وشعار الفوتر (PNG/SVG شفاف)</span><code>480 × 100 px</code></div>' +
        '<div class="drawer-dims-row"><span>صورة الواجهة الرئيسية (Hero)</span><code>1280 × 1120 px</code></div>' +
        '<div class="drawer-dims-row"><span>صورة المجموعة (01) + مركز العمليات (03)</span><code>1920 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>صور المنتجات الأربعة (05)</span><code>1420 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>صور المشاريع الثلاثة (06)</span><code>1840 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>شعارات الشركاء (PNG/SVG شفاف)</span><code>400 × 160 px</code></div>'
      : '<strong>Exact Image Dimensions Guide:</strong>' +
        '<div class="drawer-dims-row"><span>Header & Footer Logos (PNG/SVG)</span><code>480 × 100 px</code></div>' +
        '<div class="drawer-dims-row"><span>Hero Main Visual</span><code>1280 × 1120 px</code></div>' +
        '<div class="drawer-dims-row"><span>Group (01) & Control Room (03)</span><code>1920 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>4 Product Visuals (05)</span><code>1420 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>3 Project Photos (06)</span><code>1840 × 1000 px</code></div>' +
        '<div class="drawer-dims-row"><span>Partner Logos (PNG/SVG)</span><code>400 × 160 px</code></div>';
    container.appendChild(guide);

    const groups = [];
    const map = {};
    reg.forEach(function (item) {
      const gName = currentLang === "ar" ? item.groupAr : item.groupEn;
      if (!map[gName]) {
        map[gName] = [];
        groups.push({ title: gName, items: map[gName] });
      }
      map[gName].push(item);
    });

    groups.forEach(function (grp) {
      const sec = document.createElement("div");
      const count = grp.items.filter(function (x) { return Boolean(appState.images[x.id]); }).length;
      let html = '<h4 class="drawer-group-title"><span>' + grp.title + '</span><span>' + count + '/' + grp.items.length + '</span></h4><div class="drawer-slot-list">';

      grp.items.forEach(function (item) {
        const rec = appState.images[item.id];
        let thumb = '<span>—</span>';
        if (rec && rec.dataUrl) {
          thumb = '<img src="' + rec.dataUrl + '" alt="" />';
        } else if (item.id === "logo-header") {
          thumb = '<img src="' + HEADER_LOGO_URI + '" alt="" style="object-fit:contain;background:#fff;padding:3px;" />';
        } else if (item.id === "logo-footer") {
          thumb = '<img src="' + FOOTER_LOGO_URI + '" alt="" style="object-fit:contain;padding:3px;" />';
        }

        const upLabel = currentLang === "ar" ? (rec ? "تغيير" : "رفع") : (rec ? "Replace" : "Upload");
        const goLabel = currentLang === "ar" ? "انتقال" : "Locate";

        html +=
          '<div class="drawer-item' + (rec ? " filled" : "") + '">' +
            '<div class="drawer-thumb">' + thumb + '</div>' +
            '<div class="drawer-meta">' +
              '<strong>' + (currentLang === "ar" ? item.nameAr : item.nameEn) + '</strong>' +
              '<span>' + item.dims + '</span>' +
            '</div>' +
            '<div class="drawer-btns">' +
              '<button type="button" class="d-btn upload" data-drawer-upload="' + item.id + '">' + upLabel + '</button>' +
              '<button type="button" class="d-btn" data-drawer-jump="' + item.id + '">' + goLabel + '</button>' +
            '</div>' +
          '</div>';
      });

      html += '</div>';
      sec.innerHTML = html;
      container.appendChild(sec);
    });
  }

  function renderAll() {
    applyImageToSlotElement(
      document.querySelector('[data-slot-id="logo-header"]'),
      document.getElementById("custom-logo-header"),
      appState.images["logo-header"],
      "contain"
    );
    applyImageToSlotElement(
      document.querySelector('[data-slot-id="logo-footer"]'),
      document.getElementById("custom-logo-footer"),
      appState.images["logo-footer"],
      "contain"
    );
    applyImageToSlotElement(
      document.querySelector('[data-slot-id="hero-visual"]'),
      document.getElementById("custom-hero-visual"),
      appState.images["hero-visual"],
      "cover"
    );
    applyImageToSlotElement(
      document.querySelector('[data-slot-id="about-photo"]'),
      document.getElementById("custom-about-photo"),
      appState.images["about-photo"],
      "cover"
    );
    applyImageToSlotElement(
      document.querySelector('[data-slot-id="control-photo"]'),
      document.getElementById("custom-control-photo"),
      appState.images["control-photo"],
      "cover"
    );

    renderMarquee();
    renderPartners();
    renderActiveProduct();
    renderActiveProject();
    renderDrawerAndProgress();
  }

  /* 8. Image Upload, Drag-and-Drop & Slot Toolbar Handlers */
  const fileInput = document.getElementById("universal-file-input");

  function openFilePicker(slotId) {
    if (!slotId || !fileInput) return;
    pendingSlotId = slotId;
    fileInput.value = "";
    fileInput.click();
  }

  function getDefaultFitForSlot(slotId) {
    const found = getSlotRegistry().find(function (x) { return x.id === slotId; });
    return found ? found.defaultFit : "cover";
  }

  async function processImageFile(slotId, file) {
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
      fit: prev.fit || getDefaultFitForSlot(slotId),
      posIndex: typeof prev.posIndex === "number" ? prev.posIndex : 0
    };
    await saveState();
    renderAll();
    showToast("تم وضع الصورة", "تم حفظ الصورة تلقائياً في مكانها.", "Image Placed", "Image placed and auto-saved.");
  }

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      const file = fileInput.files && fileInput.files[0];
      if (file && pendingSlotId) {
        processImageFile(pendingSlotId, file);
      }
      pendingSlotId = null;
    });
  }

  document.addEventListener("click", async function (e) {
    const drawerUp = e.target.closest("[data-drawer-upload]");
    if (drawerUp) {
      openFilePicker(drawerUp.getAttribute("data-drawer-upload"));
      return;
    }

    const drawerJump = e.target.closest("[data-drawer-jump]");
    if (drawerJump) {
      const slotId = drawerJump.getAttribute("data-drawer-jump");
      closeDrawer();
      const def = getSlotRegistry().find(function (d) { return d.id === slotId; });
      if (def) {
        if (typeof def.productIndex === "number") {
          activeProductIdx = def.productIndex;
          renderActiveProduct();
        }
        if (typeof def.projectIndex === "number") {
          activeProjectIdx = def.projectIndex;
          renderActiveProject();
        }
        const target = document.querySelector('[data-slot-id="' + slotId + '"]') || document.querySelector(def.selector);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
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
        openFilePicker(slotId);
      } else if (act === "fit") {
        const rec = appState.images[slotId];
        if (rec) {
          rec.fit = rec.fit === "contain" ? "cover" : "contain";
          await saveState();
          renderAll();
        }
      } else if (act === "pos") {
        const rec = appState.images[slotId];
        if (rec) {
          rec.posIndex = ((rec.posIndex || 0) + 1) % POSITIONS.length;
          await saveState();
          renderAll();
        }
      } else if (act === "reset") {
        if (appState.images[slotId]) {
          delete appState.images[slotId];
          await saveState();
          renderAll();
          showToast("تم الحذف", "تمت استعادة الموضع الافتراضي.", "Removed", "Slot restored to default.");
        }
      }
      return;
    }

    if (isEditMode) {
      const slotEl = e.target.closest("[data-slot-id]");
      if (slotEl) {
        e.preventDefault();
        openFilePicker(slotEl.getAttribute("data-slot-id"));
      }
    }
  });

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
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      processImageFile(slotEl.getAttribute("data-slot-id"), file);
    }
  });

  const addPartnerBtn = document.getElementById("add-partner-btn");
  if (addPartnerBtn) {
    addPartnerBtn.addEventListener("click", async function () {
      if (appState.partnerCount < 10) {
        appState.partnerCount += 1;
        await saveState();
        renderAll();
      }
    });
  }

  /* 9. Studio Mode Switch, Drawer, Reset & Standalone HTML Export */
  const btnModeEdit = document.getElementById("btn-mode-edit");
  const btnModePreview = document.getElementById("btn-mode-preview");

  function setEditMode(enabled) {
    isEditMode = enabled;
    document.body.classList.toggle("edit-mode", enabled);
    document.body.classList.toggle("preview-mode", !enabled);
    if (btnModeEdit) btnModeEdit.classList.toggle("active", enabled);
    if (btnModePreview) btnModePreview.classList.toggle("active", !enabled);
  }

  if (btnModeEdit) btnModeEdit.addEventListener("click", function () { setEditMode(true); });
  if (btnModePreview) btnModePreview.addEventListener("click", function () { setEditMode(false); });

  const drawer = document.getElementById("aag-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  function openDrawer() {
    renderDrawerAndProgress();
    if (drawer) drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
  }
  function closeDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
  }

  const btnOpenDrawer = document.getElementById("btn-open-drawer");
  const btnCloseDrawer = document.getElementById("btn-close-drawer");
  if (btnOpenDrawer) btnOpenDrawer.addEventListener("click", openDrawer);
  if (btnCloseDrawer) btnCloseDrawer.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  const resetDialog = document.getElementById("reset-dialog");
  const btnResetAll = document.getElementById("btn-reset-all");
  if (btnResetAll && resetDialog) {
    btnResetAll.addEventListener("click", function () { resetDialog.showModal(); });
  }
  ["close-reset-dialog", "cancel-reset-btn"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el && resetDialog) el.addEventListener("click", function () { resetDialog.close(); });
  });
  const confirmResetBtn = document.getElementById("confirm-reset-btn");
  if (confirmResetBtn && resetDialog) {
    confirmResetBtn.addEventListener("click", async function () {
      appState = await AAG.reset(PAGE);
      resetDialog.close();
      renderAll();
      showToast("تمت إعادة الضبط", "عادت جميع الصور للوضع الافتراضي.", "Reset Complete", "All slots restored to default.");
    });
  }

  const btnExport = document.getElementById("btn-export-html");
  if (btnExport) btnExport.addEventListener("click", function () { AAG.publish(); });

  /* 10. Interactive Product Tabs & Project Switcher */
  const tablist = document.getElementById("product-tablist");
  if (tablist) {
    tablist.addEventListener("click", function (e) {
      const tab = e.target.closest(".product-tab");
      if (!tab) return;
      activeProductIdx = Number(tab.getAttribute("data-index")) || 0;
      renderActiveProduct();
    });

    tablist.addEventListener("keydown", function (e) {
      const keys = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      if (e.key === "Home") activeProductIdx = 0;
      else if (e.key === "End") activeProductIdx = productsData.length - 1;
      else if (e.key === "ArrowDown" || (currentLang === "ar" ? e.key === "ArrowLeft" : e.key === "ArrowRight")) {
        activeProductIdx = (activeProductIdx + 1) % productsData.length;
      } else {
        activeProductIdx = (activeProductIdx - 1 + productsData.length) % productsData.length;
      }
      renderActiveProduct();
      const activeBtn = document.getElementById("ptab-" + activeProductIdx);
      if (activeBtn) activeBtn.focus();
    });
  }

  document.querySelectorAll(".project-option").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeProjectIdx = Number(btn.getAttribute("data-proj")) || 0;
      renderActiveProject();
    });
  });

  /* 11. Bilingual AR / EN Switcher */
  function setLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const html = document.documentElement;
    html.setAttribute("lang", currentLang);
    html.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = currentLang === "ar" ? "AAG | مجموعة عبدالرحمن الشريف التجارية" : "AAG | Abdulrahman Al-Sharif Group";

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      const val = el.getAttribute(currentLang === "ar" ? "data-ar" : "data-en");
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll("[data-html-ar]").forEach(function (el) {
      const val = el.getAttribute(currentLang === "ar" ? "data-html-ar" : "data-html-en");
      if (val !== null) el.innerHTML = val;
    });

    const langBtn = document.getElementById("language-toggle");
    if (langBtn) {
      langBtn.textContent = currentLang === "ar" ? "EN" : "AR";
    }

    renderAll();
  }

  const langBtn = document.getElementById("language-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  /* 12. Mobile Menu, Contact Inquiry Modal & Scroll Reveal */
  const menuBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (menuBtn && primaryNav) {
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
  }

  const contactDialog = document.getElementById("contact-dialog");
  const sectorSelect = document.getElementById("inq-sector");
  function openContact(sectorVal, industryVal) {
    if (!contactDialog) return;
    if (sectorVal && sectorSelect) sectorSelect.value = sectorVal;
    if (industryVal) document.getElementById("inq-industry").value = industryVal;
    contactDialog.showModal();
  }

  ["open-contact-modal", "footer-open-modal"].forEach(function (id) {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", function () { openContact(); });
  });

  ["close-contact-dialog", "cancel-contact-btn"].forEach(function (id) {
    const btn = document.getElementById(id);
    if (btn && contactDialog) btn.addEventListener("click", function () { contactDialog.close(); });
  });

  const prodCta = document.getElementById("prod-cta");
  if (prodCta) {
    prodCta.addEventListener("click", function (e) {
      e.preventDefault();
      openContact(productsData[activeProductIdx].sector);
    });
  }

  document.querySelectorAll("[data-service]").forEach(function (row) {
    row.addEventListener("click", function (e) {
      e.preventDefault();
      openContact(row.getAttribute("data-service"));
    });
  });

  document.querySelectorAll(".sector-row").forEach(function (row) {
    row.addEventListener("click", function (e) {
      e.preventDefault();
      openContact(null, row.getAttribute("data-industry"));
    });
  });

  const inquiryForm = document.getElementById("inquiry-form");
  if (inquiryForm && contactDialog) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      contactDialog.close();
      inquiryForm.reset();
      showToast(
        "تم استلام استفساركم",
        "سيتواصل معكم الفريق المختص في مجموعة عبدالرحمن الشريف التجارية قريباً.",
        "Inquiry Received",
        "Our team at Abdulrahman Al-Sharif Group will contact you shortly."
      );
    });
  }

  [contactDialog, resetDialog].forEach(function (dlg) {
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

  /* 13. Startup Initialization */
  (async function init() {
    await loadState();
    if (document.body.classList.contains("clean-exported")) {
      setEditMode(false);
    }
    renderAll();
  })();
})();
