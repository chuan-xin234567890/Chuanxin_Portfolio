(() => {
  "use strict";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  const data = PORTFOLIO;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const esc = value =>
    String(value ?? "").replace(
      /[&<>"']/g,
      character =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[character]
    );

  function url(value) {
    if (!value || /[\\\u0000-\u001f]/.test(value)) return "";

    try {
      const parsed = new URL(value, location.href);
      const explicitScheme = /^[a-z][a-z\d+.-]*:/i.test(value);

      if (
        explicitScheme &&
        !["http:", "https:"].includes(parsed.protocol)
      ) {
        return "";
      }

      return esc(value);
    } catch {
      return "";
    }
  }

  const tags = items => `
    <div class="tags">
      ${items
        .map(item => `<span class="tag">${esc(item)}</span>`)
        .join("")}
    </div>
  `;

  const links = items =>
    items
      .map(
        link => `
          <a
            class="button secondary"
            href="${url(link.url)}"
            target="_blank"
            rel="noopener noreferrer">
            ${esc(link.label)} ↗
          </a>
        `
      )
      .join("");

  function media(
    item,
    fallback = "Image",
    pending = "Image to be added"
  ) {
    const src = url(item.src);
    const caption = esc(item.caption || item.alt || fallback);

    const kind = ["document", "poster"].includes(item.kind)
      ? item.kind
      : "";

    if (src && /\.pdf(?:[?#]|$)/i.test(item.src)) {
      return `
        <div class="media-frame document pdf-preview">
          <iframe
            src="${src.split("#")[0]}#page=1&toolbar=0&navpanes=0&view=Fit"
            title="${caption} preview"
            loading="lazy"
            tabindex="-1"
            aria-hidden="true">
          </iframe>

          <button
            class="pdf-preview-button"
            data-pdf="${src}"
            data-caption="${caption}"
            aria-label="Expand ${caption}">
            <span>Expand PDF ↗</span>
          </button>
        </div>
      `;
    }

    if (src) {
      return `
        <div class="media-frame ${kind}">
          <button
            class="image-open"
            data-image="${src}"
            data-caption="${caption}"
            aria-label="Enlarge ${esc(item.alt || fallback)}">
            <img
              src="${src}"
              alt="${esc(item.alt || fallback)}"
              loading="lazy">
          </button>
        </div>
      `;
    }

    return `
      <div class="media-frame ${kind}">
        <div class="media-placeholder">
          <span>${esc(fallback)}</span>
          <small>${esc(pending)}</small>
        </div>
      </div>
    `;
  }

  function figure(item) {
    return `
      <figure class="media-figure">
        ${media(item, item.alt || "Photo")}
        ${
          item.caption
            ? `<figcaption>${esc(item.caption)}</figcaption>`
            : ""
        }
      </figure>
    `;
  }

  function photoCarousel(items, label) {
    return `
      <div class="photo-carousel" data-photo-carousel>
        <div class="carousel-bar">
          <span class="carousel-label">${esc(label)}</span>

          <div class="carousel-controls">
            <button
              class="arrow-button"
              data-prev
              aria-label="Previous ${esc(label)}">
              ←
            </button>

            <span
              class="counter"
              data-photo-counter
              aria-live="polite">
            </span>

            <button
              class="arrow-button"
              data-next
              aria-label="Next ${esc(label)}">
              →
            </button>
          </div>
        </div>

        <div
          class="photo-track"
          tabindex="0"
          aria-label="${esc(label)}; use arrow keys or scroll">
          ${items.map(figure).join("")}
        </div>
      </div>
    `;
  }

  // Introduction
  const intro = data.introduction;

  $("#intro-label").textContent = intro.label;
  $("#intro-title").textContent = intro.name;
  $("#intro-subtitle").textContent = intro.subtitle;

  $("#intro-description").innerHTML = intro.paragraphs
    .map(paragraph => `<p>${esc(paragraph)}</p>`)
    .join("");

  $("#portrait").innerHTML = media(
    {
      src: intro.image,
      alt: intro.imageAlt
    },
    "Your photo",
    "Portrait to be added"
  );

  // Projects
  $("#project-grid").innerHTML = data.projects
    .filter(project => project.visible !== false)
    .map(
      project => `
        <article class="project-card reveal">
          <div class="project-cover">
            ${media(
              {
                src: project.image,
                alt: project.imageAlt
              },
              project.imageLabel || project.title,
              "Project image to be added"
            )}
          </div>

          <div class="project-copy">
            <p class="overline">${esc(project.category)}</p>
            <h3>${esc(project.title)}</h3>
            <p>${esc(project.description)}</p>

            ${tags(project.tools)}

            <button
              class="text-link"
              data-project="${esc(project.id)}"
              aria-haspopup="dialog">
              View project
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      `
    )
    .join("");

  // Skills
  $("#skill-tabs").innerHTML = data.skills
    .map(
      (skill, index) => `
        <button
          class="skill-tab"
          id="skill-tab-${index}"
          role="tab"
          aria-selected="${index === 0}"
          aria-controls="skill-panel"
          tabindex="${index === 0 ? 0 : -1}"
          data-skill="${index}">
          ${esc(skill.name)}
          <span aria-hidden="true">↗</span>
        </button>
      `
    )
    .join("");

  function selectSkill(index, focus = false) {
    const skill = data.skills[index];

    $$(".skill-tab").forEach((tab, tabIndex) => {
      tab.setAttribute(
        "aria-selected",
        String(tabIndex === index)
      );

      tab.tabIndex = tabIndex === index ? 0 : -1;
    });

    const panel = $("#skill-panel");

    panel.setAttribute(
      "aria-labelledby",
      `skill-tab-${index}`
    );

    panel.innerHTML = `
      <h3>${esc(skill.name)}</h3>
      <p>${esc(skill.description)}</p>

      ${tags(skill.tools)}

      <h4>How I use these skills</h4>

      <ul>
        ${skill.applications
          .map(application => `<li>${esc(application)}</li>`)
          .join("")}
      </ul>
    `;

    if (focus) {
      const tab = $(`#skill-tab-${index}`);

      tab.focus({ preventScroll: true });

      tab.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "instant"
      });
    }
  }

  selectSkill(0);

  $("#skill-tabs").addEventListener("click", event => {
    const tab = event.target.closest("[data-skill]");

    if (tab) {
      selectSkill(Number(tab.dataset.skill));
    }
  });

  $("#skill-tabs").addEventListener("keydown", event => {
    const tab = event.target.closest("[data-skill]");
    if (!tab) return;

    let index = Number(tab.dataset.skill);

    if (["ArrowRight", "ArrowDown"].includes(event.key)) {
      index = (index + 1) % data.skills.length;
    } else if (
      ["ArrowLeft", "ArrowUp"].includes(event.key)
    ) {
      index =
        (index - 1 + data.skills.length) %
        data.skills.length;
    } else if (event.key === "Home") {
      index = 0;
    } else if (event.key === "End") {
      index = data.skills.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectSkill(index, true);
  });

  // Competitions
  let competitionIndex = 0;

  $("#competition-buttons").innerHTML = data.competitions
    .map(
      (competition, index) => `
        <button
          data-competition="${index}"
          aria-pressed="${index === 0}">
          ${esc(competition.shortLabel)}
        </button>
      `
    )
    .join("");

  $("#competition-stage").innerHTML = data.competitions
    .map(
      (competition, index) => `
        <article
          class="event-panel"
          data-event="${index}"
          aria-roledescription="slide"
          aria-label="${index + 1} of ${data.competitions.length}: ${esc(competition.title)}"
          ${index ? "hidden" : ""}>

          <div class="event-copy">
            <span class="overline">
              ${esc(competition.year)}
            </span>

            <h3>${esc(competition.title)}</h3>

            ${
              competition.subtitle
                ? `
                  <p class="competition-subtitle">
                    ${esc(competition.subtitle)}
                  </p>
                `
                : ""
            }

            ${
              competition.award
                ? `
                  <span class="award">
                    ${esc(competition.award)}
                  </span>
                `
                : ""
            }

            <p>${esc(competition.description)}</p>

            ${
              competition.points?.length
                ? `
                  <ul>
                    ${competition.points
                      .map(point => `<li>${esc(point)}</li>`)
                      .join("")}
                  </ul>
                `
                : ""
            }

            ${
              competition.contribution
                ? `
                  <p>
                    <strong>My contribution:</strong>
                    ${esc(competition.contribution)}
                  </p>
                `
                : ""
            }

            ${
              competition.links?.length
                ? `
                  <div class="dialog-links">
                    ${links(competition.links)}
                  </div>
                `
                : ""
            }
          </div>

          <div class="event-gallery ${
            competition.gallery.length === 3
              ? "three"
              : competition.gallery.length === 1
                ? "one"
                : "two"
          }">
            ${competition.gallery.map(figure).join("")}
          </div>
        </article>
      `
    )
    .join("");

  function selectCompetition(index, animate = true) {
    if (!data.competitions.length) return;

    competitionIndex =
      (index + data.competitions.length) %
      data.competitions.length;

    $$("[data-event]").forEach((panel, panelIndex) => {
      panel.hidden = panelIndex !== competitionIndex;
      panel.classList.remove("event-enter");

      if (
        panelIndex === competitionIndex &&
        animate &&
        !reduceMotion.matches
      ) {
        void panel.offsetWidth;
        panel.classList.add("event-enter");
      }
    });

    $$("[data-competition]").forEach((button, buttonIndex) => {
      button.setAttribute(
        "aria-pressed",
        String(buttonIndex === competitionIndex)
      );
    });

    $("#competition-counter").textContent =
      `${String(competitionIndex + 1).padStart(2, "0")} / ` +
      `${String(data.competitions.length).padStart(2, "0")}`;
  }

  selectCompetition(0, false);

  $("#competition-buttons").addEventListener("click", event => {
    const button = event.target.closest("[data-competition]");

    if (button) {
      selectCompetition(Number(button.dataset.competition));
    }
  });

  $("#competition-prev").addEventListener("click", () => {
    selectCompetition(competitionIndex - 1);
  });

  $("#competition-next").addEventListener("click", () => {
    selectCompetition(competitionIndex + 1);
  });

  $("#competition-stage").addEventListener("keydown", event => {
    if (
      event.target.id !== "competition-stage" ||
      !["ArrowLeft", "ArrowRight"].includes(event.key)
    ) {
      return;
    }

    event.preventDefault();

    selectCompetition(
      competitionIndex +
        (event.key === "ArrowRight" ? 1 : -1)
    );
  });

  // Industry experience
  const experience = data.experience;

  $("#experience-content").innerHTML = `
    <div class="experience-text">
      <h3>${esc(experience.role)}</h3>

      <p class="organisation">
        ${esc(experience.organisation)}
      </p>

      ${
        experience.dates
          ? `<p class="dates">${esc(experience.dates)}</p>`
          : ""
      }

      <div class="experience-copy">
        <p>${esc(experience.description)}</p>

        <ul>
          ${experience.responsibilities
            .map(item => `<li>${esc(item)}</li>`)
            .join("")}
        </ul>

        ${tags(experience.tools)}
      </div>
    </div>

    <div class="experience-gallery">
      ${photoCarousel(
        experience.gallery || [],
        "Internship photos"
      )}
    </div>
  `;

  // Beyond academics
  const activityHeader = activity => `
    <div class="activity-header">
      <div>
        <p class="overline">${esc(activity.subtitle)}</p>
        <h3>${esc(activity.title)}</h3>
      </div>

      <p>${esc(activity.description)}</p>
    </div>
  `;

  const tpa = data.tpa;

  $("#tpa-content").innerHTML = `
    ${activityHeader(tpa)}

    <div class="role-grid">
      ${tpa.roles
        .map(
          (role, index) => `
            <div class="role-card">
              <span class="role-number">
                ${String(index + 1).padStart(2, "0")}
                ${role.dates ? " · " + esc(role.dates) : ""}
              </span>

              <h4>${esc(role.title)}</h4>
              <p>${esc(role.description)}</p>

              ${
                role.letterImage
                  ? `
                    <button
                      class="text-link"
                      data-image="${url(role.letterImage)}"
                      data-caption="${esc(
                        role.title + " · Letter of appointment"
                      )}">
                      View appointment letter ↗
                    </button>
                  `
                  : ""
              }

              ${
                role.letterFile
                  ? `
                    <a
                      class="text-link"
                      href="${url(role.letterFile)}"
                      target="_blank"
                      rel="noopener noreferrer">
                      Open letter ↗
                    </a>
                  `
                  : ""
              }

              ${
                !role.letterImage && !role.letterFile
                  ? `
                    <span class="letter-status">
                      ${esc(role.status)}
                    </span>
                  `
                  : ""
              }
            </div>
          `
        )
        .join("")}
    </div>

    ${photoCarousel(tpa.gallery, "TPA photos")}
  `;

  const lead = data.lead;

  $("#lead-content").innerHTML = `
    ${activityHeader(lead)}

    <div class="module-list">
      ${lead.modules
        .map(
          module => `
            <details>
              <summary>
                <span>
                  <strong>${esc(module.title)}</strong>
                  <small>${esc(module.subtitle)}</small>
                </span>
              </summary>

              <div class="module-content">
                <p>${esc(module.description)}</p>

                ${
                  module.reflection
                    ? `<p>${esc(module.reflection)}</p>`
                    : ""
                }
              </div>
            </details>
          `
        )
        .join("")}
    </div>
  `;

  $("#club-content").innerHTML = `
    ${activityHeader(data.club)}
    ${photoCarousel(data.club.gallery, "Club & event photos")}
  `;

  // Certificates
  $("#certificate-grid").innerHTML = data.certificates
    .map(
      (certificate, index) => `
        <article
          class="certificate-card"
          ${index >= 3 ? "hidden" : ""}>

          ${media(
            {
              src: certificate.image,
              alt:
                certificate.title +
                " · " +
                certificate.subtitle,
              kind: "document"
            },
            "Certificate",
            "Original to be added"
          )}

          <h3>${esc(certificate.title)}</h3>
          <p>${esc(certificate.subtitle)}</p>

          ${
            certificate.file
              ? `
                <a
                  class="text-link"
                  href="${url(certificate.file)}"
                  target="_blank"
                  rel="noopener noreferrer">
                  Open document ↗
                </a>
              `
              : ""
          }
        </article>
      `
    )
    .join("");

  const certToggle = $("#certificate-toggle");

  certToggle.hidden = data.certificates.length <= 3;

  certToggle.addEventListener("click", () => {
    const expanded =
      certToggle.getAttribute("aria-expanded") !== "true";

    certToggle.setAttribute(
      "aria-expanded",
      String(expanded)
    );

    $$(".certificate-card").forEach((card, index) => {
      if (index >= 3) {
        card.hidden = !expanded;
      }
    });

    certToggle.innerHTML = expanded
      ? 'Show fewer certificates <span aria-hidden="true">−</span>'
      : 'Show all certificates <span aria-hidden="true">＋</span>';
  });

  // Photo carousel controls
  $$("[data-photo-carousel]").forEach(carousel => {
    const track = $(".photo-track", carousel);
    const prev = $("[data-prev]", carousel);
    const next = $("[data-next]", carousel);

    const update = () => {
      const bounds = track.getBoundingClientRect();

      const visible = [...track.children]
        .map((card, index) => ({
          index,
          rect: card.getBoundingClientRect()
        }))
        .filter(
          card =>
            card.rect.right > bounds.left + 10 &&
            card.rect.left < bounds.right - 10
        );

      $("[data-photo-counter]", carousel).textContent =
        visible.length
          ? `${visible[0].index + 1}–${
              visible.at(-1).index + 1
            } / ${track.children.length}`
          : "";

      prev.disabled = track.scrollLeft <= 2;

      next.disabled =
        track.scrollLeft + track.clientWidth >=
        track.scrollWidth - 3;
    };

    const move = direction => {
      const first = track.firstElementChild;
      if (!first) return;

      const step =
        first.getBoundingClientRect().width +
        parseFloat(getComputedStyle(track).gap);

      track.scrollBy({
        left: step * direction,
        behavior: reduceMotion.matches ? "instant" : "smooth"
      });
    };

    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));

    track.addEventListener("scroll", update, {
      passive: true
    });

    track.addEventListener("keydown", event => {
      if (
        event.target === track &&
        ["ArrowLeft", "ArrowRight"].includes(event.key)
      ) {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    });

    if ("ResizeObserver" in window) {
      new ResizeObserver(update).observe(track);
    }

    window.addEventListener("resize", update, {
      passive: true
    });

    update();
  });

  // Dialogs
  const projectDialog = $("#project-dialog");
  const imageDialog = $("#image-dialog");
  const openers = new WeakMap();

  function openDialog(dialog, trigger) {
    openers.set(dialog, trigger);
    dialog.showModal();
    document.body.classList.add("modal-open");
  }

  $$("dialog").forEach(dialog => {
    $("[data-close]", dialog).addEventListener("click", () => {
      dialog.close();
    });

    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;

      const bounds = dialog.getBoundingClientRect();

      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      document.body.classList.toggle(
        "modal-open",
        $$("dialog").some(item => item.open)
      );

      if (
        document.fullscreenElement === imageDialog &&
        dialog === imageDialog
      ) {
        document.exitFullscreen().catch(() => {});
      }

      openers.get(dialog)?.focus({
        preventScroll: true
      });
    });
  });

  // Project and image viewer
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-project]");

    if (trigger) {
      const project = data.projects.find(
        item => item.id === trigger.dataset.project
      );

      if (!project) return;

      $("#project-dialog-content").innerHTML = `
        <p class="overline">${esc(project.category)}</p>

        <h2 id="project-dialog-title">
          ${esc(project.title)}
        </h2>

        ${tags(project.tools)}

        <p>${esc(project.overview)}</p>

        ${
          project.work?.length
            ? `
              <h3>What I worked on</h3>
              <ul>
                ${project.work
                  .map(item => `<li>${esc(item)}</li>`)
                  .join("")}
              </ul>
            `
            : ""
        }

        ${
          project.contribution
            ? `
              <h3>My contribution</h3>
              <p>${esc(project.contribution)}</p>
            `
            : ""
        }

        ${
          project.reflection
            ? `
              <h3>What I learned</h3>
              <p>${esc(project.reflection)}</p>
            `
            : ""
        }

        ${
          project.gallery?.length
            ? `
              <div class="detail-gallery">
                ${project.gallery.map(figure).join("")}
              </div>
            `
            : ""
        }

        ${
          project.note
            ? `<p class="project-note">${esc(project.note)}</p>`
            : ""
        }

        ${
          project.links?.length
            ? `
              <div class="dialog-links">
                ${links(project.links)}
              </div>
            `
            : ""
        }
      `;

      openDialog(projectDialog, trigger);
    }

    const imageTrigger = event.target.closest("[data-image]");

    if (imageTrigger?.dataset.image) {
      const image = $("#viewer-image");

      image.src = imageTrigger.dataset.image;
      image.alt = imageTrigger.dataset.caption;

      $("#image-caption").textContent =
        imageTrigger.dataset.caption;

      $("#viewer-status").textContent =
        "Use Escape or Close to return.";

      openDialog(imageDialog, imageTrigger);
    }
  });

  // Full-screen control
  const fullscreen = $("#viewer-fullscreen");

  fullscreen.hidden = !document.fullscreenEnabled;

  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === imageDialog) {
        await document.exitFullscreen();
      } else {
        await imageDialog.requestFullscreen();
      }
    } catch {
      $("#viewer-status").textContent =
        "Browser full screen is unavailable. You can still view the image here.";
    }
  });

  document.addEventListener("fullscreenchange", () => {
    fullscreen.textContent =
      document.fullscreenElement === imageDialog
        ? "Exit full screen ↙"
        : "Full screen ↗";
  });

  // Missing image feedback
  document.addEventListener(
    "error",
    event => {
      const image = event.target;

      if (!(image instanceof HTMLImageElement)) return;

      if (image.id === "viewer-image") {
        $("#viewer-status").textContent =
          "This image could not be loaded.";
        return;
      }

      const button = image.closest(".image-open");

      if (button) {
        const message = document.createElement("div");

        message.className = "asset-error";
        message.textContent =
          "Image unavailable: " + image.alt;

        button.replaceWith(message);
      }
    },
    true
  );

  // Scroll reveals
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06
      }
    );

    $$(".reveal").forEach(element => {
      observer.observe(element);
    });

    document.documentElement.classList.add("animate");
  }

  // Active section navigation
  const navLinks = $$(".section-nav a");

  const sections = navLinks.map(link =>
    document.querySelector(link.getAttribute("href"))
  );

  let pending = false;
  let lastSection = "";

  function updateNavigation() {
    const headerHeight =
      $(".topbar").getBoundingClientRect().height;

    document.documentElement.style.setProperty(
      "--nav-height",
      `${headerHeight}px`
    );

    let active = sections[0];

    sections.forEach(section => {
      if (
        section.getBoundingClientRect().top <=
        headerHeight + 80
      ) {
        active = section;
      }
    });

    if (
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 8
    ) {
      active = sections.at(-1);
    }

    navLinks.forEach(link => {
      if (link.getAttribute("href") === "#" + active.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (active.id !== lastSection) {
      const nav = $(".section-nav");

      const current = navLinks.find(link =>
        link.hasAttribute("aria-current")
      );

      const frame = nav.getBoundingClientRect();
      const item = current.getBoundingClientRect();

      if (item.left < frame.left) {
        nav.scrollBy({
          left: item.left - frame.left - 5,
          behavior: "instant"
        });
      } else if (item.right > frame.right) {
        nav.scrollBy({
          left: item.right - frame.right + 5,
          behavior: "instant"
        });
      }

      lastSection = active.id;
    }

    pending = false;
  }

  const scheduleNavigation = () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateNavigation);
    }
  };

  window.addEventListener("scroll", scheduleNavigation, {
    passive: true
  });

  window.addEventListener("resize", scheduleNavigation, {
    passive: true
  });

  updateNavigation();
})();

