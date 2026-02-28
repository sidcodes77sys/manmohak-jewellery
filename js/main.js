/* ============================================================
   MANMOHAK JEWELLERY — main.js
   Core site functionality
   ============================================================ */

(function () {
  'use strict';

  /* ── Page Loader ──────────────────────────────────────── */
  function initLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 800);
    });
  }

  /* ── Sticky Navbar ────────────────────────────────────── */
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    function onScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ── Mobile Menu ──────────────────────────────────────── */
  function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay   = document.querySelector('.mobile-overlay');

    if (!hamburger || !mobileNav) return;

    function open()  {
      hamburger.classList.add('open');
      mobileNav.classList.add('open');
      if (overlay) overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) close(); else open();
    });
    if (overlay) overlay.addEventListener('click', close);
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  }

  /* ── Active nav link ──────────────────────────────────── */
  function setActiveNavLink() {
    const links = document.querySelectorAll('.nav-links a, .mobile-nav a');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === current || (current === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ── Cart counter (demo) ──────────────────────────────── */
  function initCart() {
    let count = 0;
    const badge = document.querySelector('.cart-count');

    document.querySelectorAll('.add-to-cart, .btn-add-cart').forEach(btn => {
      btn.addEventListener('click', function (e) {
        count++;
        if (badge) {
          badge.textContent = count;
          badge.style.transform = 'scale(1.4)';
          setTimeout(() => (badge.style.transform = ''), 250);
        }
        // Visual feedback
        const original = this.innerHTML;
        this.innerHTML = '<i class="fas fa-check"></i> Added!';
        this.style.background = '#2e7d32';
        this.style.color = '#fff';
        setTimeout(() => {
          this.innerHTML = original;
          this.style.background = '';
          this.style.color = '';
        }, 1800);
      });
    });
  }

  /* ── Product thumbnail switcher ──────────────────────── */
  function initThumbnails() {
    const mainImg = document.querySelector('.main-product-img');
    const thumbs  = document.querySelectorAll('.thumbnail');
    if (!mainImg || !thumbs.length) return;

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', function () {
        const newSrc = this.querySelector('img').src;
        mainImg.style.opacity = '0';
        mainImg.style.transform = 'scale(1.03)';
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.style.opacity = '1';
          mainImg.style.transform = 'scale(1)';
        }, 220);
        thumbs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
      });
    });
    mainImg.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
  }

  /* ── Quantity control ─────────────────────────────────── */
  function initQtyControl() {
    document.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const input = this.closest('.qty-control').querySelector('.qty-input');
        if (!input) return;
        let val = parseInt(input.value) || 1;
        if (this.dataset.action === 'minus') val = Math.max(1, val - 1);
        else val = Math.min(99, val + 1);
        input.value = val;
      });
    });
  }

  /* ── Variant selector ─────────────────────────────────── */
  function initVariants() {
    document.querySelectorAll('.variant-btn, .color-dot').forEach(btn => {
      btn.addEventListener('click', function () {
        const group = this.closest('.variant-options');
        group.querySelectorAll('.variant-btn, .color-dot').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  /* ── Filter buttons (collections page) ───────────────── */
  function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products   = document.querySelectorAll('.product-card[data-category]');
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const cat = this.dataset.filter;
        products.forEach((card, i) => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.transition = `opacity 0.35s ease ${i * 0.04}s, transform 0.35s ease ${i * 0.04}s`;
          if (show) {
            card.style.display  = '';
            setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
          } else {
            card.style.opacity   = '0';
            card.style.transform = 'scale(0.92)';
            setTimeout(() => (card.style.display = 'none'), 380);
          }
        });
      });
    });
  }

  /* ── Contact form ─────────────────────────────────────── */
  function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = '#2e7d32';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3500);
    });
  }

  /* ── Newsletter form ──────────────────────────────────── */
  function initNewsletter() {
    document.querySelectorAll('.newsletter-form').forEach(form => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = form.querySelector('button');
        const input = form.querySelector('input');
        const original = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.style.background = '#2e7d32';
        btn.style.color = '#fff';
        setTimeout(() => {
          btn.textContent = original;
          btn.style.background = '';
          btn.style.color = '';
          input.value = '';
        }, 3200);
      });
    });
  }

  /* ── Smooth anchor scrolling ──────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ── Init all ─────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initMobileMenu();
    setActiveNavLink();
    initCart();
    initThumbnails();
    initQtyControl();
    initVariants();
    initFilters();
    initContactForm();
    initNewsletter();
    initSmoothScroll();
  });

})();
