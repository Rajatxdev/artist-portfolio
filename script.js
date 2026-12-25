/* ==========================================================================
   JULIAN VALE — Mobile-Dedicated Showcase & Direct Artist Connect Engine
   EDIT `ARTIST_CONTACT` BELOW WITH THE REAL ARTIST'S DETAILS.
   ========================================================================== */

const ARTIST_CONTACT = {
  name: 'Julian Vale',
  studioName: 'Atelier Vale',
  email: 'studio@julianvale.art',       // Replace with the real artist's email
  whatsappNumber: '919876543210',       // Replace with real number (country code + digits, no + or spaces)
  phoneDisplay: '+91 98765 43210',      // Used only for tel: link
  instagramHandle: 'atelier.julianvale',// Replace with real Instagram username (without @)
  location: 'Available worldwide · Studio by appointment',
  formEndpoint: '', // Optional: paste a Formspree endpoint for silent email delivery
};

(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'jv_theme',
    waitlist: 'jv_drop_waitlist',
  };

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Helpers: Build Real Direct-Contact Links
     ------------------------------------------------------------------------ */
  function buildWhatsAppUrl(message) {
    const num = ARTIST_CONTACT.whatsappNumber.replace(/\D/g, '');
    const text = encodeURIComponent(
      message || `Hi ${ARTIST_CONTACT.name}, I saw your portfolio website and would love to connect about your artwork.`
    );
    return `https://wa.me/${num}?text=${text}`;
  }

  function buildMailtoUrl(subject, body) {
    const s = encodeURIComponent(subject || `Artwork Inquiry — ${ARTIST_CONTACT.studioName}`);
    const b = encodeURIComponent(body || `Hi ${ARTIST_CONTACT.name},\n\nI saw your portfolio and would like to inquire about your work.\n`);
    return `mailto:${ARTIST_CONTACT.email}?subject=${s}&body=${b}`;
  }

  function buildInstagramUrl() {
    return `https://instagram.com/${ARTIST_CONTACT.instagramHandle.replace(/^@/, '')}`;
  }

  function buildPhoneUrl() {
    const num = ARTIST_CONTACT.whatsappNumber.replace(/\D/g, '');
    return `tel:+${num}`;
  }

  function hydrateArtistLinks() {
    document.querySelectorAll('[data-artist-channel="whatsapp"]').forEach((el) => {
      el.href = buildWhatsAppUrl(el.dataset.waMessage);
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    });
    document.querySelectorAll('[data-artist-channel="email"]').forEach((el) => {
      el.href = buildMailtoUrl(el.dataset.mailSubject, el.dataset.mailBody);
    });
    document.querySelectorAll('[data-artist-channel="instagram"]').forEach((el) => {
      el.href = buildInstagramUrl();
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    });
    document.querySelectorAll('[data-artist-channel="phone"]').forEach((el) => {
      el.href = buildPhoneUrl();
    });
  }

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Persistence (Sun / Moon Icon Button)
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
  hydrateArtistLinks();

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
     2. Mobile Navigation Drawer Toggle
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '×' : '≡';
    });

    document.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open') && !mainNav.contains(e.target) && e.target !== menuBtn) {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '≡';
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Ink Brush Scroll Progress Effect
     ------------------------------------------------------------------------ */
  const inkTrack = document.createElement('div');
  inkTrack.className = 'ink-scroll-track';
  inkTrack.setAttribute('aria-hidden', 'true');
  const inkBrush = document.createElement('div');
  inkBrush.className = 'ink-scroll-brush';
  inkTrack.appendChild(inkBrush);
  document.body.appendChild(inkTrack);

  let scrollTicking = false;
  function updateInkBrush() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    inkBrush.style.width = `${progress}%`;
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateInkBrush);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateInkBrush();

  /* ------------------------------------------------------------------------
     4. Click / Tap Ink Burst Effect
     ------------------------------------------------------------------------ */
  const burstLayer = document.createElement('div');
  burstLayer.className = 'ink-burst-layer';
  burstLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(burstLayer);

  const BURST_SELECTOR =
    '.btn, .btn-link, .theme-icon-btn, .menu-toggle, .filter-btn, .social-app-btn, .social-connect-card, .art-card, .lightbox-btn, .lightbox-icon-btn';

  function spawnInkBurst(x, y) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ring = document.createElement('span');
    ring.className = 'ink-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    burstLayer.appendChild(ring);
    ring.addEventListener('animationend', () => ring.remove());

    const count = 10;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('span');
      drop.className = 'ink-drop';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 22 + Math.random() * 28;
      const size = 3 + Math.random() * 4.5;
      const dur = 420 + Math.random() * 200;

      drop.style.width = `${size}px`;
      drop.style.height = `${size}px`;
      drop.style.left = `${x}px`;
      drop.style.top = `${y}px`;
      drop.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      drop.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      drop.style.setProperty('--dur', `${dur}ms`);

      burstLayer.appendChild(drop);
      drop.addEventListener('animationend', () => drop.remove());
    }
  }

  document.addEventListener('click', (e) => {
    const target = e.target.closest(BURST_SELECTOR);
    if (!target) return;
    let x = e.clientX;
    let y = e.clientY;
    if (!x && !y) {
      const rect = target.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    spawnInkBurst(x, y);
  });

  /* ------------------------------------------------------------------------
     5. Active Page Filter Tabs (Gallery & Launches)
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
     6. Artwork Lightbox Viewer (With Mobile Swipe + Direct WhatsApp)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('artwork-lightbox');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  if (lightbox && triggers.length > 0) {
    const lbImg = document.getElementById('lb-image');
    const lbPlaceholder = document.getElementById('lb-placeholder');
    const lbTitle = document.getElementById('lb-title');
    const lbSpecs = document.getElementById('lb-specs');
    const lbDesc = document.getElementById('lb-desc');
    const lbInquire = document.getElementById('lb-inquire');
    const lbWhatsApp = document.getElementById('lb-whatsapp');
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
      const src = (el.dataset.src || '').trim();

      if (src) {
        lbImg.src = src;
        lbImg.alt = title;
        lbImg.style.display = 'block';
        if (lbPlaceholder) lbPlaceholder.style.display = 'none';
      } else {
        lbImg.removeAttribute('src');
        lbImg.alt = '';
        lbImg.style.display = 'none';
        if (lbPlaceholder) lbPlaceholder.style.display = 'flex';
      }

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
      if (lbWhatsApp) {
        lbWhatsApp.href = buildWhatsAppUrl(
          `Hi ${ARTIST_CONTACT.name}, I'm interested in "${title}" (${year}, ${dims}, ${price}). Could you share availability and framing/shipping details?`
        );
        lbWhatsApp.target = '_blank';
        lbWhatsApp.rel = 'noopener noreferrer';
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

    // Touch swipe left/right inside lightbox for mobile users
    let touchStartX = 0;
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 48) {
          openLightbox(diff < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Pre-fill Contact Form & Direct Client-to-Artist Handoff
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
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('inquiry-name')?.value.trim();
      const email = document.getElementById('inquiry-email')?.value.trim();
      const type = inquiryType?.value || 'Artwork Inquiry';
      const piece = pieceInput?.value.trim();
      const message = document.getElementById('inquiry-message')?.value.trim();
      const statusBox = document.getElementById('contact-status');

      if (!name || !email) {
        showToast('Please enter your name and email address.');
        return;
      }

      const subject = piece ? `${type}: ${piece} (${name})` : `${type} from ${name}`;
      const formattedBody =
        `Hi ${ARTIST_CONTACT.name},\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Inquiry Type: ${type}\n` +
        (piece ? `Artwork / Drop: ${piece}\n` : '') +
        (message ? `\nMessage:\n${message}\n` : '');

      if (ARTIST_CONTACT.formEndpoint) {
        try {
          const res = await fetch(ARTIST_CONTACT.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, type, piece, message }),
          });
          if (res.ok && statusBox) {
            statusBox.innerHTML =
              `<strong>Message delivered to ${ARTIST_CONTACT.name}.</strong> Expect a reply at ${email} within 48 hours.`;
            statusBox.classList.add('show');
            contactForm.reset();
            showToast('Inquiry delivered directly to the artist');
            return;
          }
        } catch (_) {
          // Fall through cleanly to direct WhatsApp / Email handoff links below
        }
      }

      const waUrl = buildWhatsAppUrl(formattedBody);
      const mailUrl = buildMailtoUrl(subject, formattedBody);

      if (statusBox) {
        statusBox.innerHTML =
          `<strong>Ready to send directly to ${ARTIST_CONTACT.name}.</strong> Choose how you'd like to connect:` +
          `<div class="handoff-actions">` +
          `<a class="btn btn-primary" href="${waUrl}" target="_blank" rel="noopener noreferrer">Send on WhatsApp →</a>` +
          `<a class="btn" href="${mailUrl}">Send via Email →</a>` +
          `</div>`;
        statusBox.classList.add('show');
      }
      showToast('Inquiry prepared — send via WhatsApp or Email');
    });
  }

  /* ------------------------------------------------------------------------
     8. VIP Early-Access Drop List Signup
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
     9. Scroll Reveal + Text Mask Reveal on Scroll
     ------------------------------------------------------------------------ */
  const textTargets = document.querySelectorAll(
    'main .eyebrow, main h1, main h2, main .lead, main .drop-desc, main .idea-copy, main .art-title'
  );
  textTargets.forEach((el, idx) => {
    el.classList.add('reveal-text');
    el.style.transitionDelay = `${(idx % 4) * 55}ms`;
  });

  const allReveals = document.querySelectorAll('.reveal, .reveal-text');
  if ('IntersectionObserver' in window && allReveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    allReveals.forEach((el) => observer.observe(el));
  } else {
    allReveals.forEach((el) => el.classList.add('in-view'));
  }
})();

