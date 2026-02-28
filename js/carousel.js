/* ============================================================
   MANMOHAK JEWELLERY — carousel.js
   Testimonials slider + any future carousels
   ============================================================ */

(function () {
  'use strict';

  /* ── Testimonial Carousel ─────────────────────────────── */
  class TestimonialCarousel {
    constructor(selector) {
      this.wrapper = document.querySelector(selector);
      if (!this.wrapper) return;

      this.slides    = Array.from(this.wrapper.querySelectorAll('.testimonial-slide'));
      this.dots      = Array.from(document.querySelectorAll('.t-dot'));
      this.prevBtn   = document.querySelector('.t-prev');
      this.nextBtn   = document.querySelector('.t-next');
      this.current   = 0;
      this.total     = this.slides.length;
      this.autoTimer = null;
      this.isPaused  = false;

      if (!this.total) return;

      this.goTo(0);
      this.bindEvents();
      this.startAutoPlay();
    }

    goTo(index) {
      this.slides[this.current].classList.remove('active');
      if (this.dots[this.current]) this.dots[this.current].classList.remove('active');

      this.current = ((index % this.total) + this.total) % this.total;

      this.slides[this.current].classList.add('active');
      if (this.dots[this.current]) this.dots[this.current].classList.add('active');
    }

    next() { this.goTo(this.current + 1); }
    prev() { this.goTo(this.current - 1); }

    startAutoPlay() {
      this.autoTimer = setInterval(() => {
        if (!this.isPaused) this.next();
      }, 4800);
    }

    bindEvents() {
      if (this.nextBtn) this.nextBtn.addEventListener('click', () => { this.next(); this.resetTimer(); });
      if (this.prevBtn) this.prevBtn.addEventListener('click', () => { this.prev(); this.resetTimer(); });

      this.dots.forEach((dot, i) => {
        dot.addEventListener('click', () => { this.goTo(i); this.resetTimer(); });
      });

      // Pause on hover
      this.wrapper.addEventListener('mouseenter', () => (this.isPaused = true));
      this.wrapper.addEventListener('mouseleave', () => (this.isPaused = false));

      // Touch/swipe support
      let touchStartX = 0;
      this.wrapper.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      this.wrapper.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) this.next(); else this.prev();
          this.resetTimer();
        }
      }, { passive: true });
    }

    resetTimer() {
      clearInterval(this.autoTimer);
      this.startAutoPlay();
    }
  }

  /* ── Gallery Lightbox (simple) ────────────────────────── */
  class Lightbox {
    constructor() {
      this.overlay = null;
      this.init();
    }

    init() {
      const items = document.querySelectorAll('.gallery-item');
      if (!items.length) return;

      // Build overlay
      this.overlay = document.createElement('div');
      this.overlay.id = 'lightbox-overlay';
      this.overlay.style.cssText = `
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.92);
        z-index: 2000;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
      `;
      this.overlay.innerHTML = `
        <button id="lb-close" style="position:absolute;top:1.5rem;right:1.5rem;color:#fff;font-size:2rem;background:none;border:none;cursor:pointer;line-height:1;">&#x2715;</button>
        <button id="lb-prev" style="position:absolute;left:1.5rem;color:#C9A84C;font-size:2.5rem;background:none;border:none;cursor:pointer;line-height:1;">&#8249;</button>
        <img id="lb-img" src="" alt="Gallery" style="max-width:90vw;max-height:86vh;object-fit:contain;border:2px solid rgba(201,168,76,0.3);border-radius:4px;">
        <button id="lb-next" style="position:absolute;right:1.5rem;color:#C9A84C;font-size:2.5rem;background:none;border:none;cursor:pointer;line-height:1;">&#8250;</button>
      `;
      document.body.appendChild(this.overlay);

      this.images  = Array.from(items).map(item => item.querySelector('img').src);
      this.current = 0;

      items.forEach((item, idx) => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => this.open(idx));
      });

      document.getElementById('lb-close').addEventListener('click', () => this.close());
      document.getElementById('lb-prev').addEventListener('click',  () => this.navigate(-1));
      document.getElementById('lb-next').addEventListener('click',  () => this.navigate(1));
      this.overlay.addEventListener('click', e => { if (e.target === this.overlay) this.close(); });

      document.addEventListener('keydown', e => {
        if (this.overlay.style.display === 'flex') {
          if (e.key === 'Escape')      this.close();
          if (e.key === 'ArrowLeft')   this.navigate(-1);
          if (e.key === 'ArrowRight')  this.navigate(1);
        }
      });
    }

    open(idx) {
      this.current = idx;
      document.getElementById('lb-img').src = this.images[idx];
      this.overlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }

    close() {
      this.overlay.style.display = 'none';
      document.body.style.overflow = '';
    }

    navigate(dir) {
      this.current = ((this.current + dir) + this.images.length) % this.images.length;
      const img = document.getElementById('lb-img');
      img.style.opacity = '0';
      setTimeout(() => {
        img.src = this.images[this.current];
        img.style.opacity = '1';
        img.style.transition = 'opacity 0.3s ease';
      }, 150);
    }
  }

  /* ── Related products drag scroll ────────────────────── */
  function initDragScroll() {
    const sliders = document.querySelectorAll('.drag-scroll');
    sliders.forEach(slider => {
      let isDown = false, startX, scrollLeft;

      slider.addEventListener('mousedown', e => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        slider.style.cursor = 'grabbing';
      });
      slider.addEventListener('mouseleave', () => { isDown = false; slider.style.cursor = 'grab'; });
      slider.addEventListener('mouseup',    () => { isDown = false; slider.style.cursor = 'grab'; });
      slider.addEventListener('mousemove',  e => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.6;
        slider.scrollLeft = scrollLeft - walk;
      });
    });
  }

  /* ── Init ─────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    new TestimonialCarousel('.testimonials-wrapper');
    new Lightbox();
    initDragScroll();
  });

})();
