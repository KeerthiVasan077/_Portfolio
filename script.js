/**
 * Runtime engine for Keerthi Vasan V K — Portfolio v2 (Swiss Technical Monograph).
 * - Config-driven hydration
 * - rAF-throttled { passive: true } header progress & timeline spine fill
 * - 3D tilt spec card in Hero
 * - Interactive Accordion highlights
 * - 3D Perspective Stacked Project Deck (Next/Prev + click-to-promote)
 * - Skill Domain Spotlight filter
 * - Live GitHub REST API + ghchart.rshah.org heatmap (7s AbortController timeout)
 */
(() => {
  const cfg = window.PORTFOLIO_V2_CONFIG || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Hydrate Identity & Links */
  function hydrate() {
    const id = cfg.identity || {};
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const k = el.getAttribute("data-bind");
      if (id[k]) el.textContent = id[k];
    });
    const links = cfg.links || {};
    const gh = document.getElementById("githubLink");
    const li = document.getElementById("linkedinLink");
    if (gh && links.github) gh.href = links.github;
    if (li && links.linkedin) li.href = links.linkedin;

    const yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Toast & Clipboard */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  /* 3. Hero 3D Gyroscopic Tilt Card (Desktop fine pointer) */
  function initHeroTilt() {
    const card = document.getElementById("heroTiltCard");
    if (!card) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* 4. Interactive Accordion Highlights */
  function initAccordion() {
    const list = document.getElementById("highlightsAccordion");
    if (!list) return;
    const items = Array.from(list.querySelectorAll(".acc-item"));
    items.forEach((item) => {
      const btn = item.querySelector(".acc-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        items.forEach((i) => {
          i.classList.remove("open");
          i.querySelector(".acc-trigger")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* 5. Interactive 3D Perspective Project Stack */
  function initProjectDeck() {
    const stage = document.getElementById("deckStage");
    const prevBtn = document.getElementById("deckPrevBtn");
    const nextBtn = document.getElementById("deckNextBtn");
    const counter = document.getElementById("deckCounter");
    const projects = cfg.projects || [];
    if (!stage || projects.length === 0) return;

    let activeIndex = 0;

    stage.innerHTML = projects
      .map(
        (p, idx) => `
        <article class="deck-card" data-idx="${idx}" data-pos="${idx}">
          <div>
            <div class="deck-domain">PROJECT ${escapeHtml(p.num)} // ${escapeHtml(p.domain)}</div>
            <h3 class="deck-title">${escapeHtml(p.title)}</h3>
            <p class="deck-summary">${escapeHtml(p.summary)}</p>
            <ul class="deck-points">
              ${p.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${p.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
          <div class="deck-visual">${p.svg}</div>
        </article>`
      )
      .join("");

    const cards = Array.from(stage.querySelectorAll(".deck-card"));

    function syncDeck() {
      const total = cards.length;
      cards.forEach((card, idx) => {
        const pos = (idx - activeIndex + total) % total;
        card.style.transform = "";
        card.setAttribute("data-pos", String(pos));
      });
      if (counter) {
        counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      }
      // Size stage tightly to the active front card + 44px for the 3D peek underneath
      const frontCard = cards[activeIndex];
      if (frontCard) {
        stage.style.height = `${frontCard.offsetHeight + 44}px`;
      }
    }

    // Subtle 3D tilt on active front card when moving cursor over it
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.addEventListener("pointermove", (e) => {
        const front = cards[activeIndex];
        if (!front) return;
        const r = front.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        front.style.transform = `translate3d(0, 0, 12px) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg)`;
      }, { passive: true });

      stage.addEventListener("pointerleave", () => {
        const front = cards[activeIndex];
        if (front) front.style.transform = "";
      });
    }

    prevBtn?.addEventListener("click", () => {
      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      syncDeck();
    });

    nextBtn?.addEventListener("click", () => {
      activeIndex = (activeIndex + 1) % cards.length;
      syncDeck();
    });

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        if (idx !== activeIndex) {
          activeIndex = idx;
          syncDeck();
        }
      });
    });

    syncDeck();
    window.addEventListener("resize", syncDeck, { passive: true });
  }

  /* 6. Skill Domain Spotlight Filter + Interactive Skill Pill Click */
  function initSkillSpotlight() {
    const btns = document.querySelectorAll(".skill-chip-btn");
    const boxes = document.querySelectorAll(".skill-box");
    const skillTags = document.querySelectorAll(".skill-box .tag");
    const inspector = document.getElementById("skillInspector");
    const inspName = document.getElementById("skillInspectorName");
    const inspDesc = document.getElementById("skillInspectorDesc");

    const skillNotes = {
      "TensorFlow": "Deep learning & CNN model training and backend service integration.",
      "CNNs": "Convolutional Neural Networks for image processing and spatial pattern recognition.",
      "Image Processing": "Computer vision preprocessing pipelines integrated with ML inference.",
      "NetworkX": "Graph modeling for service topology and root-cause analysis in Aegis.",
      "Shapely": "Spatial intersection & geometric modeling in the SW-27 rural telecom mapper.",
      "WorldPop 100m": "100m demographic grid datasets used to locate rural capacity bottlenecks.",
      "OpenCellID": "4G/5G NR cell tower datasets for coverage gap and blackspot detection.",
      "OpenStreetMap": "Open geospatial road & settlement layers for DoT Audit modeling.",
      "Python (Advanced)": "Cisco Python Essentials 2 (40h) certified; core language for Aegis, ApplyPilot, and SW-27.",
      "Java": "Object-Oriented Programming and Data Structures coursework at NHCE Bangalore.",
      "C": "Systems programming, memory fundamentals, and DSA implementation.",
      "SQL": "Relational schema design, normalization, and analytical querying.",
      "React": "Interactive dashboards and frontend architecture in Aegis and ApplyPilot.",
      "FastAPI": "High-performance Python REST APIs powering Aegis observability pipelines.",
      "Flask": "Lightweight Python web services and rapid backend prototyping.",
      "HTML & CSS": "Semantic, accessible, zero-build UI engineering with custom CSS animations.",
      "REST APIs": "Clean JSON endpoints connecting React frontends to SQL/NoSQL backends.",
      "PostgreSQL": "Normalized relational storage for structured application data.",
      "MongoDB": "Document store powering ApplyPilot application tracking and review queues.",
      "SQLite": "Durable local outbox in Aegis enabling zero-loss outage recovery.",
      "Supabase": "Managed Postgres & backend services for rapid full-stack builds.",
      "HTTPS / TLS": "Encrypted transport security for privacy-first telemetry egress.",
      "SHA-256 Proofs": "Exact-byte cryptographic egress verification in Aegis.",
      "Hash-Chained Logs": "Tamper-evident audit trails linking sequential telemetry records.",
      "DSA & OOP": "Core computer science foundations backed by a 9.6 / 10.0 CGPA.",
      "OS & Networking": "Operating systems and computer networking fundamentals applied in cybersecurity."
    };

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const domain = btn.dataset.domain;
        btns.forEach((b) => b.classList.toggle("active", b === btn));
        boxes.forEach((box) => {
          const match = domain === "all" || box.dataset.skillDomain === domain;
          box.classList.toggle("dimmed", !match);
        });
      });
    });

    skillTags.forEach((tag) => {
      tag.setAttribute("tabindex", "0");
      tag.setAttribute("role", "button");
      const toggleSkill = () => {
        const wasSelected = tag.classList.contains("is-selected");
        skillTags.forEach((t) => t.classList.remove("is-selected"));
        if (wasSelected) {
          if (inspector) inspector.hidden = true;
          return;
        }
        tag.classList.add("is-selected");
        const label = tag.textContent.trim();
        if (inspector && inspName && inspDesc) {
          inspName.textContent = label;
          inspDesc.textContent = skillNotes[label] || "Core technology in Keerthi's engineering stack.";
          inspector.hidden = false;
        }
      };

      tag.addEventListener("click", toggleSkill);
      tag.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSkill();
        }
      });
    });
  }

  /* 7. rAF-Throttled Scroll Progress & Timeline Spine */
  const headerProgress = document.getElementById("headerProgress");
  const timelineWrap = document.getElementById("timelineWrap");
  const timelineFill = document.getElementById("timelineFill");

  function onScrollFrame() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (headerProgress) {
      headerProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.7;
      const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / Math.max(1, rect.height)));
      timelineFill.style.transform = `scaleY(${progress.toFixed(4)})`;
    }
  }

  let rafQueued = false;
  function scheduleScroll() {
    if (rafQueued) return;
    rafQueued = true;
    requestAnimationFrame(() => {
      rafQueued = false;
      onScrollFrame();
    });
  }

  /* 8. IntersectionObserver Reveal */
  function initReveals() {
    const els = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* 9. Certificates Grid & Event Brief Modal */
  function initCertificates() {
    const grid = document.getElementById("certsGrid");
    const certs = cfg.certificates || [];
    if (!grid || certs.length === 0) return;

    const backdrop = document.getElementById("certModalBackdrop");
    const closeBtn = document.getElementById("certModalClose");
    const mIssuer = document.getElementById("certModalIssuer");
    const mTitle = document.getElementById("certModalTitle");
    const mPreviewWrap = document.getElementById("certModalPreviewWrap");
    const mImg = document.getElementById("certModalImg");
    const mFileLink = document.getElementById("certModalFileLink");
    const mBrief = document.getElementById("certModalBrief");
    const mMeta = document.getElementById("certModalMeta");
    const mOpenBtn = document.getElementById("certModalOpenBtn");

    grid.innerHTML = certs
      .map((c, idx) => {
        const isWip = String(c.status).toLowerCase().includes("progress");
        const hasFile = Boolean(c.fileUrl && c.fileUrl.trim());
        return `
        <article class="cert-card reveal" data-cert-idx="${idx}" style="cursor: pointer;">
          <div>
            <div class="cert-top">
              <span style="color: var(--ink-muted);">${escapeHtml(c.issuer)}</span>
              <span class="cert-status${isWip ? " wip" : ""}">${escapeHtml(c.status)}</span>
            </div>
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.description)}</p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--rule);">
            <span class="mono" style="font-size: 0.74rem; color: var(--ink-muted);">${escapeHtml(c.duration)}</span>
            <button type="button" class="btn ${hasFile ? "btn-solid" : "btn-paper"} cert-open-btn" data-cert-idx="${idx}" style="padding: 0.42rem 0.85rem; font-size: 0.78rem;">
              ${hasFile ? "View Certificate &amp; Brief &rarr;" : "Event Brief"}
            </button>
          </div>
        </article>`;
      })
      .join("");

    function openCertModal(idx) {
      const c = certs[idx];
      if (!c || !backdrop) return;
      const hasFile = Boolean(c.fileUrl && c.fileUrl.trim());

      mIssuer.textContent = `${c.issuer} · ${c.duration}`;
      mTitle.textContent = c.title;
      mBrief.textContent = c.eventBrief || c.description;
      mMeta.textContent = c.certId ? `ID / Ref: ${c.certId}` : "";

      if (hasFile) {
        const previewSrc = c.previewImg || c.fileUrl;
        mPreviewWrap.style.display = "block";
        mImg.src = previewSrc;
        mImg.alt = `${c.title} certificate`;
        mFileLink.href = c.fileUrl;
        mOpenBtn.href = c.fileUrl;
        mOpenBtn.style.display = "inline-flex";
      } else {
        mPreviewWrap.style.display = "none";
        mOpenBtn.style.display = "none";
      }

      backdrop.classList.add("open");
    }

    function closeCertModal() {
      backdrop?.classList.remove("open");
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-cert-idx]");
      if (card) openCertModal(Number(card.dataset.certIdx));
    });

    closeBtn?.addEventListener("click", closeCertModal);
    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCertModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCertModal();
    });
  }

  /* 10. Visible Cursor-Following Reticle & Ambient Spotlight */
  function initCursorEffect() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    const glow = document.getElementById("cursorGlow");
    if (!dot || !ring || !glow) return;

    let targetX = -100, targetY = -100;
    let ringX = -100, ringY = -100;
    let visible = false;

    window.addEventListener("pointermove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      glow.style.setProperty("--cx", `${targetX}px`);
      glow.style.setProperty("--cy", `${targetY}px`);

      const interactive = e.target.closest("a, button, .acc-trigger, .skill-box .tag, .cert-card, .deck-card[data-pos='1'], .deck-card[data-pos='2']");
      ring.classList.toggle("hovering", Boolean(interactive));
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });

    function tickRing() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      requestAnimationFrame(tickRing);
    }
    requestAnimationFrame(tickRing);
  }

  /* Boot */
  hydrate();
  initHeroTilt();
  initCursorEffect();
  initAccordion();
  initProjectDeck();
  initSkillSpotlight();
  initCertificates();
  initReveals();

  const email = cfg.identity?.email || "";
  const phone = cfg.identity?.phone || "";
  document.getElementById("headerEmailBtn")?.addEventListener("click", () => copyText(email, "Email"));
  document.getElementById("copyEmailBtn")?.addEventListener("click", () => copyText(email, "Email"));
  document.getElementById("copyPhoneBtn")?.addEventListener("click", () => copyText(phone, "Phone"));

  window.addEventListener("scroll", scheduleScroll, { passive: true });
  requestAnimationFrame(onScrollFrame);
})();
