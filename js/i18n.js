/* ==========================================================================
   Khan Muhammad Ahsan — Bilingual i18n Engine (EN ↔ KR)
   Instant lossless switching persisted via localStorage ("site_lang").
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "site_lang";

  const KO_TEXT = {
    "nav.contact": "연락하기",
    "nav.location": "수원, 대한민국",
    "hero.greeting": "안녕하세요! 칸 아산입니다.",
    "hero.tidy": "정리 ↺",
    "polaroid.1": "한옥 · 한복 · 대한민국",
    "polaroid.2": "Top 10 · 인천 스타트업파크",
    "polaroid.3": "첫눈 · 겨울 밤",
    "polaroid.4": "제주 해안 · 노을",
    "polaroid.5": "제주도 · 여름 바다",
    "polaroid.6": "성균관대 K-Landing 우수상",
    "polaroid.7": "감귤밭 · 제주",

    "talk.title": "대화하기",
    "talk.greeting": "안녕하세요! 무엇이 궁금하신가요?",
    "talk.copied": "이메일이 복사되었습니다!",
    "talk.placeholder": "메시지를 입력해 보세요!",

    "chapter.1.title": "대표 프로젝트",
    "chapter.1.meta": "현재 개발 중 · 2026",
    "chapter.2.title": "수상 및 선정",
    "chapter.2.meta": "창업 경진대회 · 2026",
    "chapter.3.title": "주요 프로덕트 및 사업",
    "chapter.3.meta": "AI 서비스 및 커머스",
    "chapter.4.title": "연구 및 엔지니어링",
    "chapter.4.meta": "학술 논문 및 핵심 시스템",
    "chapter.5.title": "리더십, 학력 및 글",
    "chapter.5.meta": "활동 경력 및 에세이",

    "preplit.tag": "대표 프로젝트 · 창업자 · 성균관대 우수상",
    "preplit.readConcept": "컨셉 자세히 보기",
    "preplit.headline": "한국 대학 생활을 더 쉽게.",
    "preplit.chip1": "4시간 Lecture Buddy 녹음",
    "preplit.chip2": "EN ↔ 한국어 이중언어 노트",
    "preplit.chip3": "시험 힌트 하이라이트 · 타임스탬프",
    "preplit.chip4": "선제적 AI 튜터 주노(Juno)",
    "preplit.chip5": "LMS 스크린샷 마감일 자동 인식",
    "preplit.chip6": "3분 데일리 미니 게임",
    "preplit.chip7": "캠퍼스 공지사항 자동 번역",
    "preplit.chip8": "유학생 그룹 채팅",
    "preplit.juno.eyebrow": "주노(Juno) · 먼저 말을 거는 AI",
    "preplit.juno.title": "선제적 AI 학습 파트너 및 LMS 스크린샷 리더",
    "preplit.juno.desc": "퀴즈와 과제 마감 전에 먼저 알림을 보내고, 정확한 강의 타임스탬프를 인용하며, 학교 포털 비밀번호 없이도 Blackboard 스크린샷만으로 일정을 자동 정리합니다.",
    "preplit.s1.eyebrow": "01 · 수업 중 · Lecture Buddy",
    "preplit.s1.title": "수업이 시작되면 녹음 버튼 하나만",
    "preplit.s1.desc": "최대 4시간 강의를 연속 녹음하거나 슬라이드와 PDF를 불러와 과목별 워크스페이스에 체계적인 노트로 정리합니다. 녹음 파일은 전사 직후 서버에서 즉시 삭제됩니다.",
    "preplit.s2.eyebrow": "02 · 수업 후 · 이중언어 노트",
    "preplit.s2.title": "교수님의 핵심 설명을 내 언어로",
    "preplit.s2.desc": "원탭 EN ↔ 한국어 전환, 골드 하이라이트 시험 힌트, 정확한 교수님 발언 타임스탬프(12:40), 이중언어 핵심 용어(스택 · stack, 큐 · queue)를 제공합니다.",
    "preplit.s3.eyebrow": "03 · 캠퍼스 · 공지사항 및 커뮤니티",
    "preplit.s3.title": "중요한 학교 공지, 더 이상 놓치지 마세요",
    "preplit.s3.desc": "교환학생, 장학금, 아주대 포털 공지를 깔끔한 영어로 자동 번역하고, 과목별 그룹 채팅과 3분 데일리 미니 게임으로 매일 가볍게 복습할 수 있습니다.",

    "skku.eyebrow": "우수상 (Excellence Award) · 성균관대학교 (SKKU)",
    "skku.headline": "K-Landing Grand Challenge 2026",

    "incheon.eyebrow": "Top 10 파이널리스트 · 인천 스타트업파크 (송도)",
    "incheon.headline": "2026 인천 외국인 창업 경진대회",
    "incheon.plaque.top1": "인천 스타트업파크",
    "incheon.plaque.top2": "송도 · 2026",
    "incheon.plaque.rank": "파이널리스트",
    "incheon.plaque.sub": "2026 인천 외국인 창업 경진대회(OASIS)에서 국내 우수 외국인 창업팀 Top 10으로 선정되었습니다.",
    "incheon.plaque.foot1": "Team Preplit · OASIS",
    "incheon.plaque.foot2": "인천, 대한민국",
    "incheon.venue.eyebrow": "장소 및 프로그램",
    "incheon.venue.title": "인천 스타트업파크 · 송도",
    "incheon.venue.desc": "OASIS 외국인 창업가 프로그램. 국내 벤처 심사위원단 앞에서 제품 로드맵과 시장 진출 전략을 발표했습니다.",
    "incheon.venue.foot1": "인천 송도",

    "resumate.eyebrow": "창업자 · 풀스택 개발 · AI 이력서 및 ATS 분석",
    "resumate.headline": "Resumate AI",
    "resumate.cta": "이력서 분석하기",
    "resumate.m1": "포맷 파싱",
    "resumate.m2": "성과 지표",
    "resumate.m2v": "12개 감지",
    "resumate.m3": "응답 속도",
    "resumate.poster.title": "PDF 이력서에서 96% ATS 매칭까지 자동 분석",
    "resumate.live": "운영 중",
    "resumate.cardSub": "이력서와 채용 공고 간 적합도 정밀 분석 및 개선 피드백 제공.",
    "resumate.breakdown": "평가 세부 지표",
    "resumate.atsReady": "ATS 통과 기준 충족",
    "resumate.k1": "어휘 일치도",
    "resumate.k2": "의미 적합도",
    "resumate.k3": "정량 성과 지표",
    "resumate.k4": "포맷 파싱 정확도",

    "covenant.eyebrow": "B2B 제품 소싱 · 럭셔리 시계 및 글로벌 공급망",
    "covenant.headline": "Covenant & Co.",
    "covenant.stat.label": "누적 스토어프론트 방문자",
    "covenant.stat.desc": "소셜 캠페인과 온라인 스토어 론칭을 통해 자연 유입된 누적 방문자 수입니다.",
    "covenant.route.left": "선전(중국) 품질검수",
    "covenant.route.right": "수원 스튜디오",
    "covenant.visit": "[방문하기 ↗]",

    "dijkstra.eyebrow": "학술 논문 게재 · Global Scientific Journal (GSJ) · 다운로드 1,000+",
    "dijkstra.headline": "다익스트라 알고리즘 종합 연구 (Dijkstra's Algorithm)",
    "dijkstra.label": "최단 경로 시뮬레이션",
    "dijkstra.btn": "다익스트라 실행 ▸",
    "dijkstra.pill": "다운로드 1,000+",
    "dijkstra.status": "A → C → D → F (최단 거리 7)",

    "foundations.eyebrow": "소프트웨어 경력 5년+ · 백엔드, 자동화 및 컴퓨터 비전",
    "foundations.headline": "엔지니어링 기반 역량",
    "foundations.desc": "대학 입학 전부터 실무로 구축한 Django REST 백엔드, 데이터베이스 쿼리 최적화, OpenCV 자동화 툴링입니다.",
    "foundations.c1.title": "수석 백엔드 소프트웨어 엔지니어",
    "foundations.c1.date": "2021년 10월 ~ 2022년 3월",
    "foundations.c1.desc": "Django REST 프레임워크 기반 웹 애플리케이션을 설계 및 유지보수하고, MySQL · MariaDB 쿼리 최적화와 애자일 협업 디버깅을 주도했습니다.",
    "foundations.c1.sub": "정규직",
    "foundations.c2.title": "Python 자동화 스크립트 개발자",
    "foundations.c2.date": "2020년",
    "foundations.c2.desc": "Python, OpenCV 이미지 인식, PyAutoGUI 입력 제어 및 실시간 데이터 스크래핑을 활용해 수천 명의 동시 접속 사용자를 위한 자동화 스크립트를 개발했습니다.",
    "foundations.c2.sub": "프리랜서",
    "foundations.c3.title": "이미지 텍스트 추출 웹 앱 개발",
    "foundations.c3.date": "2019년",
    "foundations.c3.desc": "Microsoft Azure Computer Vision OCR을 연동해 업로드된 이미지에서 구조화된 텍스트를 추출하는 Flask 웹 애플리케이션을 구축했습니다.",

    "leadership.eyebrow": "커뮤니티 및 학력 · 아주대학교 · Microsoft · 수원",
    "leadership.headline": "리더십, 학력 및 수상",
    "leadership.desc": "아주대학교 국제학생회 대표 활동, Microsoft 학생 개발자 커뮤니티 운영, 수원 글로벌센터 통번역 봉사, 그리고 창업 및 학술 성과입니다.",
    "leadership.c1.title": "국제학생회 위원",
    "leadership.c1.date": "2026년 3월 ~ 현재",
    "leadership.c1.desc": "선출직 국제학생회 위원으로서 아주대학교 외국인 유학생 커뮤니티를 대표하고 권익 증진 및 교내 소통을 이끌고 있습니다.",
    "leadership.c1.org": "아주대학교",
    "leadership.c1.sub": "수원, 대한민국",
    "leadership.c2.title": "전 Microsoft Learn Student Ambassador",
    "leadership.c2.date": "2022년 5월 ~ 현재",
    "leadership.c2.desc": "이슬라마바드에서 기술 워크숍, 학생 개발자 아웃리치, 공개 강연 및 클라우드·AI 학습 커뮤니티를 기획하고 운영했습니다.",
    "leadership.c2.org": "Microsoft",
    "leadership.c2.sub": "이슬라마바드",
    "leadership.c3.title": "통번역 커뮤니티 봉사자",
    "leadership.c3.date": "2023년",
    "leadership.c3.desc": "수원 지역 외국인 주민의 행정 서류 처리와 지역 사회 정착을 돕는 한국어·영어 통번역 및 문화 가교 봉사자로 활동했습니다.",
    "leadership.c3.org": "수원시 국제교류센터",
    "leadership.c3.sub": "수원, 대한민국",

    "edu.eyebrow": "학력",
    "edu.ajou.title": "아주대학교 (Ajou University)",
    "edu.ajou.date": "2025년 ~ 현재",
    "edu.ajou.sub": "소프트웨어학과 학사 · 경영학과 복수전공 · 대한민국 수원",
    "edu.ajou.scholar": "2024 대한민국 정부초청 외국인 장학생 (GKS)",
    "edu.fdc.title": "Fazaia Degree College",
    "edu.fdc.date": "성적: A+",
    "edu.fdc.sub": "고등학교 졸업, 이공계(Pre Engineering)",
    "edu.lang.eyebrow": "언어 능력",
    "edu.lang.en": "영어",
    "edu.lang.ko": "한국어",
    "edu.lang.ur": "우르두어",
    "edu.lang.urLevel": "원어민",

    "honors.eyebrow": "수상 및 자격증",
    "honors.h1.title": "K-Landing Grand Challenge 2026 우수상",
    "honors.h1.date": "2026년 12월",
    "honors.h1.sub": "성균관대학교 (SKKU) 창업지원단 · 스타트업 및 사업화",
    "honors.h2.title": "Top 10 · 2026 인천 외국인 창업 경진대회",
    "honors.h2.date": "2026년",
    "honors.h2.sub": "인천 스타트업파크 (송도) · OASIS 글로벌 창업가",
    "honors.h3.title": "CS50: 컴퓨터 과학 입문",
    "honors.h3.date": "하버드 온라인",
    "honors.h3.sub": "알고리즘, C, Python, SQL 및 웹 시스템 기초",
    "honors.h4.title": "Microsoft 공인 자격 AI-900",
    "honors.h4.date": "Microsoft",
    "honors.h4.sub": "Microsoft Azure AI Fundamentals",
    "honors.h5.title": "다익스트라 알고리즘 학술 논문",
    "honors.h5.date": "다운로드 1,000+",
    "honors.h5.sub": "Global Science Research Journals (GSJ) · ISSN 2320-9186",

    "writing.eyebrow": "글과 에세이 · AI 시스템, 아키텍처 및 비즈니스 운영",
    "writing.headline": "빌딩에 관한 기록과 메모",
    "writing.desc": "LLM 워크스페이스, ATS 파서, 국제 공급망 운영, 그리고 컴퓨터 공학의 기본 원리에 대해 쓴 글들입니다.",
    "writing.n1.date": "2026년 2월",
    "writing.n1.title": "Preplit 제작기: 한국 유학생을 위한 AI 학습·캠퍼스 동반자 설계",
    "writing.n1.excerpt": "4시간 Lecture Buddy 녹음, EN ↔ 한국어 이중언어 노트, 선제적 AI 주노(Juno), 그리고 캠퍼스 공지 번역을 하나로 통합한 이야기.",
    "writing.n1.link": "[읽기 ↗]",
    "writing.n2.date": "2025년 11월",
    "writing.n2.title": "최신 ATS 필터 돌파하기: 기계 파서가 실제로 보는 것들",
    "writing.n2.excerpt": "현대 지원자 추적 시스템(ATS) 내부의 어휘 추출, 벡터 임베딩, 의미 기반 매칭 원리를 분석했습니다.",
    "writing.n2.link": "[읽기 ↗]",
    "writing.n3.date": "2025년 9월",
    "writing.n3.title": "Covenant & Co. 성장기: 3개국 소싱과 브랜드 운영에서 배운 것",
    "writing.n3.excerpt": "중국·한국 간 공급망 구축, 공장 품질 검수, 그리고 10만 명 이상의 방문자에게 디지털 신뢰를 전달한 경험.",
    "writing.n3.link": "[읽기 ↗]",
    "writing.n4.date": "2024년 5월",
    "writing.n4.title": "제1원칙으로 돌아가기: 메모리 구조, 포인터, 그리고 CS 기초의 힘",
    "writing.n4.excerpt": "LLM 시대에도 캐시 지역성, 메모리 레이아웃, 알고리즘 복잡도가 엔지니어의 가장 강력한 무기인 이유.",
    "writing.n4.link": "[이력서 ↗]",

    "reader.back": "포트폴리오로 돌아가기",

    "footer.status": "대한민국 수원 · 아주대학교 (GKS 정부초청장학생)",
    "footer.tagline": "아이디어 → 구축 → 출시. 소프트웨어 경력 5년 이상의 24' GKS 장학생으로서 한국에서 AI 제품과 가치 있는 시스템을 만듭니다.",
    "footer.connect": "연결",
    "footer.cv": "이력서 (CV) ↗",
    "footer.visitorLabel": "번째 방문자",
    "footer.top": "맨 위로 ↑",
  };

  const KO_HTML = {
    "hero.bio":
      '대한민국 <a href="https://www.ajou.ac.kr/en/" target="_blank" rel="noopener noreferrer" class="hero-inline-link">아주대학교</a>에서 소프트웨어공학과 경영학을 복수전공 중인 24\' GKS 정부초청장학생입니다. 5년 이상의 소프트웨어 개발, 마케팅 및 클라이언트 비즈니스 경험을 바탕으로 Visionrare 백엔드 엔지니어와 전 Microsoft Learn Student Ambassador를 거쳐, 현재 외국인 유학생을 위한 AI 플랫폼 <a href="https://preplitai.com" target="_blank" rel="noopener noreferrer" class="hero-inline-link">Preplit</a>을 만들고 있습니다.',
    "preplit.desc":
      '<strong>Preplit</strong>은 한국에 있는 외국인 유학생을 위해 직접 개발 중인 AI 학습 및 캠퍼스 동반자 앱입니다 <a href="https://preplitai.com" target="_blank" rel="noopener noreferrer" class="footnote-link">[1]</a>. 빠른 한국어 강의를 따라가고, 대학 포털 공지를 번역하며, Blackboard 마감일을 챙기는 일이 훌륭한 학생들의 발목을 잡아서는 안 됩니다. Preplit은 강의 녹음, EN ↔ 한국어 이중언어 노트, 좋은 소식을 전하는 한국 까치 캐릭터 <strong>주노(Juno)</strong>의 선제적 AI 튜터링, 데일리 미니 게임, 번역된 캠퍼스 공지를 하나의 앱에 담았습니다.',
    "skku.desc":
      "2026년 12월 2일 성균관대학교 창업지원단과 WorkOn이 주최·주관한 2026 K-랜딩 챌린지 프로그램 IR Demo Day에서 <strong>Team Preplit</strong>으로 피칭해 <strong>우수상 (Excellence Award)</strong>을 수상했습니다 (제2026-045호).",
    "incheon.desc":
      "인천 송도 인천 스타트업파크에서 열린 2026 인천 외국인 창업 경진대회(OASIS)에서 전국 외국인 창업팀 중 <strong>Top 10 파이널리스트</strong>로 선정되어 벤처 심사위원단과 멘토들 앞에서 제품 비전과 사업 전략을 발표했습니다.",
    "resumate.desc":
      '이력서와 채용 공고의 적합도를 정밀 분석하고 실질적인 개선 피드백을 제공해 서류 합격률을 높이는 AI 플랫폼을 창업하고 구축했습니다 <a href="https://resumate-ai-lake.vercel.app" target="_blank" rel="noopener noreferrer" class="footnote-link">[3]</a>. 핵심 AI 평가 엔진부터 SEO 랜딩 페이지, 요금제, 블로그 섹션까지 제품 전반을 End to End로 설계했습니다.',
    "covenant.desc":
      '2024년 8월부터 누적 방문자 10만 명 이상을 기록한 미니멀 워치 스토어프론트를 운영하고 있습니다 <a href="https://instagram.com/covenantwatch" target="_blank" rel="noopener noreferrer" class="footnote-link">[2]</a>. 중국 제조사와의 직접 B2B 제품 소싱 및 단가 협상, 해외 조달, 브랜드 마케팅, 고객 운영 전반을 총괄했습니다.',
    "dijkstra.desc":
      '전 세계 1,000회 이상의 학술 다운로드를 기록한 Global Scientific Journal (ISSN 2320-9186) 동료 심사 게재 논문입니다 <a href="https://www.globalscientificjournal.com" target="_blank" rel="noopener noreferrer" class="footnote-link">[4]</a>. 대규모 방향 그래프와 현대 라우팅 프로토콜에서 이진 힙과 피보나치 힙 우선순위 큐의 성능을 비교 분석했습니다.',
  };

  // Capture original English values on first run so switching back to EN is 100% lossless
  const EN_TEXT = {};
  const EN_HTML = {};
  let captured = false;

  function captureEnglishDefaults() {
    if (captured) return;
    captured = true;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && !(key in EN_TEXT)) {
        EN_TEXT[key] = el.textContent;
      }
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && !(key in EN_HTML)) {
        EN_HTML[key] = el.innerHTML;
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && !(key in EN_TEXT)) {
        EN_TEXT[key] = el.getAttribute("placeholder") || "";
      }
    });
  }

  function applyLanguage(lang) {
    captureEnglishDefaults();
    const target = lang === "ko" ? "ko" : "en";
    window.SITE_LANG = target;
    document.documentElement.lang = target;

    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch (_) {}

    document.title =
      target === "ko"
        ? "칸 아산 (Khan Muhammad Ahsan) · 소프트웨어 엔지니어 & 창업가"
        : "Khan Muhammad Ahsan · Software Engineer & Builder";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = target === "ko" ? KO_TEXT[key] : EN_TEXT[key];
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = target === "ko" ? KO_HTML[key] : EN_HTML[key];
      if (typeof val === "string") {
        el.innerHTML = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = target === "ko" ? KO_TEXT[key] : EN_TEXT[key];
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    document.querySelectorAll(".lang-switch-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === target;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // Notify main.js listeners (chat, ATS role switcher, CD marquee, Dijkstra, KST pill)
    if (typeof window.onSiteLangChange === "function") {
      window.onSiteLangChange(target);
    }
    window.dispatchEvent(new CustomEvent("sitelangchange", { detail: { lang: target } }));
  }

  window.setSiteLanguage = applyLanguage;

  function initLanguageSwitch() {
    captureEnglishDefaults();

    document.querySelectorAll(".lang-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        if (chosen) applyLanguage(chosen);
      });
    });

    let saved = "en";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "ko" || stored === "en") saved = stored;
    } catch (_) {}

    if (saved === "ko") {
      applyLanguage("ko");
    } else {
      window.SITE_LANG = "en";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLanguageSwitch);
  } else {
    initLanguageSwitch();
  }
})();