/* --------------------------------------------------------------------------
   Scroll-Triggered Diagonal Page-to-Page Transition
   Triggers ONLY when the user scrolls down past the bottom of a page
   (no button or menu clicks required). Moves seamlessly:
   Home -> Launches -> Gallery -> About & Contact
   -------------------------------------------------------------------------- */
(function () {
  'use strict';

  const PAGE_SEQUENCE = [
    { slug: 'index', file: 'index.html', label: 'Home' },
    { slug: 'launches', file: 'launches.html', label: 'New Launches' },
    { slug: 'gallery', file: 'gallery.html', label: 'Gallery' },
    { slug: 'contact', file: 'contact.html', label: 'About & Contact' },
  ];

  function getCurrentPageIndex() {
    const raw = window.location.pathname.split('/').pop() || 'index.html';
    const clean = raw.replace(/\.html$/i, '').toLowerCase();
    if (!clean || clean === 'index') return 0;
    return PAGE_SEQUENCE.findIndex((p) => p.slug === clean);
  }

  const curtain = document.createElement('div');
  curtain.className = 'page-transition-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);

  // If arriving from a scroll transition, start covered and sweep diagonally out
  if (sessionStorage.getItem('jv_scroll_transition') === '1') {
    sessionStorage.removeItem('jv_scroll_transition');
    window.scrollTo(0, 0);
    curtain.style.transition = 'none';
    curtain.classList.add('is-entering');
    void curtain.offsetHeight;
    setTimeout(() => {
      curtain.style.transition = '';
      curtain.classList.remove('is-entering');
      curtain.classList.add('is-leaving');
    }, 80);
  }

  // Reset curtain cleanly on browser Back/Forward cache restore
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      curtain.classList.remove('is-entering', 'is-leaving');
    }
  });

  const currentIdx = getCurrentPageIndex();
  const nextPage = currentIdx >= 0 && currentIdx < PAGE_SEQUENCE.length - 1
    ? PAGE_SEQUENCE[currentIdx + 1]
    : null;

  // Last page (contact.html) does not advance further
  if (!nextPage) return;

  // Render a subtle bottom scroll cue (informational only — no button needed)
  const footer = document.querySelector('.site-footer');
  const cue = document.createElement('div');
  cue.className = 'scroll-next-cue';
  cue.setAttribute('aria-hidden', 'true');
  cue.innerHTML =
    `<span class="scroll-next-label">Keep scrolling for next page</span>` +
    `<span class="scroll-next-title">${nextPage.label}</span>` +
    `<div class="scroll-next-bar"><div class="scroll-next-fill" id="scroll-next-fill"></div></div>` +
    `<svg class="scroll-next-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
    `<polyline points="6 9 12 15 18 9"></polyline>` +
    `</svg>`;
  if (footer && footer.parentNode) {
    footer.parentNode.insertBefore(cue, footer);
  }

  const fillEl = cue.querySelector('#scroll-next-fill');
  let isTransitioning = false;
  let overscrollProgress = 0;
  let decayTimer = null;
  let hasLeftTop = false;
  const TRIGGER_THRESHOLD = 100;

  function isAtBottom() {
    const docHeight = document.documentElement.scrollHeight;
    const maxScroll = Math.max(0, docHeight - window.innerHeight);
    return maxScroll > 20 && window.scrollY >= maxScroll - 8;
  }

  function setProgress(value) {
    overscrollProgress = Math.max(0, Math.min(TRIGGER_THRESHOLD, value));
    if (fillEl) {
      fillEl.style.width = `${(overscrollProgress / TRIGGER_THRESHOLD) * 100}%`;
    }
    if (overscrollProgress >= TRIGGER_THRESHOLD && !isTransitioning) {
      triggerNextPage();
    }
  }

  function triggerNextPage() {
    isTransitioning = true;
    clearTimeout(decayTimer);
    sessionStorage.setItem('jv_scroll_transition', '1');
    curtain.classList.remove('is-leaving');
    void curtain.offsetHeight;
    curtain.classList.add('is-entering');

    setTimeout(() => {
      window.location.href = nextPage.file;
    }, 640);
  }

  function scheduleDecay() {
    clearTimeout(decayTimer);
    decayTimer = setTimeout(() => {
      if (!isTransitioning) setProgress(0);
    }, 520);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 40) hasLeftTop = true;
      if (!isAtBottom() && !isTransitioning && overscrollProgress > 0) {
        setProgress(0);
      }
    },
    { passive: true }
  );

  // Desktop trackpad / mouse wheel downward scroll at bottom
  window.addEventListener(
    'wheel',
    (e) => {
      if (isTransitioning || !hasLeftTop) return;
      if (isAtBottom() && e.deltaY > 0) {
        setProgress(overscrollProgress + Math.min(40, e.deltaY * 0.45));
        scheduleDecay();
      }
    },
    { passive: true }
  );

  // Mobile touch swipe-up at bottom
  let touchStartY = 0;
  let touchActiveAtBottom = false;

  window.addEventListener(
    'touchstart',
    (e) => {
      if (isTransitioning) return;
      touchStartY = e.touches[0].clientY;
      touchActiveAtBottom = hasLeftTop && isAtBottom();
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (isTransitioning || !touchActiveAtBottom) return;
      const pullDistance = touchStartY - e.touches[0].clientY;
      if (pullDistance > 0) {
        setProgress((pullDistance / 110) * TRIGGER_THRESHOLD);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    () => {
      touchActiveAtBottom = false;
      if (!isTransitioning && overscrollProgress < TRIGGER_THRESHOLD) {
        scheduleDecay();
      }
    },
    { passive: true }
  );
})();

/* --------------------------------------------------------------------------
   Scroll-Driven Skew-to-Straight Section Boundary Engine
   Alternates contrasting warm alabaster / deep obsidian surfaces between
   consecutive sections (and the peeking footer). Only the boundary animates;
   all section content stays upright with zero gaps, overlaps, or shifts.
   -------------------------------------------------------------------------- */
(function () {
  'use strict';

  const mainEl = document.querySelector('main');
  if (!mainEl) return;

  const sections = Array.from(mainEl.querySelectorAll(':scope > section'));
  const footer = document.querySelector('footer.site-footer');
  const blocks = footer ? [...sections, footer] : [...sections];
  if (blocks.length < 2) return;

  // Assign alternating contrasting surfaces (starts with surface-a to match header)
  blocks.forEach((block, index) => {
    block.classList.remove('surface-a', 'surface-b');
    block.classList.add(index % 2 === 0 ? 'surface-a' : 'surface-b');
  });

  // Match the optional bottom scroll-next cue to the footer's surface
  const scrollCue = document.querySelector('.scroll-next-cue');
  if (scrollCue && footer) {
    const footerSurface = footer.classList.contains('surface-b') ? 'surface-b' : 'surface-a';
    scrollCue.classList.add(footerSurface);
  }

  // Insert zero-gap skew-to-straight dividers between every consecutive pair
  const dividers = [];
  for (let i = 0; i < blocks.length - 1; i++) {
    const prev = blocks[i];
    const next = blocks[i + 1];
    const isAToB = prev.classList.contains('surface-a');

    const divider = document.createElement('div');
    divider.className = 'skew-divider ' + (isAToB ? 'skew-divider--a-to-b' : 'skew-divider--b-to-a');
    if (i % 2 === 1) {
      divider.classList.add('skew-divider--rev');
    }
    divider.setAttribute('aria-hidden', 'true');

    const wedge = document.createElement('div');
    wedge.className = 'skew-divider-wedge';
    divider.appendChild(wedge);

    // If inserting before the footer and a scroll cue sits before footer, place divider before cue
    if (next === footer && scrollCue && scrollCue.parentNode === footer.parentNode) {
      footer.parentNode.insertBefore(divider, scrollCue);
    } else {
      next.parentNode.insertBefore(divider, next);
    }

    dividers.push(divider);
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    dividers.forEach((d) => d.style.setProperty('--skew-p', '1'));
    return;
  }

  let ticking = false;

  function updateSkewBoundaries() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const startY = vh * 0.96; // Enters viewport -> maximally tilted diagonal edge
    const endY = vh * 0.24;   // Upper viewport -> perfectly straight horizontal edge
    const span = Math.max(1, startY - endY);

    for (let i = 0; i < dividers.length; i++) {
      const divider = dividers[i];
      const rect = divider.getBoundingClientRect();
      // Linear progress clamped [0, 1], naturally reverses when scrolling upward
      const raw = (startY - rect.top) / span;
      const p = Math.max(0, Math.min(1, raw));
      // Smooth ease-out curve for organic, tactile flattening
      const eased = 1 - Math.pow(1 - p, 2);
      divider.style.setProperty('--skew-p', eased.toFixed(4));
    }

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateSkewBoundaries);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  window.addEventListener('load', updateSkewBoundaries);
  updateSkewBoundaries();
})();
