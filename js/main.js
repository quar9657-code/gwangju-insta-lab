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
      if (window.innerWidth > 1100) closeMenu();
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

  /* ---------- 모바일 고정 버튼: 문의 구역·푸터에서는 숨김 ---------- */
  var floating = $(".floating-cta");
  var hideTargets = [$("#contact"), $(".site-footer")].filter(Boolean);
  if (floating && hideTargets.length && "IntersectionObserver" in window) {
    var seen = [];
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var i = seen.indexOf(e.target);
        if (e.isIntersecting && i === -1) { seen.push(e.target); }
        if (!e.isIntersecting && i !== -1) { seen.splice(i, 1); }
      });
      floating.classList.toggle("is-hidden", seen.length > 0);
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
