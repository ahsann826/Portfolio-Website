/* ==========================================================================
   Khan Muhammad Ahsan — Portfolio Interactions
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Draggable Polaroid Card Fan
     ------------------------------------------------------------------------ */
  const polaroidStage = document.getElementById("polaroid-stage");
  const resetCardsBtn = document.getElementById("reset-cards-btn");
  const cards = polaroidStage ? Array.from(polaroidStage.querySelectorAll(".draggable-card")) : [];
  let topZ = 20;
  let anyCardMoved = false;

  function getSpreadFactor() {
    const w = window.innerWidth;
    if (w < 430) return 0.27;
    if (w < 580) return 0.36;
    if (w < 720) return 0.48;
    if (w < 1024) return 0.70;
    return 1;
  }

  function applyHomeTransform(card) {
    const factor = getSpreadFactor();
    const x = parseFloat(card.dataset.x || "0") * factor;
    const y = parseFloat(card.dataset.y || "0") * Math.max(0.55, factor);
    const rot = parseFloat(card.dataset.rot || "0");
    card._posX = x;
    card._posY = y;
    card._rot = rot;
    card._moved = false;
    card.style.zIndex = card.dataset.z || "1";
    card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
  }

  cards.forEach((card) => {
    applyHomeTransform(card);

    let startPointerX = 0;
    let startPointerY = 0;
    let originX = 0;
    let originY = 0;
    let isDragging = false;

    card.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      topZ += 1;
      card.style.zIndex = String(topZ);
      card.classList.add("is-dragging");
      card.setPointerCapture(e.pointerId);

      startPointerX = e.clientX;
      startPointerY = e.clientY;
      originX = card._posX || 0;
      originY = card._posY || 0;
    });

    card.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startPointerX;
      const dy = e.clientY - startPointerY;
      card._posX = originX + dx;
      card._posY = originY + dy;

      const tilt = Math.max(-14, Math.min(14, dx * 0.045));
      const dynamicRot = (card._rot || 0) * 0.45 + tilt;
      card.style.transform = `translate3d(${card._posX}px, ${card._posY}px, 0) rotate(${dynamicRot}deg)`;

      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        card._moved = true;
        if (!anyCardMoved) {
          anyCardMoved = true;
          if (resetCardsBtn) resetCardsBtn.classList.add("is-visible");
        }
      }
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      card.classList.remove("is-dragging");
      try {
        card.releasePointerCapture(e.pointerId);
      } catch (_) {}
      const settledRot = (card._rot || 0) * 0.55;
      card.style.transform = `translate3d(${card._posX}px, ${card._posY}px, 0) rotate(${settledRot}deg)`;
    }

    card.addEventListener("pointerup", endDrag);
    card.addEventListener("pointercancel", endDrag);
  });

  if (resetCardsBtn) {
    resetCardsBtn.addEventListener("click", () => {
      cards.forEach((card) => applyHomeTransform(card));
      anyCardMoved = false;
      resetCardsBtn.classList.remove("is-visible");
    });
  }

  window.addEventListener("resize", () => {
    cards.forEach((card) => {
      if (!card._moved) applyHomeTransform(card);
    });
  });

  /* ------------------------------------------------------------------------
     3. Location Pill Live KST Hover
     ------------------------------------------------------------------------ */
  const locationPill = document.getElementById("location-pill");
  if (locationPill) {
    function getKstString() {
      try {
        const locale = window.SITE_LANG === "ko" ? "ko-KR" : "en-US";
        return (
          new Date()
            .toLocaleTimeString(locale, {
              timeZone: "Asia/Seoul",
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
            }) + " KST"
        );
      } catch (_) {
        return window.SITE_LANG === "ko" ? "수원, 대한민국" : "Suwon, KR";
      }
    }
    locationPill.addEventListener("mouseenter", () => {
      locationPill.textContent = getKstString();
    });
    locationPill.addEventListener("mouseleave", () => {
      locationPill.textContent = window.SITE_LANG === "ko" ? "수원, 대한민국" : "Suwon, KR";
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Spinning CD Player — "NOKIA" by Drake (Apple Preview Stream)
     ------------------------------------------------------------------------ */
  const cdBtn = document.getElementById("cd-player-btn");
  const cdMarquee = document.getElementById("cd-marquee-track");
  const cdProgress = document.getElementById("cd-progress-fill");

  const NOKIA_PREVIEW_URL =
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/36/52/d5365260-ff8b-dc17-164e-578aac5945fa/mzaf_13095558082411183006.plus.aac.p.m4a";

  let isPlaying = false;
  let audioEl = null;

  function getIdleMarqueeText() {
    return window.SITE_LANG === "ko"
      ? "클릭해서 듣기 ⸜(｡˃ ᵕ ˂ )⸝*.ﾟ♫⋆｡♪ ₊˚."
      : "click to listen ⸜(｡˃ ᵕ ˂ )⸝*.ﾟ♫⋆｡♪ ₊˚.";
  }

  function setMarqueeText(text) {
    if (!cdMarquee) return;
    cdMarquee.innerHTML = `<span>${text}</span><span>${text}</span>`;
  }

  function ensureAudioElement() {
    if (audioEl) return audioEl;
    audioEl = new Audio(NOKIA_PREVIEW_URL);
    audioEl.loop = true;
    audioEl.preload = "none";
    audioEl.volume = 0.65;

    audioEl.addEventListener("timeupdate", () => {
      if (!cdProgress || !audioEl.duration) return;
      const pct = (audioEl.currentTime / audioEl.duration) * 100;
      cdProgress.style.width = `${pct.toFixed(1)}%`;
    });

    audioEl.addEventListener("playing", () => {
      isPlaying = true;
      if (cdBtn) {
        cdBtn.classList.add("is-playing");
        cdBtn.setAttribute("aria-pressed", "true");
      }
      setMarqueeText("NOKIA · Drake ♪ ₊˚.");
    });

    audioEl.addEventListener("pause", () => {
      isPlaying = false;
      if (cdBtn) {
        cdBtn.classList.remove("is-playing");
        cdBtn.setAttribute("aria-pressed", "false");
      }
      setMarqueeText(getIdleMarqueeText());
    });

    audioEl.addEventListener("error", async () => {
      try {
        const res = await fetch("https://itunes.apple.com/search?term=NOKIA+Drake&entity=song&limit=1");
        const data = await res.json();
        const freshUrl = data?.results?.[0]?.previewUrl;
        if (freshUrl && freshUrl !== audioEl.src) {
          audioEl.src = freshUrl;
          await audioEl.play();
          return;
        }
      } catch (_) {}
      setMarqueeText(getIdleMarqueeText());
      if (cdBtn) {
        cdBtn.classList.remove("is-playing");
        cdBtn.setAttribute("aria-pressed", "false");
      }
    });

    return audioEl;
  }

  if (cdBtn) {
    cdBtn.addEventListener("click", async () => {
      const player = ensureAudioElement();
      if (!isPlaying) {
        setMarqueeText(window.SITE_LANG === "ko" ? "로딩 중 ~₊.ﾟ*♪.˙" : "loading ~₊.ﾟ*♪.˙");
        try {
          await player.play();
        } catch (_) {
          setMarqueeText(getIdleMarqueeText());
        }
      } else {
        player.pause();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. TALK 2 ME — Interactive Envelope Chat & Email Copy
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-envelope-btn");
  const copyToast = document.getElementById("copy-toast");
  const chatForm = document.getElementById("envelope-chat-form");
  const chatInput = document.getElementById("envelope-chat-input");
  const chatMessages = document.getElementById("envelope-messages");

  if (copyEmailBtn && copyToast) {
    copyEmailBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText("455ahsankhan@gmail.com").catch(() => {});
      copyToast.classList.add("is-shown");
      setTimeout(() => copyToast.classList.remove("is-shown"), 1800);
    });
  }

  function generateAhsanReply(rawText) {
    const q = rawText.toLowerCase();
    const isKo = window.SITE_LANG === "ko";

    if (q.includes("preplit") || q.includes("juno") || q.includes("프리플릿") || q.includes("주노")) {
      return isKo
        ? `Preplit은 한국 유학생을 위해 개발 중인 AI 학습·캠퍼스 동반자 앱입니다 (성균관대 K-Landing 2026 우수상 수상). 4시간 강의 녹음 Lecture Buddy, EN ↔ 한국어 이중언어 노트, 선제적 AI 주노(Juno), 캠퍼스 공지 번역 기능을 제공합니다! <a href="https://preplitai.com" target="_blank" rel="noopener noreferrer">preplitai.com ↗</a>`
        : `Preplit is my AI study &amp; campus companion for international students in South Korea (winner of the SKKU K-Landing Startup Challenge 2026 Excellence Award), featuring 4 hr Lecture Buddy, one tap EN ↔ 한국어 notes with gold exam hints, Juno our Korean magpie AI, and translated campus notices! <a href="https://preplitai.com" target="_blank" rel="noopener noreferrer">preplitai.com ↗</a>`;
    }
    if (q.includes("award") || q.includes("skku") || q.includes("landing") || q.includes("incheon") || q.includes("cert") || q.includes("cs50") || q.includes("ai-900") || q.includes("microsoft") || q.includes("수상") || q.includes("성균관") || q.includes("인천")) {
      return isKo
        ? `주요 성과로는 성균관대학교 K-Landing Grand Challenge 2026 우수상, 2026 인천 외국인 창업 경진대회(인천 스타트업파크) Top 10 선정, 전 Microsoft Learn Student Ambassador, 하버드 CS50, Microsoft Azure AI-900, 그리고 24' GKS 정부초청장학생 선정이 있습니다!`
        : `Some highlights: K-Landing Grand Challenge 2026 Excellence Award at SKKU, Top 10 at Incheon Foreign Startup Competition 2026 (Incheon Startup Park), Ex Microsoft Learn Student Ambassador, Harvard CS50, Microsoft Azure AI-900, and 24' GKS awardee!`;
    }
    if (q.includes("visionrare") || q.includes("django") || q.includes("backend") || q.includes("experience") || q.includes("경력") || q.includes("개발")) {
      return isKo
        ? `5년 이상의 소프트웨어 경력을 보유하고 있으며, Visionrare 수석 백엔드 엔지니어(Django REST, MySQL, MariaDB), OpenCV/PyAutoGUI 자동화 개발, 그리고 Preplit, Resumate AI, Covenant &amp; Co. 창업을 이끌었습니다.`
        : `I've spent 5+ years in software, including Principal Backend SWE at Visionrare (Django REST, MySQL, MariaDB), freelance OpenCV/PyAutoGUI automation, and founding Preplit, Resumate AI &amp; Covenant &amp; Co.`;
    }
    if (q.includes("resumate") || q.includes("ats")) {
      return isKo
        ? `Resumate AI(2025년 5월 설립)는 이력서와 채용 공고의 적합도를 AI로 정밀 분석해 서류 합격률을 높이는 서비스입니다 → <a href="https://resumate-ai-lake.vercel.app" target="_blank" rel="noopener noreferrer">resumate ↗</a>`
        : `Resumate AI (founded May 2025) delivers AI resume and job description fit scoring with actionable feedback to raise interview callback rates → <a href="https://resumate-ai-lake.vercel.app" target="_blank" rel="noopener noreferrer">resumate ↗</a>`;
    }
    if (q.includes("dijkstra") || q.includes("paper") || q.includes("research") || q.includes("논문") || q.includes("연구")) {
      return isKo
        ? `Global Scientific Journal에 「A Comprehensive Study of Dijkstra's Algorithm」 논문을 게재했으며, 전 세계 1,000회 이상의 다운로드를 기록했습니다! <a href="assets/dijkstra_certificate.png" target="_blank" rel="noopener noreferrer">게재 증명서 보기 ↗</a>`
        : `I published "A Comprehensive Study of Dijkstra's Algorithm" in Global Scientific Journal, crossing 1,000+ academic downloads! <a href="assets/dijkstra_certificate.png" target="_blank" rel="noopener noreferrer">view certificate ↗</a>`;
    }
    if (q.includes("cv") || q.includes("resume") || q.includes("ajou") || q.includes("gks") || q.includes("council") || q.includes("suwon") || q.includes("business") || q.includes("marketing") || q.includes("sales") || q.includes("이력서") || q.includes("아주") || q.includes("경영") || q.includes("마케팅")) {
      return isKo
        ? `아주대학교에서 소프트웨어공학과 경영학을 복수전공 중인 24' GKS 장학생입니다. 엔지니어링뿐 아니라 그로스 마케팅, B2B/B2C 세일즈, 한·영 이중언어 고객 관리 역량을 함께 갖추고 있습니다. <a href="cv.html" target="_blank" rel="noopener noreferrer">이력서 보기 ↗</a>`
        : `I'm a 24' GKS awardee double majoring in Software Engineering &amp; Business Administration at Ajou University, bridging engineering with growth marketing, B2B/B2C sales, and bilingual EN/KR client relations. Here's my <a href="cv.html" target="_blank" rel="noopener noreferrer">Curriculum Vitae ↗</a>`;
    }
    if (q.includes("hire") || q.includes("work") || q.includes("collab") || q.includes("build") || q.includes("email") || q.includes("contact") || q.includes("연락") || q.includes("채용") || q.includes("협업")) {
      return isKo
        ? `함께 멋진 일을 만들어보고 싶습니다! <a href="mailto:455ahsankhan@gmail.com">455ahsankhan@gmail.com</a> 또는 <a href="https://www.linkedin.com/in/khanahsan826/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>으로 편하게 연락 주세요.`
        : `I'd love to build together! Best way to reach me is <a href="mailto:455ahsankhan@gmail.com">455ahsankhan@gmail.com</a> or <a href="https://www.linkedin.com/in/khanahsan826/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>. What are you working on?`;
    }
    if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("sup") || q.includes("안녕")) {
      return isKo
        ? `안녕하세요! 방문해 주셔서 감사합니다. 위의 폴라로이드 카드를 드래그해 보시거나 Preplit · Resumate AI · 성균관대 K-Landing 수상에 대해 물어보세요. <a href="mailto:455ahsankhan@gmail.com">455ahsankhan@gmail.com</a>으로 직접 연락하셔도 좋습니다 :)`
        : `hey!! glad you stopped by. feel free to drag the polaroids above, ask about Preplit / Resumate AI / Visionrare / SKKU K-Landing, or write me at <a href="mailto:455ahsankhan@gmail.com">455ahsankhan@gmail.com</a> :)`;
    }
    const encoded = encodeURIComponent(rawText);
    return isKo
      ? `메시지 감사합니다! 직접 답변드릴 수 있도록 이메일로 바로 보내시겠어요? <a href="mailto:455ahsankhan@gmail.com?subject=Hello%20from%20khanahsan.dev&body=${encoded}">이메일로 보내기 ↗</a>`
      : `thanks for the note! want to send this straight to my inbox so I can reply personally? <a href="mailto:455ahsankhan@gmail.com?subject=Hello%20from%20khanahsan.dev&body=${encoded}">open in email ↗</a>`;
  }

  function appendChatMessage(html, role) {
    if (!chatMessages) return;
    const row = document.createElement("div");
    row.className = `chat-row ${role === "user" ? "is-user" : ""}`;

    if (role === "assistant") {
      const img = document.createElement("img");
      img.src = "assets/avatar.jpg";
      img.alt = "Ahsan";
      img.className = "chat-avatar";
      row.appendChild(img);
    }

    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${role}`;
    if (role === "user") bubble.textContent = html;
    else bubble.innerHTML = html;
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return row;
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const trimmed = chatInput.value.trim();
      if (!trimmed) return;
      chatInput.value = "";
      appendChatMessage(trimmed, "user");

      const typingRow = appendChatMessage(
        `<span class="typing-dots"><span></span><span></span><span></span></span>`,
        "assistant"
      );
      setTimeout(() => {
        if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
        appendChatMessage(generateAhsanReply(trimmed), "assistant");
      }, 520);
    });
  }

  /* ------------------------------------------------------------------------
     5. Unified Work Filter Bar + Seamless Header Sliding Capsule
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const headerTabBtns = Array.from(document.querySelectorAll(".header-tab-btn"));
  const headerTabSlider = document.getElementById("header-tab-slider");
  const projectEntries = Array.from(document.querySelectorAll(".project-entry"));
  const portfolioGrid = document.getElementById("portfolio-grid");

  function positionHeaderSlider(activeBtn) {
    if (!headerTabSlider || !activeBtn) return;
    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    headerTabSlider.style.width = `${width}px`;
    headerTabSlider.style.transform = `translateX(${left}px)`;
  }

  function applyCategoryFilter(filter, shouldScrollIfAbove) {
    filterBtns.forEach((b) => b.classList.toggle("is-active", (b.dataset.filter || "all") === filter));
    let matchedHeaderBtn = null;
    headerTabBtns.forEach((b) => {
      const isMatch = (b.dataset.filter || "all") === filter;
      b.classList.toggle("is-active", isMatch);
      if (isMatch) matchedHeaderBtn = b;
    });
    if (matchedHeaderBtn) positionHeaderSlider(matchedHeaderBtn);

    projectEntries.forEach((entry) => {
      const cats = (entry.dataset.categories || "").split(/\s+/);
      entry.classList.toggle("is-hidden", filter !== "all" && !cats.includes(filter));
    });

    if (shouldScrollIfAbove && portfolioGrid) {
      const rect = portfolioGrid.getBoundingClientRect();
      if (rect.top > 120) {
        portfolioGrid.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCategoryFilter(btn.dataset.filter || "all", false);
    });
  });

  headerTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCategoryFilter(btn.dataset.filter || "all", true);
    });
  });

  // Initial slider measurement after fonts settle
  const initialActiveHeaderTab = headerTabBtns.find((b) => b.classList.contains("is-active")) || headerTabBtns[0];
  positionHeaderSlider(initialActiveHeaderTab);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const curr = headerTabBtns.find((b) => b.classList.contains("is-active")) || headerTabBtns[0];
      positionHeaderSlider(curr);
    });
  }
  window.addEventListener("resize", () => {
    const curr = headerTabBtns.find((b) => b.classList.contains("is-active")) || headerTabBtns[0];
    positionHeaderSlider(curr);
  });

  // Adapt header glass pill theme smoothly over dark obsidian footer
  const siteHeader = document.getElementById("site-header");
  const siteFooter = document.querySelector(".site-footer");
  if (siteHeader && siteFooter) {
    function updateHeaderContrast() {
      const footerRect = siteFooter.getBoundingClientRect();
      siteHeader.classList.toggle("is-over-dark", footerRect.top < 54);
    }
    window.addEventListener("scroll", updateHeaderContrast, { passive: true });
    updateHeaderContrast();
  }

  /* ------------------------------------------------------------------------
     7. Resumate Interactive Role Tabs
     ------------------------------------------------------------------------ */
  const atsRoles = {
    swe: {
      score: 94,
      label: "Software Engineer Evaluation",
      labelKo: "소프트웨어 엔지니어 적합도 분석",
      note: "Strong quantified verbs, clean PDF structure & pgvector/Next.js alignment.",
      noteKo: "정량적 성과 표현, 깔끔한 PDF 구조 및 pgvector · Next.js 기술 스택 매칭 우수.",
      tags: [
        ["NEXT.JS ✓", "mint"],
        ["TYPESCRIPT ✓", "mint"],
        ["REST APIS ✓", "sky"],
        ["VECTOR DB ✓", "lavender"],
      ],
    },
    ai: {
      score: 96,
      label: "AI / LLM Engineer Evaluation",
      labelKo: "AI / LLM 엔지니어 적합도 분석",
      note: "High semantic overlap on RAG pipelines, embeddings & multi-agent evals.",
      noteKo: "RAG 파이프라인, 벡터 임베딩 및 멀티 에이전트 평가 항목에서 높은 의미 일치도 기록.",
      tags: [
        ["RAG / LLM ✓", "mint"],
        ["PYTHON ✓", "mint"],
        ["PGVECTOR ✓", "sky"],
        ["RESEARCH ✓", "lavender"],
      ],
    },
    pm: {
      score: 91,
      label: "Technical Product Builder",
      labelKo: "프로덕트 및 비즈니스 빌더 분석",
      note: "0→1 startup execution + 100k+ traffic e-commerce scale surfaced clearly.",
      noteKo: "0→1 스타트업 실행력과 누적 방문 10만+ 커머스 확장 성과가 명확히 드러남.",
      tags: [
        ["0→1 LAUNCH ✓", "mint"],
        ["100K+ SCALE ✓", "sky"],
        ["UX CRAFT ✓", "lavender"],
        ["B2B OPS ✓", "amber"],
      ],
    },
  };

  let currentAtsRole = "swe";

  function renderAtsRole(role) {
    currentAtsRole = role;
    const d = atsRoles[role];
    if (!d) return;
    const isKo = window.SITE_LANG === "ko";
    const pill = document.getElementById("ats-score-pill");
    const cta = document.getElementById("ats-cta-bar");
    const lbl = document.getElementById("ats-role-label");
    const note = document.getElementById("ats-role-note");
    const tags = document.getElementById("ats-tags");
    if (pill) pill.textContent = `${d.score}%`;
    if (cta) {
      cta.textContent = isKo
        ? `의미 매칭 · ${d.score} / 100 ATS 통과 준비 완료`
        : `Semantic Match · ${d.score} / 100 ATS Ready`;
    }
    if (lbl) lbl.textContent = isKo ? d.labelKo : d.label;
    if (note) note.textContent = isKo ? d.noteKo : d.note;
    if (tags) {
      tags.innerHTML = d.tags
        .map(([t, cls]) => `<span class="mini-pastel-pill ${cls}">${t}</span>`)
        .join("");
    }
  }

  document.querySelectorAll("[data-ats-role]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const role = tab.getAttribute("data-ats-role");
      document.querySelectorAll("[data-ats-role]").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderAtsRole(role);
    });
  });

  /* ------------------------------------------------------------------------
     8. Interactive Dijkstra Shortest-Path Graph
     ------------------------------------------------------------------------ */
  const runDijkstraBtn = document.getElementById("run-dijkstra-btn");
  const dijkstraStatus = document.getElementById("dijkstra-status");
  let dijkstraRunning = false;

  function setDijkstraResultState() {
    document.querySelectorAll(".dijkstra-node").forEach((n) => {
      const id = n.getAttribute("data-node");
      n.classList.remove("is-visited", "is-path");
      if (["A", "C", "D", "F"].includes(id)) n.classList.add("is-path");
    });
    document.querySelectorAll(".dijkstra-edge").forEach((e) => {
      const id = e.getAttribute("data-edge");
      e.classList.toggle("is-path", ["A-C", "C-D", "D-F"].includes(id));
    });
  }

  setDijkstraResultState();

  if (runDijkstraBtn) {
    runDijkstraBtn.addEventListener("click", () => {
      if (dijkstraRunning) return;
      dijkstraRunning = true;
      runDijkstraBtn.textContent = "running...";

      document.querySelectorAll(".dijkstra-node").forEach((n) => n.classList.remove("is-visited", "is-path"));
      document.querySelectorAll(".dijkstra-edge").forEach((e) => e.classList.remove("is-path"));

      const steps = [
        { node: "A", status: "pop A (dist 0)" },
        { node: "C", edge: "A-C", status: "relax C (dist 2)" },
        { node: "B", status: "relax B via C (dist 3)" },
        { node: "D", edge: "C-D", status: "relax D (dist 5)" },
        { node: "E", status: "visit E (dist 10)" },
        { node: "F", edge: "D-F", status: "A → C → D → F (cost 7)" },
      ];

      steps.forEach((step, idx) => {
        setTimeout(() => {
          const nodeEl = document.querySelector(`.dijkstra-node[data-node="${step.node}"]`);
          if (nodeEl) nodeEl.classList.add("is-visited");
          if (step.edge) {
            const edgeEl = document.querySelector(`.dijkstra-edge[data-edge="${step.edge}"]`);
            if (edgeEl) edgeEl.classList.add("is-path");
          }
          if (dijkstraStatus) dijkstraStatus.textContent = step.status;

          if (idx === steps.length - 1) {
            setTimeout(() => {
              setDijkstraResultState();
              runDijkstraBtn.textContent = window.SITE_LANG === "ko" ? "다익스트라 실행 ▸" : "run dijkstra ▸";
              if (dijkstraStatus) {
                dijkstraStatus.textContent = window.SITE_LANG === "ko" ? "A → C → D → F (최단 거리 7)" : "A → C → D → F (cost 7)";
              }
              dijkstraRunning = false;
            }, 320);
          }
        }, idx * 300);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Case Study & Essay Reader Overlay (/pearl & /chat-explorations style)
     ------------------------------------------------------------------------ */
  const readerOverlay = document.getElementById("reader-overlay");
  const readerContent = document.getElementById("reader-content");
  const readerCloseBtn = document.getElementById("reader-close-btn");

  const articles = {
    preplit: `
      <div class="reader-hero-backdrop" style="background: linear-gradient(180deg, rgba(13,19,38,0.6), rgba(13,19,38,0.45)), url('assets/preplit_banner.jpg?v=2') center / cover no-repeat;">
        <div class="reader-macos-window">
          <div class="reader-macos-bar">
            <span class="macos-dot"></span><span class="macos-dot"></span><span class="macos-dot"></span>
          </div>
          <div class="reader-window-content">
            <div style="display:flex; align-items:center; justify-content:center; gap:8px; margin-bottom:20px;">
              <img src="assets/preplit_mark_hq.png" alt="Preplit" style="height:28px; width:auto;" />
              <span style="font-family:var(--font-sans); font-size:20px; font-weight:700; letter-spacing:-0.03em; color:#111111;">Preplit</span>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">
              <span class="mini-pastel-pill sky">EDTECH AI</span>
              <span class="mini-pastel-pill amber">SKKU EXCELLENCE AWARD</span>
              <span class="mini-pastel-pill mint">EN ↔ 한국어</span>
            </div>
            <h1 style="font-family:var(--font-sans); font-size:24px; font-weight:500; letter-spacing:-0.02em; margin-bottom:16px; color:var(--ink);">Preplit: Your Korean university life, made easier.</h1>
            <p style="font-family:var(--font-sans); font-size:15px; line-height:1.68; color:var(--ink-body); margin-bottom:14px;">
              International students in South Korea juggle fast Korean university lectures, untranslated campus portal notices, scattered Blackboard deadlines, and everyday logistics like ARC registration and NHIS insurance.
            </p>
            <p style="font-family:var(--font-sans); font-size:15px; line-height:1.68; color:var(--ink-body);">
              I founded <strong>Preplit</strong> <span class="footnote-link">[1]</span> to unify class recording, bilingual study notes, proactive AI tutoring, and translated campus life in one student focused app (free forever tier + ₩5,000/mo Student Pro).
            </p>
          </div>
        </div>
      </div>
      <div class="reader-prose">
        <div style="text-align:right; font-family:var(--font-sans); font-size:13px; color:var(--accentgray); margin-bottom:28px;">founder, architecture, product • jul 2026 to present</div>
        <h2 class="reader-hand-heading">the problem</h2>
        <p>When you study in a second language, missing one sentence in a 2 hour lecture (like a professor hinting what will be on the midterm) can cost an entire grade. Meanwhile, scholarship and exchange notices live on Korean university portals, and generic AI chatbots neither know your lectures nor track your deadlines.</p>
        <div class="reader-callout">
          <div class="reader-callout-label">WE ASKED</div>
          <p style="margin:0;">What if one calm, bilingual companion sat with you in every Korean university lecture, highlighted every exam hint in your language, read Blackboard screenshots without asking for your password, and translated campus notices automatically?</p>
        </div>
        <h2 class="reader-hand-heading">meet juno &amp; core pillars</h2>
        <p><strong>01 · Lecture Buddy:</strong> Tap record when class starts. Captures lectures up to 4 hours (or ingests slides and PDFs) and files structured notes straight into the right course workspace. Audio is deleted from servers as soon as transcription finishes, and unheard audio is marked <code>[unclear]</code> rather than guessed.</p>
        <p><strong>02 · Bilingual Notes &amp; 3 Minute Mini Games:</strong> Switch any lecture note between English and 한국어 in one tap, complete with gold highlighted exam hints tied to exact timestamps (e.g., 12:40), bilingual key terms (스택 · stack, 큐 · queue), and 5 question daily mini games.</p>
        <p><strong>03 · Juno Writes First:</strong> Inspired by the Korean magpie, whose call brings good news, Juno sits in the center of the tab bar, cites every answer back to the exact lecture week and timestamp, parses LMS screenshots for deadlines, and pings you proactively before quizzes.</p>
        <p><strong>04 · Campus &amp; Community:</strong> One tap University Portal &amp; Blackboard shortcuts, scholarships and campus events translated into English every 30 minutes with original Korean preserved underneath, plus campus feeds and peer group chats for NHIS, ARC, housing, and courses.</p>
        <p style="margin-top:32px;"><a href="https://preplitai.com" target="_blank" rel="noopener noreferrer" class="hero-inline-link" style="font-family:var(--font-mono); font-size:14px;">explore preplitai.com ↗</a></p>
      </div>
    `,
    resumate: `
      <div class="reader-prose" style="padding-top:120px;">
        <h1 style="font-family:var(--font-sans); font-size:20px; font-weight:400; letter-spacing:-0.02em; color:var(--ink);">beating the modern ats filter</h1>
        <div style="font-family:var(--font-hand); font-size:24px; color:var(--accentgray); margin:4px 0 36px;">nov 2025</div>
        <p>Most talented engineers get filtered out before a human ever reads their resume, not because they lack experience, but because multi column layouts and vague phrasing fail automated Applicant Tracking Systems.</p>
        <p><strong>Resumate pairs deterministic lexical parsing with semantic embeddings</strong> <span class="footnote-link">[2]</span>. Instead of giving vague "make it stronger" advice, it surfaces exact structural parse issues, missing role keywords, and quantified impact gaps in seconds.</p>
        <p style="margin-top:32px;"><a href="https://resumate-ai-lake.vercel.app" target="_blank" rel="noopener noreferrer" class="hero-inline-link" style="font-family:var(--font-mono); font-size:14px;">try resumate-ai-lake.vercel.app ↗</a></p>
      </div>
    `,
    covenant: `
      <div class="reader-prose" style="padding-top:120px;">
        <h1 style="font-family:var(--font-sans); font-size:20px; font-weight:400; letter-spacing:-0.02em; color:var(--ink);">scaling covenant &amp; co across borders</h1>
        <div style="font-family:var(--font-hand); font-size:24px; color:var(--accentgray); margin:4px 0 36px;">sep 2025</div>
        <p>Before going all in on AI software, I founded Covenant &amp; Co, a minimalist luxury timepiece storefront that grew to over 100,000 all time visitors <span class="footnote-link">[3]</span>.</p>
        <p><strong>Running physical supply chains teaches you systems thinking faster than any textbook.</strong> Coordinating B2B manufacturers in China, enforcing quality assurance, and managing international fulfillment into South Korea shaped how I think about reliability, unit economics, and brand trust in software today.</p>
        <p style="margin-top:32px;"><a href="https://instagram.com/covenantwatch" target="_blank" rel="noopener noreferrer" class="hero-inline-link" style="font-family:var(--font-mono); font-size:14px;">view @covenantwatch ↗</a></p>
      </div>
    `,
  };

  function openReader(id) {
    if (!readerOverlay || !readerContent || !articles[id]) return;
    readerContent.innerHTML = articles[id];
    readerOverlay.scrollTop = 0;
    readerOverlay.classList.add("is-open");
    readerOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeReader() {
    if (!readerOverlay) return;
    readerOverlay.classList.remove("is-open");
    readerOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-open-reader]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openReader(trigger.getAttribute("data-open-reader"));
    });
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openReader(trigger.getAttribute("data-open-reader"));
      }
    });
  });

  if (readerCloseBtn) readerCloseBtn.addEventListener("click", closeReader);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReader();
  });

  /* ------------------------------------------------------------------------
     11. Footer Visitor Counter + Language Change Sync
     ------------------------------------------------------------------------ */
  const counterEl = document.getElementById("visitor-counter");
  let visitorCountVal = 4219;
  if (counterEl) {
    const key = "khanahsan_visitor_num";
    let count = parseInt(localStorage.getItem(key) || "4218", 10);
    if (!sessionStorage.getItem("khanahsan_counted")) {
      count += 1;
      localStorage.setItem(key, String(count));
      sessionStorage.setItem("khanahsan_counted", "1");
    }
    visitorCountVal = count;
  }

  function renderVisitorCount() {
    if (!counterEl) return;
    if (window.SITE_LANG === "ko") {
      counterEl.textContent = `${visitorCountVal}`;
      return;
    }
    const mod100 = visitorCountVal % 100;
    const mod10 = visitorCountVal % 10;
    let suffix = "TH";
    if (mod100 < 11 || mod100 > 13) {
      if (mod10 === 1) suffix = "ST";
      else if (mod10 === 2) suffix = "ND";
      else if (mod10 === 3) suffix = "RD";
    }
    counterEl.textContent = `${visitorCountVal}${suffix}`;
  }

  function syncDynamicWidgetsLanguage() {
    renderAtsRole(currentAtsRole);
    renderVisitorCount();
    if (!isPlaying) {
      setMarqueeText(getIdleMarqueeText());
    }
  }

  window.onSiteLangChange = syncDynamicWidgetsLanguage;
  syncDynamicWidgetsLanguage();
})();
