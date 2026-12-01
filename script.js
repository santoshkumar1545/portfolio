(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const contactForm = document.getElementById("contact-form");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("current-year");

  // --------------------------------------------------------------------------
  // Year & Theme Initialization
  // --------------------------------------------------------------------------
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // --------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  function setMenuOpen(isOpen) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  // --------------------------------------------------------------------------
  // Project Category Filtering
  // --------------------------------------------------------------------------
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // --------------------------------------------------------------------------
  // Toast Helper & Copy Email
  // --------------------------------------------------------------------------
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy || "kvsantosh91@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied";
        showToast(`Copied ${email} to clipboard`);
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // --------------------------------------------------------------------------
  // Quick Mailto Form
  // --------------------------------------------------------------------------
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name")?.value.trim() || "";
      const subject = document.getElementById("sender-subject")?.value.trim() || "Portfolio Inquiry";
      const message = document.getElementById("sender-message")?.value.trim() || "";

      const body = `Hi Santosh,\n\n${message}\n\nBest regards,\n${name}`;
      const mailto = `mailto:kvsantosh91@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast("Opening your email client...");
    });
  }

  // --------------------------------------------------------------------------
  // Scroll Reveal & Active Navigation Tracking
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // --------------------------------------------------------------------------
  // Subtle Rising Ki Energy Particles (respects reduced motion)
  // --------------------------------------------------------------------------
  const kiCanvas = document.getElementById("ki-canvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (kiCanvas && !prefersReducedMotion) {
    const ctx = kiCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const sparks = [];
    const sparkCount = 34;

    function resizeCanvas() {
      width = kiCanvas.width = window.innerWidth;
      height = kiCanvas.height = window.innerHeight;
    }

    function createSpark(randomY = false) {
      return {
        x: Math.random() * (width || window.innerWidth),
        y: randomY ? Math.random() * (height || window.innerHeight) : (height || window.innerHeight) + 20,
        r: 1.2 + Math.random() * 2.4,
        vy: 0.35 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.35,
        alpha: 0.25 + Math.random() * 0.55,
        gold: Math.random() > 0.22
      };
    }

    resizeCanvas();
    for (let i = 0; i < sparkCount; i++) {
      sparks.push(createSpark(true));
    }

    window.addEventListener("resize", resizeCanvas);

    function animateKi() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const s of sparks) {
        s.y -= s.vy;
        s.x += s.vx;
        if (s.y < -12) {
          Object.assign(s, createSpark(false));
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(251, 191, 36, ${s.alpha})`
          : `rgba(56, 189, 248, ${s.alpha * 0.85})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.gold ? "rgba(255, 122, 0, 0.7)" : "rgba(56, 189, 248, 0.7)";
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      requestAnimationFrame(animateKi);
    }

    requestAnimationFrame(animateKi);
  }
})();
