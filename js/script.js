document.addEventListener("DOMContentLoaded", () => {
  updateYearLabels();
  initMobileMenu();
  initSkillsCarousel();
  initProjectsPage();
  initContactForm();
});

function updateYearLabels() {
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll("[data-jaar]").forEach((el) => {
    el.textContent = currentYear;
  });
}

function initMobileMenu() {
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("mobile-nav");
  if (!btn || !nav) return;

  const setOpen = (isOpen) => {
    btn.setAttribute("aria-expanded", String(isOpen));
    nav.hidden = !isOpen;
    btn.textContent = isOpen ? "Sluit" : "Menu";
  };

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      btn.focus();
    }
  });
}

function initSkillsCarousel() {
  const track = document.getElementById("skills-track");
  const prevBtn = document.getElementById("skills-prev");
  const nextBtn = document.getElementById("skills-next");
  const counter = document.getElementById("skills-counter");
  if (!track || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.querySelectorAll(".skill-slide"));
  if (slides.length === 0) return;

  let currentIndex = 0;

  const getVisibleCount = () => (window.innerWidth >= 768 ? 3 : 1);

  const update = () => {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, slides.length - visibleCount);
    currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);

    const stepPercent = 100 / visibleCount;
    track.style.transform = `translateX(-${currentIndex * stepPercent}%)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;

    if (counter) {
      const total = String(slides.length).padStart(2, "0");
      const start = String(currentIndex + 1).padStart(2, "0");
      const end = String(Math.min(currentIndex + visibleCount, slides.length)).padStart(2, "0");
      counter.textContent = visibleCount > 1 ? `${start}—${end} / ${total}` : `${start} / ${total}`;
    }
  };

  prevBtn.addEventListener("click", () => {
    currentIndex -= 1;
    update();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex += 1;
    update();
  });

  window.addEventListener("resize", update);
  update();
}

async function initProjectsPage() {
  const grid = document.getElementById("projecten-grid");
  if (!grid) return;

  const counter = document.getElementById("projecten-teller");
  const filterButtons = document.querySelectorAll(".swiss-tab[data-filter]");
  let projects = [];
  let activeFilter = "alle";

  const render = () => {
    const visible = projects.filter((project) => {
      if (activeFilter === "beschikbaar") return Boolean(project.beschikbaar);
      if (activeFilter === "binnenkort") return !project.beschikbaar;
      return true;
    });

    grid.replaceChildren(...visible.map(createProjectCard));

    if (counter) {
      const label = visible.length === 1 ? "01 project" : `${String(visible.length).padStart(2, "0")} projecten`;
      counter.textContent = label;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "alle";
      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });
      render();
    });
  });

  try {
    const response = await fetch("json/projecten.json");
    if (!response.ok) throw new Error("Kan projecten.json niet laden");
    projects = await response.json();
    render();
  } catch (err) {
    const fallback = document.createElement("div");
    fallback.className = "project-card";

    const desc = document.createElement("p");
    desc.className = "cell-body";
    desc.textContent =
      "De projecten konden niet worden geladen. Open de website via VS Code Live Server of Netlify.";

    fallback.appendChild(desc);
    grid.replaceChildren(fallback);
    console.error(err);
  }
}

function createProjectCard(project) {
  const isAvailable = Boolean(project.beschikbaar);
  const card = document.createElement(isAvailable ? "a" : "article");
  card.className = "project-card";
  if (isAvailable) {
    card.href = project.url || "#";
  }

  const thumb = document.createElement("div");
  thumb.className = "project-thumb";
  if (project.afbeelding === "images/debian-server.jpg") {
    thumb.classList.add("project-thumb--contain");
  }

  const img = document.createElement("img");
  img.src = project.afbeelding;
  img.alt = project.alt || project.titel;
  img.width = 640;
  img.height = 400;
  img.loading = "lazy";
  img.addEventListener(
    "error",
    () => {
      img.src = "images/placeholder.png";
    },
    { once: true }
  );

  thumb.appendChild(img);

  const metaBar = document.createElement("div");
  metaBar.className = "project-meta-bar";

  const info = document.createElement("div");
  const title = document.createElement("h2");
  title.className = "project-title";

  const numSpan = document.createElement("span");
  numSpan.className = "mono-index";
  numSpan.style.marginRight = "8px";
  numSpan.textContent = `${project.nummer || ""} //`;

  title.append(numSpan, document.createTextNode(project.titel || ""));

  const tags = document.createElement("p");
  tags.className = "project-tags";
  tags.textContent = project.tags || "";

  info.append(title, tags);

  if (isAvailable) {
    const arrow = document.createElement("span");
    arrow.className = "project-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    metaBar.append(info, arrow);
  } else {
    const badge = document.createElement("span");
    badge.className = "status-pill";
    badge.textContent = "Binnenkort";
    metaBar.append(info, badge);
  }

  card.append(thumb, metaBar);
  return card;
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = [
    {
      input: document.getElementById("naam"),
      error: document.getElementById("naam-error"),
      validate: (value) => (value.trim().length > 0 ? "" : "Vul je naam in."),
    },
    {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return "Vul je e-mailadres in.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
          ? ""
          : "Vul een geldig e-mailadres in, zoals naam@bedrijf.be.";
      },
    },
    {
      input: document.getElementById("bericht"),
      error: document.getElementById("bericht-error"),
      validate: (value) =>
        value.trim().length >= 5
          ? ""
          : "Schrijf een kort bericht van minstens 5 tekens.",
    },
  ];

  const validateField = ({ input, error, validate }) => {
    if (!input || !error) return true;
    const message = validate(input.value);
    error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  fields.forEach((field) => {
    if (!field.input) return;
    field.input.addEventListener("blur", () => {
      if (field.input.dataset.touched === "true" || field.input.value.trim() !== "") {
        field.input.dataset.touched = "true";
        validateField(field);
      }
    });
    field.input.addEventListener("input", () => {
      if (field.input.dataset.touched === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    let firstInvalid = null;
    fields.forEach((field) => {
      if (field.input) field.input.dataset.touched = "true";
      const isValid = validateField(field);
      if (!isValid && !firstInvalid) {
        firstInvalid = field.input;
      }
    });

    if (firstInvalid) {
      event.preventDefault();
      firstInvalid.focus();
    }
  });
}
