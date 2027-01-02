"use strict";

const projects = [
  {
    title: "Smart CSV Analyzer & AI Business Insights Bot",
    description:
      "Loads CSV files for a preview, row and column counts, missing values, and summary statistics. Gemini answers questions using summary statistics rather than raw data; users can select models available to their API key, and temporary failures receive bounded retries.",
    image: "assets/mockups/csv-analyzer.svg",
    imageAlt: "Illustrative data summary and business insights interface for the CSV analyzer project",
    technologies: ["Python", "Pandas", "Streamlit", "Google Gemini API"],
  },
  {
    title: "Document Intelligence & NLP Assistant",
    description:
      "Extracts PDF, DOCX, and TXT text, with document previews, Gemini summaries, key points, and source-grounded answers. Handles unreadable or scanned PDFs, empty documents, and API errors.",
    image: "assets/mockups/document-assistant.svg",
    imageAlt: "Illustrative document summary and source-grounded question-and-answer interface",
    technologies: ["Python", "Streamlit", "Gemini API", "PyPDF", "python-docx"],
  },
];

const projectList = document.querySelector("#project-list");
if (projectList) {
  projectList.innerHTML = projects.map((project) => `
    <article class="project-card">
      <img class="project-image" src="${project.image}" alt="${project.imageAlt}" loading="lazy">
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="tag-list" aria-label="Technologies">
          ${project.technologies.map((technology) => `<li>${technology}</li>`).join("")}
        </ul>
      </div>
    </article>
  `).join("");
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-links");
if (menuToggle && navLinks) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const roleText = document.querySelector(".role-text");
const roleLine = document.querySelector(".role-line");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const role = "Business Analyst";
if (roleText) {
  if (reducedMotion.matches) {
    roleText.textContent = role;
  } else {
    roleText.textContent = "";
    if (roleLine) roleLine.classList.add("is-typing");

    let characterIndex = 0;
    const typeNextCharacter = () => {
      if (reducedMotion.matches) {
        roleText.textContent = role;
        if (roleLine) roleLine.classList.remove("is-typing");
        return;
      }

      characterIndex += 1;
      roleText.textContent = role.slice(0, characterIndex);

      if (characterIndex < role.length) {
        window.setTimeout(typeNextCharacter, 95);
      } else if (roleLine) {
        window.setTimeout(() => {
          roleLine.classList.remove("is-typing");
        }, 350);
      }
    };

    window.setTimeout(typeNextCharacter, 350);
  }
}

const customCursor = document.querySelector(".custom-cursor");
const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
if (customCursor && hasFinePointer.matches) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animationFrame = 0;

  const moveCursor = () => {
    if (reducedMotion.matches) {
      currentX = targetX;
      currentY = targetY;
    } else {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
    }
    customCursor.style.left = `${currentX}px`;
    customCursor.style.top = `${currentY}px`;

    if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
      animationFrame = window.requestAnimationFrame(moveCursor);
    } else {
      animationFrame = 0;
    }
  };

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (reducedMotion.matches) {
      currentX = targetX;
      currentY = targetY;
      customCursor.style.left = `${currentX}px`;
      customCursor.style.top = `${currentY}px`;
    } else if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(moveCursor);
    }
    customCursor.classList.add("is-visible");
  });

  document.addEventListener("pointerleave", () => {
    customCursor.classList.remove("is-visible");
  });

  reducedMotion.addEventListener("change", () => {
    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
    currentX = targetX;
    currentY = targetY;
    customCursor.style.left = `${currentX}px`;
    customCursor.style.top = `${currentY}px`;
  });
}
