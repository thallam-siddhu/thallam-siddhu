/**
 * THALLAM SIDDHU OFFICIAL PORTFOLIO — ANIMATIONS, SPOTLIGHT & NAVIGATION
 */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scroll-progress");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // 1. Mobile Navigation Drawer Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. Scroll Progress Bar, Sticky Header & Active Section Spy
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (scrollProgress && docHeight > 0) {
      const progress = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${progress}%`;
    }

    if (scrollTop > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    const scrollPosition = scrollTop + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 3. Subtle Hero Role Typewriter Cycle
  const typedEl = document.getElementById("typed-role");
  const roles = [
    "Technology Enthusiast",
    "Full-Stack Web Builder",
    "Python Application Developer",
    "Problem Solver",
  ];

  if (typedEl) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = false;

    const typeLoop = () => {
      const currentWord = roles[roleIdx];

      if (isDeleting) {
        charIdx--;
        typedEl.textContent = currentWord.substring(0, charIdx);
      } else {
        charIdx++;
        typedEl.textContent = currentWord.substring(0, charIdx);
      }

      let delay = isDeleting ? 45 : 85;

      if (!isDeleting && charIdx === currentWord.length) {
        delay = 2200;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 350;
      }

      setTimeout(typeLoop, delay);
    };

    setTimeout(() => {
      isDeleting = true;
      typeLoop();
    }, 2400);
  }

  // 4. Interactive Mouse Spotlight & Subtle Tilt on Glass Cards (Desktop)
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // 5. Scroll Reveal Intersection Observer
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 6. Interactive Project Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");

      projectCards.forEach((card, index) => {
        const categories = card.getAttribute("data-category") || "";
        const matches =
          selectedFilter === "all" ||
          categories.split(" ").includes(selectedFilter);

        if (matches) {
          card.classList.remove("hidden");
          card.style.animation = `fadeInCard 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.04}s forwards`;
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
});

// Keyframe injection for filtered cards
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes fadeInCard {
    from {
      opacity: 0;
      transform: translateY(16px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;
document.head.appendChild(styleSheet);
