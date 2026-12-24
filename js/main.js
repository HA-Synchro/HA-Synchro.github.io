/* Shahbaz Awan — portfolio interactions. No dependencies. */
(function () {
  'use strict';

  var doc = document;
  var header = doc.querySelector('.site-header');
  var toggle = doc.querySelector('.nav-toggle');
  var drawer = doc.querySelector('.nav-drawer');
  var hint = doc.querySelector('.scroll-hint');

  /* nav: solid panel after 40px, scroll hint fades after 80px */
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
    if (hint) hint.classList.toggle('gone', window.scrollY > 80);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  function setMenu(open) {
    if (!header || !toggle || !drawer) return;
    header.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close' : 'Menu';
    drawer.hidden = !open;
    doc.body.classList.toggle('menu-open', open);
  }
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('open'));
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    /* close the drawer if the viewport grows past the mobile breakpoint */
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) setMenu(false);
    });
  }

  /* reveal on scroll: opacity 0 → 1, y +16px → 0, once */
  var items = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* hero trailer: poster first, click to load the YouTube player */
  var play = doc.querySelector('.media-play');
  if (play) {
    play.addEventListener('click', function (e) {
      var src = play.getAttribute('data-src');
      if (!src) return; /* no JS fallback needed: the link opens YouTube */
      e.preventDefault();
      var box = play.parentNode;
      var frame = doc.createElement('iframe');
      frame.src = src;
      frame.title = 'Phonophobia — official demo gameplay teaser trailer';
      frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      frame.setAttribute('allowfullscreen', '');
      box.innerHTML = '';
      box.appendChild(frame);
    });
  }
})();
