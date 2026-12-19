/* ==========================================================================
   THALLAM SIDDHU – OFFICIAL PORTFOLIO
   Interactive Behaviors & Progressive Enhancements
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Project Data Registry (strictly verified provided details & links)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'smart-weather': {
      badge: '01',
      title: 'Smart Weather',
      description:
        'A responsive weather forecasting application that provides real-time weather information, hourly forecasts, weekly forecasts, location-based weather updates, and interactive maps.',
      features: [
        'Current weather information',
        'Real-time weather updates',
        'Hourly weather forecasts',
        'Weekly weather forecasts',
        'Location-based weather information',
        'Interactive weather map',
        'Responsive user interface'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Weather APIs', 'Leaflet'],
      liveUrl: 'https://smart-weather-tau.vercel.app/',
      githubUrl: 'https://github.com/thallam-siddhu/smart-weather'
    },
    'easy-compiler': {
      badge: '02',
      title: 'Easy Compiler',
      description:
        'An online multi-language code compiler that allows users to write, execute, and test programs through a browser-based coding environment.',
      features: [
        'Online code editor',
        'Multiple programming language support',
        'Code execution',
        'Monaco Editor integration',
        'Run, Stop, and Clear functionality',
        'Interactive terminal input',
        'Error handling and debugging support'
      ],
      extra:
        'Python, C, C++, Java, JavaScript, C#, Go, PHP, Ruby, Rust, and TypeScript.',
      tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'Monaco Editor', 'JDoodle API'],
      liveUrl: 'https://easy-compiler.onrender.com/',
      githubUrl: 'https://github.com/thallam-siddhu/easy-compiler'
    },
    passwordvault: {
      badge: '03',
      title: 'PasswordVault',
      description:
        'A password management application designed to securely store and manage website login credentials using encryption and authentication mechanisms.',
      features: [
        'User registration and login',
        'Secure password storage',
        'Password encryption',
        'Gmail OTP verification',
        'Website credential management',
        'Database-backed storage',
        'User authentication'
      ],
      tech: ['Python', 'Flask', 'SQLite', 'Cryptography', 'Fernet Encryption', 'Gmail OTP'],
      liveUrl: null,
      githubUrl: 'https://github.com/thallam-siddhu/passwordvault'
    },
    'hostel-management-system': {
      badge: '04',
      title: 'Hostel Management System',
      description:
        'A web-based hostel management platform designed to simplify hostel administration and student management through a centralized system.',
      features: [
        'Hostel management',
        'Student management',
        'Multiple hostel blocks',
        'Room and capacity management',
        'Administrative dashboard',
        'Role-based security',
        'Database management'
      ],
      tech: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://hostel-management-system-n82f.onrender.com/',
      githubUrl: 'https://github.com/thallam-siddhu/hostel-management-system'
    },
    'calculator-pro': {
      badge: '05',
      title: 'Calculator Pro',
      description:
        'A modern calculator web application designed to provide convenient mathematical calculations through a clean and responsive interface.',
      features: [
        'Interactive calculator interface',
        'Mathematical calculations',
        'Responsive design',
        'User-friendly interface'
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://calculator-two-sandy-72.vercel.app/',
      githubUrl: null
    },
    'student-hub': {
      badge: '06',
      title: 'Student Hub',
      description:
        'A student-focused digital platform designed to bring educational resources, student services, and useful academic tools together in one place.',
      features: [
        'Student-focused dashboard',
        'Educational resources',
        'Student services',
        'Academic tools',
        'Centralized student platform'
      ],
      tech: ['Python', 'FastAPI', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://student-hub-psi-self.vercel.app/',
      githubUrl: null
    }
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utility: Toast Notification & Clipboard Copy
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    toastEl.classList.add('show');
    toastEl.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMsg || 'Copied to clipboard');
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard');
    } catch (err) {
      showToast('Copy not supported in this browser');
    }
    document.body.removeChild(textarea);
  }

  /* ------------------------------------------------------------------------
     Scroll Effects: Progress Bar, Sticky Navbar & Scroll-Spy
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 12);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = pct + '%';
    }

    // Active nav section tracking
    const spyOffset = scrollY + 130;
    let activeId = '';
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      if (spyOffset >= section.offsetTop && spyOffset < section.offsetTop + section.offsetHeight) {
        activeId = section.id;
        break;
      }
    }

    navLinkItems.forEach(function (link) {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', target === activeId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  function closeMobileNav() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('click', function (e) {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Hero Profile Card Tabs (Summary / JSON)
     ------------------------------------------------------------------------ */
  const tabSummary = document.getElementById('tabSummary');
  const tabJson = document.getElementById('tabJson');
  const summaryPane = document.getElementById('profileSummaryPane');
  const jsonPane = document.getElementById('profileJsonPane');

  function switchProfileTab(mode) {
    const isJson = mode === 'json';
    if (!tabSummary || !tabJson || !summaryPane || !jsonPane) return;

    tabSummary.classList.toggle('active', !isJson);
    tabSummary.setAttribute('aria-selected', String(!isJson));
    tabJson.classList.toggle('active', isJson);
    tabJson.setAttribute('aria-selected', String(isJson));

    summaryPane.hidden = isJson;
    jsonPane.hidden = !isJson;
  }

  if (tabSummary && tabJson) {
    tabSummary.addEventListener('click', function () {
      switchProfileTab('summary');
    });
    tabJson.addEventListener('click', function () {
      switchProfileTab('json');
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Animated Semester CGPA Bars
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const semBars = Array.from(document.querySelectorAll('.sem-fill'));

  function animateBars() {
    semBars.forEach(function (bar) {
      const width = bar.getAttribute('data-width');
      if (width) {
        bar.style.width = width;
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.closest('#education')) {
              animateBars();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) {
      if (!el.classList.contains('visible')) {
        revealObserver.observe(el);
      }
    });

    const eduSection = document.getElementById('education');
    if (eduSection) {
      const barObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateBars();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      barObserver.observe(eduSection);
    }
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('visible');
    });
    animateBars();
  }

  /* ------------------------------------------------------------------------
     Project Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
        if (show) {
          card.classList.add('visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Quick-View Modal
     ------------------------------------------------------------------------ */
  const modalOverlay = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalExtraWrap = document.getElementById('modalExtraWrap');
  const modalExtra = document.getElementById('modalExtra');
  const modalTech = document.getElementById('modalTech');
  const modalActions = document.getElementById('modalActions');

  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS[projectId];
    if (!data || !modalOverlay) return;

    lastFocusedTrigger = triggerEl || null;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;

    modalFeatures.innerHTML = '';
    data.features.forEach(function (feat) {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    if (data.extra) {
      modalExtra.textContent = data.extra;
      modalExtraWrap.hidden = false;
    } else {
      modalExtraWrap.hidden = true;
    }

    modalTech.innerHTML = '';
    data.tech.forEach(function (t) {
      const span = document.createElement('span');
      span.textContent = t;
      modalTech.appendChild(span);
    });

    modalActions.innerHTML = '';
    if (data.liveUrl) {
      const liveBtn = document.createElement('a');
      liveBtn.href = data.liveUrl;
      liveBtn.target = '_blank';
      liveBtn.rel = 'noopener noreferrer';
      liveBtn.className = 'btn btn-primary btn-sm';
      liveBtn.textContent = 'Open Live Demo';
      modalActions.appendChild(liveBtn);
    }
    if (data.githubUrl) {
      const ghBtn = document.createElement('a');
      ghBtn.href = data.githubUrl;
      ghBtn.target = '_blank';
      ghBtn.rel = 'noopener noreferrer';
      ghBtn.className = data.liveUrl ? 'btn btn-outline btn-sm' : 'btn btn-dark btn-sm';
      ghBtn.textContent = 'View on GitHub';
      modalActions.appendChild(ghBtn);
    }

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openProjectModal(btn.getAttribute('data-modal-open'), btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileNav();
      if (modalOverlay && modalOverlay.classList.contains('open')) {
        closeProjectModal();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Copy URL Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const url = btn.getAttribute('data-copy');
      if (url) {
        copyToClipboard(url, 'Link copied to clipboard');
      }
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form (Opens a pre-addressed email draft)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const senderEmail = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !senderEmail || !subject || !message) {
        formFeedback.style.color = '#1e3a8a';
        formFeedback.textContent = 'Please complete all fields before opening your email app.';
        return;
      }

      const body = [
        'Name: ' + name,
        'Email: ' + senderEmail,
        '',
        message,
        '',
        'Portfolio: https://thallam-siddhu.github.io/thallam-siddhu/'
      ].join('\n');

      const mailtoUrl = 'mailto:thallamsiddhureddy@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      formFeedback.style.color = '#1d4ed8';
      formFeedback.textContent = 'Your email app is opening. Review the message and select Send to deliver it.';
      window.location.href = mailtoUrl;
    });
  }
})();
