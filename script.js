/* ==========================================================================
   JULIAN VALE — Showcase & Direct Artist Connect Engine
   EDIT THE `ARTIST_CONTACT` OBJECT BELOW WITH THE REAL ARTIST'S DETAILS.
   Every WhatsApp, Email, Instagram, and Phone button across all 4 pages
   updates automatically from this single place.
   ========================================================================== */

const ARTIST_CONTACT = {
  name: 'Julian Vale',
  studioName: 'Atelier Vale',
  email: 'studio@julianvale.art',       // Replace with the real artist's email
  whatsappNumber: '919876543210',       // Replace with real number (country code + digits, no + or spaces)
  phoneDisplay: '+91 98765 43210',      // Display format for phone/WhatsApp
  instagramHandle: 'atelier.julianvale',// Replace with real Instagram username (without @)
  location: 'Available worldwide · Studio by appointment',
  // Optional: paste a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxx') for silent email delivery
  formEndpoint: '',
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
    document.querySelectorAll('[data-artist-email-text]').forEach((el) => {
      el.textContent = ARTIST_CONTACT.email;
    });
    document.querySelectorAll('[data-artist-phone-text]').forEach((el) => {
      el.textContent = ARTIST_CONTACT.phoneDisplay;
    });
    document.querySelectorAll('[data-artist-ig-text]').forEach((el) => {
      el.textContent = `@${ARTIST_CONTACT.instagramHandle.replace(/^@/, '')}`;
    });
    document.querySelectorAll('[data-artist-location-text]').forEach((el) => {
      el.textContent = ARTIST_CONTACT.location;
    });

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
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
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
     4. Artwork Lightbox Viewer (With Direct WhatsApp & Inquiry Actions)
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

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    });
  }

  /* ------------------------------------------------------------------------
     5. Pre-fill Contact Form & Direct Client-to-Artist Handoff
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

      // If a real Formspree endpoint is configured, send directly via POST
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
