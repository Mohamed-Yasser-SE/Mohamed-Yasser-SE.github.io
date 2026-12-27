/* ==========================================================================
   Visual Motion & HiDPI Canvas Engine
   - Interactive Node Constellation Background (reacts to cursor & theme)
   - Live Hero Telemetry Stream Chart (Canvas)
   - Interactive Capability Radar Chart (Canvas with hover detection)
   - 3D Tilt Cards, Magnetic Buttons, Cursor Glow & Scroll Reveal
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      a1: cs.getPropertyValue("--accent-1").trim() || "#22d3ee",
      a2: cs.getPropertyValue("--accent-2").trim() || "#6366f1",
      a3: cs.getPropertyValue("--accent-3").trim() || "#10b981",
      rgb1: cs.getPropertyValue("--accent-rgb").trim() || "34, 211, 238",
      rgb2: cs.getPropertyValue("--accent2-rgb").trim() || "99, 102, 241",
      rgb3: cs.getPropertyValue("--accent3-rgb").trim() || "16, 185, 129",
      text: cs.getPropertyValue("--text-primary").trim() || "#f1f5f9",
      muted: cs.getPropertyValue("--text-muted").trim() || "#64748b",
      border: cs.getPropertyValue("--border").trim() || "rgba(148,163,184,0.14)",
      isLight: document.documentElement.getAttribute("data-theme") === "light"
    };
  }

  /* ------------------------------------------------------------------------
     1. Background Data-Network Constellation Canvas
     ------------------------------------------------------------------------ */
  function initNetworkCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const targetCount = Math.min(72, Math.max(26, Math.floor((w * h) / 22000)));
      nodes = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.8 + 1.1,
        hue: i % 3
      }));
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    document.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function frame() {
      const c = getThemeColors();
      ctx.clearRect(0, 0, w, h);
      const maxDist = 148;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = w + 10;
          if (n.x > w + 10) n.x = -10;
          if (n.y < -10) n.y = h + 10;
          if (n.y > h + 10) n.y = -10;

          const dxm = n.x - mouse.x;
          const dym = n.y - mouse.y;
          const dm = Math.hypot(dxm, dym);
          if (dm < 140 && dm > 0.1) {
            const force = (140 - dm) / 140;
            n.x += (dxm / dm) * force * 0.9;
            n.y += (dym / dm) * force * 0.9;
          }
        }

        const rgb = n.hue === 0 ? c.rgb1 : n.hue === 1 ? c.rgb2 : c.rgb3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${c.isLight ? 0.35 : 0.45})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (c.isLight ? 0.12 : 0.17);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${c.rgb1}, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 180) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${c.rgb1}, ${(1 - md / 180) * 0.32})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReduced) requestAnimationFrame(frame);
    }
    frame();
  }

  /* ------------------------------------------------------------------------
     2. Hero Live Telemetry Stream Chart
     ------------------------------------------------------------------------ */
  function initHeroTelemetry() {
    const canvas = document.getElementById("hero-telemetry-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let phase = 0;

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;
      const c = getThemeColors();

      ctx.clearRect(0, 0, w, h);

      // Horizontal subtle grid
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 1;
      for (let g = 1; g < 4; g++) {
        const y = (h / 4) * g;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Secondary smooth bar histogram silhouette
      const bars = 20;
      const bw = w / bars;
      for (let b = 0; b < bars; b++) {
        const val = 0.22 + 0.36 * Math.abs(Math.sin(phase * 0.9 + b * 0.45));
        const bh = val * (h * 0.7);
        ctx.fillStyle = `rgba(${c.rgb2}, ${c.isLight ? 0.14 : 0.18})`;
        ctx.beginPath();
        ctx.roundRect(b * bw + 3, h - bh - 4, bw - 6, bh, 3);
        ctx.fill();
      }

      // Primary signal area + stroke
      ctx.beginPath();
      const pts = [];
      for (let x = 0; x <= w; x += 4) {
        const nx = x / w;
        const y =
          h * 0.56 -
          Math.sin(nx * 6.5 + phase) * 24 -
          Math.cos(nx * 12 - phase * 1.4) * 10 -
          Math.sin(nx * 2.8) * 14;
        pts.push({ x, y });
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const linePath = new Path2D();
      pts.forEach((p, idx) => (idx === 0 ? linePath.moveTo(p.x, p.y) : linePath.lineTo(p.x, p.y)));

      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, `rgba(${c.rgb1}, ${c.isLight ? 0.26 : 0.34})`);
      grad.addColorStop(1, `rgba(${c.rgb1}, 0)`);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = c.a1;
      ctx.lineWidth = 2.4;
      ctx.stroke(linePath);

      // Moving highlight node
      const idx = Math.floor(((phase * 24) % (pts.length - 1)));
      const activePt = pts[idx] || pts[pts.length - 1];
      if (activePt) {
        ctx.beginPath();
        ctx.arc(activePt.x, activePt.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.rgb1}, 0.22)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(activePt.x, activePt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = c.a1;
        ctx.fill();
      }

      if (!prefersReduced) {
        phase += 0.025;
        requestAnimationFrame(draw);
      }
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     3. Interactive Skills Capability Radar Chart
     ------------------------------------------------------------------------ */
  let radarHoverIndex = -1;
  let radarProgress = 0;

  function drawRadar(lang) {
    const canvas = document.getElementById("skills-radar-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const data = window.PORTFOLIO_DATA.radarMetrics;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const c = getThemeColors();
    const cx = w / 2;
    const cy = h / 2 + 4;
    const maxR = Math.min(w, h) * 0.34;
    const sides = data.length;

    ctx.clearRect(0, 0, w, h);

    // Concentric polygon grid
    for (let ring = 1; ring <= 4; ring++) {
      const r = (maxR / 4) * ring;
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const ang = (Math.PI * 2 * i) / sides - Math.PI / 2;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Spokes
    const points = [];
    for (let i = 0; i < sides; i++) {
      const ang = (Math.PI * 2 * i) / sides - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
      ctx.strokeStyle = c.border;
      ctx.stroke();

      const scaled = data[i].val * radarProgress;
      points.push({
        x: cx + Math.cos(ang) * maxR * scaled,
        y: cy + Math.sin(ang) * maxR * scaled,
        lx: cx + Math.cos(ang) * (maxR + 28),
        ly: cy + Math.sin(ang) * (maxR + 24),
        label: lang === "ar" ? data[i].labelAr : data[i].labelEn,
        pct: Math.round(data[i].val * 100)
      });
    }

    // Data polygon
    ctx.beginPath();
    points.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    const grad = ctx.createLinearGradient(cx - maxR, cy - maxR, cx + maxR, cy + maxR);
    grad.addColorStop(0, `rgba(${c.rgb1}, 0.34)`);
    grad.addColorStop(1, `rgba(${c.rgb2}, 0.28)`);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = c.a1;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Nodes & Labels
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    points.forEach((p, i) => {
      const isHover = i === radarHoverIndex;
      ctx.beginPath();
      ctx.arc(p.x, p.y, isHover ? 7 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = isHover ? c.a3 : c.a1;
      ctx.fill();
      ctx.strokeStyle = c.isLight ? "#fff" : "#060a13";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = `${isHover ? "700" : "600"} 12px ${getComputedStyle(document.documentElement).getPropertyValue("--font-mono")}`;
      ctx.fillStyle = isHover ? c.a1 : c.text;
      ctx.fillText(isHover ? `${p.label}` : p.label, p.lx, p.ly);
    });

    canvas._pts = points;
  }

  function initRadar() {
    const canvas = document.getElementById("skills-radar-canvas");
    if (!canvas) return;
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const pts = canvas._pts || [];
      let found = -1;
      pts.forEach((p, i) => {
        if (Math.hypot(mx - p.x, my - p.y) < 34 || Math.hypot(mx - p.lx, my - p.ly) < 30) {
          found = i;
        }
      });
      if (found !== radarHoverIndex) {
        radarHoverIndex = found;
        drawRadar(document.documentElement.lang || "en");
      }
    });
    canvas.addEventListener("mouseleave", () => {
      radarHoverIndex = -1;
      drawRadar(document.documentElement.lang || "en");
    });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const start = performance.now();
          const dur = prefersReduced ? 1 : 900;
          function animate(t) {
            const k = Math.min(1, (t - start) / dur);
            radarProgress = 1 - Math.pow(1 - k, 3);
            drawRadar(document.documentElement.lang || "en");
            if (k < 1) requestAnimationFrame(animate);
          }
          requestAnimationFrame(animate);
          obs.disconnect();
        }
      });
    }, { threshold: 0.25 });
    obs.observe(canvas);

    window.addEventListener("resize", () => drawRadar(document.documentElement.lang || "en"), { passive: true });
    window.__redrawRadar = () => drawRadar(document.documentElement.lang || "en");
  }

  /* ------------------------------------------------------------------------
     4. Cursor Glow, Magnetic Buttons & 3D Tilt Cards
     ------------------------------------------------------------------------ */
  function initPointerFX() {
    if (prefersReduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const glow = document.getElementById("cursor-glow");
    if (glow) {
      document.addEventListener("mousemove", (e) => {
        glow.classList.add("active");
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }, { passive: true });
      document.addEventListener("mouseleave", () => glow.classList.remove("active"));
    }

    // Magnetic buttons
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.18;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });

    // Hero Telemetry Card subtle 3D parallax
    const heroCard = document.getElementById("hero-tilt-card");
    if (heroCard) {
      heroCard.addEventListener("mousemove", (e) => {
        const r = heroCard.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        heroCard.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
      });
      heroCard.addEventListener("mouseleave", () => {
        heroCard.style.transform = "";
      });
    }
  }

  function bindProjectCardTilt() {
    if (prefersReduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        card.style.setProperty("--mx", `${mx}px`);
        card.style.setProperty("--my", `${my}px`);
        const px = mx / r.width - 0.5;
        const py = my / r.height - 0.5;
        card.style.transform = `translateY(-6px) rotateX(${-py * 5}deg) rotateY(${px * 5}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Case-Study Visual Labs (Canvas Demos inside Modal)
     ------------------------------------------------------------------------ */
  function renderProjectDemo(demoType, container) {
    const c = getThemeColors();
    container.innerHTML = "";
    const lang = document.documentElement.lang || "en";
    const t = window.PORTFOLIO_DATA.i18n[lang];

    if (demoType === "network") {
      container.innerHTML = `
        <div class="demo-header">
          <span class="demo-badge">${t.demoBadge} · Graph Coloring</span>
          <div class="demo-controls">
            <button type="button" class="demo-btn active" id="demo-color-btn">${t.runColoring}</button>
            <button type="button" class="demo-btn" id="demo-reset-btn">${t.resetGraph}</button>
          </div>
        </div>
        <canvas class="demo-canvas" id="modal-demo-canvas"></canvas>
      `;
      const canvas = container.querySelector("#modal-demo-canvas");
      const nodes = [
        { x: 0.14, y: 0.28, label: "STAT", color: -1 },
        { x: 0.34, y: 0.2, label: "ML", color: -1 },
        { x: 0.34, y: 0.72, label: "SQL", color: -1 },
        { x: 0.55, y: 0.45, label: "DS", color: -1 },
        { x: 0.74, y: 0.22, label: "ALGO", color: -1 },
        { x: 0.78, y: 0.74, label: "CLOUD", color: -1 },
        { x: 0.9, y: 0.46, label: "NLP", color: -1 }
      ];
      const edges = [[0,1],[0,2],[1,3],[2,3],[1,4],[3,4],[3,5],[4,6],[5,6],[0,3]];
      const slotColors = [c.a1, c.a2, c.a3, "#f59e0b"];
      const order = [3, 0, 1, 2, 4, 5, 6];

      let activeTimer = null;
      function drawGraph() {
        const rect = canvas.getBoundingClientRect();
        const w = rect.width || 640, h = rect.height || 220;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr; canvas.height = h * dpr;
        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const nr = Math.min(22, Math.max(15, w * 0.042));
        const fontPx = Math.max(8, Math.round(nr * 0.44));

        edges.forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(nodes[a].x * w, nodes[a].y * h);
          ctx.lineTo(nodes[b].x * w, nodes[b].y * h);
          ctx.strokeStyle = c.border;
          ctx.lineWidth = 2;
          ctx.stroke();
        });

        nodes.forEach((n) => {
          const x = n.x * w, y = n.y * h;
          ctx.beginPath();
          ctx.arc(x, y, nr, 0, Math.PI * 2);
          ctx.fillStyle = n.color >= 0 ? slotColors[n.color] : (c.isLight ? "#e2e8f0" : "#1e293b");
          ctx.fill();
          ctx.strokeStyle = n.color >= 0 ? "#ffffff" : c.a1;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = n.color >= 0 ? "#060a13" : c.text;
          ctx.font = `700 ${fontPx}px JetBrains Mono, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.label, x, y);
        });
      }

      drawGraph();
      container.querySelector("#demo-reset-btn").onclick = () => {
        if (activeTimer) clearInterval(activeTimer);
        nodes.forEach((n) => (n.color = -1));
        drawGraph();
      };
      container.querySelector("#demo-color-btn").onclick = () => {
        if (activeTimer) clearInterval(activeTimer);
        nodes.forEach((n) => (n.color = -1));
        drawGraph();
        let step = 0;
        activeTimer = setInterval(() => {
          if (!document.body.contains(canvas) || step >= order.length) {
            clearInterval(activeTimer);
            activeTimer = null;
            return;
          }
          const idx = order[step++];
          const used = new Set();
          edges.forEach(([a, b]) => {
            if (a === idx && nodes[b].color >= 0) used.add(nodes[b].color);
            if (b === idx && nodes[a].color >= 0) used.add(nodes[a].color);
          });
          let col = 0;
          while (used.has(col)) col++;
          nodes[idx].color = col % slotColors.length;
          drawGraph();
        }, 280);
      };
      return;
    }

    if (demoType === "pipeline") {
      const steps = lang === "ar"
        ? ["1. رفع CSV", "2. تنظيف", "3. اختيار ميزات", "4. نمذجة"]
        : ["1. Upload CSV", "2. Clean Data", "3. Feature Select", "4. Model Fit"];
      container.innerHTML = `
        <div class="demo-header">
          <span class="demo-badge">${t.demoBadge} · Streamlit Flow</span>
          <div class="demo-controls">
            ${steps.map((s, i) => `<button type="button" class="demo-btn ${i === 0 ? "active" : ""}" data-step="${i}">${s}</button>`).join("")}
          </div>
        </div>
        <canvas class="demo-canvas" id="modal-demo-canvas"></canvas>
      `;
      const canvas = container.querySelector("#modal-demo-canvas");
      function drawStage(active) {
        const rect = canvas.getBoundingClientRect();
        const w = rect.width || 640, h = rect.height || 220;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr; canvas.height = h * dpr;
        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const count = 4;
        const gap = w / (count + 0.5);
        const bw = Math.min(104, Math.max(60, gap * 0.72));
        const bh = Math.min(68, Math.max(50, h * 0.3));
        const startX = (w - gap * (count - 1)) / 2;
        for (let i = 0; i < count; i++) {
          const x = startX + gap * i;
          const y = h / 2 - 8;
          if (i < count - 1) {
            ctx.beginPath();
            ctx.moveTo(x + bw / 2, y);
            ctx.lineTo(startX + gap * (i + 1) - bw / 2, y);
            ctx.strokeStyle = i < active ? c.a1 : c.border;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 12);
          ctx.fillStyle = i <= active ? `rgba(${i === active ? c.rgb1 : c.rgb2}, 0.22)` : `rgba(148,163,184,0.08)`;
          ctx.fill();
          ctx.strokeStyle = i === active ? c.a1 : (i < active ? c.a3 : c.border);
          ctx.lineWidth = i === active ? 2.5 : 1.5;
          ctx.stroke();

          ctx.fillStyle = c.text;
          ctx.font = `700 ${w < 460 ? 9 : 11}px JetBrains Mono, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(steps[i].replace(/^\d+\.\s*/, ""), x, y);
        }

        const captions = lang === "ar"
          ? ["فحص الأعمدة والقيم المفقودة وتحديد أنواع المتغيرات", "معالجة القيم الناقصة وإزالة التكرارات والشواذ", "ترتيب المتغيرات المؤثرة واختيار مدخلات النموذج", "تدريب النموذج وعرض مقاييس التقييم والرسوم البيانية"]
          : ["Profile schema, column types & missingness counts", "Impute null entries, drop duplicates & normalize formats", "Select informative columns & encode categoricals", "Train Scikit-learn estimator & visualize diagnostic charts"];
        ctx.fillStyle = c.muted;
        ctx.font = "500 12px Plus Jakarta Sans, sans-serif";
        ctx.font = `500 ${w < 460 ? 10 : 12}px Plus Jakarta Sans, sans-serif`;
        ctx.fillText(captions[active], w / 2, h - 22, w - 24);
      }
      drawStage(0);
      container.querySelectorAll(".demo-btn").forEach((btn) => {
        btn.onclick = () => {
          container.querySelectorAll(".demo-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          drawStage(Number(btn.dataset.step));
        };
      });
      return;
    }

    // Churn / Netflix / Titanic animated comparison chart
    const configs = {
      churn: {
        tag: "Retention Curve",
        modes: [
          { label: lang === "ar" ? "شهري" : "Monthly", vals: [100, 74, 58, 46, 39, 34] },
          { label: lang === "ar" ? "سنوي" : "Annual", vals: [100, 93, 88, 84, 81, 78] }
        ],
        xLabels: ["M1", "M3", "M6", "M9", "M12", "M18"]
      },
      netflix: {
        tag: "Content Mix",
        modes: [
          { label: lang === "ar" ? "حسب النوع" : "Format Split", vals: [70, 30, 56, 44, 62, 38] },
          { label: lang === "ar" ? "توزيع الفترات" : "Era Index", vals: [18, 32, 48, 76, 92, 84] }
        ],
        xLabels: ["Cat A", "Cat B", "Cat C", "Cat D", "Cat E", "Cat F"]
      },
      titanic: {
        tag: "Survival Pattern",
        modes: [
          { label: lang === "ar" ? "حسب الدرجة" : "By Class", vals: [63, 47, 24] },
          { label: lang === "ar" ? "حسب الجنس" : "By Gender", vals: [74, 19] }
        ],
        xLabels: ["1st", "2nd", "3rd"]
      }
    };

    const cfg = configs[demoType] || configs.churn;
    container.innerHTML = `
      <div class="demo-header">
        <span class="demo-badge">${t.demoBadge} · ${cfg.tag} (Illustrative)</span>
        <div class="demo-controls">
          ${cfg.modes.map((m, i) => `<button type="button" class="demo-btn ${i === 0 ? "active" : ""}" data-m="${i}">${m.label}</button>`).join("")}
        </div>
      </div>
      <canvas class="demo-canvas" id="modal-demo-canvas"></canvas>
    `;
    const canvas = container.querySelector("#modal-demo-canvas");
    function drawBars(modeIdx) {
      const vals = cfg.modes[modeIdx].vals;
      const labels = demoType === "titanic"
        ? (modeIdx === 0 ? ["Class 1", "Class 2", "Class 3"] : ["Female", "Male"])
        : cfg.xLabels;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 640, h = rect.height || 220;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const padX = 48, padTop = 26, padBot = 36;
      const cw = w - padX * 2, ch = h - padTop - padBot;
      const slot = cw / vals.length;
      const bw = Math.min(64, slot * 0.56);

      ctx.strokeStyle = c.border;
      for (let g = 0; g <= 3; g++) {
        const y = padTop + (ch / 3) * g;
        ctx.beginPath(); ctx.moveTo(padX, y); ctx.lineTo(w - padX, y); ctx.stroke();
      }

      vals.forEach((v, i) => {
        const bh = (v / 100) * ch;
        const x = padX + slot * i + (slot - bw) / 2;
        const y = padTop + ch - bh;
        const grad = ctx.createLinearGradient(0, y, 0, y + bh);
        grad.addColorStop(0, i % 2 === 0 ? c.a1 : c.a2);
        grad.addColorStop(1, `rgba(${c.rgb2}, 0.25)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, 8);
        ctx.fill();

        ctx.fillStyle = c.text;
        ctx.font = "700 11px JetBrains Mono, monospace";
        ctx.textAlign = "center";
        ctx.fillText(demoType === "netflix" ? `idx ${v}` : `${v}%`, x + bw / 2, y - 9);
        ctx.fillStyle = c.muted;
        ctx.fillText(labels[i] || "", x + bw / 2, h - 14);
      });
    }
    drawBars(0);
    container.querySelectorAll(".demo-btn").forEach((btn) => {
      btn.onclick = () => {
        container.querySelectorAll(".demo-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        drawBars(Number(btn.dataset.m));
      };
    });
  }

  window.MotionEngine = {
    initNetworkCanvas,
    initHeroTelemetry,
    initRadar,
    initPointerFX,
    bindProjectCardTilt,
    renderProjectDemo
  };
})();
