/* Shared by every page: editor switch, image/text store, publish package, language memory. */
window.AAG = (function () {
  "use strict";

  // GitHub upload page shown after "publish". Update it if the repository moves.
  const UPLOAD_URL = "https://github.com/Nassert22/aag-website/upload/main";

  const SHARED = "shared"; // logos are uploaded once and used on every page
  const isShared = function (slot) { return slot === "logo-header" || slot === "logo-footer"; };
  const published = Object.assign({ version: "", pages: {} }, window.AAG_CONTENT);
  const clone = function (v) { return JSON.parse(JSON.stringify(v)); };
  const same = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };
  const isAr = function () { return document.documentElement.lang !== "en"; };

  /* ---------- Editor switch ----------
     On: opened from disk, on localhost, or with ?edit (kept for the tab). Off: ?edit=0 and all visitors.
     This only hides tools; edits stay in the editor's own browser until published. */
  const editor = (function () {
    const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
    const param = new URLSearchParams(location.search).get("edit");
    let flag = param;
    try {
      if (param !== null) sessionStorage.setItem("aag_edit", param);
      else flag = sessionStorage.getItem("aag_edit");
    } catch (e) { /* storage blocked */ }
    return flag === null ? local : flag !== "0";
  })();

  if (editor) {
    document.body.classList.remove("clean-exported", "preview-mode");
    document.body.classList.add("edit-mode");
  }

  /* ---------- Draft store (IndexedDB) ---------- */
  let dbPromise = null;
  function db() {
    if (!dbPromise) {
      dbPromise = new Promise(function (resolve, reject) {
        const req = indexedDB.open("aag_site", 1);
        req.onupgradeneeded = function () { req.result.createObjectStore("drafts"); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    }
    return dbPromise;
  }

  async function run(mode, fn) {
    const store = (await db()).transaction("drafts", mode).objectStore("drafts");
    return new Promise(function (resolve, reject) {
      const req = fn(store);
      store.transaction.oncomplete = function () { resolve(req.result); };
      store.transaction.onerror = store.transaction.onabort = function () { reject(store.transaction.error); };
    });
  }
  const read = function (key) { return run("readonly", function (s) { return s.get(key); }); };
  const write = function (key, value) { return run("readwrite", function (s) { return s.put(value, key); }); };
  const drop = function (key) { return run("readwrite", function (s) { return s.delete(key); }); };

  const base = function (page) { return Object.assign({ images: {}, texts: {} }, clone(published.pages[page] || {})); };

  // Published content with this browser's unpublished changes on top.
  async function merged(page) {
    const state = base(page);
    if (!editor) return state;
    const draft = await read(page);
    if (!draft) return state;
    (draft.removed || []).forEach(function (slot) { delete state.images[slot]; });
    Object.keys(draft.images || {}).forEach(function (slot) {
      const rec = draft.images[slot];
      if (rec.dataUrl) state.images[slot] = rec;
      else if (state.images[slot]) Object.assign(state.images[slot], rec); // fit/position change only
    });
    Object.assign(state.texts, draft.texts);
    if (draft.partnerCount) state.partnerCount = draft.partnerCount;
    return state;
  }

  async function saveDraft(page, state) {
    const pub = base(page);
    const draft = { images: {}, removed: [], texts: {} };
    Object.keys(state.images).forEach(function (slot) {
      const rec = state.images[slot];
      const old = pub.images[slot];
      if (old && same(old, rec)) return;
      const saved = Object.assign({}, rec);
      if (!rec.dataUrl.startsWith("data:")) delete saved.dataUrl;
      draft.images[slot] = saved;
    });
    draft.removed = Object.keys(pub.images).filter(function (slot) { return !state.images[slot]; });
    Object.keys(state.texts || {}).forEach(function (k) {
      if (pub.texts[k] !== state.texts[k]) draft.texts[k] = state.texts[k];
    });
    if (state.partnerCount) draft.partnerCount = state.partnerCount;
    await write(page, draft);
  }

  // Once the exported package is live, the matching drafts are no longer needed.
  async function dropPublishedDrafts() {
    const sent = await read("_sent");
    if (!sent || sent.dirty || !published.version || sent.version !== published.version) return;
    await run("readwrite", function (s) { return s.clear(); });
  }

  let warned = false;
  function warn(ar, en) {
    if (warned) return;
    warned = true;
    alert(isAr() ? ar : en);
  }

  async function load(page) {
    let state, shared;
    try {
      if (editor) await dropPublishedDrafts();
      state = await merged(page);
      shared = await merged(SHARED);
    } catch (e) {
      state = base(page);
      shared = base(SHARED);
    }
    Object.assign(state.images, shared.images);
    if (page === "home" && !state.partnerCount) state.partnerCount = 5;
    return state;
  }

  async function save(page, state) {
    const own = Object.assign({}, state, { images: {} });
    const shared = { images: {}, texts: {} };
    Object.keys(state.images).forEach(function (slot) {
      (isShared(slot) ? shared : own).images[slot] = state.images[slot];
    });
    try {
      await saveDraft(page, own);
      await saveDraft(SHARED, shared);
      const sent = await read("_sent");
      if (sent && !sent.dirty) await write("_sent", { version: sent.version, dirty: true });
    } catch (e) {
      warn("تعذّر حفظ الصورة في هذا المتصفح (وضع التصفح الخاص أو امتلاء المساحة). ستختفي عند تحديث الصفحة.",
        "This browser could not save the image (private mode or full storage). It will be lost on refresh.");
    }
  }

  // Drops this page's unpublished changes. Logos stay: they belong to every page.
  async function reset(page) {
    try { await drop(page); } catch (e) { /* nothing stored */ }
    return load(page);
  }

  /* ---------- Image preparation ----------
     Resizes photos to 1.5x their slot (sharp on high-density screens) and stores WebP. */
  function readFile(file) {
    return new Promise(function (resolve, reject) {
      const r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = function () { reject(r.error); };
      r.readAsDataURL(file);
    });
  }

  async function prepareImage(file, dims) {
    const isSvg = file.type === "image/svg+xml" || /\.svg$/i.test(file.name);
    if (!isSvg && !file.type.startsWith("image/")) throw new Error("not an image");
    const original = await readFile(isSvg ? new Blob([file], { type: "image/svg+xml" }) : file);
    const img = new Image();
    img.src = original;
    await img.decode();
    if (isSvg || file.type === "image/gif") return original;

    const size = String(dims || "1600 × 1600").match(/\d+/g).map(Number);
    const scale = Math.min(1, Math.max(size[0] * 1.5 / img.naturalWidth, size[1] * 1.5 / img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    let out = canvas.toDataURL("image/webp", 0.86);
    // Safari has no WebP encoder: keep JPEG as JPEG, anything else as PNG (transparency)
    if (!out.startsWith("data:image/webp") && file.type === "image/jpeg") out = canvas.toDataURL("image/jpeg", 0.86);
    const webSafe = /^data:image\/(png|jpeg|webp|avif)/.test(original);
    return webSafe && original.length < out.length ? original : out;
  }

  /* ---------- Publish package (ZIP) ---------- */
  const crcTable = Array.from({ length: 256 }, function (_, n) {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1;
    return n >>> 0;
  });
  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  // Images are already compressed, so entries are stored as they are.
  function zip(files) {
    const enc = new TextEncoder();
    const now = new Date();
    const time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1;
    const date = (now.getFullYear() - 1980) << 9 | (now.getMonth() + 1) << 5 | now.getDate();
    const parts = [], central = [];
    let offset = 0;
    function header(sig, fields) {
      const v = new DataView(new ArrayBuffer(4 + fields.reduce(function (n, f) { return n + f[0]; }, 0)));
      v.setUint32(0, sig, true);
      let p = 4;
      fields.forEach(function (f) {
        if (f[0] === 2) v.setUint16(p, f[1], true); else v.setUint32(p, f[1], true);
        p += f[0];
      });
      return new Uint8Array(v.buffer);
    }
    files.forEach(function (f) {
      const name = enc.encode(f.name);
      const common = [[2, 20], [2, 0x0800], [2, 0], [2, time], [2, date], [4, crc32(f.bytes)],
        [4, f.bytes.length], [4, f.bytes.length], [2, name.length], [2, 0]];
      const local = header(0x04034B50, common);
      parts.push(local, name, f.bytes);
      central.push(header(0x02014B50, [[2, 20]].concat(common, [[2, 0], [2, 0], [2, 0], [4, 0], [4, offset]])), name);
      offset += local.length + name.length + f.bytes.length;
    });
    const dirSize = central.reduce(function (n, c) { return n + c.length; }, 0);
    const end = header(0x06054B50, [[2, 0], [2, 0], [2, files.length], [2, files.length], [4, dirSize], [4, offset], [2, 0]]);
    return new Blob(parts.concat(central, [end]), { type: "application/zip" });
  }

  const EXT = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "image/svg+xml": "svg", "image/gif": "gif", "image/avif": "avif" };

  async function buildPackage() {
    const keys = (await run("readonly", function (s) { return s.getAllKeys(); })).filter(function (k) { return k[0] !== "_"; });
    const names = Array.from(new Set(Object.keys(published.pages).concat(keys)));
    const version = new Date().toISOString();
    const files = [];
    const pages = {};
    for (const page of names) {
      const state = await merged(page);
      Object.keys(state.images).forEach(function (slot) {
        const rec = state.images[slot];
        if (!rec.dataUrl.startsWith("data:")) return; // already in the repository
        const mime = rec.dataUrl.slice(5, rec.dataUrl.indexOf(";"));
        const raw = atob(rec.dataUrl.slice(rec.dataUrl.indexOf(",") + 1));
        const bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        const path = "assets/images/uploads/" + page + "/" + slot + "." + (EXT[mime] || "png");
        files.push({ name: path, bytes: bytes });
        rec.dataUrl = path + "?v=" + Date.parse(version); // new address so visitors don't see a cached old image
      });
      pages[page] = state;
    }
    const js = '/* Published images and text edits. Generated by the "نشر الصور" button: replace, don\'t edit. */\n' +
      "window.AAG_CONTENT = " + JSON.stringify({ version: version, pages: pages }, null, 2) + ";\n";
    files.unshift({ name: "assets/content.js", bytes: new TextEncoder().encode(js) });
    return { blob: zip(files), version: version, images: files.length - 1, empty: !keys.length };
  }

  function publishDialog(pkg) {
    const ar = isAr();
    const dlg = document.createElement("dialog");
    dlg.className = "aag-modal publish-dialog";
    dlg.innerHTML =
      '<div class="modal-head"><h3>' + (ar ? "باقي خطوة واحدة للنشر" : "One step left to publish") + '</h3>' +
      '<button type="button" class="modal-close" aria-label="' + (ar ? "إغلاق" : "Close") + '">✕</button></div>' +
      '<div class="modal-body"><p>' +
      (ar ? "تم تنزيل ملف <b>aag-images.zip</b> وفيه تعديلاتك من كل الصفحات (صور جديدة: " + pkg.images + ")."
          : "<b>aag-images.zip</b> was downloaded with your changes from every page (new images: " + pkg.images + ").") +
      "</p><ol>" +
      (ar ? "<li>فك ضغط الملف، وستجد بداخله مجلد <code>assets</code>.</li><li>افتح صفحة الرفع في GitHub واسحب مجلد <code>assets</code> إليها كما هو.</li><li>اضغط <b>Commit changes</b>. تظهر الصور للزوار بعد دقائق.</li>"
          : "<li>Unzip the file. It contains an <code>assets</code> folder.</li><li>Open the GitHub upload page and drag the <code>assets</code> folder onto it.</li><li>Press <b>Commit changes</b>. Visitors see the images within minutes.</li>") +
      '</ol><div class="modal-actions"><a class="button-red" target="_blank" rel="noopener" href="' + UPLOAD_URL + '">' +
      (ar ? "افتح صفحة الرفع في GitHub ↗" : "Open GitHub upload page ↗") + "</a></div></div>";
    dlg.querySelector(".modal-close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("close", function () { dlg.remove(); });
    document.body.appendChild(dlg);
    dlg.showModal();
  }

  async function publish() {
    let pkg;
    try {
      pkg = await buildPackage();
    } catch (e) {
      alert(isAr() ? "تعذّر تجهيز ملف النشر: " + e.message : "Could not build the package: " + e.message);
      return;
    }
    if (pkg.empty) {
      alert(isAr() ? "لا توجد تعديلات جديدة للنشر. أضف صورة أولاً." : "Nothing new to publish. Add an image first.");
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(pkg.blob);
    a.download = "aag-images.zip";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    await write("_sent", { version: pkg.version, dirty: false });
    publishDialog(pkg);
  }

  /* ---------- Remember the chosen language across pages ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("language-toggle");
    try {
      if (localStorage.getItem("aag_lang") === "en" && isAr()) btn.click();
      btn.addEventListener("click", function () { localStorage.setItem("aag_lang", isAr() ? "ar" : "en"); });
    } catch (e) { /* storage blocked */ }
  });

  return { editor: editor, load: load, save: save, reset: reset, prepareImage: prepareImage, publish: publish };
})();
