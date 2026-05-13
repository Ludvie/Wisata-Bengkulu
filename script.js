/* ============================================================
   SISTEM INFORMASI WISATA BENGKULU
   script.js — GSAP Animations + Interactivity
   ============================================================ */

/* ────────────────────────────────────────────
   1. GSAP + ScrollTrigger Registration
   ──────────────────────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* ────────────────────────────────────────────
   2. NAVBAR SCROLL BEHAVIOR
   ──────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Mobile hamburger
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const isOpen = mobileMenu.classList.contains('open');
      hamburger.querySelectorAll('span').forEach((s, i) => {
        if (isOpen) {
          if (i === 0) s.style.transform = 'translateY(7px) rotate(45deg)';
          if (i === 1) s.style.opacity = '0';
          if (i === 2) s.style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
          s.style.transform = '';
          s.style.opacity = '';
        }
      });
    });
  }
}

/* ────────────────────────────────────────────
   3. HERO PARALLAX (GSAP)
   ──────────────────────────────────────────── */
function initHeroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  const heroTitle = document.querySelector('.hero-title');
  const heroDesc = document.querySelector('.hero-desc');
  const heroBadge = document.querySelector('.hero-badge');
  const heroActions = document.querySelector('.hero-actions');
  const heroStats = document.querySelector('.hero-stats');

  if (!heroBg) return;

  // Initial hero entrance
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo(heroBadge,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, delay: 0.3 }
  )
  .fromTo(heroTitle,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, '-=0.4'
  )
  .fromTo(heroDesc,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8 }, '-=0.5'
  )
  .fromTo(heroActions,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6 }, '-=0.4'
  )
  .fromTo(heroStats ? heroStats.children : [],
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, '-=0.3'
  );

  // Parallax scroll for background
  gsap.to(heroBg, {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    }
  });

  // Parallax for hero text
  if (heroTitle) {
    gsap.to(heroTitle, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }
}

/* ────────────────────────────────────────────
   4. STAGGERED SCROLL ENTRANCE — DESTINATION CARDS
   ──────────────────────────────────────────── */
function initDestinationAnimations() {
  // SELECT * FROM destinasi — card entrance
  const destCards = document.querySelectorAll('.dest-card');
  if (destCards.length === 0) return;

  gsap.fromTo(destCards,
    { opacity: 0, y: 60, scale: 0.96 },
    {
      opacity: 1, y: 0, scale: 1,
      duration: 0.75,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.dest-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );

  // About section images
  const aboutMain = document.querySelector('.about-img-main');
  const aboutAccent = document.querySelector('.about-img-accent');
  const aboutBadge = document.querySelector('.about-badge-float');
  const aboutFeatures = document.querySelectorAll('.about-feature');

  if (aboutMain) {
    gsap.fromTo([aboutMain, aboutAccent, aboutBadge],
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(aboutFeatures,
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-features',
          start: 'top 85%',
        }
      }
    );
  }
}

/* ────────────────────────────────────────────
   5. EVENT TIMELINE ANIMATION
   SELECT e.*, d.nama_destinasi FROM event_wisata e JOIN destinasi d
   ──────────────────────────────────────────── */
function initEventAnimations() {
  const eventItems = document.querySelectorAll('.event-item');
  if (eventItems.length === 0) return;

  gsap.fromTo(eventItems,
    { opacity: 0, x: -40 },
    {
      opacity: 1, x: 0,
      duration: 0.7,
      stagger: 0.18,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.events-timeline',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );
}

/* ────────────────────────────────────────────
   6. ADMIN TABLE ROW ANIMATION
   SELECT t.*, p.nama_pengunjung, d.nama_destinasi FROM tiket t
   JOIN pengunjung p JOIN destinasi d
   ──────────────────────────────────────────── */
function initAdminAnimations() {
  const tableRows = document.querySelectorAll('tbody tr');
  const statCards = document.querySelectorAll('.stat-card');

  if (statCards.length > 0) {
    gsap.fromTo(statCards,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: 'power2.out', delay: 0.3 }
    );
  }

  if (tableRows.length > 0) {
    gsap.fromTo(tableRows,
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power2.out',
        delay: 0.6
      }
    );
  }
}

/* ────────────────────────────────────────────
   7. BOOKING FORM ANIMATION
   Merepresentasikan INSERT INTO pengunjung & tiket
   ──────────────────────────────────────────── */
function initBookingAnimations() {
  const formGlass = document.querySelector('.form-glass');
  const orderSummary = document.querySelector('.order-summary');

  if (formGlass) {
    gsap.fromTo(formGlass,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 }
    );
  }

  if (orderSummary) {
    gsap.fromTo(orderSummary,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 }
    );
  }

  // Form field focus glow
  const inputs = document.querySelectorAll('.form-input, .form-select, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input, { boxShadow: '0 0 0 3px rgba(79,168,210,0.2)', duration: 0.25 });
    });
    input.addEventListener('blur', () => {
      gsap.to(input, { boxShadow: '0 0 0 0px rgba(79,168,210,0)', duration: 0.25 });
    });
  });
}

