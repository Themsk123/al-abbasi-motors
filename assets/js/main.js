// ============================================================
//  AL-ABBASI MOTORS — main.js
//  All interactions & dynamic rendering
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. POPULATE CONTACT INFO FROM DATA ──────────────────
  populateContactInfo();

  // ── 2. RENDER SERVICE CARDS ──────────────────────────────
  renderServiceCards();

  // ── 3. STICKY HEADER ─────────────────────────────────────
  initStickyHeader();

  // ── 4. HAMBURGER MENU ────────────────────────────────────
  initMobileMenu();

  // ── 5. SCROLL REVEAL ANIMATIONS ──────────────────────────
  initScrollReveal();

  // ── 6. SMOOTH SCROLL ─────────────────────────────────────
  initSmoothScroll();

  // ── 7. ACTIVE NAV ON SCROLL ──────────────────────────────
  initActiveNav();

});


// ── POPULATE CONTACT INFO ────────────────────────────────────
function populateContactInfo() {
  // Phone numbers
  document.querySelectorAll('[data-phone]').forEach(el => {
    el.textContent = WORKSHOP_INFO.phone;
    el.href = `tel:${WORKSHOP_INFO.phone.replace(/\s/g, '')}`;
  });

  // WhatsApp
  const waBtn = document.getElementById('whatsapp-btn');
  if (waBtn) {
    waBtn.href = `https://wa.me/${WORKSHOP_INFO.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20a%20service%20at%20Al-Abbasi%20Motors.`;
  }

  // Address
  const addr1 = document.getElementById('address-line1');
  const addr2 = document.getElementById('address-line2');
  if (addr1) addr1.textContent = WORKSHOP_INFO.address.line1;
  if (addr2) addr2.textContent = WORKSHOP_INFO.address.line2;

  // Google Maps
  const mapsBtn = document.getElementById('maps-btn');
  if (mapsBtn) mapsBtn.href = WORKSHOP_INFO.address.googleMapsUrl;

  // Hours
  const hoursWeekdays = document.getElementById('hours-weekdays');
  const hoursSunday = document.getElementById('hours-sunday');
  if (hoursWeekdays) hoursWeekdays.textContent = WORKSHOP_INFO.hours.weekdays;
  if (hoursSunday) hoursSunday.textContent = WORKSHOP_INFO.hours.sunday;

  // Hero call-now button
  const heroPhone = document.getElementById('hero-call-btn');
  if (heroPhone) heroPhone.href = `tel:${WORKSHOP_INFO.phone.replace(/\s/g, '')}`;
}


// ── RENDER SERVICE CARDS ──────────────────────────────────────
function renderServiceCards() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  SERVICES.forEach((svc, index) => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.style.transitionDelay = `${index * 0.06}s`;

    card.innerHTML = `
      <span class="card-number">${String(index + 1).padStart(2, '0')}</span>
      ${svc.badge ? `<span class="card-badge">${svc.badge}</span>` : ''}
      <div class="card-icon"><i class="fa-solid ${svc.icon}"></i></div>
      <h3 class="card-title">${svc.title}</h3>
      <p class="card-desc">${svc.description}</p>
      <div class="card-arrow">
        <i class="fa-solid fa-arrow-right"></i>
        <span>Call for Details</span>
      </div>
    `;

    grid.appendChild(card);
  });
}


// ── STICKY HEADER ─────────────────────────────────────────────
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}


// ── MOBILE MENU ───────────────────────────────────────────────
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}


// ── SCROLL REVEAL ─────────────────────────────────────────────
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.service-card, .reveal-up, .contact-info, .location-block, .address-card, .hours-block'
  );

  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Optionally stop observing after reveal
        // observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}


// ── SMOOTH SCROLL ─────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerH = document.getElementById('site-header')?.offsetHeight || 80;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });
}


// ── ACTIVE NAV ────────────────────────────────────────────────
function initActiveNav() {
  const sections = ['hero', 'services', 'contact'];
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const onScroll = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach(id => {
      const section = document.getElementById(id);
      if (!section) return;

      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
          if (scrollPos >= top && scrollPos < bottom) {
            link.style.color = 'var(--white)';
          } else {
            link.style.color = '';
          }
        }
      });
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}
