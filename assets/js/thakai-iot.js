(function () {
  "use strict";
  const root = document.documentElement;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (v) => v * v * (3 - 2 * v);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const PAGE = "thakai-iot";
  let lang = "ar", editing = AAG.editor, state = { images: {}, texts: {} };

  /* ---------- Language ---------- */
  function splitWords() {
    $$("[data-words]").forEach(function (el) {
      const words = el.dataset[lang].split(" ");
      el.replaceChildren(...words.flatMap(function (w) {
        const s = document.createElement("span");
        s.textContent = w; // whole words only: Arabic letters must stay joined
        return [s, " "];
      }));
    });
  }
  function setLang(next) {
    lang = next;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "AAG | ذكائي IoT — مجموعة عبدالرحمن الشريف التجارية" : "AAG | Thakai IoT — Abdulrahman Al-Shareef Group";
    $$("[data-ar]").forEach(function (el) {
      if (el.hasAttribute("data-words")) return;
      const own = el.dataset.editableKey && state.texts[lang + "_" + el.dataset.editableKey];
      el.textContent = own || el.dataset[lang];
    });
    $$("[data-aria-ar]").forEach(function (el) { el.setAttribute("aria-label", lang === "ar" ? el.dataset.ariaAr : el.dataset.ariaEn); });
    $$("[data-href-ar]").forEach(function (el) { el.href = lang === "ar" ? el.dataset.hrefAr : el.dataset.hrefEn; });
    $("#language-toggle").textContent = lang === "ar" ? "EN" : "عربي";
    $$(".tk-sec-copy p").forEach(function (p, i) { p.dataset.name = $("h3", bubbles[i]).textContent; });
    splitWords();
    update();
  }

  /* ---------- Scroll scenes ---------- */
  const pins = $$("[data-pin]");
  const portal = $(".tk-portal"), seed = $(".tk-seed"), heroImg = $(".tk-hero-art img");
  const steps = $$(".tk-sensor"), petals = $$(".tk-petal"), ticks = $$(".tk-dots i"), tabs = $$(".tk-tabs button");
  const track = $(".tk-track"), bubbles = $$(".tk-bubble");
  const headerH = () => $(".header").offsetHeight;
  const progress = function (el) {
    const r = el.getBoundingClientRect(), hd = headerH();
    return clamp((hd - r.top) / (r.height - (innerHeight - hd)));
  };
  const mark = (list, key, i) => list.forEach((el) => el.classList.toggle("on", Number(el.dataset[key]) === i));

  const scenes = {
    intro: function (p, el) {
      const words = $$("[data-words] span", el), t = clamp((p + 0.06) / 0.34) * (words.length + 4);
      words.forEach((w, i) => w.style.setProperty("--o", clamp((t - i) / 4).toFixed(3)));
      $(".tk-statement p", el).style.setProperty("--s", (1 - clamp((p - 0.38) / 0.08)).toFixed(3));
      const stage = $(".tk-stage", el), g = ease(clamp((p - 0.36) / 0.34));
      const from = seed.clientWidth / 2, cy = 74 - 24 * g;
      const full = Math.hypot(stage.clientWidth / 2, stage.clientHeight * 0.78);
      const r = p < 0.3 ? from * 0.98 * ease(clamp((p - 0.2) / 0.1)) : from * 0.98 + (full - from) * g;
      portal.style.setProperty("--c", r.toFixed(1) + "px");
      portal.style.setProperty("--cy", cy.toFixed(2) + "%");
      portal.style.setProperty("--in", ease(clamp((p - 0.54) / 0.2)).toFixed(3));
    },
    solutions: function (p) {
      const i = Math.min(steps.length - 1, Math.floor(p * steps.length));
      mark(steps, "step", i); mark(petals, "step", i);
      ticks.forEach((t, k) => t.classList.toggle("on", k <= i));
      mark(tabs, "group", Number(steps[i].dataset.group));
    },
    sectors: function (p) {
      const n = bubbles.length, x = p * (n - 1), i = Math.round(x);
      const step = bubbles[1].offsetLeft - bubbles[0].offsetLeft; // negative in RTL
      const w = bubbles[0].offsetWidth;
      const first = bubbles[0].offsetLeft + w / 2;
      // ease between stops so each sector settles in the centre
      const f = Math.floor(x), snap = f + ease(clamp((x - f - 0.2) / 0.6));
      track.style.transform = "translateX(" + (-(first + step * snap)).toFixed(1) + "px)";
      mark(bubbles, "sec", i); mark($$(".tk-sec-copy p"), "sec", i);
    }
  };

  let queued = false;
  function update() {
    queued = false;
    if (!root.classList.contains("tk-live")) return;
    pins.forEach(function (el) {
      const r = el.getBoundingClientRect();
      if (r.bottom > -200 && r.top < innerHeight + 200) scenes[el.dataset.pin](progress(el), el);
    });
    if (scrollY < innerHeight) heroImg.style.transform = "translateY(" + (scrollY * 0.09).toFixed(1) + "px)";
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  function setMotion() {
    root.classList.toggle("tk-live", !calm.matches);
    if (calm.matches) { track.style.transform = ""; heroImg.style.transform = ""; $$("[data-words] span").forEach((s) => s.style.removeProperty("--o")); $(".tk-statement p").style.removeProperty("--s"); }
    update();
  }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  calm.addEventListener("change", setMotion);

  function goto(i) {
    const el = $("#solutions"), hd = headerH();
    const range = el.offsetHeight - (innerHeight - hd);
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - hd + range * ((i + 0.5) / steps.length), behavior: calm.matches ? "auto" : "smooth" });
  }
  $$("[data-goto]").forEach((b) => b.addEventListener("click", () => goto(Number(b.dataset.goto))));
  $$(".tk-petal").forEach((b) => b.addEventListener("click", () => goto(Number(b.dataset.step))));

  /* Up / down: long scenes have a stop at each readable moment */
  const moveBtns = $$("[data-move]");
  const scenesStops = { intro: [0.36, 0.95], solutions: tabs.map((t) => (Number(t.dataset.goto) + 0.5) / steps.length), sectors: [0] };
  function stops() {
    const hd = headerH(), max = root.scrollHeight - innerHeight, live = root.classList.contains("tk-live");
    const list = [0];
    $$("main > section[id]").forEach(function (el) {
      if (el.id === "hero") return;
      const top = el.getBoundingClientRect().top + scrollY - hd, key = el.dataset.pin;
      if (live && key) scenesStops[key].forEach((q) => list.push(top + (el.offsetHeight - (innerHeight - hd)) * q));
      else list.push(top);
    });
    list.push(max);
    return list.map((v) => Math.round(Math.min(v, max))).filter((v, i, a) => i === 0 || v - a[i - 1] > 40);
  }
  const edges = function () {
    moveBtns[0].disabled = scrollY < 10;
    moveBtns[1].disabled = scrollY > root.scrollHeight - innerHeight - 10;
  };
  moveBtns.forEach((b) => b.addEventListener("click", function () {
    const y = scrollY, list = stops();
    const to = b.dataset.move === "1" ? list.find((v) => v > y + 12) : list.filter((v) => v < y - 12).pop();
    if (to !== undefined) scrollTo({ top: to, behavior: calm.matches ? "auto" : "smooth" });
  }));
  addEventListener("scroll", edges, { passive: true });
  edges();

  const io = new IntersectionObserver(function (list) {
    list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.35 });
  $$(".tk-stepc").forEach((el) => io.observe(el));
  $$(".reveal").forEach((el) => el.classList.add("in"));

  /* ---------- Use cases ---------- */
  const uses = $$(".tk-use"), fig = $("#use-fig"), figHome = fig.parentNode, narrow = matchMedia("(max-width: 1023px)");
  const placeFig = function () {
    const open = $(".tk-use.open");
    if (narrow.matches && open) $(".tk-use-body > div", open).append(fig); else figHome.append(fig);
  };
  uses.forEach(function (li) {
    $("button", li).addEventListener("click", function () {
      if (li.classList.contains("open")) return; // one stays open so the picture always has a caption
      uses.forEach(function (o) {
        const on = o === li;
        o.classList.toggle("open", on);
        $("button", o).setAttribute("aria-expanded", on);
      });
      fig.dataset.slotId = "tk-use-" + li.dataset.use;
      syncImages();
      $$("img", fig).forEach((im) => im.classList.toggle("on", im.dataset.use === li.dataset.use));
      placeFig();
    });
  });
  narrow.addEventListener("change", placeFig);
  placeFig();

  /* ---------- Header and dialog ---------- */
  const nav = $("#primary-nav"), menu = $("#menu-toggle"), dlg = $("#quote-dialog"), toast = $("#aag-toast");
  const toggleMenu = function (on) { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); menu.textContent = on ? "✕" : "☰"; };
  menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  $("#language-toggle").addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));
  $$("[data-quote], #header-demo-btn, #cta-demo-btn, #footer-demo-btn").forEach((b) => b.addEventListener("click", () => dlg.showModal()));
  $$("#close-quote-dialog, #cancel-quote-btn").forEach((b) => b.addEventListener("click", () => dlg.close()));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  let toastTimer = null;
  function say(title, body) {
    $("#toast-title").textContent = title[lang];
    $("#toast-body").textContent = body[lang];
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3500);
  }
  $("#quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    dlg.close();
    // Nothing is sent yet, so do not tell the visitor that it was received
    say({ ar: "شكراً لاهتمامكم", en: "Thank you for your interest" },
      { ar: "استقبال الطلبات من هذه الصفحة سيُفعّل قريباً.", en: "Requests through this page will be enabled soon." });
  });

  /* ---------- Editor: images and texts (store and publishing are in site.js) ---------- */
  const NAMES = {
    "logo-header": ["شعار الهيدر", "Header logo"], "logo-footer": ["شعار الفوتر", "Footer logo"],
    "tk-hero": ["مبنى الواجهة", "Hero building"], "tk-room": ["المكتب داخل الدائرة", "Room inside the circle"],
    "tk-link": ["طريقة الربط أو شاشة المنصة", "Connection or platform screen"]
  };
  const slots = ["logo-header", "logo-footer"].concat($$("[data-slot-img]").map((im) => im.dataset.slotImg)).map(function (id) {
    const im = $('[data-slot-img="' + id + '"]');
    if (im) im.dataset.original = im.getAttribute("src");
    const pill = im && $(".slot-size-pill", im.closest("[data-slot-id]"));
    const label = im && im.closest("li") && $("h3", im.closest("li"));
    const use = im && im.dataset.use && $('.tk-use[data-use="' + im.dataset.use + '"] h3 span[data-ar]');
    const src = label || use;
    return { id: id, img: im, dims: pill ? pill.textContent : "480 × 100 px", name: NAMES[id] || (src ? [src.dataset.ar, src.dataset.en] : [id, id]) };
  });

  function syncImages() {
    slots.forEach(function (s) {
      const rec = state.images[s.id];
      if (s.img) {
        const src = rec ? rec.dataUrl : s.img.dataset.original;
        if (s.img.getAttribute("src") !== src) s.img.src = src;
        const box = s.img.closest("[data-slot-id]");
        if (box.dataset.slotId === s.id) box.classList.toggle("has-image", Boolean(rec));
      } else {
        const im = $("#custom-" + s.id);
        im.closest("[data-slot-id]").classList.toggle("has-image", Boolean(rec));
        im.classList.toggle("is-loaded", Boolean(rec));
        if (rec) { im.src = rec.dataUrl; im.style.objectFit = rec.fit || "contain"; }
      }
    });
    $("#studio-progress-pill").textContent = slots.filter((s) => state.images[s.id]).length + " / " + slots.length;
  }

  async function store() { await AAG.save(PAGE, state); syncImages(); }

  const picker = $("#universal-file-input");
  let target = null;
  function pick(id) { target = id; picker.value = ""; picker.click(); }
  async function place(id, file) {
    const slot = slots.find((s) => s.id === id);
    if (!slot || !file) return;
    try {
      state.images[id] = { dataUrl: await AAG.prepareImage(file, slot.dims), fit: "contain" };
    } catch (e) {
      say({ ar: "تعذّر قراءة الصورة", en: "Unsupported image" }, { ar: "استخدم PNG أو JPG أو WebP أو SVG.", en: "Use PNG, JPG, WebP or SVG." });
      return;
    }
    await store();
    say({ ar: "تم وضع الصورة", en: "Image saved" }, { ar: "حُفظت في متصفحك. اضغط «نشر الصور» لتظهر للزوار.", en: "Saved in your browser. Press Publish to show it to visitors." });
  }
  picker.addEventListener("change", () => place(target, picker.files[0]));

  document.addEventListener("click", async function (e) {
    const go = e.target.closest("[data-d-go]"), up = e.target.closest("[data-d-up]");
    if (up) return pick(up.dataset.dUp);
    if (go) return locate(go.dataset.dGo);
    if (!editing) return;
    const box = e.target.closest("[data-slot-id]");
    if (!box) return;
    e.preventDefault();
    const act = e.target.closest("[data-action]"), id = box.dataset.slotId;
    if (act && act.dataset.action === "reset") {
      delete state.images[id];
      await store();
    } else pick(id);
  });
  ["dragover", "dragleave", "drop"].forEach((type) => document.addEventListener(type, function (e) {
    const box = editing && e.target.closest && e.target.closest("[data-slot-id]");
    if (!box) return;
    if (type !== "dragleave") e.preventDefault();
    box.classList.toggle("is-dragover", type === "dragover");
    if (type === "drop") place(box.dataset.slotId, e.dataTransfer.files[0]);
  }));

  document.addEventListener("focusout", async function (e) {
    const el = editing && e.target.closest && e.target.closest("[data-editable-key]");
    if (!el) return;
    const key = lang + "_" + el.dataset.editableKey, text = el.textContent.trim();
    if (!text || text === (state.texts[key] || el.dataset[lang])) return;
    state.texts[key] = text;
    await store();
  });

  function setEditing(on) {
    editing = on;
    document.body.classList.toggle("edit-mode", on);
    document.body.classList.toggle("preview-mode", !on);
    $("#btn-mode-edit").classList.toggle("active", on);
    $("#btn-mode-preview").classList.toggle("active", !on);
    $$("[data-editable-key]").forEach(function (el) { if (on) el.contentEditable = "true"; else el.removeAttribute("contenteditable"); });
  }

  const drawer = $("#aag-drawer"), backdrop = $("#drawer-backdrop"), resetDlg = $("#reset-dialog");
  const showDrawer = (on) => { drawer.classList.toggle("open", on); backdrop.classList.toggle("open", on); };
  function renderDrawer() {
    const L = lang === "ar" ? 0 : 1;
    $("#drawer-slots-container").innerHTML = '<div class="drawer-slot-list">' + slots.map(function (s) {
      const rec = state.images[s.id], src = rec ? rec.dataUrl : s.img ? s.img.dataset.original : "";
      return '<div class="drawer-item' + (rec ? " filled" : "") + '"><div class="drawer-thumb">' + (src ? '<img src="' + src + '" alt="">' : "<span>LOGO</span>") +
        '</div><div class="drawer-meta"><strong>' + s.name[L] + "</strong><span>" + s.dims + '</span></div><div class="drawer-btns">' +
        '<button type="button" class="d-btn upload" data-d-up="' + s.id + '">' + ["رفع", "Upload"][L] + "</button>" +
        '<button type="button" class="d-btn" data-d-go="' + s.id + '">' + ["انتقال", "Locate"][L] + "</button></div></div>";
    }).join("") + "</div>";
  }
  function locate(id) {
    showDrawer(false);
    if (id.startsWith("tk-use-")) $('.tk-use[data-use="' + id.slice(7) + '"] button').click();
    const box = $('[data-slot-id="' + id + '"]');
    if (id === "tk-room" && root.classList.contains("tk-live")) {
      const el = $("#intro"), hd = headerH();
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - hd + (el.offsetHeight - innerHeight + hd) * 0.95 });
    } else box.scrollIntoView({ block: "center" });
  }

  $("#btn-mode-edit").addEventListener("click", () => setEditing(true));
  $("#btn-mode-preview").addEventListener("click", () => setEditing(false));
  $("#btn-open-drawer").addEventListener("click", () => { renderDrawer(); showDrawer(true); });
  $("#btn-close-drawer").addEventListener("click", () => showDrawer(false));
  backdrop.addEventListener("click", () => showDrawer(false));
  $("#btn-export-html").addEventListener("click", () => AAG.publish());
  $("#btn-reset-all").addEventListener("click", () => resetDlg.showModal());
  $$("#close-reset-dialog, #cancel-reset-btn").forEach((b) => b.addEventListener("click", () => resetDlg.close()));
  $("#confirm-reset-btn").addEventListener("click", async function () {
    state = await AAG.reset(PAGE);
    resetDlg.close();
    setLang(lang);
    syncImages();
  });

  /* ---------- Start (site.js switches to English afterwards if that was the last choice) ---------- */
  setLang("ar");
  setEditing(editing);
  setMotion();
  document.fonts.ready.then(update);
  AAG.load(PAGE).then(function (s) { state = s; setLang(lang); syncImages(); });
})();
