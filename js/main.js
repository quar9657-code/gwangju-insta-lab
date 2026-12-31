/* =========================================================
   광주 인스타 연구소 — 인터랙션
   ========================================================= */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 올해 연도 ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 헤더 스크롤 상태 ---------- */
  var header = $("#siteHeader");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 모바일 메뉴 ---------- */
  var toggle = $("#navToggle");
  var closeMenu = function () {
    if (!header || !toggle) return;
    header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
  };
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    $$("#nav a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ---------- 스크롤 리빌 ---------- */
  var reveals = $$(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && reveals.length && !reduceMotion) {
    document.documentElement.classList.add("anim-ready"); // JS 확정 실행 시에만 숨김 시작
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 1분 단계 진단 ---------- */
  var quizForm = $("#quizForm");
  var quizResult = $("#quizResult");
  var RESULT = {
    beginner: {
      name: "초급반",
      title: "초급반이 잘 맞습니다",
      desc: "기초부터 차근차근. 무엇을 올릴지 정하는 것부터 첫 콘텐츠까지 함께 시작합니다.",
      href: "#level-beginner"
    },
    intermediate: {
      name: "중급반",
      title: "중급반이 잘 맞습니다",
      desc: "운영은 하고 계시네요. 방향을 다시 잡고 지금의 정체를 돌파할 차례입니다.",
      href: "#level-intermediate"
    },
    advanced: {
      name: "고급반",
      title: "고급반이 잘 맞습니다",
      desc: "이미 잘하고 계십니다. 이제 제작을 맡기거나 자동화로 효율을 높일 때입니다.",
      href: "#level-advanced"
    }
  };
  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var hint = $("#quizHint");
      var answers = ["q1", "q2", "q3"].map(function (n) {
        var el = quizForm.querySelector('input[name="' + n + '"]:checked');
        return el ? el.value : null;
      });
      if (answers.indexOf(null) !== -1) {
        if (hint) hint.textContent = "세 가지 질문에 모두 답해 주세요.";
        return;
      }
      if (hint) hint.textContent = "";

      var counts = { beginner: 0, intermediate: 0, advanced: 0 };
      answers.forEach(function (v) { counts[v]++; });
      var max = Math.max(counts.beginner, counts.intermediate, counts.advanced);
      var top = Object.keys(counts).filter(function (k) { return counts[k] === max; });
      /* 동점이면 현재 계정 상태(Q1) 답을 기준으로 */
      var level = top.length > 1 && top.indexOf(answers[0]) !== -1 ? answers[0] : top[0];

      var r = RESULT[level];
      $("#quizResultTitle").textContent = r.title;
      $("#quizResultDesc").textContent = r.desc;
      var link = $("#quizResultLink");
      link.setAttribute("href", r.href);
      link.textContent = r.name + " 자세히 보기";

      quizResult.hidden = false;
      quizResult.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
  }

  /* ---------- 모바일 고정 버튼: 문의 구역·푸터에서는 숨김 ---------- */
  var floating = $(".floating-cta");
  var hideTargets = [$("#contact"), $(".site-footer")].filter(Boolean);
  if (floating && hideTargets.length && "IntersectionObserver" in window) {
    var visible = 0;
    var seen = [];
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var i = seen.indexOf(e.target);
        if (e.isIntersecting && i === -1) { seen.push(e.target); }
        if (!e.isIntersecting && i !== -1) { seen.splice(i, 1); }
      });
      visible = seen.length;
      floating.classList.toggle("is-hidden", visible > 0);
    }, { threshold: 0.12 });
    hideTargets.forEach(function (el) { fo.observe(el); });
  }

  /* ---------- FAQ: 한 번에 하나만 ---------- */
  var faqItems = $$(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (o) { if (o !== item) o.open = false; });
      }
    });
  });
})();
