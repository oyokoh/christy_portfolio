(function () {
  "use strict";

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme (dark default, light optional) ---------- */
  var THEME_KEY = "christy-theme";
  var themeToggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var themeTimer = null;

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);

    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "light" ? "#f7f7f4" : "#0b0d11");
    }

    if (themeToggle) {
      var next = theme === "light" ? "dark" : "light";
      themeToggle.setAttribute("aria-label", "Switch to " + next + " theme");
      themeToggle.setAttribute("title", "Switch to " + next + " theme");
      themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (err) {
        /* storage unavailable, theme still applies for this visit */
      }
    }

    if (!reducedMotion) {
      root.classList.add("theme-anim");
      window.clearTimeout(themeTimer);
      themeTimer = window.setTimeout(function () {
        root.classList.remove("theme-anim");
      }, 340);
    }
  }

  applyTheme(currentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light", true);
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === THEME_KEY && (event.newValue === "light" || event.newValue === "dark")) {
      applyTheme(event.newValue, false);
    }
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  /* ---------- Header state ---------- */
  var header = document.getElementById("site-header");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menu.classList.toggle("is-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) setMenu(false);
    });
  }

  /* ---------- Scrollspy ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav__menu a[href^='#']")
  );

  if ("IntersectionObserver" in window && navLinks.length) {
    var linkById = {};
    var observed = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) {
        linkById[id] = link;
        observed.push(section);
      }
    });

    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.remove("is-active");
            link.removeAttribute("aria-current");
          });
          var active = linkById[entry.target.id];
          if (active) {
            active.classList.add("is-active");
            active.setAttribute("aria-current", "location");
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    observed.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if (!reducedMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Stack filter ---------- */
  var filters = document.querySelectorAll(".filter");
  var techs = document.querySelectorAll(".tech");

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      filters.forEach(function (btn) {
        var isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      var filter = button.getAttribute("data-filter");

      techs.forEach(function (tech) {
        var show = filter === "all" || tech.getAttribute("data-category") === filter;
        tech.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById("copy-email");

  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    field.style.pointerEvents = "none";
    document.body.appendChild(field);
    field.select();

    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }

    document.body.removeChild(field);
    return ok;
  }

  if (copyBtn) {
    var email = copyBtn.getAttribute("data-email");
    var copyTextEl = copyBtn.querySelector(".copy-text");
    var copyDefault = copyTextEl ? copyTextEl.textContent : "";

    copyBtn.addEventListener("click", function () {
      var finish = function (ok) {
        if (ok) {
          showToast("Email copied to clipboard");
          if (copyTextEl) {
            copyTextEl.textContent = "Copied!";
            window.setTimeout(function () {
              copyTextEl.textContent = copyDefault;
            }, 2000);
          }
        } else {
          showToast("Copy failed, " + email);
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () {
            finish(true);
          },
          function () {
            finish(legacyCopy(email));
          }
        );
      } else {
        finish(legacyCopy(email));
      }
    });
  }

  /* ---------- Logo fallback badges ---------- */
  function fallbackFor(img) {
    var wrap = img.parentElement;
    if (!wrap || wrap.classList.contains("is-fallback")) return;

    var name = img.getAttribute("data-name") || "";
    var initials = name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();

    wrap.classList.add("is-fallback");
    wrap.textContent = initials || "?";
  }

  document.querySelectorAll(".tech__icon img").forEach(function (img) {
    // Images that failed before this script ran.
    if (img.complete && img.naturalWidth === 0) {
      fallbackFor(img);
      return;
    }

    img.addEventListener(
      "error",
      function () {
        fallbackFor(img);
      },
      { once: true }
    );
  });

  /* ---------- Portrait fallback ---------- */
  var portraitImg = document.querySelector(".portrait img");

  if (portraitImg) {
    portraitImg.addEventListener(
      "error",
      function () {
        var fallback =
          portraitImg.getAttribute("data-fallback") || "assets/profile.svg";
        if (fallback && portraitImg.getAttribute("src") !== fallback) {
          portraitImg.setAttribute("src", fallback);
        }
      },
      { once: true }
    );
  }
  /* ---------- Back to top ---------- */
  var toTopBtn = document.getElementById("to-top");

  if (toTopBtn) {
    var toggleToTop = function () {
      toTopBtn.classList.toggle("is-visible", window.scrollY > 480);
    };

    window.addEventListener("scroll", toggleToTop, { passive: true });
    toggleToTop();

    toTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    });
  }
})();
