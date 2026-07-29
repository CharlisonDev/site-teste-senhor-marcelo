/* =========================================================
   DR. MARCELO — SITE INSTITUCIONAL
   JavaScript principal
   ========================================================= */

"use strict";

/* ---------- Configuração rápida ---------- */
const SITE_CONFIG = {
  whatsappNumber: "5534999999999",
  whatsappMessage:
    "Olá, encontrei o site do Dr. Marcelo e gostaria de agendar uma consulta.",
};

/* ---------- Utilidades ---------- */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function buildWhatsAppUrl() {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = buildWhatsAppUrl();
});

/* ---------- Cabeçalho e botão voltar ao topo ---------- */
const header = document.getElementById("header");
const backToTop = document.getElementById("backToTop");

function updateHeaderOnScroll() {
  const isScrolled = window.scrollY > 24;
  header.classList.toggle("scrolled", isScrolled);
  backToTop.classList.toggle("visible", window.scrollY > 550);
}

updateHeaderOnScroll();
window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});

/* ---------- Menu mobile ---------- */
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function setMobileMenu(open) {
  menuToggle.classList.toggle("active", open);
  mobileMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  mobileMenu.setAttribute("aria-hidden", String(!open));
}

menuToggle.addEventListener("click", () => {
  const shouldOpen = !mobileMenu.classList.contains("open");
  setMobileMenu(shouldOpen);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    setMobileMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    mobileMenu.classList.contains("open") &&
    !mobileMenu.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    setMobileMenu(false);
  }
});

/* ---------- Rolagem suave para âncoras ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");

    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  });
});

/* ---------- Item ativo do menu ---------- */
const navLinks = [
  ...document.querySelectorAll(".desktop-nav a"),
  ...document.querySelectorAll(".mobile-menu > a:not(.btn)"),
];

const sectionIds = [
  "inicio",
  "sobre",
  "tratamentos",
  "sintomas",
  "depoimentos",
  "duvidas",
  "contato",
];

const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const activeSectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);

      if (!visibleEntries.length) return;

      const mostVisible = visibleEntries.sort(
        (a, b) => b.intersectionRatio - a.intersectionRatio
      )[0];

      const activeId = mostVisible.target.id;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${activeId}`
        );
      });
    },
    {
      rootMargin: "-24% 0px -58% 0px",
      threshold: [0.08, 0.2, 0.4, 0.6],
    }
  );

  sections.forEach((section) => activeSectionObserver.observe(section));
}

/* ---------- Reveal ao entrar na tela ---------- */
const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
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
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px",
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

/* ---------- FAQ accordion ---------- */
const faqQuestions = document.querySelectorAll(".faq-question");

function closeFaq(question) {
  const answerId = question.getAttribute("aria-controls");
  const answer = document.getElementById(answerId);
  const icon = question.querySelector("i");

  question.setAttribute("aria-expanded", "false");
  answer.classList.remove("open");

  if (icon) {
    icon.classList.remove("fa-minus");
    icon.classList.add("fa-plus");
  }
}

function openFaq(question) {
  const answerId = question.getAttribute("aria-controls");
  const answer = document.getElementById(answerId);
  const icon = question.querySelector("i");

  faqQuestions.forEach((otherQuestion) => {
    if (otherQuestion !== question) closeFaq(otherQuestion);
  });

  question.setAttribute("aria-expanded", "true");
  answer.classList.add("open");

  if (icon) {
    icon.classList.remove("fa-plus");
    icon.classList.add("fa-minus");
  }
}

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeFaq(question);
    } else {
      openFaq(question);
    }
  });
});

/* ---------- Carrossel de depoimentos ---------- */
const carousel = document.getElementById("testimonialCarousel");
const testimonialTrack = document.getElementById("testimonialTrack");
const testimonialSlides = testimonialTrack
  ? [...testimonialTrack.children]
  : [];
const testimonialPrev = document.getElementById("testimonialPrev");
const testimonialNext = document.getElementById("testimonialNext");
const testimonialDots = document.getElementById("testimonialDots");

let currentSlide = 0;
let autoplayTimer = null;
let pointerStartX = 0;
let pointerCurrentX = 0;
let isDragging = false;

function createDots() {
  testimonialSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Ir para depoimento ${index + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(index);
      restartAutoplay();
    });
    testimonialDots.appendChild(dot);
  });
}

function updateCarousel() {
  if (!testimonialTrack || !testimonialSlides.length) return;

  testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  [...testimonialDots.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
    dot.setAttribute(
      "aria-current",
      index === currentSlide ? "true" : "false"
    );
  });
}

function goToSlide(index) {
  const total = testimonialSlides.length;
  currentSlide = (index + total) % total;
  updateCarousel();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function stopAutoplay() {
  if (autoplayTimer) {
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}

function startAutoplay() {
  if (prefersReducedMotion || testimonialSlides.length < 2) return;

  stopAutoplay();
  autoplayTimer = window.setInterval(nextSlide, 6500);
}

function restartAutoplay() {
  stopAutoplay();
  startAutoplay();
}

if (testimonialSlides.length) {
  createDots();
  updateCarousel();
  startAutoplay();

  testimonialPrev.addEventListener("click", () => {
    prevSlide();
    restartAutoplay();
  });

  testimonialNext.addEventListener("click", () => {
    nextSlide();
    restartAutoplay();
  });

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
      restartAutoplay();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
      restartAutoplay();
    }
  });

  testimonialTrack.addEventListener("pointerdown", (event) => {
    isDragging = true;
    pointerStartX = event.clientX;
    pointerCurrentX = event.clientX;
    testimonialTrack.setPointerCapture?.(event.pointerId);
    stopAutoplay();
  });

  testimonialTrack.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    pointerCurrentX = event.clientX;
  });

  testimonialTrack.addEventListener("pointerup", (event) => {
    if (!isDragging) return;

    isDragging = false;
    const distance = pointerCurrentX - pointerStartX;

    if (Math.abs(distance) > 45) {
      distance < 0 ? nextSlide() : prevSlide();
    }

    testimonialTrack.releasePointerCapture?.(event.pointerId);
    restartAutoplay();
  });

  testimonialTrack.addEventListener("pointercancel", () => {
    isDragging = false;
    restartAutoplay();
  });
}

/* ---------- Formulário de demonstração ---------- */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const validators = {
  name: (value) =>
    value.trim().length >= 3 ? "" : "Digite seu nome completo.",
  phone: (value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 ? "" : "Digite um telefone válido.";
  },
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? ""
      : "Digite um e-mail válido.",
  reason: (value) => (value ? "" : "Selecione o motivo da consulta."),
  privacy: (checked) =>
    checked ? "" : "É necessário aceitar a política de privacidade.",
};

function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}Error`);

  if (!field || !error) return;

  error.textContent = message;

  if (field.type !== "checkbox") {
    field.classList.toggle("invalid", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));

    if (message) {
      field.setAttribute("aria-describedby", `${fieldId}Error`);
    } else {
      field.removeAttribute("aria-describedby");
    }
  }
}

