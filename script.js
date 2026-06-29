const brandImage = document.querySelector(".brand img");

if (brandImage) {
  brandImage.addEventListener("error", () => {
    brandImage.closest(".brand")?.classList.add("logo-missing");
  });
}

const heroGallery = document.querySelector(".hero-gallery");

if (heroGallery) {
  heroGallery.addEventListener("mouseover", (event) => {
    const piece = event.target.closest(".hero-piece");

    if (!piece || piece.classList.contains("is-revealed")) return;

    piece.classList.add("is-revealed");
  });

  heroGallery.addEventListener(
    "touchstart",
    (event) => {
      const piece = event.target.closest(".hero-piece");

      if (!piece || piece.classList.contains("is-revealed")) return;

      piece.classList.add("is-revealed");
    },
    { passive: true }
  );
}

/* PROYECTOS — flip 3D real */
const projectCards = document.querySelectorAll(".project-card");

const setProjectFlipped = (selectedCard) => {
  projectCards.forEach((card) => {
    const isSelected = card === selectedCard;
    const openButton = card.querySelector(".project-card__button");
    const backFace = card.querySelector(".project-card__face--back");

    card.classList.toggle("is-flipped", isSelected);
    openButton?.setAttribute("aria-expanded", isSelected ? "true" : "false");
    backFace?.setAttribute("aria-hidden", isSelected ? "false" : "true");
  });
};

projectCards.forEach((card) => {
  const openButton = card.querySelector(".project-card__button");
  const closeButton = card.querySelector(".project-card__back-button");

  openButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const isAlreadyOpen = card.classList.contains("is-flipped");

    if (isAlreadyOpen) {
      setProjectFlipped(null);
      return;
    }

    setProjectFlipped(card);
  });

  closeButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setProjectFlipped(null);
  });
});

document.addEventListener("click", (event) => {
  const openCard = document.querySelector(".project-card.is-flipped");

  if (!openCard) return;

  const clickedInsideProjectCard = event.target.closest(".project-card");

  if (clickedInsideProjectCard) return;

  setProjectFlipped(null);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setProjectFlipped(null);
  }
});

/* HISTORIA — stack anterior, si existe */
const historyCards = [...document.querySelectorAll(".history-card")];

const updateHistoryStack = (activeIndex) => {
  historyCards.forEach((card, index) => {
    card.classList.toggle("is-open", index === activeIndex);
    card.classList.toggle("is-before", index < activeIndex);
    card.classList.toggle("is-after", index > activeIndex);

    if (index > activeIndex) {
      card.style.setProperty("--after-index", index - activeIndex);
    } else {
      card.style.removeProperty("--after-index");
    }
  });
};

historyCards.forEach((card, index) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest(".history-card__button")) return;
    updateHistoryStack(index);
  });
});

if (historyCards.length) {
  const initialIndex = historyCards.findIndex((card) => card.classList.contains("is-open"));
  updateHistoryStack(initialIndex >= 0 ? initialIndex : 0);
}

/* HISTORIA — acordeón timeline */
const timelinePanels = document.querySelectorAll(".timeline-panel");

const updateTimelinePanels = (activeIndex) => {
  timelinePanels.forEach((panel, index) => {
    const button = panel.querySelector(".timeline-panel__button");

    panel.classList.toggle("is-active", index === activeIndex);
    panel.classList.toggle("is-before", index < activeIndex);
    panel.classList.toggle("is-after", index > activeIndex);

    button?.setAttribute("aria-expanded", index === activeIndex ? "true" : "false");
  });
};

timelinePanels.forEach((panel, index) => {
  const button = panel.querySelector(".timeline-panel__button");

  button?.addEventListener("click", () => {
    updateTimelinePanels(index);
  });
});

if (timelinePanels.length) {
  const initialIndex = [...timelinePanels].findIndex((panel) =>
    panel.classList.contains("is-active")
  );

  updateTimelinePanels(initialIndex >= 0 ? initialIndex : 0);
}

/* CONTACTO */
const contactMethods = document.querySelectorAll(".contact-method");
const contactOptions = document.querySelectorAll(".contact-option");
const contactForm = document.querySelector(".contact-form");
const contactMessage = document.querySelector(".contact-form__message");

contactMethods.forEach((method) => {
  method.addEventListener("click", () => {
    contactMethods.forEach((item) => item.classList.remove("is-selected"));
    method.classList.add("is-selected");
  });
});

contactOptions.forEach((option) => {
  option.addEventListener("click", () => {
    contactOptions.forEach((item) => item.classList.remove("is-selected"));
    option.classList.add("is-selected");
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (contactMessage) {
    contactMessage.textContent = "Gracias, recibimos tu consulta.";
  }
});


const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

const closeMobileNav = () => {
  navbar?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

if (navbar && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileNav();
    }
  });
}