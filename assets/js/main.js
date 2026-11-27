/* Ali Baba concept landing page - vanilla JS, classic script (file:// safe).
   No modules, no fetch, no network requests. All demo data lives in this file. */
(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  /* ---------- helpers ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const rtl = getComputedStyle(root).direction === "rtl";
  const nf = new Intl.NumberFormat("fa-IR");
  const nfPlain = new Intl.NumberFormat("fa-IR", { useGrouping: false });
  const faDigits = (s) => String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const NS = "http://www.w3.org/2000/svg";
  const behavior = () => (reduceMotion.matches ? "auto" : "smooth");

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(name) {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("class", "icon");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    const u = document.createElementNS(NS, "use");
    u.setAttribute("href", "#icon-" + name);
    s.appendChild(u);
    return s;
  }

  const liveEl = $("#live-status");
  function live(msg) {
    liveEl.textContent = "";
    setTimeout(() => { liveEl.textContent = msg; }, 60);
  }

  function toast(msg) {
    const region = $("#toast-region");
    while (region.children.length >= 3) region.firstChild.remove();
    const t = el("div", "toast", msg);
    region.appendChild(t);
    setTimeout(() => {
      t.classList.add("is-leaving");
      setTimeout(() => t.remove(), 350);
    }, 3600);
  }

  /* ---------- header, progress, back-to-top ---------- */
  const header = $("#site-header");
  const bar = $("#progress-bar");
  const toTop = $("#to-top");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 8);
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    toTop.hidden = y < 700;
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: behavior() });
    const brand = $(".brand");
    if (brand) brand.focus({ preventScroll: true });
  });

  /* Hide the mobile sticky CTA while the search console or footer is visible */
  const sticky = $("#sticky-cta");
  if (sticky && "IntersectionObserver" in window) {
    const seen = new Set();
    const stickyIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      const hide = seen.size > 0;
      sticky.classList.toggle("is-hidden", hide);
      sticky.inert = hide;
    });
    [$("#search"), $("#footer")].forEach((n) => n && stickyIO.observe(n));
  }

  /* ---------- mobile menu (native dialog) ---------- */
  const menu = $("#menu-dialog");
  const menuBtn = $("[data-open-menu]");
  menuBtn.setAttribute("aria-expanded", "false");
  let menuOpener = null;
  const menuIsOpen = () => menu.hasAttribute("open");

  function closeMenu() {
    if (!menuIsOpen()) return;
    menuBtn.setAttribute("aria-expanded", "false");
    if (typeof menu.close === "function") menu.close();
    else menu.removeAttribute("open");
  }
  $("[data-open-menu]").addEventListener("click", (e) => {
    menuOpener = e.currentTarget;
    menuOpener.setAttribute("aria-expanded", "true");
    if (typeof menu.showModal === "function") menu.showModal();
    else menu.setAttribute("open", "");
  });
  menu.addEventListener("click", (e) => {
    if (e.target === menu || e.target.closest("[data-close-menu]")) closeMenu();
    else if (e.target.closest("a")) { menuOpener = null; closeMenu(); }
  });
  menu.addEventListener("close", () => {
    menuBtn.setAttribute("aria-expanded", "false");
    if (menuOpener) menuOpener.focus();
  });

  /* ---------- toast for unimplemented links ---------- */
  document.addEventListener("click", (e) => {
    const demo = e.target.closest("[data-demo-link]");
    if (!demo) return;
    e.preventDefault();
    if (menuIsOpen()) { menuOpener = null; closeMenu(); }
    toast("این بخش در نسخه دمو فعال نیست.");
  });

  /* ---------- search console state ---------- */
  const form = $("#search-form");
  const grid = $(".console__grid", form);
  const origin = $("#f-origin");
  const dest = $("#f-dest");
  const dep = $("#f-depart");
  const ret = $("#f-return");
  const formError = $("#form-error");
  const resultsBox = $("#results");
  const fieldOrigin = $("#field-origin");
  const swapBtn = $("#swap-btn");

  const base = {
    o: "مبدأ", d: "مقصد", dep: "تاریخ رفت", ret: "تاریخ برگشت",
    op: "مثلاً تهران", dp: "مثلاً مشهد", pl: "مسافران", origin: true, req: false, strict: false
  };
  const TABS = {
    domestic: Object.assign({}, base),
    international: Object.assign({}, base, { dp: "مثلاً استانبول" }),
    train: Object.assign({}, base),
    bus: Object.assign({}, base),
    hotel: Object.assign({}, base, {
      origin: false, d: "شهر یا مقصد اقامت", dep: "تاریخ ورود", ret: "تاریخ خروج",
      req: true, strict: true, pl: "مهمانان"
    }),
    tour: Object.assign({}, base, {
      origin: false, d: "مقصد تور", dep: "تاریخ شروع", ret: "تاریخ پایان",
      dp: "مثلاً استانبول"
    })
  };

  /* Demo data only: generic names, invented prices (all rows carry data-demo) */
  const DEMO = {
    domestic: {
      c: ["ایرلاین نمونه الف", "ایرلاین نمونه ب", "ایرلاین نمونه ج"],
      t: ["06:30 – 08:00", "13:15 – 14:45", "20:40 – 22:10"],
      x: ["پرواز مستقیم", "پرواز مستقیم", "پرواز مستقیم"],
      p: [2100000, 2450000, 1850000]
    },
    international: {
      c: ["ایرلاین نمونه الف", "ایرلاین نمونه ب", "ایرلاین نمونه ج"],
      t: ["02:10 – 05:20", "11:45 – 15:05", "19:30 – 22:50"],
      x: ["پرواز مستقیم", "با یک توقف", "پرواز مستقیم"],
      p: [12500000, 10900000, 13800000]
    },
    train: {
      c: ["قطار نمونه الف", "قطار نمونه ب", "قطار نمونه ج"],
      t: ["19:00 – 07:30", "21:15 – 09:45", "08:30 – 21:00"],
      x: ["کوپه ۴ تخته", "کوپه ۶ تخته", "صندلی نشسته"],
      p: [1350000, 1180000, 980000]
    },
    bus: {
      c: ["اتوبوسرانی نمونه الف", "اتوبوسرانی نمونه ب", "اتوبوسرانی نمونه ج"],
      t: ["22:00 – 06:30", "23:30 – 08:00", "07:00 – 15:30"],
      x: ["صندلی ویژه", "صندلی تخت‌شو", "صندلی معمولی"],
      p: [780000, 650000, 520000]
    },
    hotel: {
      c: ["هتل نمونه الف", "هتل نمونه ب", "اقامتگاه نمونه ج"],
      t: ["", "", ""],
      x: ["صبحانه همراه", "قوانین کنسلی در جزئیات", "نزدیک به مرکز شهر"],
      p: [3200000, 2400000, 1700000]
    },
    tour: {
      c: ["تور نمونه الف", "تور نمونه ب", "تور نمونه ج"],
      t: ["3 روز", "5 روز", "7 روز"],
      x: ["همراه با اقامت", "اقامت و ترانسفر", "اقامت و بلیط رفت‌وبرگشت"],
      p: [9800000, 16500000, 24000000]
    }
  };

  let current = "domestic";
  const pax = { adults: 1, children: 0, infants: 0 };

  /* ---------- field errors ---------- */
  function setErr(input, msg) {
    const f = input.closest(".field");
    const e = $(".field__error", f);
    if (msg) {
      e.textContent = msg; e.hidden = false;
      f.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
    } else {
      e.textContent = ""; e.hidden = true;
      f.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
    }
    return !msg;
  }
  [origin, dest, dep, ret].forEach((inp) => {
    inp.addEventListener("input", () => { setErr(inp, ""); formError.hidden = true; });
  });

  /* ---------- Persian date hints ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parseDate = (v) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  let faFmt = null;
  try {
    faFmt = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  } catch (err) { faFmt = null; }

  function updateHint(input) {
    const id = input.getAttribute("aria-describedby").split(" ")[0];
    const h = $("#" + id);
    const d = parseDate(input.value);
    h.textContent = d && faFmt ? faFmt.format(d) : "تاریخ شمسی اینجا نمایش داده می‌شود.";
  }
  const todayStr = iso(new Date());
  dep.min = todayStr;
  ret.min = todayStr;
  dep.addEventListener("change", () => { ret.min = dep.value || todayStr; updateHint(dep); updateHint(ret); });
  ret.addEventListener("change", () => updateHint(ret));
  updateHint(dep);
  updateHint(ret);

  /* ---------- tabs ---------- */
  const tabs = $$(".tab", form);
  const tablist = $("#console-tabs");
  const panel = $("#console-panel");

  function setLabel(forId, text, optional) {
    const lab = $('label[for="' + forId + '"]');
    lab.textContent = text;
    if (optional) {
      lab.append(" ", el("span", "field__opt", "(اختیاری)"));
    }
  }

  function activate(key) {
    if (!TABS[key]) return;
    current = key;
    const c = TABS[key];
    tabs.forEach((t) => {
      const on = t.dataset.tab === key;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) panel.setAttribute("aria-labelledby", t.id);
    });

    setLabel("f-origin", c.o);
    setLabel("f-dest", c.d);
    setLabel("f-depart", c.dep);
    setLabel("f-return", c.ret, !c.req);
    $("#pax-label").textContent = c.pl;
    origin.placeholder = c.op;
    dest.placeholder = c.dp;
    origin.required = c.origin;
    ret.required = c.req;

    const off = !c.origin;
    fieldOrigin.classList.toggle("is-off", off);
    fieldOrigin.hidden = off;
    swapBtn.classList.toggle("is-off", off);
    swapBtn.hidden = off;
    grid.classList.toggle("is-compact", off);

    [origin, dest, dep, ret].forEach((i) => setErr(i, ""));
    formError.hidden = true;
    resultsBox.hidden = true;
    $("#results-list").textContent = "";
  }

  tabs.forEach((t) => t.addEventListener("click", () => activate(t.dataset.tab)));
  tablist.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const fwd = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    let n = -1;
    if (e.key === fwd) n = (i + 1) % tabs.length;
    else if (e.key === back) n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    if (n < 0) return;
    e.preventDefault();
    activate(tabs[n].dataset.tab);
    tabs[n].focus();
  });

  /* Links that jump to the console and pre-select a tab / destination */
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-tab-link]");
    if (!link) return;
    activate(link.dataset.tabLink);
    const fill = link.dataset.fillDest;
    if (fill) {
      dest.value = fill;
      setErr(dest, "");
      const next = TABS[current].origin && !origin.value.trim() ? origin : dep;
      next.focus({ preventScroll: true });
    }
  });

  /* ---------- swap ---------- */
  swapBtn.addEventListener("click", () => {
    const a = origin.value;
    origin.value = dest.value;
    dest.value = a;
    swapBtn.classList.toggle("is-spun");
    setErr(origin, ""); setErr(dest, "");
    live("مبدأ و مقصد جابه‌جا شد.");
  });

  /* ---------- passenger stepper ---------- */
  const fieldPax = $("#field-pax");
  const paxBtn = $("#pax-btn");
  const paxPop = $("#pax-popover");

  function renderPax() {
    const { adults: a, children: c, infants: i } = pax;
    const total = a + c;
    const rules = {
      adults: { minus: a > 1 && a > i, plus: total < 9 },
      children: { minus: c > 0, plus: total < 9 && c < 8 },
      infants: { minus: i > 0, plus: i < 4 && i < a }
    };
    $$(".stepper", paxPop).forEach((s) => {
      const k = s.dataset.pax;
      $("#val-" + k).textContent = nfPlain.format(pax[k]);
      const [minus, plus] = $$(".stepper__btn", s);
      minus.disabled = !rules[k].minus;
      plus.disabled = !rules[k].plus;
    });
    const parts = [nfPlain.format(a) + " بزرگسال"];
    if (c) parts.push(nfPlain.format(c) + " کودک");
    if (i) parts.push(nfPlain.format(i) + " نوزاد");
    $("#pax-summary").textContent = parts.join("، ");
  }
  function paxToggle(open) {
    paxPop.hidden = !open;
    paxBtn.setAttribute("aria-expanded", String(open));
  }
  paxBtn.addEventListener("click", () => paxToggle(paxPop.hidden));
  paxPop.addEventListener("click", (e) => {
    const btn = e.target.closest(".stepper__btn");
    if (!btn || btn.disabled) return;
    const s = btn.closest(".stepper");
    pax[s.dataset.pax] += Number(btn.dataset.step);
    renderPax();
    if (btn.disabled) $$(".stepper__btn", s).find((b) => !b.disabled)?.focus();
  });
  $("#pax-done").addEventListener("click", () => { paxToggle(false); paxBtn.focus(); });
  fieldPax.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !paxPop.hidden) {
      e.stopPropagation();
      paxToggle(false);
      paxBtn.focus();
    }
  });
  fieldPax.addEventListener("focusout", (e) => {
    if (!paxPop.hidden && e.relatedTarget && !fieldPax.contains(e.relatedTarget)) paxToggle(false);
  });
  document.addEventListener("click", (e) => {
    if (!paxPop.hidden && !fieldPax.contains(e.target)) paxToggle(false);
  });

  /* ---------- validation ---------- */
  function validate() {
    const c = TABS[current];
    const errs = [];
    const o = origin.value.trim();
    const d = dest.value.trim();
    const dd = parseDate(dep.value);
    const rd = parseDate(ret.value);
    const today = parseDate(todayStr);

    setErr(origin, "");
    if (c.origin && !o) errs.push([origin, "شهر مبدأ را وارد کنید."]);
    if (!d) errs.push([dest, c.origin ? "شهر مقصد را وارد کنید." : "مقصد را وارد کنید."]);
    else if (c.origin && o && o === d) errs.push([dest, "مبدأ و مقصد نباید یکی باشند."]);

    if (!dd) errs.push([dep, c.dep + " را انتخاب کنید."]);
    else if (dd < today) errs.push([dep, "تاریخ نمی‌تواند در گذشته باشد."]);

    if (c.req && !rd) errs.push([ret, c.ret + " را انتخاب کنید."]);
    else if (rd && dd && (c.strict ? rd <= dd : rd < dd)) {
      errs.push([ret, c.ret + (c.strict ? " باید بعد از " : " نمی‌تواند پیش از ") + c.dep + (c.strict ? " باشد." : " باشد.")]);
    }

    [dest, dep, ret].forEach((i) => setErr(i, ""));
    errs.forEach(([i, m]) => setErr(i, m));
    if (!errs.length) { formError.hidden = true; return null; }
    formError.textContent = "لطفاً " + nfPlain.format(errs.length) + " مورد علامت‌دار را اصلاح کنید.";
    formError.hidden = false;
    return errs[0][0];
  }

  /* ---------- demo results ---------- */
  function renderResults() {
    const c = TABS[current];
    const D = DEMO[current];
    const list = $("#results-list");
    list.textContent = "";

    const o = origin.value.trim();
    const d = dest.value.trim();
    const dd = parseDate(dep.value);
    const rd = parseDate(ret.value);
    const people = pax.adults + pax.children * 0.75;
    const rooms = Math.ceil((pax.adults + pax.children) / 2);
    const nights = dd && rd ? Math.max(1, Math.round((rd - dd) / 864e5)) : 1;
    const isHotel = current === "hotel";
    const headcount = pax.adults + pax.children + pax.infants;

    for (let i = 0; i < 3; i++) {
      const raw = isHotel ? D.p[i] * nights * rooms : D.p[i] * people;
      const price = Math.round(raw / 1000) * 1000;

      const li = el("li", "result");
      li.setAttribute("data-demo", "");

      const body = el("div", "result__body");
      body.appendChild(el("p", "result__carrier", D.c[i]));

      const route = el("p", "result__route");
      if (c.origin) {
        route.append(o, icon("arrow"), el("span", "visually-hidden", "به"), d);
      } else {
        route.append(isHotel ? "اقامت در " + d : "تور " + d);
      }
      body.appendChild(route);

      const meta = [];
      if (isHotel) meta.push(nfPlain.format(nights) + " شب");
      if (D.t[i]) meta.push(faDigits(D.t[i]));
      meta.push(D.x[i]);
      body.appendChild(el("p", "result__meta", faDigits(meta.join(" · "))));

      const side = el("div", "result__side");
      const p = el("p", "result__price");
      p.appendChild(el("bdi", null, nf.format(price) + " تومان"));
      p.appendChild(el("small", null, isHotel
        ? "برای " + nfPlain.format(nights) + " شب"
        : "برای " + nfPlain.format(headcount) + " نفر"));
      side.appendChild(p);
      const pick = el("button", "btn btn--ghost btn--small", "انتخاب پیشنهاد");
      pick.type = "button";
      pick.setAttribute("data-demo-link", "");
      side.appendChild(pick);

      li.append(body, side);
      list.appendChild(li);
    }

    resultsBox.hidden = false;
    const where = c.origin ? o + " به " + d : d;
    live(nfPlain.format(3) + " نتیجه نمونه برای " + where + " نمایش داده شد. این نتیجه‌ها نسخه دمو هستند.");
    resultsBox.scrollIntoView({ behavior: behavior(), block: "start" });
    $("#results-title").tabIndex = -1;
    $("#results-title").focus({ preventScroll: true });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad) { bad.focus(); resultsBox.hidden = true; return; }
    renderResults();
  });

  /* ---------- destinations rail ---------- */
  const rail = $("#dest-rail");
  function railStep(dir) {
    const card = $(".dest-card", rail);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(card.parentElement).columnGap) || 20;
    const w = card.getBoundingClientRect().width + gap;
    rail.scrollBy({ left: dir * w * (rtl ? -1 : 1), behavior: behavior() });
  }
  $("[data-rail-next]").addEventListener("click", () => railStep(1));
  $("[data-rail-prev]").addEventListener("click", () => railStep(-1));
  rail.addEventListener("keydown", (e) => {
    if (e.target !== rail) return;
    const fwd = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === fwd) { e.preventDefault(); railStep(1); }
    else if (e.key === back) { e.preventDefault(); railStep(-1); }
  });

  /* ---------- price alert ---------- */
  const af = $("#alert-form");
  const ae = $("#alert-email");
  const aok = $("#alert-success");
  af.addEventListener("submit", (e) => {
    e.preventDefault();
    aok.hidden = true;
    const v = ae.value.trim();
    let msg = "";
    if (!v) msg = "ایمیل را وارد کنید.";
    else if (!ae.checkValidity() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      msg = "ایمیل را درست وارد کنید؛ مثلاً name@example.com.";
    }
    if (!setErr(ae, msg)) { ae.focus(); return; }
    ae.value = "";
    aok.hidden = false;
  });
  ae.addEventListener("input", () => { setErr(ae, ""); aok.hidden = true; });

  /* ---------- ticker (one slow loop, off under reduced motion) ---------- */
  const ticker = $("[data-ticker]");
  if (ticker && !reduceMotion.matches) {
    const group = $(".ticker__group", ticker);
    ticker.appendChild(group.cloneNode(true));
    ticker.classList.add("is-ready");
  }

  /* ---------- reveal on scroll ---------- */
  const revealItems = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealItems.forEach((n) => io.observe(n));
  } else {
    revealItems.forEach((n) => n.classList.add("is-visible"));
  }

  /* ---------- image insurance: never show a broken-image icon ---------- */
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG") {
      const w = t.closest(".media");
      if (w) w.classList.add("is-missing");
    }
  }, true);
  $$("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      const w = img.closest(".media");
      if (w) w.classList.add("is-missing");
    }
  });

  /* ---------- init ---------- */
  activate("domestic");
  renderPax();
})();
