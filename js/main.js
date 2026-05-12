/* ═══════════════════════════════════════
   XERONIX — main.js
═══════════════════════════════════════ */

// ── Loader ──────────────────────────────
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar = loader.querySelector('.loader-bar span');
  const count = document.getElementById('loaderCount');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => loader.classList.add('hidden'), 300);
    }
    bar.style.width = progress + '%';
    count.textContent = Math.floor(progress) + '%';
  }, 80);
})();

// ── Scroll Progress ─────────────────────
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / max * 100) + '%';
  }, { passive: true });
})();

// ── Nav scroll state ────────────────────
(function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// ── Hamburger / Mobile Menu ─────────────
(function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
})();

// ── Custom Cursor ────────────────────────
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
})();

// ── Scroll Reveal ────────────────────────
(function initScrollReveal() {
  // Add classes to elements
  const selectors = [
    '.services .section-label',
    '.services .section-title',
    '.services .section-sub',
    '.service-card',
    '.about-left > *',
    '.pricing .section-label',
    '.pricing .section-title',
    '.pricing .section-sub',
    '.pricing-card',
    '.testimonials .section-label',
    '.testimonials .section-title',
    '.testi-card',
    '.contact-left > *',
    '.contact-info-item',
    '.footer-brand',
    '.footer-col',
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('scroll-reveal');
    });
  });

  // Stagger services grid
  const servicesGrid = document.querySelector('.services-grid');
  if (servicesGrid) servicesGrid.classList.add('stagger-children');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.scroll-reveal, .stagger-children').forEach(el => {
    observer.observe(el);
  });
})();

// ── Counter Animation ───────────────────
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 2000;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out expo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

// ── Testimonials Slider ─────────────────
(function initTestiSlider() {
  const track = document.getElementById('testiTrack');
  const dotsContainer = document.getElementById('testiDots');
  if (!track) return;

  const cards = track.querySelectorAll('.testi-card');
  let current = 0;
  let perView = 3;
  let total;

  function getPerView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    total = Math.ceil(cards.length / perView);
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, total - 1));
    const cardWidth = cards[0].offsetWidth + 24; // gap: 1.5rem = 24px
    track.style.transform = `translateX(-${current * perView * cardWidth}px)`;
    document.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function init() {
    perView = getPerView();
    buildDots();
    goTo(0);
  }

  init();
  window.addEventListener('resize', init);

  // Auto-advance
  setInterval(() => {
    const next = (current + 1) % total;
    goTo(next);
  }, 5000);
})();

// ── Contact Form ────────────────────────
(function initForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Enquiry ✦';
      btn.style.pointerEvents = '';
      success.style.display = 'block';
      setTimeout(() => success.style.display = 'none', 4000);
    }, 1500);
  });
})();

// ── Shop Filters ─────────────────────────
(function initShopFilters() {
  const filters = document.querySelectorAll('.shop-filter');
  const cards = document.querySelectorAll('.product-card');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

// ── Shop Enquiry Toast ────────────────────
function enquireProduct(name) {
  const toast = document.getElementById('shopToast');
  if (!toast) return;
  toast.textContent = '✦ Enquiry added for: ' + name;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);

  // Also scroll to contact and pre-fill select
  const select = document.querySelector('#contactForm select');
  if (select) {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = 'Buy Machine: ' + name;
    opt.selected = true;
    // check if already exists
    let exists = false;
    select.querySelectorAll('option').forEach(o => { if (o.value === name) { o.selected = true; exists = true; } });
    if (!exists) select.appendChild(opt);
  }
  setTimeout(() => {
    const contact = document.getElementById('contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 400);
}

// ── Smooth anchor scroll ─────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