/* ────────────────────────────────────────────
   8. E-TICKET / CONFIRMATION ANIMATION
   SELECT t.*, p.*, d.* FROM tiket t JOIN pengunjung p JOIN destinasi d
   ──────────────────────────────────────────── */
function initConfirmationAnimations() {
  const popup = document.getElementById('successPopup');
  const boardingPass = document.querySelector('.boarding-pass');

  if (popup) {
    // Show success popup on load
    setTimeout(() => {
      popup.classList.add('active');
    }, 400);

    const closeBtn = document.getElementById('closePopup');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        gsap.to(popup.querySelector('.success-popup'), {
          scale: 0.9, opacity: 0, duration: 0.3, ease: 'power2.in',
          onComplete: () => {
            popup.classList.remove('active');
            // Animate boarding pass in after popup closes
            if (boardingPass) {
              gsap.fromTo(boardingPass,
                { opacity: 0, y: 60, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.4)' }
              );
            }
          }
        });
      });
    }
  } else if (boardingPass) {
    gsap.fromTo(boardingPass,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.3 }
    );
  }
}

/* ────────────────────────────────────────────
   9. DESTINATION DETAIL ANIMATION
   SELECT d.*, f.* FROM destinasi d JOIN fasilitas f ON d.id = f.destinasi_id WHERE d.id = :id
   ──────────────────────────────────────────── */
function initDetailAnimations() {
  const detailHeroContent = document.querySelector('.detail-hero-content');
  const detailBody = document.querySelector('.detail-body');
  const detailSidebar = document.querySelector('.detail-sidebar');
  const galleryImgs = document.querySelectorAll('.detail-gallery img');

  if (detailHeroContent) {
    gsap.fromTo(detailHeroContent.children,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
    );
  }
  if (detailBody) {
    gsap.fromTo(detailBody,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.5,
        scrollTrigger: { trigger: detailBody, start: 'top 85%' } }
    );
  }
  if (detailSidebar) {
    gsap.fromTo(detailSidebar,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.6,
        scrollTrigger: { trigger: detailSidebar, start: 'top 85%' } }
    );
  }
  if (galleryImgs.length) {
    gsap.fromTo(galleryImgs,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.detail-gallery', start: 'top 85%' }
      }
    );
  }
}

/* ────────────────────────────────────────────
   10. LOGIN PAGE ANIMATION
   Validasi tabel Admin
   ──────────────────────────────────────────── */
function initLoginAnimations() {
  const loginCard = document.querySelector('.login-card');
  if (!loginCard) return;

  gsap.fromTo(loginCard,
    { opacity: 0, y: 50, scale: 0.96 },
    { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.4)' }
  );

  // Demo login validation
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('username').value;
      const pass = document.getElementById('password').value;

      // Demo: admin/admin123 — merepresentasikan SELECT * FROM admin WHERE username = ? AND password = ?
      if (user === 'admin' && pass === 'admin123') {
        gsap.to(loginCard, {
          scale: 0.95, opacity: 0, duration: 0.4, ease: 'power2.in',
          onComplete: () => { window.location.href = 'admin-dashboard.html'; }
        });
      } else {
        if (loginError) {
          loginError.style.display = 'block';
          gsap.fromTo(loginCard, { x: -12 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
          gsap.fromTo(loginError, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3 });
        }
      }
    });
  }
}

/* ────────────────────────────────────────────
   11. SECTION REVEAL (Generic)
   ──────────────────────────────────────────── */
function initReveal() {
  const reveals = document.querySelectorAll('.section-label, .section-title, .section-desc');
  reveals.forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 25 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });
}

/* ────────────────────────────────────────────
   12. BOOKING PRICE CALCULATOR
   ──────────────────────────────────────────── */
function initPriceCalculator() {
  const ticketSelect = document.getElementById('tiket_jenis');
  const jumlahInput = document.getElementById('jumlah_tiket');
  const totalEl = document.getElementById('totalHarga');
  const priceEl = document.getElementById('hargaSatuan');

  const prices = {
    'Dewasa': 25000,
    'Anak-anak': 15000,
    'Lansia': 15000,
    'Rombongan': 20000
  };

  function updatePrice() {
    if (!ticketSelect || !jumlahInput || !totalEl) return;
    const type = ticketSelect.value;
    const qty = parseInt(jumlahInput.value) || 1;
    const price = prices[type] || 25000;
    const total = price * qty;

    if (priceEl) priceEl.textContent = 'Rp ' + price.toLocaleString('id-ID');
    totalEl.textContent = 'Rp ' + total.toLocaleString('id-ID');

    gsap.fromTo(totalEl,
      { scale: 1.15, color: '#6bbfe0' },
      { scale: 1, color: '#4FA8D2', duration: 0.35, ease: 'power2.out' }
    );
  }

  if (ticketSelect) ticketSelect.addEventListener('change', updatePrice);
  if (jumlahInput) jumlahInput.addEventListener('input', updatePrice);
}