/* PDF support */
(() => {
  const viewer = document.querySelector("#image-dialog");
  const image = document.querySelector("#viewer-image");

  if (!viewer || !image) return;

  // Supply the PDF preview and viewer styles.
  const style = document.createElement("style");

  style.textContent = `
    .pdf-preview {
      position: relative;
      overflow: hidden;
      background: #f3f3f3;
    }

    .pdf-preview iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      pointer-events: none;
    }

    .pdf-preview-button {
      position: absolute;
      inset: 0;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 12px;
      border: 0;
      background: transparent;
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      cursor: pointer;
    }

    .pdf-preview-button:hover {
      background: rgba(0, 21, 20, 0.08);
    }

    .pdf-preview-button span {
      padding: 8px 12px;
      border-radius: 7px;
      background: #001514;
      color: white;
      font-size: 0.75rem;
    }

    .event-gallery.three
    .media-figure:last-child
    .media-frame.pdf-preview {
      aspect-ratio: 16 / 10;
    }

    #viewer-pdf {
      display: block;
      width: calc(100% - 32px);
      height: calc(100dvh - 165px);
      margin: 20px auto 0;
      border: 0;
      border-radius: 8px;
      background: white;
    }

    #viewer-pdf[hidden],
    #viewer-image[hidden],
    .pdf-fallback[hidden] {
      display: none !important;
    }

    .pdf-fallback {
      text-align: center;
      margin: 12px;
      font-size: 0.75rem;
    }

    .pdf-fallback a {
      color: white;
      text-decoration: underline;
    }
  `;

  document.head.appendChild(style);

  // Create the large PDF viewer if it is not already in the HTML.
  let frame = document.querySelector("#viewer-pdf");

  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "viewer-pdf";
    frame.title = "PDF document";

    image.insertAdjacentElement("afterend", frame);
  }

  frame.hidden = true;

  // Provide an alternative link if a browser cannot embed the PDF.
  const fallback = document.createElement("p");
  fallback.className = "pdf-fallback";
  fallback.hidden = true;

  const fallbackLink = document.createElement("a");
  fallbackLink.textContent = "Open PDF separately";
  fallbackLink.target = "_blank";
  fallbackLink.rel = "noopener noreferrer";
  fallbackLink.setAttribute("data-pdf-external", "");

  fallback.appendChild(fallbackLink);
  frame.insertAdjacentElement("afterend", fallback);

  const isPdf = value =>
    /\.pdf(?:[?#]|$)/i.test(value || "");

  let pdfOpener = null;

  // Display PDFs from the Certificates section.
  const cards = [
    ...document.querySelectorAll(".certificate-card")
  ];

  PORTFOLIO.certificates.forEach((certificate, index) => {
    const src = isPdf(certificate.file)
      ? certificate.file
      : isPdf(certificate.image)
        ? certificate.image
        : "";

    const card = cards[index];

    if (!src || !card) return;

    const preview = document.createElement("div");
    preview.className = "media-frame document pdf-preview";

    const thumbnail = document.createElement("iframe");

    thumbnail.src =
      src.split("#")[0] +
      "#page=1&toolbar=0&navpanes=0&view=Fit";

    thumbnail.title = certificate.title + " preview";
    thumbnail.loading = "lazy";
    thumbnail.tabIndex = -1;
    thumbnail.setAttribute("aria-hidden", "true");

    const button = document.createElement("button");

    button.type = "button";
    button.className = "pdf-preview-button";
    button.dataset.pdf = src;

    button.dataset.caption =
      certificate.title + " — " + certificate.subtitle;

    button.setAttribute(
      "aria-label",
      "Expand " + certificate.title
    );

    const label = document.createElement("span");
    label.textContent = "Expand PDF ↗";

    button.appendChild(label);
    preview.append(thumbnail, button);

    const oldPreview = card.querySelector(".media-frame");

    if (oldPreview) {
      oldPreview.replaceWith(preview);
    } else {
      card.prepend(preview);
    }
  });

  // Open competition PDFs, certificate PDFs and PDF links.
  document.addEventListener("click", event => {
    const trigger = event.target.closest(
      "[data-pdf], a[href]"
    );

    if (
      !trigger ||
      trigger.hasAttribute("data-pdf-external")
    ) {
      return;
    }

    const src =
      trigger.dataset.pdf ||
      trigger.getAttribute("href");

    if (!isPdf(src)) return;

    event.preventDefault();

    pdfOpener = trigger;
    image.hidden = true;

    frame.src = src;

    frame.title =
      trigger.dataset.caption ||
      trigger.textContent.trim() ||
      "PDF document";

    frame.hidden = false;

    fallbackLink.href = src;
    fallback.hidden = false;

    document.querySelector("#image-caption").textContent =
      frame.title;

    document.querySelector("#viewer-status").textContent =
      "Use Close to return. If the PDF does not display, use Open PDF separately.";

    if (!viewer.open) {
      viewer.showModal();
    }

    document.body.classList.add("modal-open");
  });

  // Restore the normal photo viewer after closing.
  viewer.addEventListener("close", () => {
    frame.removeAttribute("src");
    frame.hidden = true;
    fallback.hidden = true;
    image.hidden = false;

    pdfOpener?.focus({
      preventScroll: true
    });

    pdfOpener = null;
  });
})();

/* Use image thumbnails for competition PDFs when provided. */
(() => {
  PORTFOLIO.competitions.forEach((competition, eventIndex) => {
    const panel = document.querySelector(
      `#competition-stage [data-event="${eventIndex}"]`
    );

    if (!panel) return;

    const figures = panel.querySelectorAll(
      ".event-gallery > .media-figure"
    );

    competition.gallery.forEach((item, imageIndex) => {
      if (!item.preview) return;

      const frame = figures[imageIndex]?.querySelector(
        ".pdf-preview"
      );

      if (!frame) return;

      // Replace the embedded preview with your PNG.
      // The existing Expand PDF button stays in place.
      frame.querySelector("iframe")?.remove();
      frame.querySelector(".pdf-thumbnail")?.remove();

      const thumbnail = document.createElement("img");

      thumbnail.src = item.preview;
      thumbnail.alt =
        item.alt || item.caption || "Certificate preview";

      thumbnail.className = "pdf-thumbnail";
      thumbnail.loading = "lazy";

      frame.prepend(thumbnail);
    });
  });
})();

/* Display additional project results and findings. */
(() => {
  const escapeText = value =>
    String(value ?? "").replace(
      /[&<>"']/g,
      character =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[character]
    );

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-project]");
    if (!button) return;

    const project = PORTFOLIO.projects.find(
      item => item.id === button.dataset.project
    );

    if (
      !project ||
      (
        !project.results?.length &&
        !project.findings?.length &&
        !project.conclusion
      )
    ) {
      return;
    }

    const content = document.querySelector(
      "#project-dialog-content"
    );

    if (
      !content ||
      content.querySelector(".project-results")
    ) {
      return;
    }

    const html = `
      <section class="project-results">

        ${
          project.results?.length
            ? `
              <h3>Final test results</h3>

              <p>
                ${escapeText(project.evaluation || "")}
              </p>

              <div class="metric-row">
                ${project.results
                  .map(result => `
                    <div class="metric-card">
                      <h4>${escapeText(result.label)}</h4>
                      <strong>${escapeText(result.value)}</strong>
                      <p>${escapeText(result.explanation)}</p>
                    </div>
                  `)
                  .join("")}
              </div>
            `
            : ""
        }

        ${
          project.findings?.length
            ? `
              <h3>Key findings</h3>

              <ul>
                ${project.findings
                  .map(finding => `
                    <li>${escapeText(finding)}</li>
                  `)
                  .join("")}
              </ul>
            `
            : ""
        }

        ${
          project.conclusion
            ? `
              <h3>Conclusion</h3>
              <p>${escapeText(project.conclusion)}</p>
            `
            : ""
        }

      </section>
    `;

    const gallery = content.querySelector(".detail-gallery");

    if (gallery) {
      gallery.insertAdjacentHTML("beforebegin", html);
    } else {
      content.insertAdjacentHTML("beforeend", html);
    }
  });
})();

