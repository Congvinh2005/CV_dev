// === Bilingual VI / EN Switcher ===
(function () {
  const STORAGE_KEY = 'portfolio_lang';

  const EN = {
    pageTitle: 'Đào Văn Vinh Portfolio — Full Stack Developer',
    nav: ['About', 'Journey', 'Tech Stack', 'Projects', 'Awards', 'Socials', 'View CV', 'Contact →'],
    mobNav: ['About', 'Journey', 'Tech Stack', 'Projects', 'Awards', 'Socials', 'View CV', 'Contact'],
    hero: {
      greeting: 'Hi, I am',
      desc: '<strong>Full Stack Developer</strong> with 6 months of hands-on experience building end-to-end web applications — from modern UIs to reliable backend systems. I focus on <strong>clean, maintainable code that delivers real value</strong>.',
      btnPrimary: 'View projects →',
      btnOutline: 'Contact me',
      stats: [
        { num: '6 mos', label: 'Hands-on experience' },
        { num: '20+', label: 'Completed projects' },
        { num: '15+', label: 'Happy clients' }
      ],
      badge: '<span class="dot" aria-hidden="true"></span>Available for work',
      info: [
        { key: 'Location', val: 'Hanoi, Vietnam' },
        { key: 'Experience', val: '6 months hands-on' },
        { key: 'Education', val: 'IT — Univ. of Transport Tech (UTT)' },
        { key: 'Languages', val: 'Vietnamese, English (TOEIC 635)' },
        { key: 'Core Stack', val: 'Java / Spring Boot · Angular / React' },
        { key: 'Status', val: '● Available' }
      ]
    },
    sections: {
      journey: {
        label: '01 — Journey',
        title: 'My Development Journey',
        sub: 'Key milestones in education, awards, projects, and real-world experience shaping my path as a Software Engineer.'
      },
      stack: {
        label: '02 — Tech Stack',
        title: 'Tech Stack',
        sub: 'Technologies and tools I use every day to build reliable, modern software products.'
      },
      products: {
        label: '03 — Projects',
        title: 'Featured Projects & Products',
        sub: 'Full-Stack, Backend, AI systems and web apps I have designed, built, and deployed to production.'
      },
      certificates: {
        label: '04 — Awards',
        title: 'Certifications & Achievements',
        sub: 'Notable awards, honors, scholarships, and technical certifications. Click any card to view full size.'
      },
      socials: {
        label: '05 — Socials',
        title: 'Connect With Me',
        sub: 'Follow my latest projects, source code, and updates across the platforms below.'
      },
      contact: {
        label: '06 — Contact',
        title: "Let's Build<br />Something Great",
        sub: 'Have a project in mind, want to collaborate, or just talk about code? I am always open!'
      }
    },
    timeline: [
      {
        time: '2023 – 2027',
        title: 'Started IT Degree at UTT',
        org: 'University of Transport Technology (Hanoi)',
        desc: 'Built strong fundamentals in Java Core, OOP, Data Structures & Algorithms, and Databases. Maintained a <strong>3.72/4.0 GPA</strong> with 2 <strong>Excellence Scholarships</strong>.'
      },
      {
        time: '03/2025 – 06/2025',
        title: 'First Prize — AI for Social Challenge 2025',
        org: 'UTT · AI & Computer Vision',
        desc: 'Built a real-time driver & traffic monitoring system using <strong>YOLOv8, OpenCV, MediaPipe</strong> with a <strong>Python Flask & MQTT</strong> backend, winning First Prize in the final round.'
      },
      {
        time: '08/2025 – 10/2025',
        title: 'UTT Awards 2025 & Technical Certifications',
        org: 'UTT · HackerRank · Simplilearn · FPT BTEC',
        desc: 'Honored at <strong>UTT Awards 2025</strong> with the Rector’s Certificate of Merit, and earned <strong>HackerRank Java (Basic)</strong>, <strong>Introduction to SQL</strong>, and <strong>BTEC Best Coder</strong>.'
      },
      {
        time: '12/2025 – 02/2026',
        title: 'Double Google AI Certifications',
        org: 'Google for Education',
        desc: 'Earned both international certifications: <strong>Gemini Certified Educator</strong> (12/2025 – 12/2028) and <strong>Gemini Certified Student – University</strong> (02/2026 – 02/2029).'
      },
      {
        time: '03/2026 – 06/2026',
        title: 'Full-Stack Projects & University Research',
        org: 'Store E-Commerce · Quiz Battle · UTT Research',
        desc: 'Built <strong>Store E-Commerce</strong> (86 REST APIs, PayOS/VietQR, Docker, CI/CD), real-time <strong>Quiz Battle</strong> (FastAPI, Redis, WebSocket, Next.js), and completed research project <strong>ĐTSV2526-280</strong>.'
      },
      {
        time: '04/2026 – 07/2026',
        title: 'Odoo Developer Intern',
        org: 'ODIN TECH',
        desc: 'Developed custom <strong>Odoo 16 & Python</strong> modules on PostgreSQL, XML, QWeb, and OWL; built a Library Management System with interactive Chart.js analytics dashboards.'
      },
      {
        time: '09/2026 – Present',
        title: 'Full-Stack Developer Intern',
        org: 'Smart-Solutions Vietnam JSC',
        desc: 'Developing enterprise microservices system <strong>MBER V2 for MB Bank</strong>: built & standardized <strong>106 REST APIs</strong>, integrated Keycloak OAuth2/RBAC, Angular UI, and achieved <strong>≥ 85%</strong> unit test coverage.'
      },
      {
        time: '30/10/2026',
        title: 'Practical AI Talent Program — Cohorts V & VI',
        org: 'VinUniversity × Vingroup',
        desc: 'Passed Round 2 competency assessment and received admission offers for the <strong>Practical AI Talent Training Program</strong> in both <strong>Cohort V and Cohort VI</strong>.'
      }
    ],
    techCategories: [
      'Languages',
      'Frontend',
      'Backend',
      'Database',
      'DevOps & Cloud',
      'Testing & Architecture',
      'AI',
      'Design & Tools',
      'Platform'
    ],
    projects: [
      {
        badge: 'Collab · ~1K Users',
        name: 'Vi-Translator Online',
        desc: 'Collaborative online translation platform running in production with nearly <strong>1,000 active users</strong>, optimized for fast, smooth, and reliable translation workflows.',
        primaryBtn: 'Try it live →'
      },
      {
        badge: 'Full-Stack',
        name: 'Store E-Commerce & Management',
        desc: 'Full e-commerce & sales management system (86 RESTful APIs, 19 MySQL tables): 2-layer inventory locking against overselling, PayOS/VietQR webhooks with idempotency, JWT RBAC, and CI/CD via GitHub Actions.',
        primaryBtn: 'Live Demo →'
      },
      {
        badge: 'Realtime App',
        name: 'Quiz Battle — Realtime Quiz',
        desc: 'Real-time multiplayer quiz platform with room management, live matches, in-game chat, and live leaderboards. Uses Redis as runtime state store and JWT TTL for instant session revocation.',
        primaryBtn: 'Live Demo →'
      },
      {
        badge: 'AI & Backend',
        name: 'AI Traffic & Driver Monitoring',
        desc: 'AI-powered traffic & driver monitoring system using YOLOv8, OpenCV, MediaPipe & EasyOCR. Features queue/cooldown real-time alerts, MJPEG video streaming, and MQTT integration with ESP32.',
        primaryBtn: 'View Award →'
      },
      {
        badge: 'ERP / Odoo',
        name: 'Library Management System',
        desc: 'Custom Odoo 16 module for complete library operations: books, readers, borrowing/returning workflows, RBAC permissions, and interactive statistical dashboards with Chart.js.',
        primaryBtn: 'ODIN TECH →'
      },
      {
        badge: 'Android App',
        name: 'E-Commerce / Phone Store',
        desc: 'Android phone shopping app integrating REST APIs via Retrofit & RxJava3 for asynchronous workflows, backed by a PHP server and MySQL database.',
        primaryBtn: 'Live Demo →'
      },
      {
        badge: 'Web App',
        name: 'Student GPA Calculator',
        desc: 'Fast, intuitive web app helping students calculate and track GPA (4.0 / 10.0 scales). Also built <a href="https://so-chi-tieu-web.vercel.app" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">Expense Tracker</a> and <a href="https://v2-markdown.vercel.app" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">V2Markdown</a>.',
        primaryBtn: 'Live Demo →'
      }
    ],
    certZoom: 'View image ↗',
    certModal: {
      label: 'Certifications & Achievements',
      openOriginal: 'Open original ↗'
    },
    certificates: [
      {
        meta: 'UTT Awards · 10/2025',
        title: 'UTT Awards 2025',
        modalTitle: 'UTT Awards 2025 — Excellence Recognition',
        desc: 'UTT Awards 2025 trophy recognizing outstanding academic and competition achievements at UTT.'
      },
      {
        meta: 'VinUni × Vingroup · 30/10/2026',
        title: 'Practical AI Talent (Cohorts V & VI)',
        modalTitle: 'Practical AI Talent (Cohorts V & VI) — VinUni × Vingroup (30/10/2026)',
        desc: 'Passed Round 2 competency assessment on 30/10/2026, admitted to both Cohort V and Cohort VI of the VinUni & Vingroup Practical AI Talent Program.'
      },
      {
        meta: 'Competition · 10/2025',
        title: 'First Prize — AI for Social Challenge 2025',
        modalTitle: 'First Prize — AI for Social Challenge 2025 (UTT)',
        desc: 'Certificate of Merit from the Rector of UTT for winning First Prize in AI for Social Challenge 2025.'
      },
      {
        meta: 'Award · 06/2025',
        title: 'AI for Social Challenge 2025 Finals',
        modalTitle: 'AI for Social Challenge 2025 — Award Ceremony',
        desc: 'Receiving the First Prize award with teammates at the AI for Social Challenge 2025 Finals in Hanoi.'
      },
      {
        meta: 'Research · 2025–2026',
        title: 'University-Level Scientific Research (UTT)',
        modalTitle: 'Certificate of University-Level Scientific Research (UTT)',
        desc: 'Research topic on AI-assisted traffic monitoring and warning systems (Code ĐTSV2526-280, Rated Good).'
      },
      {
        meta: 'Scholarship · UTT',
        title: 'Excellence Scholarship (GPA 3.93/4.0)',
        modalTitle: 'Excellence Scholarship — GPA 3.93/4.0',
        desc: 'Awarded the Excellence Scholarship at UTT with a 3.93/4.0 semester GPA and Excellent conduct rating.'
      },
      {
        meta: 'Google for Education · 12/2025',
        title: 'Gemini Certified Educator',
        modalTitle: 'Gemini Certified Educator — Google for Education',
        desc: 'Google for Education certification demonstrating proficiency in applying Google AI in education (valid through 12/2028).'
      },
      {
        meta: 'Google for Education · 02/2026',
        title: 'Gemini Certified Student (University)',
        modalTitle: 'Gemini Certified Student (University) — Google for Education',
        desc: 'University-level certification recognizing skills and competencies in using Google AI (valid through 02/2029).'
      },
      {
        meta: 'HackerRank · 08/2025',
        title: 'Java (Basic) Certification',
        modalTitle: 'HackerRank — Java (Basic)',
        desc: 'Passed the HackerRank Java (Basic) skill certification assessment (ID: 544BC83F6A3D).'
      },
      {
        meta: 'Competition · FPT Polytechnic',
        title: 'BTEC Best Coder',
        modalTitle: 'BTEC Best Coder — FPT Polytechnic International',
        desc: 'Certificate of Achievement for participating in the BTEC Best Coder programming competition by FPT Polytechnic International.'
      },
      {
        meta: 'Simplilearn · 05/2025',
        title: 'Introduction to SQL',
        modalTitle: 'Introduction to SQL — Simplilearn SkillUP',
        desc: 'Completed the Introduction to SQL course by Simplilearn SkillUP covering relational queries and database fundamentals.'
      },
      {
        meta: 'Activity · 03/2024',
        title: 'Good Physical Fitness Certificate',
        modalTitle: 'Good Physical Fitness Certificate — UTT Student Union',
        desc: 'Recognized by UTT Student Union for participating in the sports exchange event celebrating the 93rd Youth Union anniversary.'
      }
    ],
    mbbankTitle: 'Scan QR to Transfer',
    contact: {
      phoneLabel: 'Phone / Zalo',
      formTitle: 'Send a message',
      labels: ['Full name', 'Email', 'Subject', 'Message'],
      placeholders: {
        fname: 'John Doe',
        email: 'you@email.com',
        message: 'Describe your project, role, or inquiry...'
      },
      subjects: ['-- Select a subject --', 'Project collaboration', 'Job / Internship opportunity', 'Technical consultation', 'Other'],
      submit: 'Send message →',
      sending: 'Sending...',
      sent: 'Sent ✓',
      errMissing: '⚠️ Please fill in all required fields.',
      okSent: '✓ Message sent! I will get back to you within 24 hours.'
    },
    footerCopy: '© 2026 Portfolio. Built by Đào Văn Vinh in Hanoi.'
  };

  // Capture original Vietnamese DOM once before any translation
  let VI = null;

  function captureVI() {
    if (VI) return;
    const navLinks = Array.from(document.querySelectorAll('#navbar .nav-links a'));
    const mobLinks = Array.from(document.querySelectorAll('#mobileNav .mob-link'));
    const stats = Array.from(document.querySelectorAll('.stats-row .stat'));
    const heroInfo = Array.from(document.querySelectorAll('.hero-info .info-item'));
    const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));
    const techCats = Array.from(document.querySelectorAll('.tech-cat-label'));
    const projectCards = Array.from(document.querySelectorAll('.product-card'));
    const certCards = Array.from(document.querySelectorAll('.certificate-card'));
    const formLabels = Array.from(document.querySelectorAll('#contactForm label'));
    const subjectOpts = Array.from(document.querySelectorAll('#subject option'));

    VI = {
      pageTitle: document.title,
      nav: navLinks.map(a => a.textContent),
      mobNav: mobLinks.map(a => a.textContent),
      hero: {
        greeting: document.querySelector('.hero-title-line')?.textContent || '',
        desc: document.querySelector('.hero-desc')?.innerHTML || '',
        btnPrimary: document.querySelector('.hero-btns .btn-primary')?.textContent || '',
        btnOutline: document.querySelector('.hero-btns .btn-outline')?.textContent || '',
        stats: stats.map(s => ({
          num: s.querySelector('.stat-num')?.textContent || '',
          label: s.querySelector('.stat-label')?.textContent || ''
        })),
        badge: document.querySelector('.avatar-badge')?.innerHTML || '',
        info: heroInfo.map(i => ({
          key: i.querySelector('.info-key')?.textContent || '',
          val: i.querySelector('.info-val')?.textContent || ''
        }))
      },
      sections: {
        journey: {
          label: document.querySelector('#journey .section-label')?.textContent || '',
          title: document.querySelector('#journey-title')?.innerHTML || '',
          sub: document.querySelector('#journey .section-sub')?.textContent || ''
        },
        stack: {
          label: document.querySelector('#stack .section-label')?.textContent || '',
          title: document.querySelector('#stack-title')?.innerHTML || '',
          sub: document.querySelector('#stack .section-sub')?.textContent || ''
        },
        products: {
          label: document.querySelector('#products .section-label')?.textContent || '',
          title: document.querySelector('#products-title')?.innerHTML || '',
          sub: document.querySelector('#products .section-sub')?.textContent || ''
        },
        certificates: {
          label: document.querySelector('#certificates .section-label')?.textContent || '',
          title: document.querySelector('#certificates-title')?.innerHTML || '',
          sub: document.querySelector('#certificates .section-sub')?.textContent || ''
        },
        socials: {
          label: document.querySelector('#socials .section-label')?.textContent || '',
          title: document.querySelector('#socials-title')?.innerHTML || '',
          sub: document.querySelector('#socials .section-sub')?.textContent || ''
        },
        contact: {
          label: document.querySelector('#contact .section-label')?.textContent || '',
          title: document.querySelector('#contact-title')?.innerHTML || '',
          sub: document.querySelector('#contact .section-sub')?.textContent || ''
        }
      },
      timeline: timelineItems.map(item => ({
        time: item.querySelector('.timeline-time')?.textContent || '',
        title: item.querySelector('.timeline-title')?.textContent || '',
        org: item.querySelector('.timeline-org')?.textContent || '',
        desc: item.querySelector('.timeline-desc')?.innerHTML || ''
      })),
      techCategories: techCats.map(el => el.textContent),
      projects: projectCards.map(card => ({
        badge: card.querySelector('.product-badge')?.textContent || '',
        name: card.querySelector('.product-name')?.textContent || '',
        desc: card.querySelector('.product-desc')?.innerHTML || '',
        primaryBtn: card.querySelector('.btn-contact')?.textContent || ''
      })),
      certZoom: document.querySelector('.certificate-zoom')?.textContent || 'Xem ảnh ↗',
      certModal: {
        label: document.querySelector('#certModal .section-label')?.textContent || '',
        openOriginal: document.querySelector('#certModalLink')?.textContent || ''
      },
      certificates: certCards.map(card => ({
        meta: card.querySelector('.certificate-meta')?.textContent || '',
        title: card.querySelector('h3')?.textContent || '',
        modalTitle: card.dataset.certTitle || '',
        desc: card.querySelector('p')?.textContent || ''
      })),
      mbbankTitle: document.querySelector('#mbbankModalTitle')?.textContent || '',
      contact: {
        phoneLabel: document.querySelectorAll('#contact .contact-label')[1]?.textContent || '',
        formTitle: document.querySelector('.contact-form-title')?.textContent || '',
        labels: formLabels.map(l => l.textContent),
        placeholders: {
          fname: document.getElementById('fname')?.placeholder || '',
          email: document.getElementById('email')?.placeholder || '',
          message: document.getElementById('message')?.placeholder || ''
        },
        subjects: subjectOpts.map(o => o.textContent),
        submit: document.getElementById('submitBtn')?.textContent || '',
        sending: 'Đang gửi...',
        sent: 'Đã gửi ✓',
        errMissing: '⚠️ Vui lòng điền đầy đủ thông tin.',
        okSent: '✓ Tin nhắn đã gửi! Tôi sẽ phản hồi trong 24 giờ.'
      },
      footerCopy: document.querySelector('.footer-copy')?.textContent || ''
    };
  }

  function applyLanguage(lang) {
    captureVI();
    const t = lang === 'en' ? EN : VI;
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    window.__portfolioLang = lang;
    window.__portfolioI18n = t;

    // Nav & Mobile Nav
    document.querySelectorAll('#navbar .nav-links a').forEach((a, i) => {
      if (t.nav[i]) a.textContent = t.nav[i];
    });
    document.querySelectorAll('#mobileNav .mob-link').forEach((a, i) => {
      if (t.mobNav[i]) a.textContent = t.mobNav[i];
    });

    // Hero
    const setText = (sel, val) => { const el = document.querySelector(sel); if (el && val !== undefined) el.textContent = val; };
    const setHTML = (sel, val) => { const el = document.querySelector(sel); if (el && val !== undefined) el.innerHTML = val; };

    setText('.hero-title-line', t.hero.greeting);
    setHTML('.hero-desc', t.hero.desc);
    setText('.hero-btns .btn-primary', t.hero.btnPrimary);
    setText('.hero-btns .btn-outline', t.hero.btnOutline);
    setHTML('.avatar-badge', t.hero.badge);

    document.querySelectorAll('.stats-row .stat').forEach((s, i) => {
      if (!t.hero.stats[i]) return;
      s.querySelector('.stat-num').textContent = t.hero.stats[i].num;
      s.querySelector('.stat-label').textContent = t.hero.stats[i].label;
    });

    document.querySelectorAll('.hero-info .info-item').forEach((item, i) => {
      if (!t.hero.info[i]) return;
      item.querySelector('.info-key').textContent = t.hero.info[i].key;
      item.querySelector('.info-val').textContent = t.hero.info[i].val;
    });

    // Sections
    Object.entries(t.sections).forEach(([id, sec]) => {
      setText(`#${id} .section-label`, sec.label);
      setHTML(`#${id}-title`, sec.title);
      setText(`#${id} .section-sub`, sec.sub);
    });

    // Timeline
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
      const m = t.timeline[i];
      if (!m) return;
      item.querySelector('.timeline-time').textContent = m.time;
      item.querySelector('.timeline-title').textContent = m.title;
      item.querySelector('.timeline-org').textContent = m.org;
      item.querySelector('.timeline-desc').innerHTML = m.desc;
    });

    // Tech Stack categories
    document.querySelectorAll('.tech-cat-label').forEach((el, i) => {
      if (t.techCategories[i]) el.textContent = t.techCategories[i];
    });

    // Projects
    document.querySelectorAll('.product-card').forEach((card, i) => {
      const p = t.projects[i];
      if (!p) return;
      card.querySelector('.product-badge').textContent = p.badge;
      card.querySelector('.product-name').textContent = p.name;
      card.querySelector('.product-desc').innerHTML = p.desc;
      const btn = card.querySelector('.btn-contact');
      if (btn) btn.textContent = p.primaryBtn;
    });

    // Certificates
    document.querySelectorAll('.certificate-card').forEach((card, i) => {
      const c = t.certificates[i];
      if (!c) return;
      card.querySelector('.certificate-meta').textContent = c.meta;
      card.querySelector('h3').textContent = c.title;
      card.querySelector('p').textContent = c.desc;
      card.dataset.certTitle = c.modalTitle;
      const zoom = card.querySelector('.certificate-zoom');
      if (zoom) zoom.textContent = t.certZoom;
    });
    setText('#certModal .section-label', t.certModal.label);
    setText('#certModalLink', t.certModal.openOriginal);

    // MBBank & Contact & Footer
    setText('#mbbankModalTitle', t.mbbankTitle);
    const phoneLabel = document.querySelectorAll('#contact .contact-label')[1];
    if (phoneLabel) phoneLabel.textContent = t.contact.phoneLabel;
    setText('.contact-form-title', t.contact.formTitle);
    document.querySelectorAll('#contactForm label').forEach((l, i) => {
      if (t.contact.labels[i]) l.textContent = t.contact.labels[i];
    });
    const fname = document.getElementById('fname');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    if (fname) fname.placeholder = t.contact.placeholders.fname;
    if (email) email.placeholder = t.contact.placeholders.email;
    if (message) message.placeholder = t.contact.placeholders.message;

    document.querySelectorAll('#subject option').forEach((opt, i) => {
      if (t.contact.subjects[i]) opt.textContent = t.contact.subjects[i];
    });
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn && !submitBtn.disabled) submitBtn.textContent = t.contact.submit;

    setText('.footer-copy', t.footerCopy);

    // Update active state on all switcher buttons
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const isActive = btn.dataset.langBtn === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
    });

    let saved = 'vi';
    try {
      saved = localStorage.getItem(STORAGE_KEY) || 'vi';
    } catch (_) {}
    applyLanguage(saved === 'en' ? 'en' : 'vi');
  });
})();
