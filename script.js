/**
 * THALLAM SIDDHU OFFICIAL PORTFOLIO
 * Interactive Spotlight, Desktop 3D Card Tilt, Scroll Choreography & Mobile Drawer
 */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scroll-progress");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // 1. Mobile Navigation Drawer & Backdrop
  const setMenuState = (open) => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    if (navBackdrop) {
      navBackdrop.classList.toggle("visible", open);
    }
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = !navMenu.classList.contains("open");
      setMenuState(isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setMenuState(false));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("open")) {
        setMenuState(false);
      }
    });
  }

  // 2. Scroll Progress Bar, Header Blur & Active Section Spy
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (scrollProgress && docHeight > 0) {
      const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = `${progress}%`;
    }

    if (header) {
      header.classList.toggle("scrolled", scrollTop > 20);
    }

    const scrollPosition = scrollTop + 145;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 3. Hero Role Typewriter Cycle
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

      let delay = isDeleting ? 42 : 82;

      if (!isDeleting && charIdx === currentWord.length) {
        delay = 2200;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 360;
      }

      setTimeout(typeLoop, delay);
    };

    setTimeout(() => {
      isDeleting = true;
      typeLoop();
    }, 2400);
  }

  // 4. Cursor Spotlight & Subtle 3D Tilt on Pointer Devices (Desktop/Laptop)
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      if (isFinePointer && !prefersReducedMotion && card.classList.contains("tilt-card")) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -2.2;
        const rotateY = ((x - centerX) / centerX) * 2.2;
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      if (card.classList.contains("tilt-card")) {
        card.style.transform = "";
      }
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

      let visibleIndex = 0;
      projectCards.forEach((card) => {
        const categories = card.getAttribute("data-category") || "";
        const matches =
          selectedFilter === "all" ||
          categories.split(" ").includes(selectedFilter);

        if (matches) {
          card.classList.remove("hidden");
          card.style.animation = `fadeInCard 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${visibleIndex * 0.05}s forwards`;
          visibleIndex++;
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
      transform: translateY(18px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;
document.head.appendChild(styleSheet);