/* Projects carousel */
(() => {
  const root = document.querySelector("#project-grid");
  if (!root) return;

  const projects = PORTFOLIO.projects.filter(
    project => project.visible !== false
  );

  if (!projects.length) {
    root.innerHTML = "";
    return;
  }

  const escapeText = value =>
    String(value ?? "").replace(
      /[&<>"']/g,
      character =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[character]
    );

  const safeUrl = value => {
    if (!value || /[\\\u0000-\u001f]/.test(value)) {
      return "";
    }

    try {
      const parsed = new URL(value, location.href);

      if (
        /^[a-z][a-z\d+.-]*:/i.test(value) &&
        !["http:", "https:"].includes(parsed.protocol)
      ) {
        return "";
      }

      return escapeText(value);
    } catch {
      return "";
    }
  };

  const list = (title, items) =>
    items?.length
      ? `
        <h4>${escapeText(title)}</h4>
        <ul>
          ${items
            .map(item => `<li>${escapeText(item)}</li>`)
            .join("")}
        </ul>
      `
      : "";

  root.className = "project-carousel";
  root.setAttribute("role", "region");
  root.setAttribute("aria-roledescription", "carousel");
  root.setAttribute("aria-label", "Selected projects");

  root.innerHTML = `
    <div class="project-carousel-bar">
      <div class="project-selector" aria-label="Choose a project">
        ${projects
          .map(
            (project, index) => `
              <button
                type="button"
                data-project-slide="${index}"
                aria-pressed="${index === 0}">
                ${escapeText(project.title)}
              </button>
            `
          )
          .join("")}
      </div>

      <div class="project-carousel-controls">
        <button
          type="button"
          class="arrow-button"
          data-project-prev
          aria-label="Previous project">
          ←
        </button>

        <span
          class="project-position"
          aria-live="polite">
        </span>

        <button
          type="button"
          class="arrow-button"
          data-project-next
          aria-label="Next project">
          →
        </button>
      </div>
    </div>

    <div
      class="project-slides"
      tabindex="0"
      aria-label="Project slides; use left and right arrow keys">

      ${projects
        .map((project, index) => {
          const pictures = project.gallery?.length
            ? project.gallery
            : [
                {
                  src: project.image,
                  alt: project.imageAlt,
                  caption: ""
                }
              ];

          return `
            <article
              class="project-slide"
              aria-roledescription="slide"
              aria-label="${index + 1} of ${projects.length}: ${escapeText(project.title)}">

              <div class="project-slide-media">
                ${pictures
                  .map(
                    picture => `
                      <figure class="project-slide-figure">
                        <div class="project-slide-image">
                          ${
                            picture.src
                              ? `
                                <button
                                  type="button"
                                  class="image-open"
                                  data-image="${safeUrl(picture.src)}"
                                  data-caption="${escapeText(
                                    picture.caption ||
                                    picture.alt ||
                                    project.title
                                  )}"
                                  aria-label="Enlarge ${escapeText(
                                    picture.alt || project.title
                                  )}">

                                  <img
                                    src="${safeUrl(picture.src)}"
                                    alt="${escapeText(
                                      picture.alt || project.title
                                    )}"
                                    loading="lazy">
                                </button>
                              `
                              : `
                                <div class="project-slide-placeholder">
                                  Project image to be added
                                </div>
                              `
                          }
                        </div>

                        ${
                          picture.caption
                            ? `
                              <figcaption>
                                ${escapeText(picture.caption)}
                              </figcaption>
                            `
                            : ""
                        }
                      </figure>
                    `
                  )
                  .join("")}
              </div>

              <div class="project-slide-copy">
                <p class="overline">
                  ${escapeText(project.category)}
                </p>

                <h3>${escapeText(project.title)}</h3>

                <div class="project-slide-tools">
                  ${(project.tools || [])
                    .map(
                      tool => `
                        <span class="tag">
                          ${escapeText(tool)}
                        </span>
                      `
                    )
                    .join("")}
                </div>

                <p class="project-overview">
                  ${escapeText(
                    project.overview || project.description
                  )}
                </p>

                ${list(
                  project.workLabel || "Approach",
                  project.work
                )}

                ${
                  project.results?.length
                    ? `
                      <h4>Final test results</h4>

                      ${
                        project.evaluation
                          ? `
                            <p class="project-evaluation">
                              ${escapeText(project.evaluation)}
                            </p>
                          `
                          : ""
                      }

                      <div class="project-slide-metrics">
                        ${project.results
                          .map(
                            result => `
                              <div>
                                <span>
                                  ${escapeText(result.label)}
                                </span>

                                <strong>
                                  ${escapeText(result.value)}
                                </strong>

                                ${
                                  result.explanation
                                    ? `
                                      <p>
                                        ${escapeText(result.explanation)}
                                      </p>
                                    `
                                    : ""
                                }
                              </div>
                            `
                          )
                          .join("")}
                      </div>
                    `
                    : ""
                }

                ${list("Key findings", project.findings)}

                ${
                  project.contribution
                    ? `
                      <h4>My contribution</h4>
                      <p>${escapeText(project.contribution)}</p>
                    `
                    : ""
                }

                ${
                  project.reflection
                    ? `
                      <h4>What I learned</h4>
                      <p>${escapeText(project.reflection)}</p>
                    `
                    : ""
                }

                ${
                  project.conclusion
                    ? `
                      <h4>Conclusion</h4>
                      <p>${escapeText(project.conclusion)}</p>
                    `
                    : ""
                }

                ${
                  project.note
                    ? `
                      <p class="project-slide-note">
                        ${escapeText(project.note)}
                      </p>
                    `
                    : ""
                }

                ${
                  project.links?.length
                    ? `
                      <div class="project-slide-links">
                        ${project.links
                          .map(
                            link => `
                              <a
                                class="button secondary"
                                href="${safeUrl(link.url)}"
                                target="_blank"
                                rel="noopener noreferrer">
                                ${escapeText(link.label)} ↗
                              </a>
                            `
                          )
                          .join("")}
                      </div>
                    `
                    : ""
                }
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;

  const track = root.querySelector(".project-slides");

  const slides = [
    ...root.querySelectorAll(".project-slide")
  ];

  const buttons = [
    ...root.querySelectorAll("[data-project-slide]")
  ];

  const previous = root.querySelector("[data-project-prev]");
  const next = root.querySelector("[data-project-next]");
  const position = root.querySelector(".project-position");

  const reducedMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let active = 0;

  function updateHeight() {
    const scrollbar = Math.max(
      0,
      track.offsetHeight - track.clientHeight
    );

    track.style.height =
      Math.ceil(
        slides[active].getBoundingClientRect().height +
        scrollbar +
        2
      ) + "px";
  }

  function sync() {
    active = Math.max(
      0,
      Math.min(
        slides.length - 1,
        Math.round(
          track.scrollLeft /
          Math.max(1, track.clientWidth)
        )
      )
    );

    slides.forEach((slide, index) => {
      slide.inert = index !== active;

      slide.classList.toggle(
        "is-current",
        index === active
      );
    });

    buttons.forEach((button, index) => {
      button.setAttribute(
        "aria-pressed",
        String(index === active)
      );
    });

    previous.disabled = active === 0;
    next.disabled = active === slides.length - 1;

    position.textContent =
      String(active + 1).padStart(2, "0") +
      " / " +
      String(slides.length).padStart(2, "0");

    updateHeight();
  }

  function goTo(index) {
    index = Math.max(
      0,
      Math.min(slides.length - 1, index)
    );

    track.scrollTo({
      left: index * track.clientWidth,
      behavior: reducedMotion.matches
        ? "instant"
        : "smooth"
    });
  }

  previous.addEventListener("click", () => {
    goTo(active - 1);
  });

  next.addEventListener("click", () => {
    goTo(active + 1);
  });

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      goTo(Number(button.dataset.projectSlide));
    });
  });

  track.addEventListener("scroll", sync, {
    passive: true
  });

  track.addEventListener("load", updateHeight, true);

  track.addEventListener("keydown", event => {
    if (event.target !== track) return;

    if (
      !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
        event.key
      )
    ) {
      return;
    }

    event.preventDefault();

    if (event.key === "Home") {
      goTo(0);
    } else if (event.key === "End") {
      goTo(slides.length - 1);
    } else {
      goTo(
        active +
        (event.key === "ArrowRight" ? 1 : -1)
      );
    }
  });

  window.addEventListener("resize", () => {
    track.scrollTo({
      left: active * track.clientWidth,
      behavior: "instant"
    });

    updateHeight();
  });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateHeight);

    slides.forEach(slide => {
      observer.observe(slide);
    });
  }

  sync();
})();

