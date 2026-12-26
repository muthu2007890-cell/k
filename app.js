(() => {
  "use strict";

  const STORAGE_SAVED_KEY = "launchpad_saved_internships_v1";
  const STORAGE_APPLIED_KEY = "launchpad_applied_internships_v1";

  const FALLBACK_INTERNSHIPS = [
    {
      id: "int-101",
      title: "Frontend Developer Intern",
      company: "BrightGrid Labs",
      initials: "BG",
      color: "#1d4ed8",
      domain: "Full Stack",
      mode: "Remote",
      location: "Bengaluru (Remote)",
      stipend: 18000,
      duration: "3 months",
      deadline: "2027-01-20",
      postedDate: "2026-12-22",
      skills: ["HTML5", "CSS3", "JavaScript", "Accessibility"],
      summary:
        "Build accessible student dashboard views and responsive card components without heavy frameworks.",
      description:
        "Join the BrightGrid product engineering team to craft responsive interfaces for our learning platform. You will translate design mockups into semantic HTML, maintain clean CSS design tokens, and write modular JavaScript.",
      highlights: [
        "Pair-program weekly with a senior frontend mentor",
        "Ship accessible WCAG AA components used by real learners",
        "Participate in code reviews and sprint demos",
      ],
    },
    {
      id: "int-102",
      title: "Full Stack Web Intern",
      company: "Kaveri Cloud Tech",
      initials: "KC",
      color: "#0f766e",
      domain: "Full Stack",
      mode: "Hybrid",
      location: "Chennai, TN",
      stipend: 22000,
      duration: "6 months",
      deadline: "2027-01-12",
      postedDate: "2026-12-24",
      skills: ["JavaScript", "Node.js", "REST APIs", "SQL"],
      summary:
        "Contribute to internal workflow tools across frontend forms, API endpoints, and database queries.",
      description:
        "Work directly with full-stack engineers at Kaveri Cloud Tech to build customer onboarding flows. You will connect responsive UI forms to Node.js REST APIs and write simple SQL reports.",
      highlights: [
        "Own one end-to-end feature from brief to deployment",
        "Learn API error handling, validation, and automated testing",
        "Flexible hybrid schedule (2 days in office)",
      ],
    },
    {
      id: "int-103",
      title: "UI/UX Design Intern",
      company: "PixelCraft Studio",
      initials: "PC",
      color: "#7c3aed",
      domain: "Design",
      mode: "Remote",
      location: "Remote (India)",
      stipend: 15000,
      duration: "3 months",
      deadline: "2027-01-28",
      postedDate: "2026-12-19",
      skills: ["Figma", "Wireframing", "Prototyping", "Color Contrast"],
      summary:
        "Design mobile-first flows, reusable component kits, and usability test scripts for SaaS apps.",
      description:
        "Collaborate with researchers and engineers to polish user journeys across web and mobile. You will create interactive prototypes in Figma and document spacing, typography, and accessibility specs.",
      highlights: [
        "Build a live design system case study for your portfolio",
        "Shadow real user interview sessions",
        "Direct feedback from lead product designers",
      ],
    },
    {
      id: "int-104",
      title: "Data Analytics Intern",
      company: "Northstar Metrics",
      initials: "NM",
      color: "#0369a1",
      domain: "Data Science",
      mode: "Hybrid",
      location: "Hyderabad, TS",
      stipend: 20000,
      duration: "4 months",
      deadline: "2027-01-15",
      postedDate: "2026-12-23",
      skills: ["Python", "SQL", "Pandas", "Data Visualization"],
      summary:
        "Clean product usage datasets and create clear weekly dashboards for operations teams.",
      description:
        "Turn raw event logs into actionable insights at Northstar Metrics. You will write SQL queries, clean CSV datasets in Python, and present trend summaries to stakeholders.",
      highlights: [
        "Analyze realistic multi-table product datasets",
        "Learn dashboard storytelling for non-technical teams",
        "Structured mentorship and mid-term feedback",
      ],
    },
    {
      id: "int-105",
      title: "Cloud & DevOps Intern",
      company: "Skyline Infra",
      initials: "SI",
      color: "#0e7490",
      domain: "Cloud",
      mode: "Remote",
      location: "Remote (India)",
      stipend: 25000,
      duration: "4 months",
      deadline: "2027-01-10",
      postedDate: "2026-12-25",
      skills: ["Linux", "Docker", "GitHub Actions", "CI/CD"],
      summary:
        "Automate build pipelines, monitor staging environments, and improve deployment documentation.",
      description:
        "Work alongside site reliability engineers to keep web services fast and reliable. You will maintain GitHub Actions workflows, containerize sample apps, and write clear runbooks.",
      highlights: [
        "Build real CI/CD pipelines from scratch",
        "Learn observability basics and incident retrospectives",
        "Certification voucher sponsored after completion",
      ],
    },
  ];

  const state = {
    internships: [],
    view: "all", // "all" | "saved"
    search: "",
    domain: "all",
    mode: "all",
    sort: "newest",
    savedIds: loadSet(STORAGE_SAVED_KEY),
    appliedIds: loadSet(STORAGE_APPLIED_KEY),
    activeInternshipId: null,
    lastFocusedElement: null,
  };

  const els = {
    navAllBtn: document.getElementById("nav-all-btn"),
    navSavedBtn: document.getElementById("nav-saved-btn"),
    allCount: document.getElementById("all-count"),
    savedCount: document.getElementById("saved-count"),
    statTotal: document.getElementById("stat-total"),
    statRemote: document.getElementById("stat-remote"),
    statDomains: document.getElementById("stat-domains"),
    statSaved: document.getElementById("stat-saved"),
    filterForm: document.getElementById("filter-form"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    domainSelect: document.getElementById("domain-select"),
    modeSelect: document.getElementById("mode-select"),
    sortSelect: document.getElementById("sort-select"),
    domainChips: document.getElementById("domain-chips"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    resultsStatus: document.getElementById("results-status"),
    loadingState: document.getElementById("loading-state"),
    errorState: document.getElementById("error-state"),
    errorMessage: document.getElementById("error-message"),
    retryBtn: document.getElementById("retry-btn"),
    loadFallbackBtn: document.getElementById("load-fallback-btn"),
    emptyState: document.getElementById("empty-state"),
    emptyTitle: document.getElementById("empty-title"),
    emptyMessage: document.getElementById("empty-message"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    grid: document.getElementById("internship-grid"),
    modal: document.getElementById("details-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalCompany: document.getElementById("modal-company"),
    modalTitle: document.getElementById("modal-title"),
    modalMeta: document.getElementById("modal-meta"),
    modalDescription: document.getElementById("modal-description"),
    modalSkills: document.getElementById("modal-skills"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalSaveBtn: document.getElementById("modal-save-btn"),
    applyForm: document.getElementById("apply-form"),
    applicantName: document.getElementById("applicant-name"),
    applicantEmail: document.getElementById("applicant-email"),
    applicantPortfolio: document.getElementById("applicant-portfolio"),
    applyFeedback: document.getElementById("apply-feedback"),
    applySubmitBtn: document.getElementById("apply-submit-btn"),
    toastRegion: document.getElementById("toast-region"),
  };

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      // Storage may be unavailable in restricted contexts.
    }
  }

  function formatStipend(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function formatDate(isoDate) {
    const date = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(date.getTime())) return isoDate;
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  }

  function escapeModeClass(mode) {
    return `mode-${mode.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function setSectionVisibility({ loading = false, error = false, empty = false, grid = false }) {
    els.loadingState.hidden = !loading;
    els.errorState.hidden = !error;
    els.emptyState.hidden = !empty;
    els.grid.hidden = !grid;
  }

  async function fetchInternships() {
    setSectionVisibility({ loading: true });
    els.resultsStatus.textContent = "Loading internships…";

    try {
      const response = await fetch("./data/internships.json", {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while loading internship data.`);
      }
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("The internship dataset is empty or invalid.");
      }
      state.internships = data;
      onDataLoaded();
    } catch (error) {
      const isFileProtocol = window.location.protocol === "file:";
      els.errorMessage.textContent = isFileProtocol
        ? "Your browser blocked loading data/internships.json directly from disk. Run a local server (or deploy to GitHub Pages), or load the built-in sample data below."
        : `Could not load data/internships.json (${error.message}). Try again or load built-in sample data.`;
      setSectionVisibility({ error: true });
      els.resultsStatus.textContent = "Failed to load internships.";
    }
  }

  function onDataLoaded() {
    populateDomainControls();
    updateSummaryStats();
    render();
  }

  function getUniqueDomains() {
    return [...new Set(state.internships.map((item) => item.domain))].sort();
  }

  function populateDomainControls() {
    const domains = getUniqueDomains();

    els.domainSelect.innerHTML = "";
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "all";
    defaultOpt.textContent = "All domains";
    els.domainSelect.appendChild(defaultOpt);

    domains.forEach((domain) => {
      const opt = document.createElement("option");
      opt.value = domain;
      opt.textContent = domain;
      els.domainSelect.appendChild(opt);
    });
    els.domainSelect.value = state.domain;

    els.domainChips.innerHTML = "";
    ["all", ...domains].forEach((domain) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.domain = domain;
      btn.textContent = domain === "all" ? "All" : domain;
      const isActive = state.domain === domain;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
      btn.addEventListener("click", () => {
        state.domain = domain;
        els.domainSelect.value = domain;
        syncDomainChips();
        render();
      });
      els.domainChips.appendChild(btn);
    });
  }

  function syncDomainChips() {
    els.domainChips.querySelectorAll(".chip").forEach((chip) => {
      const isActive = chip.dataset.domain === state.domain;
      chip.classList.toggle("is-active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });
  }

  function updateSummaryStats() {
    const total = state.internships.length;
    const remote = state.internships.filter((i) => i.mode === "Remote").length;
    const domains = getUniqueDomains().length;
    const saved = state.internships.filter((i) => state.savedIds.has(i.id)).length;

    els.statTotal.textContent = String(total);
    els.statRemote.textContent = String(remote);
    els.statDomains.textContent = String(domains);
    els.statSaved.textContent = String(saved);
    els.allCount.textContent = String(total);
    els.savedCount.textContent = String(saved);
  }

  function getFilteredInternships() {
    const query = state.search.trim().toLowerCase();

    const filtered = state.internships.filter((item) => {
      if (state.view === "saved" && !state.savedIds.has(item.id)) {
        return false;
      }
      if (state.domain !== "all" && item.domain !== state.domain) {
        return false;
      }
      if (state.mode !== "all" && item.mode !== state.mode) {
        return false;
      }
      if (!query) return true;

      const haystack = [
        item.title,
        item.company,
        item.domain,
        item.mode,
        item.location,
        item.summary,
        ...item.skills,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case "stipend-desc":
          return b.stipend - a.stipend;
        case "deadline-asc":
          return a.deadline.localeCompare(b.deadline);
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "newest":
        default:
          return b.postedDate.localeCompare(a.postedDate);
      }
    });

    return filtered;
  }

  function createCardElement(item) {
    const isSaved = state.savedIds.has(item.id);
    const isApplied = state.appliedIds.has(item.id);

    const card = document.createElement("article");
    card.className = "internship-card";
    card.setAttribute("aria-labelledby", `title-${item.id}`);

    const header = document.createElement("div");
    header.className = "card-header";

    const companyRow = document.createElement("div");
    companyRow.className = "company-row";

    const avatar = document.createElement("div");
    avatar.className = "company-avatar";
    avatar.style.background = item.color || "#1d4ed8";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = item.initials || item.company.slice(0, 2).toUpperCase();

    const titleWrap = document.createElement("div");
    const companyName = document.createElement("p");
    companyName.className = "company-name";
    companyName.textContent = item.company;

    const title = document.createElement("h3");
    title.className = "card-title";
    title.id = `title-${item.id}`;
    title.textContent = item.title;

    titleWrap.append(companyName, title);
    companyRow.append(avatar, titleWrap);
    header.appendChild(companyRow);

    const badges = document.createElement("div");
    badges.className = "card-badges";

    const domainBadge = document.createElement("span");
    domainBadge.className = "domain-badge";
    domainBadge.textContent = item.domain;

    const modeBadge = document.createElement("span");
    modeBadge.className = `mode-badge ${escapeModeClass(item.mode)}`;
    modeBadge.textContent = item.mode;

    badges.append(domainBadge, modeBadge);

    if (isApplied) {
      const appliedPill = document.createElement("span");
      appliedPill.className = "applied-pill";
      appliedPill.textContent = "Applied (demo)";
      badges.appendChild(appliedPill);
    }

    const summary = document.createElement("p");
    summary.className = "card-summary";
    summary.textContent = item.summary;

    const metaList = document.createElement("dl");
    metaList.className = "meta-list";

    const metaPairs = [
      ["Stipend", `${formatStipend(item.stipend)}/mo`],
      ["Duration", item.duration],
      ["Location", item.location],
      ["Apply by", formatDate(item.deadline)],
    ];
    metaPairs.forEach(([label, value]) => {
      const wrap = document.createElement("div");
      wrap.className = "meta-item";
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      wrap.append(dt, dd);
      metaList.appendChild(wrap);
    });

    const skills = document.createElement("ul");
    skills.className = "skill-list";
    skills.setAttribute("aria-label", `Skills for ${item.title}`);
    item.skills.forEach((skill) => {
      const li = document.createElement("li");
      li.className = "skill-tag";
      li.textContent = skill;
      skills.appendChild(li);
    });

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-primary";
    detailsBtn.textContent = isApplied ? "View application" : "View details";
    detailsBtn.setAttribute(
      "aria-label",
      `${isApplied ? "View application" : "View details"} for ${item.title} at ${item.company}`
    );
    detailsBtn.addEventListener("click", (event) => {
      openModal(item.id, event.currentTarget);
    });

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = `btn btn-secondary${isSaved ? " is-saved" : ""}`;
    saveBtn.textContent = isSaved ? "Saved" : "Save";
    saveBtn.setAttribute("aria-pressed", String(isSaved));
    saveBtn.setAttribute(
      "aria-label",
      isSaved
        ? `Remove ${item.title} from saved internships`
        : `Save ${item.title} at ${item.company}`
    );
    saveBtn.addEventListener("click", () => toggleSaved(item.id));

    actions.append(detailsBtn, saveBtn);
    card.append(header, badges, summary, metaList, skills, actions);
    return card;
  }

  function render() {
    els.clearSearchBtn.hidden = state.search.length === 0;
    els.navAllBtn.classList.toggle("is-active", state.view === "all");
    els.navAllBtn.setAttribute("aria-pressed", String(state.view === "all"));
    els.navSavedBtn.classList.toggle("is-active", state.view === "saved");
    els.navSavedBtn.setAttribute("aria-pressed", String(state.view === "saved"));

    const results = getFilteredInternships();
    const totalInView =
      state.view === "saved"
        ? state.internships.filter((i) => state.savedIds.has(i.id)).length
        : state.internships.length;

    els.grid.innerHTML = "";

    if (results.length === 0) {
      if (state.view === "saved" && totalInView === 0) {
        els.emptyTitle.textContent = "No saved internships yet";
        els.emptyMessage.textContent =
          "Click Save on any internship card to bookmark it here for quick comparison.";
        els.emptyResetBtn.textContent = "Browse all roles";
      } else {
        els.emptyTitle.textContent = "No internships match your filters";
        els.emptyMessage.textContent =
          "Try clearing your search term or switching to a different domain or work mode.";
        els.emptyResetBtn.textContent = "Reset all filters";
      }

      setSectionVisibility({ empty: true });
      els.resultsStatus.textContent =
        state.view === "saved"
          ? "Showing 0 saved internships."
          : "No internships found for the current filters.";
      return;
    }

    const fragment = document.createDocumentFragment();
    results.forEach((item) => fragment.appendChild(createCardElement(item)));
    els.grid.appendChild(fragment);
    setSectionVisibility({ grid: true });

    const label = results.length === 1 ? "internship" : "internships";
    els.resultsStatus.textContent =
      state.view === "saved"
        ? `Showing ${results.length} saved ${label}.`
        : `Showing ${results.length} of ${totalInView} ${label}.`;
  }

  function toggleSaved(id) {
    const item = state.internships.find((entry) => entry.id === id);
    if (!item) return;

    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showToast(`Removed "${item.title}" from saved.`);
    } else {
      state.savedIds.add(id);
      showToast(`Saved "${item.title}".`);
    }
    saveSet(STORAGE_SAVED_KEY, state.savedIds);
    updateSummaryStats();
    updateModalSaveButton();
    render();
  }

  function resetFilters() {
    state.search = "";
    state.domain = "all";
    state.mode = "all";
    state.sort = "newest";
    els.searchInput.value = "";
    els.domainSelect.value = "all";
    els.modeSelect.value = "all";
    els.sortSelect.value = "newest";
    syncDomainChips();

    if (state.view === "saved") {
      const savedCount = state.internships.filter((i) =>
        state.savedIds.has(i.id)
      ).length;
      if (savedCount === 0) state.view = "all";
    }
    render();
    showToast("Filters reset.");
  }

  function updateModalSaveButton() {
    if (!state.activeInternshipId) return;
    const isSaved = state.savedIds.has(state.activeInternshipId);
    els.modalSaveBtn.textContent = isSaved ? "Saved" : "Save role";
    els.modalSaveBtn.classList.toggle("is-saved", isSaved);
    els.modalSaveBtn.setAttribute("aria-pressed", String(isSaved));
  }

  function openModal(id, triggerElement) {
    const item = state.internships.find((entry) => entry.id === id);
    if (!item) return;

    state.activeInternshipId = id;
    state.lastFocusedElement = triggerElement || document.activeElement;

    els.modalCompany.textContent = `${item.company} · ${item.domain}`;
    els.modalTitle.textContent = item.title;
    els.modalDescription.textContent = item.description;

    els.modalMeta.innerHTML = "";
    [
      item.mode,
      item.location,
      `${formatStipend(item.stipend)}/month`,
      item.duration,
      `Apply by ${formatDate(item.deadline)}`,
    ].forEach((text) => {
      const span = document.createElement("span");
      span.textContent = text;
      els.modalMeta.appendChild(span);
    });

    els.modalSkills.innerHTML = "";
    item.skills.forEach((skill) => {
      const li = document.createElement("li");
      li.className = "skill-tag";
      li.textContent = skill;
      els.modalSkills.appendChild(li);
    });

    els.modalHighlights.innerHTML = "";
    item.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      els.modalHighlights.appendChild(li);
    });

    els.applyFeedback.hidden = true;
    els.applyFeedback.className = "form-feedback";
    els.applyForm.reset();

    if (state.appliedIds.has(id)) {
      els.applyFeedback.textContent =
        "You already submitted a demo application for this role.";
      els.applyFeedback.classList.add("is-success");
      els.applyFeedback.hidden = false;
      els.applySubmitBtn.textContent = "Update demo application";
    } else {
      els.applySubmitBtn.textContent = "Submit demo application";
    }

    updateModalSaveButton();
    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
    els.modalCloseBtn.focus();
  }

  function closeModal() {
    if (els.modal.hidden) return;
    els.modal.hidden = true;
    document.body.style.overflow = "";
    state.activeInternshipId = null;
    if (
      state.lastFocusedElement &&
      typeof state.lastFocusedElement.focus === "function"
    ) {
      state.lastFocusedElement.focus();
    }
  }

  function handleModalKeydown(event) {
    if (els.modal.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const focusables = els.modal.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function bindEvents() {
    els.navAllBtn.addEventListener("click", () => {
      state.view = "all";
      render();
    });

    els.navSavedBtn.addEventListener("click", () => {
      state.view = "saved";
      render();
    });

    els.filterForm.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    els.searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;
      render();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      els.searchInput.value = "";
      render();
      els.searchInput.focus();
    });

    els.domainSelect.addEventListener("change", (event) => {
      state.domain = event.target.value;
      syncDomainChips();
      render();
    });

    els.modeSelect.addEventListener("change", (event) => {
      state.mode = event.target.value;
      render();
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      render();
    });

    els.resetFiltersBtn.addEventListener("click", resetFilters);
    els.emptyResetBtn.addEventListener("click", resetFilters);
    els.retryBtn.addEventListener("click", fetchInternships);
    els.loadFallbackBtn.addEventListener("click", () => {
      state.internships = FALLBACK_INTERNSHIPS;
      onDataLoaded();
      showToast("Loaded built-in sample internships.");
    });

    els.modalCloseBtn.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (event) => {
      if (event.target === els.modal) closeModal();
    });
    document.addEventListener("keydown", handleModalKeydown);

    els.modalSaveBtn.addEventListener("click", () => {
      if (state.activeInternshipId) toggleSaved(state.activeInternshipId);
    });

    els.applyForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!state.activeInternshipId) return;

      const name = els.applicantName.value.trim();
      const email = els.applicantEmail.value.trim();
      const portfolio = els.applicantPortfolio.value.trim();

      if (name.length < 2) {
        els.applyFeedback.textContent = "Please enter your full name.";
        els.applyFeedback.className = "form-feedback is-error";
        els.applyFeedback.hidden = false;
        els.applicantName.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        els.applyFeedback.textContent = "Please enter a valid email address.";
        els.applyFeedback.className = "form-feedback is-error";
        els.applyFeedback.hidden = false;
        els.applicantEmail.focus();
        return;
      }

      if (portfolio && !/^https?:\/\/.+/i.test(portfolio)) {
        els.applyFeedback.textContent =
          "Portfolio URL should start with http:// or https://.";
        els.applyFeedback.className = "form-feedback is-error";
        els.applyFeedback.hidden = false;
        els.applicantPortfolio.focus();
        return;
      }

      state.appliedIds.add(state.activeInternshipId);
      saveSet(STORAGE_APPLIED_KEY, state.appliedIds);

      els.applyFeedback.textContent = `Demo application saved locally for ${name}. No real data was sent.`;
      els.applyFeedback.className = "form-feedback is-success";
      els.applyFeedback.hidden = false;
      els.applySubmitBtn.textContent = "Update demo application";
      showToast("Demo application submitted!");
      render();
    });
  }

  bindEvents();
  fetchInternships();
})();
