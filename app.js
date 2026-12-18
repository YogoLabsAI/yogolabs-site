// Yogo Labs (yogolabs.io): nav, code tabs, copy button, scroll reveal, contact form.

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // Nav: hairline once scrolled, and the mobile menu
  const navWrap = document.getElementById("navWrap");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  const onScroll = () => navWrap.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    navWrap.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  };
  navToggle.addEventListener("click", () => setMenu(!navWrap.classList.contains("nav-open")));
  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // Code tabs
  const tabs = document.querySelectorAll(".code-tab");
  const panes = document.querySelectorAll(".code-pane");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t.dataset.tab === target;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panes.forEach((p) => p.classList.toggle("active", p.dataset.pane === target));
    });
  });

  // Copy button
  const copyBtn = document.getElementById("copyCodeBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const activePane = document.querySelector(".code-pane.active code");
      if (!activePane) return;
      try {
        await navigator.clipboard.writeText(activePane.innerText);
        copyBtn.textContent = "Copied";
      } catch {
        copyBtn.textContent = "Error";
      }
      setTimeout(() => (copyBtn.textContent = "Copy"), 1600);
    });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // Contact form (local preview only: not yet wired to a backend)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const interest = (data.get("interest") || "").toString();
      status.textContent = `Thanks${name ? ", " + name : ""}. Local preview received (${interest}). Wire this form to Formspree / Cloudflare Workers on deploy.`;
      form.reset();
    });
  }
});

// Research figures: open the full-resolution image in a lightbox
(() => {
  const lb = document.getElementById("researchLightbox");
  const lbImg = document.getElementById("researchLightboxImg");
  const lbClose = document.getElementById("researchLightboxClose");
  if (!lb || !lbImg || !lbClose) return;
  let opener = null;

  const close = () => {
    if (lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.style.overflow = "";
    if (opener) opener.focus();
    opener = null;
  };

  document.querySelectorAll(".plate-zoom[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      opener = btn;
      const thumb = btn.querySelector("img");
      lbImg.src = btn.dataset.zoom;
      lbImg.alt = thumb ? thumb.alt : "";
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose.focus();
    });
  });

  lb.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    // The close button is the only control, so keep focus on it
    if (e.key === "Tab") {
      e.preventDefault();
      lbClose.focus();
    }
  });
})();