/* Smooth certificate expansion */
(() => {
  const grid = document.querySelector("#certificate-grid");
  const originalButton = document.querySelector("#certificate-toggle");

  if (
    !grid ||
    !originalButton ||
    grid.closest(".certificate-disclosure")
  ) {
    return;
  }

  const cards = [
    ...grid.querySelectorAll(".certificate-card")
  ];

  const featured = document.createElement("div");
  featured.className = "certificate-featured-grid";

  const extra = document.createElement("div");
  extra.className = "certificate-extra-grid";
  extra.id = "certificate-extra-grid";

  cards.forEach((card, index) => {
    card.hidden = false;

    if (index < 3) {
      featured.appendChild(card);
    } else {
      extra.appendChild(card);
    }
  });

  grid.replaceChildren(featured, extra);
  extra.hidden = true;

  // Remove the previous button's click listener.
  const button = originalButton.cloneNode(true);
  originalButton.replaceWith(button);

  button.hidden = cards.length <= 3;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", extra.id);

  button.innerHTML =
    'Show all certificates <span aria-hidden="true">＋</span>';

  const shell = document.createElement("div");
  shell.className = "certificate-disclosure";

  grid.before(shell);

  const viewport = document.createElement("div");
  viewport.className = "certificate-viewport";

  shell.append(viewport, button);
  viewport.appendChild(grid);

  const reducedMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let expanded = false;
  let busy = false;

  button.addEventListener("click", async () => {
    if (busy) return;

    busy = true;
    button.disabled = true;

    const moving = [
      ...featured.children,
      button
    ];

    const before = moving.map(element =>
      element.getBoundingClientRect()
    );

    const startHeight =
      viewport.getBoundingClientRect().height;

    viewport.style.height = startHeight + "px";

    expanded = !expanded;

    shell.classList.toggle("is-expanded", expanded);

    button.setAttribute(
      "aria-expanded",
      String(expanded)
    );

    button.innerHTML = expanded
      ? 'Show fewer certificates <span aria-hidden="true">−</span>'
      : 'Show all certificates <span aria-hidden="true">＋</span>';

    if (expanded) {
      extra.hidden = false;
    }

    const endHeight = expanded
      ? grid.getBoundingClientRect().height
      : featured.getBoundingClientRect().height;

    if (reducedMotion.matches) {
      extra.hidden = !expanded;
      viewport.style.height = "";
      button.disabled = false;
      busy = false;
      return;
    }

    const options = {
      duration: 480,
      easing: "cubic-bezier(.22, 1, .36, 1)"
    };

    // Smoothly move the featured cards and button.
    moving.forEach((element, index) => {
      const after = element.getBoundingClientRect();
      const old = before[index];

      const dx = old.left - after.left;
      const dy = old.top - after.top;

      const sx = element === button
        ? 1
        : old.width / Math.max(1, after.width);

      const sy = element === button
        ? 1
        : old.height / Math.max(1, after.height);

      element.animate(
        [
          {
            transform:
              `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
            transformOrigin: "top left"
          },
          {
            transform: "none",
            transformOrigin: "top left"
          }
        ],
        options
      );
    });

    // Gently reveal the additional certificates.
    const fades = [...extra.children].map(
      (card, index) =>
        card.animate(
          expanded
            ? [
                {
                  opacity: 0,
                  transform: "translateY(10px)"
                },
                {
                  opacity: 1,
                  transform: "none"
                }
              ]
            : [
                { opacity: 1 },
                { opacity: 0 }
              ],
          {
            duration: expanded ? 280 : 180,
            delay: expanded
              ? Math.min(index * 18, 180)
              : 0,
            easing: "ease-out",
            fill: "both"
          }
        )
    );

    // Animate the section height.
    const resize = viewport.animate(
      [
        { height: startHeight + "px" },
        { height: endHeight + "px" }
      ],
      {
        ...options,
        fill: "forwards"
      }
    );

    try {
      await resize.finished;
    } finally {
      extra.hidden = !expanded;
      viewport.style.height = "";

      resize.cancel();

      fades.forEach(animation => {
        animation.cancel();
      });

      button.disabled = false;
      busy = false;
    }
  });
})();