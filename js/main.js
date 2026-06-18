(function () {
  'use strict';

  /* ===== 탑배너: 아래에서 위로 슬라이드 ===== */
  new Swiper('.top-banner__swiper', {
    direction: 'vertical',
    loop: true,
    allowTouchMove: false,
    speed: 600,
    autoplay: { delay: 2800, disableOnInteraction: false },
  });

  /* ===== 메인 배너 ===== */
  new Swiper('.hero__swiper', {
    loop: true,
    speed: 600,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.hero__swiper .swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.hero__swiper .swiper-button-next',
      prevEl: '.hero__swiper .swiper-button-prev',
    },
    a11y: { prevSlideMessage: '이전 배너', nextSlideMessage: '다음 배너' },
  });

  /* ===== 콘텐츠2: 에디토리얼 이미지 슬라이드 ===== */
  new Swiper('.editorial__swiper', {
    slidesPerView: 1.15,
    spaceBetween: 12,
    grabCursor: true,
    breakpoints: {
      768: { slidesPerView: 2.2, spaceBetween: 16 },
      1024: { slidesPerView: 3.2, spaceBetween: 24 },
    },
  });

  /* ===== 콘텐츠3: BEST ITEM 슬라이드 ===== */
  document.querySelectorAll('.best__swiper').forEach(function (el) {
    new Swiper(el, {
      slidesPerView: 2,
      spaceBetween: 12,
      observer: true,
      observeParents: true,
      pagination: { el: el.querySelector('.swiper-pagination'), type: 'progressbar' },
      breakpoints: {
        768: { slidesPerView: 3, spaceBetween: 16 },
        1024: { slidesPerView: 4, spaceBetween: 24 },
      },
    });
  });

  /* ===== 콘텐츠4: STYLE TREND 슬라이드 ===== */
  new Swiper('.trend__swiper', {
    slidesPerView: 2,
    spaceBetween: 8,
    pagination: { el: '.trend__swiper .swiper-pagination', type: 'progressbar' },
    breakpoints: {
      768: { slidesPerView: 3, spaceBetween: 12 },
      1024: { slidesPerView: 4, spaceBetween: 16 },
    },
  });

  /* ===== BEST ITEM 탭 전환 (ARIA tabs 패턴) ===== */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));

  function activateTab(tab) {
    tabs.forEach(function (t) {
      var isActive = t === tab;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      t.setAttribute('tabindex', isActive ? '0' : '-1');

      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);

      if (isActive) {
        var swiperEl = panel.querySelector('.swiper');
        if (swiperEl && swiperEl.swiper) swiperEl.swiper.update();
      }
    });
    tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activateTab(tab); });

    tab.addEventListener('keydown', function (e) {
      var nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        activateTab(tabs[nextIndex]);
      }
    });
  });

  /* ===== 검색창 토글 ===== */
  var searchToggle = document.getElementById('searchToggle');
  var searchBar = document.getElementById('searchBar');

  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', function () {
      var isHidden = searchBar.hidden;
      searchBar.hidden = !isHidden;
      searchToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      if (isHidden) {
        var input = searchBar.querySelector('input');
        if (input) input.focus();
      }
    });
  }

  /* ===== 스크롤 reveal ===== */
  var revealTargets = document.querySelectorAll('.section-header, .editorial__swiper, .best__swiper, .trend__swiper');
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