function validateForm() {
  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const email = document.getElementById("email");
  const reason = document.getElementById("reason");
  const privacy = document.getElementById("privacy");

  const errors = {
    name: validators.name(name.value),
    phone: validators.phone(phone.value),
    email: validators.email(email.value),
    reason: validators.reason(reason.value),
    privacy: validators.privacy(privacy.checked),
  };

  Object.entries(errors).forEach(([field, message]) => {
    setFieldError(field, message);
  });

  const firstError = Object.entries(errors).find(([, message]) => message);

  if (firstError) {
    document.getElementById(firstError[0]).focus();
    return false;
  }

  return true;
}

["name", "phone", "email", "reason"].forEach((fieldId) => {
  const field = document.getElementById(fieldId);

  field.addEventListener("input", () => {
    if (!field.classList.contains("invalid")) return;

    const message = validators[fieldId](field.value);
    setFieldError(fieldId, message);
  });
});

document.getElementById("privacy").addEventListener("change", (event) => {
  setFieldError("privacy", validators.privacy(event.target.checked));
});

document.getElementById("phone").addEventListener("input", (event) => {
  let digits = event.target.value.replace(/\D/g, "").slice(0, 11);

  if (digits.length > 10) {
    digits = digits.replace(
      /^(\d{2})(\d{5})(\d{0,4}).*/,
      "($1) $2-$3"
    );
  } else if (digits.length > 6) {
    digits = digits.replace(
      /^(\d{2})(\d{4})(\d{0,4}).*/,
      "($1) $2-$3"
    );
  } else if (digits.length > 2) {
    digits = digits.replace(/^(\d{2})(\d*)/, "($1) $2");
  } else if (digits.length) {
    digits = digits.replace(/^(\d*)/, "($1");
  }

  event.target.value = digits;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.className = "form-status";
  formStatus.textContent = "";

  if (!validateForm()) return;

  formStatus.textContent =
    "Formulário validado com sucesso. Esta é uma versão demonstrativa e nenhum dado foi enviado.";
  formStatus.classList.add("success");

  contactForm.reset();

  ["name", "phone", "email", "reason", "privacy"].forEach((fieldId) => {
    setFieldError(fieldId, "");
  });
});

/* ---------- Ajustes em redimensionamento ---------- */
window.addEventListener("resize", () => {
  if (window.innerWidth > 980 && mobileMenu.classList.contains("open")) {
    setMobileMenu(false);
  }
});
