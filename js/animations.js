/* ============================================================
   MANMOHAK JEWELLERY — animations.js
   Scroll reveals, particle system, hero text animation
   ============================================================ */

(function () {
  'use strict';

  /* ── Intersection Observer – Scroll Reveal ────────────── */
  function initScrollReveal() {
    const options = { threshold: 0.13, rootMargin: '0px 0px -40px 0px' };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal for performance
          observer.unobserve(entry.target);
        }
      });
    }, options);

    const selectors = [
      '.reveal',
      '.reveal-left',
      '.reveal-right',
      '.reveal-scale',
      '.stagger-children',
    ];
    document.querySelectorAll(selectors.join(',')).forEach(el => observer.observe(el));
  }

  /* ── Particle System ──────────────────────────────────── */
  function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const TOTAL = 38;

    for (let i = 0; i < TOTAL; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');

      // Mix plain dots and star glyphs
      if (i % 4 === 0) {
        particle.classList.add('star');
      }

      const size = 3 + Math.random() * 5;
      particle.style.cssText = `
        left:               ${Math.random() * 100}%;
        top:                ${20 + Math.random() * 70}%;
        animation-delay:    ${Math.random() * 7}s;
        animation-duration: ${4 + Math.random() * 5}s;
        width:              ${size}px;
        height:             ${size}px;
        opacity:            0;
      `;
      hero.appendChild(particle);
    }
  }

  /* ── Hero title letter-by-letter reveal ──────────────── */
  function animateHeroTitle() {
    const titleEl = document.querySelector('.hero-title');
    if (!titleEl) return;

    // Split each child <span> into individual letter <span>s
    titleEl.querySelectorAll('span').forEach((line, lineIdx) => {
      const text = line.textContent;
      line.textContent = '';
      text.split('').forEach((char, charIdx) => {
        const span = document.createElement('span');
        span.classList.add('letter');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = `${0.5 + lineIdx * 0.4 + charIdx * 0.055}s`;
        line.appendChild(span);
      });
    });
  }

  /* ── Counter animation (why-us numbers etc.) ─────────── */
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el  = entry.target;
        const end = parseInt(el.dataset.count, 10);
        const dur = 1800;
        const step = Math.ceil(end / (dur / 16));
        let current = 0;

        const timer = setInterval(() => {
          current = Math.min(current + step, end);
          el.textContent = current.toLocaleString();
          if (current >= end) clearInterval(timer);
        }, 16);

        counterObserver.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(el => counterObserver.observe(el));
  }

  /* ── Parallax on hero background ─────────────────────── */
  function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.18}px)`;
      }
    }, { passive: true });
  }

  /* ── Tilt effect on product cards ────────────────────── */
  function initCardTilt() {
    const cards = document.querySelectorAll('.product-card, .collection-card');
    if (window.matchMedia('(hover: none)').matches) return; // skip touch

    cards.forEach(card => {
      card.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
        const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
        this.style.transform = `translateY(-8px) rotateY(${x}deg) rotateX(${-y}deg)`;
      });
      card.addEventListener('mouseleave', function () {
        this.style.transform = '';
        this.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
      });
      card.addEventListener('mouseenter', function () {
        this.style.transition = 'transform 0.12s ease, box-shadow 0.12s ease';
      });
    });
  }

  /* ── Decorative background orb animation ─────────────── */
  function initOrbAnimation() {
    const sections = document.querySelectorAll('.section-dark, .newsletter-section');
    sections.forEach(sec => {
      const orb = document.createElement('div');
      orb.style.cssText = `
        position: absolute;
        bottom: -120px; right: -120px;
        width: 420px; height: 420px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%);
        pointer-events: none;
        animation: orbFloat 10s ease-in-out infinite alternate;
      `;
      sec.style.position = 'relative';
      sec.style.overflow = 'hidden';
      sec.appendChild(orb);
    });

    // Add keyframe if not already injected
    if (!document.getElementById('orb-kf')) {
      const style = document.createElement('style');
      style.id = 'orb-kf';
      style.textContent = `
        @keyframes orbFloat {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(-30px, -30px) scale(1.12); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  /* ── Image lazy-fade (fallback for browsers) ─────────── */
  function initImageFade() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.5s ease';
      if (img.complete) {
        img.style.opacity = '1';
      } else {
        img.addEventListener('load', () => (img.style.opacity = '1'));
        img.addEventListener('error', () => (img.style.opacity = '1'));
      }
    });
  }

  /* ── Init ─────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    createParticles();
    animateHeroTitle();
    animateCounters();
    initParallax();
    initCardTilt();
    initOrbAnimation();
    initImageFade();
  });

})();
