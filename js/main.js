// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// === Hamburger menu ===
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// === Intersection Observer — Lazy fade-in ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay for grouped items
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

// Add stagger delays to grid items
document.querySelectorAll('.fade-in').forEach((el, i) => {
  const siblings = el.parentElement.querySelectorAll('.fade-in');
  const idx = Array.from(siblings).indexOf(el);
  el.dataset.delay = idx * 80;
  observer.observe(el);
});

// === Lazy load images ===
if ('loading' in HTMLImageElement.prototype) {
  document.querySelectorAll('img[data-src]').forEach(img => {
    img.src = img.dataset.src;
  });
} else {
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        imgObserver.unobserve(img);
      }
    });
  });
  document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
}

// === Demo modal (placeholder) ===
function openDemo(id) {
  alert('Video demo: ' + id + '\n\nThay thế hàm này bằng modal video thực tế của bạn.');
}

document.querySelectorAll('[data-demo-id]').forEach(button => {
  button.addEventListener('click', () => {
    openDemo(button.dataset.demoId);
  });
});

// === MBBank QR modal ===
const mbbankModal = document.getElementById('mbbankModal');
const mbbankOpenBtn = document.querySelector('[data-mbbank-modal-open]');
const mbbankCloseBtns = document.querySelectorAll('[data-mbbank-modal-close]');

function openMbbankModal() {
  mbbankModal.classList.add('open');
  mbbankModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMbbankModal() {
  mbbankModal.classList.remove('open');
  mbbankModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

mbbankOpenBtn.addEventListener('click', openMbbankModal);
mbbankCloseBtns.forEach(button => {
  button.addEventListener('click', closeMbbankModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (mbbankModal.classList.contains('open')) closeMbbankModal();
    if (certModal && certModal.classList.contains('open')) closeCertModal();
  }
});

// === Certificate lightbox modal ===
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalLink = document.getElementById('certModalLink');
const certCloseBtns = document.querySelectorAll('[data-cert-modal-close]');

function openCertModal(card) {
  if (!certModal) return;
  certModalImg.src = card.dataset.certSrc;
  certModalImg.alt = card.dataset.certTitle;
  certModalTitle.textContent = card.dataset.certTitle;
  certModalLink.href = card.dataset.certHref;
  certModal.classList.add('open');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-cert-src]').forEach(card => {
  card.addEventListener('click', () => openCertModal(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCertModal(card);
    }
  });
});

certCloseBtns.forEach(button => {
  button.addEventListener('click', closeCertModal);
});

// === Contact form ===
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(contactForm));
  const msg = window.__portfolioI18n?.contact || {
    errMissing: '⚠️ Vui lòng điền đầy đủ thông tin.',
    sending: 'Đang gửi...',
    okSent: '✓ Tin nhắn đã gửi! Tôi sẽ phản hồi trong 24 giờ.',
    sent: 'Đã gửi ✓',
    submit: 'Gửi tin nhắn →'
  };

  if (!data.fname || !data.email || !data.message) {
    formStatus.classList.add('error');
    formStatus.textContent = msg.errMissing;
    formStatus.classList.add('visible');
    return;
  }

  submitBtn.textContent = msg.sending;
  submitBtn.disabled = true;

  // Simulate send — replace with real API call
  await new Promise(r => setTimeout(r, 1200));

  formStatus.classList.remove('error');
  formStatus.textContent = msg.okSent;
  formStatus.classList.add('visible');
  submitBtn.textContent = msg.sent;
  contactForm.reset();

  setTimeout(() => {
    submitBtn.textContent = window.__portfolioI18n?.contact?.submit || 'Gửi tin nhắn →';
    submitBtn.disabled = false;
    formStatus.classList.remove('visible');
  }, 5000);
});

// === Smooth scroll offset for fixed nav ===
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