/* ────────────────────────────────────────────
   13. ADMIN SIDEBAR TOGGLE (Mobile)
   ──────────────────────────────────────────── */
function initAdminSidebar() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.admin-sidebar');
  if (!toggleBtn || !sidebar) return;

  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

/* ────────────────────────────────────────────
   14. KELOLA — CRUD Table Demo Interactions
   ──────────────────────────────────────────── */
function initKelolaInteractions() {
  // Delete row with confirmation
  document.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      if (confirm('Yakin ingin menghapus destinasi ini?')) {
        gsap.to(row, {
          opacity: 0, x: 40, height: 0, padding: 0,
          duration: 0.4, ease: 'power2.in',
          onComplete: () => row.remove()
        });
      }
    });
  });

  // Add destination form
  const addForm = document.getElementById('addDestForm');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('nama_destinasi').value;
      const kategori = document.getElementById('kategori').value;
      const harga = document.getElementById('harga_tiket').value;

      if (!nama) return;

      const tbody = document.querySelector('#destTable tbody');
      const id = 'DST-' + String(Date.now()).slice(-4);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${id}</td>
        <td><strong>${nama}</strong></td>
        <td>${kategori}</td>
        <td>Rp ${parseInt(harga || 0).toLocaleString('id-ID')}</td>
        <td><span class="badge badge-success">Aktif</span></td>
        <td>
          <div class="action-btns">
            <a href="detail-destinasi.html" class="btn btn-outline btn-sm">Edit</a>
            <button class="btn btn-danger btn-sm btn-delete">Hapus</button>
          </div>
        </td>
      `;
      tbody.prepend(tr);
      gsap.fromTo(tr,
        { opacity: 0, x: -30, backgroundColor: 'rgba(79,168,210,0.1)' },
        { opacity: 1, x: 0, backgroundColor: 'transparent', duration: 0.6, ease: 'power3.out' }
      );

      // Re-attach delete handlers
      tr.querySelector('.btn-delete').addEventListener('click', (ev) => {
        if (confirm('Hapus destinasi ini?')) {
          gsap.to(tr, { opacity: 0, x: 40, duration: 0.35, onComplete: () => tr.remove() });
        }
      });

      addForm.reset();
    });
  }
}

/* ────────────────────────────────────────────
   15. GENERATE QR CODE (Canvas)
   ──────────────────────────────────────────── */
function generateQRCode() {
  const canvas = document.getElementById('qrCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const size = 90;
  canvas.width = size; canvas.height = size;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#0A1128';

  // Simulate QR code pattern
  const code = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,0,1,1,0,1,0,1,1],
    [0,1,0,0,1,0,0,0,1,1,0,0,1,0,1,0,0],
    [1,1,1,0,1,0,1,1,0,0,1,1,0,1,1,0,1],
    [0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0],
    [1,1,1,1,1,1,1,0,1,1,1,0,1,0,1,1,1],
    [1,0,0,0,0,0,1,0,0,0,0,1,0,1,0,0,0],
    [1,0,1,1,1,0,1,0,1,1,0,0,1,1,0,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,1,0,0],
    [1,1,1,1,1,1,1,0,1,0,1,1,0,1,0,1,1],
  ];

  const cell = size / code.length;
  code.forEach((row, y) => {
    row.forEach((bit, x) => {
      if (bit) ctx.fillRect(x * cell, y * cell, cell - 0.5, cell - 0.5);
    });
  });
}

/* ────────────────────────────────────────────
   16. SMOOTH PAGE TRANSITIONS
   ──────────────────────────────────────────── */
function initPageTransition() {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;

    link.addEventListener('click', (e) => {
      e.preventDefault();
      gsap.to('body', {
        opacity: 0, duration: 0.3, ease: 'power2.in',
        onComplete: () => { window.location.href = href; }
      });
    });
  });

  // Fade in on page load
  gsap.fromTo('body', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
}

/* ────────────────────────────────────────────
   17. COUNTER ANIMATION (Stats)
   ──────────────────────────────────────────── */
function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo({ val: 0 }, { val: target,
          duration: 1.8, ease: 'power2.out',
          onUpdate: function() { el.textContent = Math.round(this.targets()[0].val).toLocaleString('id-ID'); }
        });
      }
    });
  });
}

/* ────────────────────────────────────────────
   18. INIT ALL ON DOM READY
   ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroParallax();
  initDestinationAnimations();
  initEventAnimations();
  initAdminAnimations();
  initBookingAnimations();
  initConfirmationAnimations();
  initDetailAnimations();
  initLoginAnimations();
  initReveal();
  initPriceCalculator();
  initAdminSidebar();
  initKelolaInteractions();
  generateQRCode();
  initCounters();

  // Only enable page transitions on non-admin pages (avoid conflicts)
  if (!document.querySelector('.admin-layout')) {
    initPageTransition();
  }
});