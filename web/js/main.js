// Nomer WA
const WHATSAPP_NUMBER = "6282295529618";

document.addEventListener("DOMContentLoaded", () => {
  // Hamburger draw menu
  const mobileMenuButton = document.getElementById("mobile-menu-btn");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileMenuButton && mobileMenuDrawer) {
    const toggleMobileMenu = (forceClose = false) => {
      const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
      const nextState = forceClose ? false : !isOpen;

      mobileMenuButton.setAttribute("aria-expanded", String(nextState));
      mobileMenuDrawer.classList.toggle("hidden", !nextState);
      menuIconOpen.classList.toggle("hidden", nextState);
      menuIconClose.classList.toggle("hidden", !nextState);
    };

    mobileMenuButton.addEventListener("click", () => toggleMobileMenu());

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(true));
    });
  }

  // Pre-filled WhatsApp CTA Buttons
  const waButtons = document.querySelectorAll(".wa-cta");

  waButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const rawMessage =
        btn.getAttribute("data-wa-message") ||
        "Halo Dorothea, saya ingin berkonsultasi mengenai OlyLife.";
      const encodedMessage = encodeURIComponent(rawMessage);
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });

  // Single-Open FAQ Accordion
  const faqToggles = document.querySelectorAll(".faq-toggle");

  faqToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const parent = toggle.parentElement;
      const content = parent.querySelector(".faq-content");
      const icon = toggle.querySelector(".faq-icon");
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";

      // Close all other open items first
      faqToggles.forEach((otherToggle) => {
        if (otherToggle !== toggle) {
          otherToggle.setAttribute("aria-expanded", "false");
          otherToggle.parentElement.querySelector(".faq-content").classList.add("hidden");
          otherToggle.querySelector(".faq-icon").classList.remove("rotate-180");
        }
      });

      // Toggle current item
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      content.classList.toggle("hidden", isExpanded);
      icon.classList.toggle("rotate-180", !isExpanded);
    });
  });
});