/* ==========================================================================
   JULIAN VALE — Interactive Gallery Engine
   Handles Dark/Light Theme Toggle, Filters, Lightbox Viewer,
   Pre-filled Inquiries, and Scroll Reveal.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'jv_theme',
    waitlist: 'jv_drop_waitlist',
  };

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Persistence
     ------------------------------------------------------------------------ */
  const state = {
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
  };

  function applyTheme() {
    root.setAttribute('data-theme', state.theme);
    const isDark = state.theme === 'dark';

    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
  }

  function showToast(message) {
    let toast = document.getElementById('jv-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'jv-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  applyTheme();

  document.addEventListener('click', (e) => {
    const themeBtn = e.target.closest('[data-toggle-theme]');
    if (themeBtn) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyTheme();
      showToast(state.theme === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
    }
  });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '×' : '≡';
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Page Filter Tabs (Gallery & Launches)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const groupName = group.dataset.filterGroup;
    const buttons = group.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll(`[data-filter-item="${groupName}"]`);
    const counter = document.querySelector(`[data-filter-count="${groupName}"]`);

    function updateCount(visible) {
      if (counter) {
        counter.textContent = `${visible} ${visible === 1 ? 'entry' : 'entries'}`;
      }
    }

    updateCount(items.length);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

        let visible = 0;
        items.forEach((item) => {
          const cats = (item.dataset.category || '').split(' ');
          const match = filter === 'all' || cats.includes(filter);
          item.classList.toggle('hidden', !match);
          if (match) visible += 1;
        });
        updateCount(visible);
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Artwork Lightbox Viewer (Gallery & Home Triptych)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('artwork-lightbox');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  if (lightbox && triggers.length > 0) {
    const lbImg = document.getElementById('lb-image');
    const lbTitle = document.getElementById('lb-title');
    const lbSpecs = document.getElementById('lb-specs');
    const lbDesc = document.getElementById('lb-desc');
    const lbInquire = document.getElementById('lb-inquire');
    let currentIndex = 0;

    function openLightbox(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const el = triggers[currentIndex];
      const title = el.dataset.title || 'Untitled';
      const year = el.dataset.year || '';
      const medium = el.dataset.medium || '';
      const dims = el.dataset.dimensions || '';
      const status = el.dataset.status || 'Available';
      const price = el.dataset.price || 'Upon request';
      const desc = el.dataset.description || '';
      const src = el.dataset.src || '';

      lbImg.src = src;
      lbImg.alt = title;

      lbTitle.textContent = title;
      lbSpecs.innerHTML =
        `Year: ${year}<br>` +
        `Medium: ${medium}<br>` +
        `Dimensions: ${dims}<br>` +
        `Status: ${status} — ${price}`;
      lbDesc.textContent = desc;
      if (lbInquire) {
        lbInquire.href = `contact.html?piece=${encodeURIComponent(title)}`;
      }

      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach((el, idx) => {
      el.addEventListener('click', () => openLightbox(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lightbox.querySelector('[data-lb-close]')?.addEventListener('click', closeLightbox);
    lightbox.querySelector('[data-lb-prev]')?.addEventListener('click', () => openLightbox(currentIndex - 1));
    lightbox.querySelector('[data-lb-next]')?.addEventListener('click', () => openLightbox(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    });
  }

  /* ------------------------------------------------------------------------
     5. Pre-fill Contact Form from URL Query (?piece=... or ?drop=...)
     ------------------------------------------------------------------------ */
  const pieceInput = document.getElementById('inquiry-piece');
  const inquiryType = document.getElementById('inquiry-type');
  if (pieceInput) {
    const params = new URLSearchParams(window.location.search);
    const piece = params.get('piece');
    const drop = params.get('drop');
    if (piece) {
      pieceInput.value = piece;
      if (inquiryType) inquiryType.value = 'Acquire an Artwork';
    } else if (drop) {
      pieceInput.value = drop;
      if (inquiryType) inquiryType.value = 'Reserve New Launch / Drop';
    }
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inquiry-name')?.value.trim();
      const email = document.getElementById('inquiry-email')?.value.trim();
      const piece = pieceInput?.value.trim();
      const statusBox = document.getElementById('contact-status');

      if (!name || !email) {
        showToast('Please enter your name and email address.');
        return;
      }

      if (statusBox) {
        const subjectLine = piece ? ` regarding "${piece}"` : '';
        statusBox.textContent =
          `Thank you, ${name}. Your inquiry${subjectLine} has been recorded for the studio. Expect a reply at ${email} within 48 hours.`;
        statusBox.classList.add('show');
      }
      contactForm.reset();
      showToast('Inquiry sent to Atelier Vale');
    });
  }

  /* ------------------------------------------------------------------------
     6. VIP Early-Access Drop List Signup
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input?.value.trim();
      if (!email) return;

      const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.waitlist) || '[]');
      if (!list.includes(email)) {
        list.push(email);
        localStorage.setItem(STORAGE_KEYS.waitlist, JSON.stringify(list));
      }
      input.value = '';
      showToast('Added to the VIP Early-Access Drop List');
    });
  });

  /* ------------------------------------------------------------------------
     7. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }
})();
