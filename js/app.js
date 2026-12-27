/* ==========================================================================
   Portfolio Application Controller
   - Theme Switcher (Dark / Light with circular View Transition + localStorage)
   - 3 Live Accent Palettes (Clarity, Emerald, Violet)
   - Bilingual EN / AR (LTR / RTL) Toggle
   - Typing Effect, Scroll Progress, Timeline Spine, Animated Counters
   - Dynamic Projects, Filter Tabs, Skills Matrix, Case-Study Modal
   - Command Palette (Ctrl+K / Cmd+K), Copy-to-Clipboard & Contact Mailto Form
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const state = {
    theme: localStorage.getItem("my_theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
    palette: localStorage.getItem("my_palette") || "clarity",
    lang: localStorage.getItem("my_lang") || "en",
    filter: "all",
    skillTab: "core"
  };

  /* Unique stylized SVG cover graphics for each project card */
  function projectCoverSVG(id) {
    const covers = {
      "schedule-opt": `
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-opacity="0.22" stroke-width="1.8">
            <line x1="58" y1="44" x2="128" y2="30"/><line x1="58" y1="44" x2="124" y2="108"/>
            <line x1="128" y1="30" x2="198" y2="70"/><line x1="124" y1="108" x2="198" y2="70"/>
            <line x1="128" y1="30" x2="262" y2="34"/><line x1="198" y1="70" x2="262" y2="34"/>
            <line x1="198" y1="70" x2="274" y2="112"/><line x1="262" y1="34" x2="314" y2="72"/>
            <line x1="274" y1="112" x2="314" y2="72"/>
          </g>
          <circle cx="58" cy="44" r="13" fill="var(--accent-1)" fill-opacity="0.88"/>
          <circle cx="128" cy="30" r="14" fill="var(--accent-2)" fill-opacity="0.9"/>
          <circle cx="124" cy="108" r="12" fill="var(--accent-3)" fill-opacity="0.88"/>
          <circle cx="198" cy="70" r="16" fill="var(--accent-1)"/>
          <circle cx="262" cy="34" r="12" fill="var(--accent-3)" fill-opacity="0.9"/>
          <circle cx="274" cy="112" r="13" fill="var(--accent-2)" fill-opacity="0.85"/>
          <circle cx="314" cy="72" r="10" fill="var(--accent-1)" fill-opacity="0.72"/>
        </svg>`,
      "ds-webapp": `
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="304" height="104" rx="12" stroke="currentColor" stroke-opacity="0.18" fill="currentColor" fill-opacity="0.03"/>
          <circle cx="46" cy="39" r="3.5" fill="#ef4444"/><circle cx="58" cy="39" r="3.5" fill="#f59e0b"/><circle cx="70" cy="39" r="3.5" fill="#10b981"/>
          <rect x="44" y="58" width="66" height="54" rx="8" fill="var(--accent-2)" fill-opacity="0.2" stroke="var(--accent-2)" stroke-opacity="0.5"/>
          <rect x="124" y="58" width="66" height="54" rx="8" fill="var(--accent-1)" fill-opacity="0.18" stroke="var(--accent-1)" stroke-opacity="0.5"/>
          <path d="M208 106 L232 82 L254 90 L282 62 L310 70" stroke="var(--accent-3)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="282" cy="62" r="4.5" fill="var(--accent-3)"/>
          <circle cx="310" cy="70" r="4.5" fill="var(--accent-1)"/>
          <rect x="54" y="72" width="44" height="5" rx="2.5" fill="currentColor" fill-opacity="0.25"/>
          <rect x="54" y="84" width="34" height="5" rx="2.5" fill="currentColor" fill-opacity="0.15"/>
          <rect x="134" y="72" width="42" height="5" rx="2.5" fill="var(--accent-1)" fill-opacity="0.65"/>
          <rect x="134" y="84" width="28" height="5" rx="2.5" fill="var(--accent-1)" fill-opacity="0.4"/>
        </svg>`,
      "churn-dashboard": `
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
          <rect x="34" y="82" width="28" height="46" rx="6" fill="var(--accent-2)" fill-opacity="0.55"/>
          <rect x="78" y="64" width="28" height="64" rx="6" fill="var(--accent-1)" fill-opacity="0.8"/>
          <rect x="122" y="48" width="28" height="80" rx="6" fill="var(--accent-1)"/>
          <rect x="166" y="70" width="28" height="58" rx="6" fill="var(--accent-3)" fill-opacity="0.82"/>
          <rect x="210" y="34" width="28" height="94" rx="6" fill="var(--accent-2)"/>
          <circle cx="294" cy="74" r="36" stroke="currentColor" stroke-opacity="0.15" stroke-width="10"/>
          <path d="M294 38 A36 36 0 1 1 262 90" stroke="var(--accent-3)" stroke-width="10" stroke-linecap="round"/>
          <path d="M48 66 L92 48 L136 34 L180 54 L224 22" stroke="var(--accent-3)" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>
        </svg>`,
      "netflix-eda": `
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
          <path d="M28 118 Q90 112 135 78 T238 42 T332 24" stroke="var(--accent-2)" stroke-width="3" stroke-linecap="round"/>
          <path d="M28 122 Q98 106 154 96 T256 68 T332 58" stroke="var(--accent-1)" stroke-width="3" stroke-linecap="round"/>
          <path d="M28 118 Q90 112 135 78 T238 42 T332 24 L332 130 L28 130 Z" fill="var(--accent-2)" fill-opacity="0.14"/>
          <circle cx="135" cy="78" r="5" fill="var(--accent-2)"/>
          <circle cx="238" cy="42" r="5" fill="var(--accent-1)"/>
          <circle cx="332" cy="24" r="5" fill="var(--accent-3)"/>
          <rect x="44" y="28" width="76" height="10" rx="5" fill="currentColor" fill-opacity="0.14"/>
          <rect x="44" y="45" width="52" height="8" rx="4" fill="var(--accent-1)" fill-opacity="0.45"/>
        </svg>`,
      "titanic-eda": `
        <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
            <line x1="40" y1="36" x2="320" y2="36"/><line x1="40" y1="74" x2="320" y2="74"/><line x1="40" y1="112" x2="320" y2="112"/>
          </g>
          <rect x="64" y="46" width="52" height="66" rx="9" fill="var(--accent-3)" fill-opacity="0.88"/>
          <rect x="152" y="64" width="52" height="48" rx="9" fill="var(--accent-1)" fill-opacity="0.88"/>
          <rect x="240" y="88" width="52" height="24" rx="9" fill="var(--accent-2)" fill-opacity="0.85"/>
          <circle cx="90" cy="36" r="4" fill="var(--accent-3)"/>
          <circle cx="178" cy="54" r="4" fill="var(--accent-1)"/>
          <circle cx="266" cy="78" r="4" fill="var(--accent-2)"/>
          <path d="M90 36 L178 54 L266 78" stroke="currentColor" stroke-opacity="0.3" stroke-width="2" stroke-dasharray="4 4"/>
        </svg>`
    };
    return covers[id] || covers["churn-dashboard"];
  }

  /* Apply Theme, Palette & Language */
  function applyState() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-palette", state.palette);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    localStorage.setItem("my_theme", state.theme);
    localStorage.setItem("my_palette", state.palette);
    localStorage.setItem("my_lang", state.lang);

    const t = DATA.i18n[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k] !== undefined) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (t[k] !== undefined) el.setAttribute("placeholder", t[k]);
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = state.lang === "en" ? "AR" : "EN";

    const locEl = document.getElementById("contact-location-val");
    if (locEl) locEl.textContent = state.lang === "ar" ? DATA.profile.locationAr : DATA.profile.locationEn;

    document.querySelectorAll(".palette-option").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.palette === state.palette);
    });

    renderProjects();
    renderSkills();
    renderTimeline();
    renderCerts();
    renderCommandList("");
    if (window.__redrawRadar) window.__redrawRadar();
  }

  /* Toast Helper */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.querySelector(".ttext").textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* Typing Role Animator */
  let typingTimer = null;
  function startTyping() {
    clearTimeout(typingTimer);
    const el = document.getElementById("typing-role");
    if (!el) return;
    let roleIdx = 0, charIdx = 0, deleting = false;

    function tick() {
      const list = state.lang === "ar" ? DATA.profile.rolesAr : DATA.profile.rolesEn;
      const word = list[roleIdx % list.length];
      if (!deleting) {
        charIdx++;
        el.textContent = word.slice(0, charIdx);
        if (charIdx >= word.length) {
          deleting = true;
          typingTimer = setTimeout(tick, 1800);
          return;
        }
        typingTimer = setTimeout(tick, 58);
      } else {
        charIdx--;
        el.textContent = word.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx++;
          typingTimer = setTimeout(tick, 280);
          return;
        }
        typingTimer = setTimeout(tick, 32);
      }
    }
    tick();
  }

  /* Render Marquee */
  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const doubled = [...DATA.marqueeTools, ...DATA.marqueeTools];
    track.innerHTML = doubled.map((item) => `<span class="marquee-item">${item}</span>`).join("");
  }

  /* Render Projects */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    const t = DATA.i18n[state.lang];
    const arrow = state.lang === "ar" ? "←" : "→";

    grid.innerHTML = DATA.projects
      .map((p) => {
        const hidden = state.filter !== "all" && p.category !== state.filter;
        return `
        <article class="project-card ${hidden ? "hidden-card" : ""}" data-id="${p.id}" data-cat="${p.category}">
          <div class="project-visual">
            ${projectCoverSVG(p.id)}
            <span class="project-category-badge">${state.lang === "ar" ? p.badgeAr : p.badgeEn}</span>
          </div>
          <div class="project-body">
            <h3 class="project-title">${state.lang === "ar" ? p.titleAr : p.titleEn}</h3>
            <p class="project-summary">${state.lang === "ar" ? p.summaryAr : p.summaryEn}</p>
            <div class="tag-row">
              ${p.tags.map((tg) => `<span class="tech-tag">${tg}</span>`).join("")}
            </div>
            <div class="project-footer">
              <button type="button" class="card-action-primary open-case-btn" data-id="${p.id}">
                <span>${t.btnCaseStudy}</span>
                <span>${arrow}</span>
              </button>
              <a class="card-repo-link" href="${p.repo}" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                <span>${t.btnRepo}</span>
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll(".open-case-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.id));
    });

    window.MotionEngine.bindProjectCardTilt();
  }

  /* Render Skills Tab Panel */
  function renderSkills() {
    const body = document.getElementById("skills-content");
    if (!body) return;

    document.querySelectorAll(".skill-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.tab === state.skillTab);
    });

    if (state.skillTab === "soft") {
      const items = state.lang === "ar" ? DATA.skillsTabs.softAr : DATA.skillsTabs.softEn;
      body.innerHTML = `<div class="soft-grid">${items.map((s) => `<div class="soft-pill">${s}</div>`).join("")}</div>`;
      return;
    }

    const list = DATA.skillsTabs[state.skillTab] || DATA.skillsTabs.core;
    body.innerHTML = `<div class="skill-list">${list
      .map(
        (s) => `
      <div class="skill-item">
        <div class="skill-item-top">
          <span class="skill-name">${s.name}</span>
          <span class="skill-tier">${state.lang === "ar" ? s.tierAr : s.tierEn}</span>
        </div>
        <div class="skill-track"><div class="skill-fill" data-pct="${s.pct}"></div></div>
      </div>`
      )
      .join("")}</div>`;

    requestAnimationFrame(() => {
      body.querySelectorAll(".skill-fill").forEach((bar) => {
        bar.style.width = bar.dataset.pct + "%";
      });
    });
  }

  /* Render Timeline */
  function renderTimeline() {
    const container = document.getElementById("timeline-items");
    if (!container) return;
    container.innerHTML = DATA.timeline
      .map(
        (it) => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="glass-card timeline-card">
          <div class="timeline-meta">
            <span class="timeline-date">${it.date}</span>
            <span class="timeline-type">${state.lang === "ar" ? it.typeAr : it.typeEn}</span>
          </div>
          <h3 class="timeline-role">${state.lang === "ar" ? it.roleAr : it.roleEn}</h3>
          <div class="timeline-org">${state.lang === "ar" ? it.orgAr : it.orgEn}</div>
          <p class="timeline-desc">${state.lang === "ar" ? it.descAr : it.descEn}</p>
        </div>
      </div>`
      )
      .join("");
  }

  /* Render Certifications */
  function renderCerts() {
    const grid = document.getElementById("certs-grid");
    if (!grid) return;
    grid.innerHTML = DATA.certifications
      .map(
        (c) => `
      <div class="glass-card cert-card">
        <div class="cert-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
          </svg>
        </div>
        <div>
          <div class="cert-issuer">${c.issuer}</div>
          <div class="cert-name">${state.lang === "ar" ? c.nameAr : c.nameEn}</div>
          <div class="cert-track">${state.lang === "ar" ? c.trackAr : c.trackEn}</div>
        </div>
      </div>`
      )
      .join("");
  }

  /* Project Modal */
  function openProjectModal(id) {
    const p = DATA.projects.find((x) => x.id === id);
    if (!p) return;
    const t = DATA.i18n[state.lang];
    const backdrop = document.getElementById("project-modal");
    backdrop.querySelector(".modal-eyebrow").textContent = state.lang === "ar" ? p.badgeAr : p.badgeEn;
    backdrop.querySelector(".modal-title").textContent = state.lang === "ar" ? p.titleAr : p.titleEn;
    backdrop.querySelector(".modal-desc").textContent = state.lang === "ar" ? p.summaryAr : p.summaryEn;
    backdrop.querySelector("#modal-tags").innerHTML = p.tags.map((tg) => `<span class="tech-tag">${tg}</span>`).join("");

    const appr = state.lang === "ar" ? p.approachAr : p.approachEn;
    const foc = state.lang === "ar" ? p.focusAr : p.focusEn;
    backdrop.querySelector("#modal-approach").innerHTML = appr.map((i) => `<li>${i}</li>`).join("");
    backdrop.querySelector("#modal-focus").innerHTML = foc.map((i) => `<li>${i}</li>`).join("");
    backdrop.querySelector("#modal-repo-btn").href = p.repo;

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      window.MotionEngine.renderProjectDemo(p.demoType, backdrop.querySelector("#modal-demo-box"));
    }, 60);
  }

  function closeModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
  }

  /* Command Palette */
  function getCommands() {
    const ar = state.lang === "ar";
    const list = [
      { label: ar ? "الانتقال: نظرة عامة" : "Go to Overview", group: "Section", run: () => goTo("#hero") },
      { label: ar ? "الانتقال: المشاريع" : "Go to Projects", group: "Section", run: () => goTo("#projects") },
      { label: ar ? "الانتقال: المهارات" : "Go to Skills", group: "Section", run: () => goTo("#skills") },
      { label: ar ? "الانتقال: المسيرة والتعليم" : "Go to Journey & Education", group: "Section", run: () => goTo("#journey") },
      { label: ar ? "الانتقال: الشهادات" : "Go to Certifications", group: "Section", run: () => goTo("#certs") },
      { label: ar ? "الانتقال: تواصل معي" : "Go to Contact", group: "Section", run: () => goTo("#contact") },
      { label: ar ? "تبديل الوضع الليلي / النهاري" : "Toggle Dark / Light Mode", group: "Theme", run: () => toggleTheme() },
      { label: ar ? "التبديل إلى English" : "Switch Language to العربية", group: "Language", run: () => toggleLang() },
      { label: ar ? "نسخ البريد الإلكتروني" : "Copy Email Address", group: "Action", run: () => copyText(DATA.profile.email) },
      { label: ar ? "فتح GitHub" : "Open GitHub Profile", group: "Link", run: () => window.open(DATA.profile.github, "_blank", "noopener") },
      { label: ar ? "فتح LinkedIn" : "Open LinkedIn Profile", group: "Link", run: () => window.open(DATA.profile.linkedin, "_blank", "noopener") }
    ];
    DATA.projects.forEach((p) => {
      list.push({
        label: (ar ? "مشروع: " : "Open Case Study: ") + (ar ? p.titleAr : p.titleEn),
        group: "Project",
        run: () => openProjectModal(p.id)
      });
    });
    return list;
  }

  function goTo(sel) {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderCommandList(query) {
    const box = document.getElementById("cmd-list");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const matches = getCommands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
    box.innerHTML = matches.length
      ? matches
          .map(
            (c, i) => `
          <button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-idx="${i}">
            <span>${c.label}</span>
            <span class="cmd-group">${c.group}</span>
          </button>`
          )
          .join("")
      : `<div style="padding:1rem;color:var(--text-muted);text-align:center;">No matches</div>`;

    box.querySelectorAll(".cmd-item").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        closeModals();
        matches[i].run();
      });
    });
  }

  function openCommandPalette() {
    const modal = document.getElementById("cmd-modal");
    const input = document.getElementById("cmd-input");
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    input.value = "";
    renderCommandList("");
    setTimeout(() => input.focus(), 50);
  }

  /* Copy Helper */
  async function copyText(val) {
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = val;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(DATA.i18n[state.lang].copied + " " + val);
  }

  /* Theme Toggle with Circular View Transition */
  function toggleTheme(event) {
    const next = state.theme === "dark" ? "light" : "dark";
    const apply = () => {
      state.theme = next;
      applyState();
    };
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    const x = event ? event.clientX : window.innerWidth - 60;
    const y = event ? event.clientY : 36;
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const tr = document.startViewTransition(apply);
    tr.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  }

  function toggleLang() {
    state.lang = state.lang === "en" ? "ar" : "en";
    applyState();
    startTyping();
  }

  /* Scroll Effects: Progress Bar, Sticky Nav, Active Link, Timeline Spine */
  function initScrollFX() {
    const progress = document.getElementById("scroll-progress");
    const nav = document.getElementById("navbar");
    const spine = document.getElementById("timeline-progress");
    const timeline = document.querySelector(".timeline");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function onScroll() {
      const sy = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && max > 0) progress.style.width = `${(sy / max) * 100}%`;
      if (nav) nav.classList.toggle("scrolled", sy > 30);

      // Active link highlighting
      let current = "";
      sections.forEach((sec) => {
        if (sy >= sec.offsetTop - 160) current = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
      });

      // Timeline spine draw
      if (spine && timeline) {
        const r = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const pct = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / r.height));
        spine.style.height = `${pct * 100}%`;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // IntersectionObserver Reveal
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            revObs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revObs.observe(el));

    // Animated Counters
    const cntObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          const target = Number(el.dataset.target || 0);
          const start = performance.now();
          const dur = 1100;
          function step(t) {
            const k = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - k, 3);
            el.textContent = Math.round(target * eased);
            if (k < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          cntObs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll(".count-num").forEach((el) => cntObs.observe(el));
  }

  /* Bind All DOM Events */
  function bindEvents() {
    document.getElementById("theme-toggle")?.addEventListener("click", toggleTheme);
    document.getElementById("lang-toggle")?.addEventListener("click", toggleLang);

    // Palette menu
    const palBtn = document.getElementById("palette-toggle");
    const palMenu = document.getElementById("palette-menu");
    palBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      palMenu.classList.toggle("open");
    });
    document.querySelectorAll(".palette-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.palette = btn.dataset.palette;
        palMenu.classList.remove("open");
        applyState();
        showToast(state.lang === "ar" ? "تم تغيير لوحة الألوان" : `Accent theme: ${state.palette}`);
      });
    });
    document.addEventListener("click", () => palMenu?.classList.remove("open"));

    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.filter = btn.dataset.filter;
        renderProjects();
      });
    });

    // Skills tabs
    document.querySelectorAll(".skill-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.skillTab = tab.dataset.tab;
        renderSkills();
      });
    });

    // Copy buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy));
    });

    // Modals close
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeModals();
      });
    });
    document.querySelectorAll(".modal-close").forEach((b) => b.addEventListener("click", closeModals));

    // Command palette triggers
    document.getElementById("cmd-trigger")?.addEventListener("click", openCommandPalette);
    document.getElementById("cmd-input")?.addEventListener("input", (e) => renderCommandList(e.target.value));
    document.getElementById("cmd-input")?.addEventListener("keydown", (e) => {
      const items = [...document.querySelectorAll("#cmd-list .cmd-item")];
      if (!items.length) return;
      let idx = items.findIndex((x) => x.classList.contains("selected"));
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items.forEach((x) => x.classList.remove("selected"));
        idx = (idx + 1) % items.length;
        items[idx].classList.add("selected");
        items[idx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items.forEach((x) => x.classList.remove("selected"));
        idx = (idx - 1 + items.length) % items.length;
        items[idx].classList.add("selected");
        items[idx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && idx >= 0) {
        e.preventDefault();
        items[idx].click();
      }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCommandPalette();
      } else if (e.key === "Escape") {
        closeModals();
        palMenu?.classList.remove("open");
        document.getElementById("mobile-drawer")?.classList.remove("open");
      }
    });

    // Mobile drawer
    const mBtn = document.getElementById("mobile-toggle");
    const mDrawer = document.getElementById("mobile-drawer");
    mBtn?.addEventListener("click", () => mDrawer.classList.toggle("open"));
    mDrawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mDrawer.classList.remove("open")));

    // Contact form -> prefilled mailto
    document.getElementById("contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const email = document.getElementById("f-email").value.trim();
      const subject = document.getElementById("f-subject").value.trim() || "Portfolio Inquiry";
      const message = document.getElementById("f-msg").value.trim();
      const body = `Hi Mohamed,\n\n${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast(state.lang === "ar" ? "جاري فتح تطبيق البريد..." : "Opening your email app...");
    });
  }

  /* Init */
  document.addEventListener("DOMContentLoaded", () => {
    renderMarquee();
    applyState();
    startTyping();
    bindEvents();
    initScrollFX();
    window.MotionEngine.initNetworkCanvas();
    window.MotionEngine.initHeroTelemetry();
    window.MotionEngine.initRadar();
    window.MotionEngine.initPointerFX();
  });
})();
