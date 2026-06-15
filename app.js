const STORAGE_KEY = "sprout-planner-state-v1";

const GROUP_RULES = [
  { name: "Money", terms: ["pay", "invoice", "budget", "bill", "tax", "bank", "contractor", "receipt"] },
  { name: "People", terms: ["call", "text", "email", "mom", "maya", "team", "friend", "childcare", "meet"] },
  { name: "Home", terms: ["home", "house", "kitchen", "laundry", "clean", "yard", "backyard", "repair", "groceries", "studio"] },
  { name: "Health", terms: ["doctor", "walk", "workout", "sleep", "medicine", "therapy", "appointment", "meal"] },
  { name: "Errands", terms: ["buy", "pickup", "pick up", "return", "store", "post office", "order", "drop off"] },
  { name: "Creative", terms: ["write", "draft", "newsletter", "design", "paint", "record", "idea", "outline"] },
  { name: "Learning", terms: ["read", "research", "course", "study", "learn", "class", "notes"] },
  { name: "Admin", terms: ["schedule", "book", "file", "renew", "form", "password", "organize"] },
];

const TREE_TYPES = {
  Admin: { name: "Cypress", className: "cypress", shape: "cypress", leafA: "#567a64", leafB: "#234d39", leafC: "#86a879", trunk: "#76543c", accent: "#b9d38c" },
  Creative: { name: "Blossom Tree", className: "blossom", shape: "blossom", leafA: "#f2a9bb", leafB: "#cf6f88", leafC: "#ffe0e6", trunk: "#7d563e", accent: "#f7c4d0" },
  Errands: { name: "Palm", className: "palm", shape: "palm", leafA: "#8dbc5a", leafB: "#2d7856", leafC: "#d7dc82", trunk: "#9a693a", accent: "#d5a94b" },
  General: { name: "Poplar", className: "poplar", shape: "poplar", leafA: "#86b86e", leafB: "#3f7d4a", leafC: "#c0dca1", trunk: "#846044", accent: "#a5cf77" },
  Health: { name: "Pine", className: "pine", shape: "pine", leafA: "#4d9360", leafB: "#1f6041", leafC: "#8fbd83", trunk: "#79533a", accent: "#c0d58a" },
  Home: { name: "Oak", className: "oak", shape: "oak", leafA: "#72a958", leafB: "#2f6f3b", leafC: "#a9cd80", trunk: "#875d3b", accent: "#b98543" },
  Learning: { name: "Birch", className: "birch", shape: "birch", leafA: "#a7c96c", leafB: "#638b43", leafC: "#d8df99", trunk: "#d7d0ba", accent: "#3d3d34" },
  Money: { name: "Citrus Tree", className: "citrus", shape: "citrus", leafA: "#78b85d", leafB: "#2f7d53", leafC: "#bbd982", trunk: "#805539", accent: "#f2a33a" },
  People: { name: "Willow", className: "willow", shape: "willow", leafA: "#8cc68b", leafB: "#3b7d55", leafC: "#c7df9d", trunk: "#81603d", accent: "#a8ce80" },
};

const TRACKER_ITEMS = [
  { id: "plan", label: "Plan day" },
  { id: "focus", label: "Deep work" },
  { id: "move", label: "Move body" },
  { id: "tidy", label: "Reset space" },
  { id: "reflect", label: "Reflect" },
];

const SAMPLE_DUMP = `idea: Backyard studio - price insulation by Friday
Call Maya tomorrow about childcare swap
!! Pay contractor invoice today #house
Draft rough outline for newsletter
Book dentist appointment next week
Research compact desk lamps #studio`;

const ICONS = {
  check: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13c0-6 8-10 16-9 1 8-3 16-9 16Z"/><path d="M4 13c4 0 8-1 13-6"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-15.5 6.2"/><path d="M3 12A9 9 0 0 1 18.5 5.8"/><path d="M7 18H3v4"/><path d="M17 6h4V2"/></svg>`,
  seedling: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12c0-4 3-7 8-7 0 5-3 8-8 8"/><path d="M12 15c0-4-3-7-8-7 0 5 3 8 8 8"/></svg>`,
  wand: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4 5 5"/><path d="M14 5 3 16l5 5L19 10"/><path d="M4 4v4"/><path d="M2 6h4"/><path d="M20 16v4"/><path d="M18 18h4"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

const els = {
  todayPill: document.querySelector("#todayPill"),
  gardenList: document.querySelector("#gardenList"),
  resetDemoButton: document.querySelector("#resetDemoButton"),
  quickDump: document.querySelector("#quickDump"),
  organizeButton: document.querySelector("#organizeButton"),
  sampleButton: document.querySelector("#sampleButton"),
  clearDumpButton: document.querySelector("#clearDumpButton"),
  clearDoneButton: document.querySelector("#clearDoneButton"),
  focusSections: document.querySelector("#focusSections"),
  monthLabel: document.querySelector("#monthLabel"),
  prevMonthButton: document.querySelector("#prevMonthButton"),
  nextMonthButton: document.querySelector("#nextMonthButton"),
  calendarGrid: document.querySelector("#calendarGrid"),
  trackerRow: document.querySelector("#trackerRow"),
  exportButton: document.querySelector("#exportButton"),
  emptyStateTemplate: document.querySelector("#emptyStateTemplate"),
};

const today = startOfDay(new Date());

let state = loadState();

function loadState() {
  const fallback = {
    plants: [],
    tasks: [],
    tracker: {},
    selectedDate: toISO(today),
    viewMonth: toISO(new Date(today.getFullYear(), today.getMonth(), 1)),
    lastWateredPlantId: null,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...fallback, ...saved } : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function boot() {
  hydrateIcons(document);
  bindEvents();
  render();
}

function bindEvents() {
  els.organizeButton.addEventListener("click", organizeDump);
  els.sampleButton.addEventListener("click", addSampleDump);
  els.clearDumpButton.addEventListener("click", () => {
    els.quickDump.value = "";
    els.quickDump.focus();
  });
  els.clearDoneButton.addEventListener("click", clearCompletedTasks);
  els.resetDemoButton.addEventListener("click", resetPlanner);
  els.prevMonthButton.addEventListener("click", () => shiftMonth(-1));
  els.nextMonthButton.addEventListener("click", () => shiftMonth(1));
  els.exportButton.addEventListener("click", exportPlanner);

  els.quickDump.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      organizeDump();
    }
  });

  els.focusSections.addEventListener("change", handleTaskToggle);
  els.calendarGrid.addEventListener("click", handleCalendarClick);
  els.trackerRow.addEventListener("change", handleTrackerToggle);
}

function organizeDump() {
  const entries = parseDump(els.quickDump.value);
  if (!entries.length) {
    els.quickDump.focus();
    return;
  }

  entries.forEach((entry) => {
    const plant = upsertPlant(entry.project, entry.group, entry.text);
    state.tasks.push({
      id: createId("task"),
      text: entry.text,
      group: entry.group,
      urgency: entry.urgency,
      urgencyScore: entry.urgencyScore,
      dueDate: entry.dueDate,
      projectId: plant.id,
      projectName: plant.name,
      done: false,
      createdAt: new Date().toISOString(),
    });
  });

  els.quickDump.value = "";
  saveState();
  render();
}

function parseDump(value) {
  return value
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const tags = Array.from(line.matchAll(/#([a-z0-9_-]+)/gi)).map((match) => match[1]);
      const stripped = line.replace(/#([a-z0-9_-]+)/gi, "").trim();
      const explicit = stripped.match(/^(idea|project)\s*:\s*([^:–—-]+)\s*[:–—-]\s*(.+)$/i);
      const text = explicit ? explicit[3].trim() : stripped;
      const explicitName = explicit ? explicit[2].trim() : "";
      const sourceGroup = inferGroup(`${explicitName} ${tags.join(" ")}`);
      const textGroup = inferGroup(text);
      const group = sourceGroup !== "General" ? sourceGroup : textGroup;
      const project = explicit
        ? titleCase(explicitName)
        : tags.length
          ? titleCase(tags[0].replace(/[-_]+/g, " "))
          : group;
      const dueDate = inferDueDate(text);
      const urgencyScore = scoreUrgency(line, dueDate);

      return {
        text: cleanTaskText(text),
        group,
        project,
        dueDate,
        urgencyScore,
        urgency: urgencyBucket(urgencyScore, dueDate),
      };
    })
    .filter((entry) => entry.text.length);
}

function cleanTaskText(text) {
  return text
    .replace(/^!!+\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function inferGroup(text) {
  const haystack = text.toLowerCase();
  const match = GROUP_RULES.find((rule) => rule.terms.some((term) => haystack.includes(term)));
  return match ? match.name : "General";
}

function inferDueDate(text) {
  const haystack = text.toLowerCase();

  if (/\b(today|tonight|eod)\b/.test(haystack)) return toISO(today);
  if (/\btomorrow\b/.test(haystack)) return toISO(addDays(today, 1));
  if (/\bnext week\b/.test(haystack)) return toISO(addDays(today, 7));
  if (/\bthis week\b/.test(haystack)) return toISO(endOfWeek(today));

  const weekday = haystack.match(/\b(mon|monday|tue|tues|tuesday|wed|wednesday|thu|thur|thurs|thursday|fri|friday|sat|saturday|sun|sunday)\b/);
  if (weekday) return toISO(nextWeekday(today, weekday[1]));

  const numericDate = haystack.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/);
  if (numericDate) {
    const month = Number(numericDate[1]) - 1;
    const day = Number(numericDate[2]);
    const year = numericDate[3] ? normalizeYear(Number(numericDate[3])) : today.getFullYear();
    const date = new Date(year, month, day);
    if (!Number.isNaN(date.getTime())) return toISO(date < today ? new Date(year + 1, month, day) : date);
  }

  const namedDate = haystack.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})\b/);
  if (namedDate) {
    const month = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].indexOf(namedDate[1].slice(0, 3));
    const date = new Date(today.getFullYear(), month, Number(namedDate[2]));
    if (!Number.isNaN(date.getTime())) return toISO(date < today ? new Date(today.getFullYear() + 1, month, Number(namedDate[2])) : date);
  }

  return null;
}

function scoreUrgency(line, dueDate) {
  const text = line.toLowerCase();
  let score = 12;

  if (/!!|urgent|asap|emergency|overdue|late/.test(text)) score += 70;
  if (/\b(today|tonight|eod)\b/.test(text)) score += 55;
  if (/\btomorrow\b/.test(text)) score += 38;
  if (/\bby\b|\bdue\b|\bdeadline\b/.test(text)) score += 22;
  if (/\b(call|pay|book|schedule|send|submit|renew)\b/.test(text)) score += 12;
  score += Math.min(18, (line.match(/!/g) || []).length * 6);

  if (dueDate) {
    const daysUntil = daysBetween(today, fromISO(dueDate));
    if (daysUntil <= 0) score += 30;
    else if (daysUntil <= 2) score += 20;
    else if (daysUntil <= 7) score += 10;
  }

  return Math.min(100, score);
}

function urgencyBucket(score, dueDate) {
  const daysUntil = dueDate ? daysBetween(today, fromISO(dueDate)) : 999;
  if (score >= 70 || daysUntil <= 0) return "now";
  if (score >= 36 || daysUntil <= 3) return "soon";
  return "later";
}

function upsertPlant(name, group, text) {
  const slug = slugify(name);
  let plant = state.plants.find((item) => item.slug === slug);
  const now = new Date().toISOString();

  if (!plant) {
    plant = {
      id: createId("plant"),
      slug,
      name,
      group,
      createdAt: now,
      updatedAt: now,
      waterCount: 0,
      lastNote: text,
    };
    state.plants.push(plant);
  }

  plant.updatedAt = now;
  plant.waterCount += 1;
  plant.lastNote = text;
  state.lastWateredPlantId = plant.id;
  return plant;
}

function render() {
  renderToday();
  renderGarden();
  renderFocus();
  renderCalendar();
  renderTracker();
  hydrateIcons(document);

  if (state.lastWateredPlantId) {
    window.setTimeout(() => {
      state.lastWateredPlantId = null;
      saveState();
      renderGarden();
      hydrateIcons(els.gardenList);
    }, 950);
  }
}

function renderToday() {
  els.todayPill.textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(today);
}

function renderGarden() {
  if (!state.plants.length) {
    els.gardenList.innerHTML = emptyState("Your first idea will sprout here once you organize a quick dump.");
    return;
  }

  const sorted = [...state.plants].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  els.gardenList.innerHTML = sorted
    .map((plant) => {
      const openCount = state.tasks.filter((task) => task.projectId === plant.id && !task.done).length;
      const treeGroup = inferGroup(`${plant.name} ${plant.group}`);
      const tree = getTreeType(treeGroup === "General" ? plant.group : treeGroup);
      const stage = getGrowthStage(plant.waterCount);
      const growth = Math.min(1, Math.max(0.02, (plant.waterCount - 1) / 5));
      const watered = plant.id === state.lastWateredPlantId ? " watered" : "";

      return `
        <article class="plant-card${watered}">
          <div class="tree-art tree-${tree.className} stage-${stage.key}" style="--growth: ${growth.toFixed(2)}" aria-hidden="true">
            ${renderTreeArt(tree, stage, growth, plant.id)}
          </div>
          <div class="plant-meta">
            <h3>${escapeHtml(plant.name)}</h3>
            <p>${escapeHtml(plant.lastNote)}</p>
            <div class="plant-stats">
              <span class="stat-pill">${escapeHtml(stage.label)}</span>
              <span class="stat-pill">${escapeHtml(tree.name)}</span>
              <span class="stat-pill">${openCount} open</span>
              <span class="stat-pill">${plant.waterCount} waterings</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderFocus() {
  const openTasks = state.tasks.filter((task) => !task.done);
  const sections = [
    { key: "now", title: "Do Now", className: "focus-now" },
    { key: "soon", title: "Soon", className: "focus-soon" },
    { key: "later", title: "Later", className: "focus-later" },
  ];

  els.focusSections.innerHTML = sections
    .map((section) => {
      const tasks = openTasks.filter((task) => task.urgency === section.key).sort(sortTasks);

      return `
        <section class="focus-section ${section.className}" aria-label="${section.title}">
          <div class="focus-section-head">
            <span>${section.title}</span>
            <strong>${tasks.length}</strong>
          </div>
          <div class="focus-task-list">
            ${tasks.length ? tasks.map(renderTaskCard).join("") : '<div class="focus-empty">0</div>'}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderTaskCard(task) {
  return `
    <label class="task-card" data-task-card="${task.id}">
      <input type="checkbox" data-task-id="${task.id}" ${task.done ? "checked" : ""} />
      <span>
        <p>${escapeHtml(task.text)}</p>
        <span class="task-card-meta">
          <span class="urgency-pill urgency-${task.urgency}" title="${urgencyLabel(task.urgency)}" aria-label="${urgencyLabel(task.urgency)}">${urgencySymbol(task.urgency)}</span>
          <span class="tag">${escapeHtml(task.projectName)}</span>
          ${task.dueDate ? `<span class="tag">${escapeHtml(formatDue(task.dueDate))}</span>` : ""}
        </span>
      </span>
    </label>
  `;
}

function renderCalendar() {
  const view = fromISO(state.viewMonth);
  els.monthLabel.textContent = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }).format(view);

  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const gridStart = addDays(first, -first.getDay());
  const days = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  els.calendarGrid.innerHTML = [
    ...weekdays.map((day) => `<div class="weekday">${day}</div>`),
    ...days.map((day) => {
      const date = toISO(day);
      const muted = day.getMonth() !== view.getMonth() ? " is-muted" : "";
      const isToday = date === toISO(today) ? " is-today" : "";
      const selected = date === state.selectedDate ? " is-selected" : "";
      const hasTasks = state.tasks.some((task) => !task.done && task.dueDate === date);

      return `
        <button type="button" class="calendar-day${muted}${isToday}${selected}" data-date="${date}" aria-label="${formatFullDate(day)}">
          ${day.getDate()}
          ${hasTasks ? '<span class="day-dot"></span>' : ""}
        </button>
      `;
    }),
  ].join("");
}

function renderTracker() {
  const selected = state.selectedDate;
  const dayState = state.tracker[selected] || {};
  const openTasks = state.tasks.filter((task) => !task.done && task.dueDate === selected);
  const selectedLabel = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(fromISO(selected));

  els.trackerRow.innerHTML = `
    <div class="tracker-item">
      <label>
        <input type="checkbox" disabled ${openTasks.length ? "" : "checked"} />
        <span>${selectedLabel}<br>${openTasks.length} due</span>
      </label>
    </div>
    ${TRACKER_ITEMS.map((item) => `
      <div class="tracker-item">
        <label>
          <input type="checkbox" data-tracker-id="${item.id}" ${dayState[item.id] ? "checked" : ""} />
          <span>${item.label}</span>
        </label>
      </div>
    `).join("")}
  `;
}

function handleTaskToggle(event) {
  const taskId = event.target?.dataset?.taskId;
  if (!taskId) return;
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.done = event.target.checked;
  task.completedAt = task.done ? new Date().toISOString() : null;
  saveState();
  render();
}

function handleCalendarClick(event) {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  state.selectedDate = button.dataset.date;
  state.viewMonth = toISO(new Date(fromISO(state.selectedDate).getFullYear(), fromISO(state.selectedDate).getMonth(), 1));
  saveState();
  renderCalendar();
  renderTracker();
}

function handleTrackerToggle(event) {
  const id = event.target?.dataset?.trackerId;
  if (!id) return;
  state.tracker[state.selectedDate] = state.tracker[state.selectedDate] || {};
  state.tracker[state.selectedDate][id] = event.target.checked;
  saveState();
}

function addSampleDump() {
  els.quickDump.value = els.quickDump.value.trim()
    ? `${els.quickDump.value.trim()}\n${SAMPLE_DUMP}`
    : SAMPLE_DUMP;
  els.quickDump.focus();
}

function clearCompletedTasks() {
  state.tasks = state.tasks.filter((task) => !task.done);
  saveState();
  render();
}

function resetPlanner() {
  const confirmed = window.confirm("Reset all planner data on this device?");
  if (!confirmed) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  els.quickDump.value = "";
  render();
}

function shiftMonth(delta) {
  const view = fromISO(state.viewMonth);
  const shifted = new Date(view.getFullYear(), view.getMonth() + delta, 1);
  state.viewMonth = toISO(shifted);
  saveState();
  renderCalendar();
}

function exportPlanner() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sprout-planner-${toISO(today)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function emptyState(message) {
  return `
    <div class="empty-state">
      <span data-icon="leaf"></span>
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

function hydrateIcons(root) {
  root.querySelectorAll("[data-icon]").forEach((node) => {
    const icon = ICONS[node.dataset.icon];
    if (icon && node.innerHTML.trim() !== icon.trim()) {
      node.innerHTML = icon;
    }
  });
}

function getTreeType(group) {
  return TREE_TYPES[group] || TREE_TYPES.General;
}

function getGrowthStage(waterCount) {
  if (waterCount <= 1) return { key: "seed", label: "Seed" };
  if (waterCount <= 2) return { key: "sprout", label: "Sprout" };
  if (waterCount <= 4) return { key: "sapling", label: "Sapling" };
  return { key: "tree", label: "Mature" };
}

function renderTreeArt(tree, stage, growth, plantId) {
  const id = `tree-${slugify(plantId)}`;
  const leafStops = `
    <stop offset="0%" stop-color="${tree.leafC}" />
    <stop offset="48%" stop-color="${tree.leafA}" />
    <stop offset="100%" stop-color="${tree.leafB}" />
  `;
  const isSeed = stage.key === "seed";
  const isSprout = stage.key === "sprout";
  const isSapling = stage.key === "sapling";
  const crownScale = isSapling ? 0.72 : 1;

  return `
    <svg class="tree-svg" viewBox="0 0 96 112" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${stage.label} ${tree.name}">
      <defs>
        <linearGradient id="${id}-leaf" x1="18" y1="8" x2="76" y2="86" gradientUnits="userSpaceOnUse">${leafStops}</linearGradient>
        <linearGradient id="${id}-trunk" x1="38" y1="28" x2="62" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${lightenHex(tree.trunk, 24)}" />
          <stop offset="100%" stop-color="${tree.trunk}" />
        </linearGradient>
        <radialGradient id="${id}-soil" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#b9875f" />
          <stop offset="100%" stop-color="#70452f" />
        </radialGradient>
        <radialGradient id="${id}-seed" cx="38%" cy="34%" r="70%">
          <stop offset="0%" stop-color="#c28c55" />
          <stop offset="100%" stop-color="#77472d" />
        </radialGradient>
      </defs>
      <ellipse class="svg-glow" cx="48" cy="57" rx="36" ry="42" fill="${tree.leafC}" opacity="${isSeed ? "0.08" : "0.14"}" />
      ${renderSoil(id)}
      ${isSeed ? renderSeed(id, tree) : ""}
      ${isSprout ? renderSprout(id, tree) : ""}
      ${isSeed || isSprout ? "" : renderTreeBody(id, tree, stage, crownScale, growth)}
    </svg>
  `;
}

function renderSoil(id) {
  return `
    <path class="svg-soil" d="M18 101 C25 94 36 92 48 93 C62 91 76 94 82 101 C73 108 27 108 18 101Z" fill="url(#${id}-soil)" opacity="0.92" />
    <path d="M27 100 C39 97 56 97 70 100" fill="none" stroke="#c59a72" stroke-width="1.5" stroke-linecap="round" opacity="0.55" />
  `;
}

function renderSeed(id, tree) {
  return `
    <path d="M46 94 C47 101 42 105 35 108" fill="none" stroke="#9a6b48" stroke-width="1.7" stroke-linecap="round" opacity="0.6" />
    <path class="svg-seed" d="M36 92 C42 80 61 78 66 88 C59 99 45 101 36 92Z" fill="url(#${id}-seed)" />
    <path d="M43 89 C49 86 56 86 61 88" fill="none" stroke="#e1b783" stroke-width="1.5" stroke-linecap="round" opacity="0.55" />
    <path d="M49 82 C51 76 55 73 61 72" fill="none" stroke="${tree.leafA}" stroke-width="1.8" stroke-linecap="round" opacity="0.42" />
    <ellipse cx="63" cy="71" rx="5.5" ry="3" fill="${tree.leafC}" opacity="0.42" transform="rotate(-22 63 71)" />
  `;
}

function renderSprout(id, tree) {
  return `
    <path class="svg-seed" d="M36 94 C42 84 59 82 64 90 C56 99 45 101 36 94Z" fill="url(#${id}-seed)" opacity="0.88" />
    <path class="svg-stem" d="M49 93 C46 81 52 72 49 58" fill="none" stroke="url(#${id}-trunk)" stroke-width="4.5" stroke-linecap="round" />
    <path d="M48 71 C36 66 28 58 26 48 C38 49 47 56 51 68Z" fill="url(#${id}-leaf)" opacity="0.96" />
    <path d="M51 66 C61 58 70 53 80 54 C77 66 65 73 53 70Z" fill="url(#${id}-leaf)" opacity="0.96" />
    <path d="M35 54 C40 57 45 62 49 67" fill="none" stroke="${tree.leafB}" stroke-width="1.5" stroke-linecap="round" opacity="0.42" />
    <path d="M72 58 C64 60 58 64 53 69" fill="none" stroke="${tree.leafB}" stroke-width="1.5" stroke-linecap="round" opacity="0.42" />
  `;
}

function renderTreeBody(id, tree, stage, scale, growth) {
  const trunkWidth = stage.key === "tree" ? 9 : 6;
  const trunkTop = stage.key === "tree" ? 43 : 57;
  const trunkPath = tree.shape === "palm"
    ? `M45 102 C40 85 43 68 53 ${trunkTop}`
    : `M48 102 C46 83 52 65 48 ${trunkTop}`;
  const branchlessShapes = ["palm", "pine", "cypress"];
  const branches = branchlessShapes.includes(tree.shape) ? "" : `
    <path d="M49 74 C41 67 36 60 31 53" fill="none" stroke="url(#${id}-trunk)" stroke-width="${Math.max(2.3, trunkWidth - 4)}" stroke-linecap="round" opacity="0.72" />
    <path d="M50 70 C58 64 62 57 67 51" fill="none" stroke="url(#${id}-trunk)" stroke-width="${Math.max(2.1, trunkWidth - 5)}" stroke-linecap="round" opacity="0.68" />
  `;

  return `
    <path class="svg-trunk" d="${trunkPath}" fill="none" stroke="url(#${id}-trunk)" stroke-width="${trunkWidth}" stroke-linecap="round" />
    ${renderBarkMarks(tree, trunkTop)}
    ${branches}
    ${renderCrown(id, tree, stage, scale, growth)}
  `;
}

function renderBarkMarks(tree, trunkTop) {
  if (tree.shape !== "birch") {
    return `
      <path d="M50 ${trunkTop + 12} C46 ${trunkTop + 21} 47 ${trunkTop + 33} 45 ${trunkTop + 43}" fill="none" stroke="#5d3c2b" stroke-width="1.1" stroke-linecap="round" opacity="0.26" />
      <path d="M53 ${trunkTop + 24} C55 ${trunkTop + 32} 53 ${trunkTop + 42} 55 ${trunkTop + 53}" fill="none" stroke="#e0b98b" stroke-width="1" stroke-linecap="round" opacity="0.24" />
    `;
  }

  return `
    <path d="M43 67 L53 64" stroke="#4e4b42" stroke-width="1.4" stroke-linecap="round" opacity="0.72" />
    <path d="M44 82 L55 79" stroke="#4e4b42" stroke-width="1.3" stroke-linecap="round" opacity="0.68" />
    <path d="M42 93 L51 91" stroke="#4e4b42" stroke-width="1.2" stroke-linecap="round" opacity="0.64" />
  `;
}

function renderCrown(id, tree, stage, scale, growth) {
  if (tree.shape === "pine") return renderPineCrown(id, tree, stage, scale);
  if (tree.shape === "cypress") return renderCypressCrown(id, tree, stage, scale);
  if (tree.shape === "palm") return renderPalmCrown(id, tree, stage, scale);
  if (tree.shape === "willow") return renderWillowCrown(id, tree, stage, scale);
  if (tree.shape === "poplar") return renderPoplarCrown(id, tree, stage, scale);
  return renderRoundCrown(id, tree, stage, scale, growth);
}

function renderRoundCrown(id, tree, stage, scale, growth) {
  if (stage.key === "tree") return renderMatureRoundCrown(id, tree, growth);

  const mature = stage.key === "tree";
  const offset = mature ? 0 : 8;
  const leafTexture = `
    <circle cx="36" cy="${35 + offset}" r="${2.4 * scale}" fill="${tree.leafC}" opacity="0.55" />
    <circle cx="54" cy="${28 + offset}" r="${2.1 * scale}" fill="${tree.leafC}" opacity="0.46" />
    <circle cx="63" cy="${47 + offset}" r="${2.2 * scale}" fill="${tree.leafB}" opacity="0.2" />
    <circle cx="43" cy="${51 + offset}" r="${2 * scale}" fill="${tree.leafB}" opacity="0.18" />
  `;
  const fruit = mature && (tree.shape === "citrus" || tree.shape === "blossom")
    ? `
      <circle cx="36" cy="${48 + offset}" r="3.4" fill="${tree.accent}" opacity="0.92" />
      <circle cx="58" cy="${43 + offset}" r="3.1" fill="${tree.accent}" opacity="0.88" />
      <circle cx="49" cy="${29 + offset}" r="2.9" fill="${tree.accent}" opacity="0.8" />
    `
    : "";
  const acorns = mature && tree.shape === "oak"
    ? `
      <ellipse cx="37" cy="${52 + offset}" rx="2.4" ry="3.3" fill="${tree.accent}" opacity="0.9" />
      <ellipse cx="57" cy="${50 + offset}" rx="2.2" ry="3" fill="${tree.accent}" opacity="0.75" />
    `
    : "";

  return `
    <g class="svg-crown">
      <ellipse cx="48" cy="${41 + offset}" rx="${25 * scale}" ry="${21 * scale}" fill="url(#${id}-leaf)" />
      <ellipse cx="31" cy="${47 + offset}" rx="${17 * scale}" ry="${15 * scale}" fill="url(#${id}-leaf)" opacity="0.92" />
      <ellipse cx="65" cy="${48 + offset}" rx="${17 * scale}" ry="${15 * scale}" fill="url(#${id}-leaf)" opacity="0.94" />
      <ellipse cx="47" cy="${26 + offset}" rx="${16 * scale}" ry="${14 * scale}" fill="url(#${id}-leaf)" opacity="0.98" />
      ${leafTexture}
      ${fruit}
      ${acorns}
    </g>
  `;
}

function renderMatureRoundCrown(id, tree, growth) {
  const isBlossom = tree.shape === "blossom";
  const isCitrus = tree.shape === "citrus";
  const isOak = tree.shape === "oak";
  const ornaments = isBlossom || isCitrus
    ? `
      <circle cx="34" cy="48" r="3.2" fill="${tree.accent}" opacity="0.92" />
      <circle cx="58" cy="42" r="3" fill="${tree.accent}" opacity="0.88" />
      <circle cx="48" cy="27" r="2.7" fill="${tree.accent}" opacity="0.78" />
      <circle cx="67" cy="58" r="2.5" fill="${tree.accent}" opacity="0.72" />
    `
    : "";
  const acorns = isOak
    ? `
      <g opacity="0.9">
        <ellipse cx="36" cy="56" rx="2.3" ry="3.3" fill="${tree.accent}" />
        <path d="M33.8 53.6 H38.2" stroke="#654329" stroke-width="1.1" stroke-linecap="round" />
        <ellipse cx="61" cy="54" rx="2.1" ry="3" fill="${tree.accent}" opacity="0.78" />
        <path d="M59 51.8 H63" stroke="#654329" stroke-width="1" stroke-linecap="round" opacity="0.78" />
      </g>
    `
    : "";

  return `
    <g class="svg-crown mature-crown">
      <path d="M47 12 C58 12 65 18 67 27 C78 29 84 39 80 51 C88 60 82 74 69 77 C62 88 45 88 38 80 C25 83 14 73 18 60 C9 51 14 35 27 33 C29 20 36 13 47 12Z" fill="url(#${id}-leaf)" opacity="0.98" />
      <path d="M25 39 C29 27 39 23 50 27 C57 18 71 22 72 35 C82 42 79 56 68 61 C64 72 49 73 43 64 C32 68 21 61 23 49" fill="${tree.leafA}" opacity="0.42" />
      <path d="M30 63 C41 72 56 72 68 63" fill="none" stroke="${tree.leafB}" stroke-width="2" stroke-linecap="round" opacity="0.22" />
      <path d="M35 34 C42 30 51 30 58 35" fill="none" stroke="${tree.leafC}" stroke-width="2.1" stroke-linecap="round" opacity="0.34" />
      <circle cx="31" cy="47" r="2.5" fill="${tree.leafC}" opacity="0.46" />
      <circle cx="53" cy="33" r="2.7" fill="${tree.leafC}" opacity="0.42" />
      <circle cx="67" cy="52" r="2.4" fill="${tree.leafB}" opacity="0.18" />
      <circle cx="43" cy="67" r="2.2" fill="${tree.leafB}" opacity="0.18" />
      ${ornaments}
      ${acorns}
    </g>
  `;
}

function renderPineCrown(id, tree, stage, scale) {
  if (stage.key === "tree") return renderMaturePineCrown(id, tree);

  const offset = stage.key === "tree" ? 0 : 10;
  const s = scale;
  return `
    <g class="svg-crown">
      <path d="M48 ${16 + offset} L73 ${59 + offset} H23Z" fill="url(#${id}-leaf)" opacity="0.98" />
      <path d="M48 ${35 + offset} L79 ${82 + offset} H17Z" fill="url(#${id}-leaf)" opacity="0.95" transform="translate(${48 - 48 * s} ${72 - 72 * s}) scale(${s})" />
      <path d="M48 ${52 + offset} L84 ${99 + offset} H12Z" fill="url(#${id}-leaf)" opacity="0.9" transform="translate(${48 - 48 * s} ${86 - 86 * s}) scale(${s})" />
      <path d="M38 ${49 + offset} C45 ${53 + offset} 52 ${53 + offset} 59 ${49 + offset}" fill="none" stroke="${tree.leafC}" stroke-width="1.4" stroke-linecap="round" opacity="0.38" />
      <path d="M31 ${71 + offset} C44 ${76 + offset} 56 ${76 + offset} 69 ${71 + offset}" fill="none" stroke="${tree.leafC}" stroke-width="1.5" stroke-linecap="round" opacity="0.34" />
    </g>
  `;
}

function renderMaturePineCrown(id, tree) {
  return `
    <g class="svg-crown mature-crown">
      <path d="M48 13 L66 45 H58 L76 73 H65 L84 99 H12 L31 73 H20 L38 45 H30Z" fill="url(#${id}-leaf)" opacity="0.98" />
      <path d="M48 20 L58 43 H52 L66 67 H58 L70 91 H26 L38 67 H31 L44 43 H38Z" fill="${tree.leafA}" opacity="0.36" />
      <path d="M34 54 C42 57 54 57 62 54" fill="none" stroke="${tree.leafC}" stroke-width="1.6" stroke-linecap="round" opacity="0.34" />
      <path d="M26 78 C40 82 56 82 70 78" fill="none" stroke="${tree.leafC}" stroke-width="1.8" stroke-linecap="round" opacity="0.32" />
      <path d="M48 23 C47 42 49 65 48 91" fill="none" stroke="${tree.leafB}" stroke-width="1.3" stroke-linecap="round" opacity="0.22" />
    </g>
  `;
}

function renderCypressCrown(id, tree, stage, scale) {
  if (stage.key === "tree") return renderMatureCypressCrown(id, tree);

  const offset = stage.key === "tree" ? 0 : 9;
  return `
    <g class="svg-crown">
      <path d="M48 ${13 + offset} C65 ${31 + offset} 66 ${74 + offset} 48 ${92 + offset} C30 ${74 + offset} 31 ${31 + offset} 48 ${13 + offset}Z" fill="url(#${id}-leaf)" opacity="0.96" transform="translate(${48 - 48 * scale} ${58 - 58 * scale}) scale(${scale})" />
      <path d="M48 ${24 + offset} C55 ${39 + offset} 55 ${66 + offset} 48 ${82 + offset}" fill="none" stroke="${tree.leafC}" stroke-width="1.4" stroke-linecap="round" opacity="0.38" />
    </g>
  `;
}

function renderMatureCypressCrown(id, tree) {
  return `
    <g class="svg-crown mature-crown">
      <path d="M48 10 C66 27 69 72 48 99 C27 72 30 27 48 10Z" fill="url(#${id}-leaf)" opacity="0.98" />
      <path d="M48 19 C58 36 60 66 48 89 C37 66 38 36 48 19Z" fill="${tree.leafA}" opacity="0.34" />
      <path d="M48 24 C52 42 52 64 48 84" fill="none" stroke="${tree.leafC}" stroke-width="1.5" stroke-linecap="round" opacity="0.36" />
    </g>
  `;
}

function renderPalmCrown(id, tree, stage, scale) {
  if (stage.key === "tree") return renderMaturePalmCrown(id, tree);

  const y = stage.key === "tree" ? 41 : 55;
  const s = stage.key === "tree" ? 1 : scale;
  return `
    <g class="svg-crown" transform="translate(${48 - 48 * s} ${y - y * s}) scale(${s})">
      <path d="M50 ${y} C35 ${y - 18} 23 ${y - 21} 10 ${y - 17} C23 ${y - 5} 37 ${y - 2} 50 ${y}" fill="url(#${id}-leaf)" />
      <path d="M50 ${y} C60 ${y - 22} 75 ${y - 28} 88 ${y - 25} C78 ${y - 8} 64 ${y - 1} 50 ${y}" fill="url(#${id}-leaf)" opacity="0.96" />
      <path d="M50 ${y} C35 ${y + 2} 24 ${y + 10} 16 ${y + 22} C31 ${y + 23} 43 ${y + 13} 50 ${y}" fill="url(#${id}-leaf)" opacity="0.92" />
      <path d="M50 ${y} C63 ${y + 1} 76 ${y + 9} 84 ${y + 21} C68 ${y + 23} 56 ${y + 12} 50 ${y}" fill="url(#${id}-leaf)" opacity="0.94" />
      <path d="M50 ${y} C49 ${y - 15} 53 ${y - 24} 60 ${y - 32} C66 ${y - 18} 62 ${y - 6} 50 ${y}" fill="url(#${id}-leaf)" opacity="0.88" />
    </g>
  `;
}

function renderMaturePalmCrown(id, tree) {
  return `
    <g class="svg-crown mature-crown">
      <path d="M50 42 C34 20 18 18 6 25 C22 39 36 44 50 42Z" fill="url(#${id}-leaf)" />
      <path d="M50 42 C62 15 78 9 91 15 C81 35 65 43 50 42Z" fill="url(#${id}-leaf)" opacity="0.96" />
      <path d="M50 43 C32 43 19 52 11 67 C29 68 43 56 50 43Z" fill="url(#${id}-leaf)" opacity="0.92" />
      <path d="M50 43 C67 43 82 52 89 67 C70 69 57 56 50 43Z" fill="url(#${id}-leaf)" opacity="0.94" />
      <path d="M50 42 C49 24 55 12 66 4 C71 24 64 37 50 42Z" fill="url(#${id}-leaf)" opacity="0.88" />
      <g fill="none" stroke="${tree.leafC}" stroke-width="1.3" stroke-linecap="round" opacity="0.34">
        <path d="M50 42 C33 32 20 27 9 25" />
        <path d="M50 42 C65 29 77 20 90 16" />
        <path d="M50 43 C33 49 22 57 12 67" />
        <path d="M50 43 C66 49 78 58 88 67" />
      </g>
    </g>
  `;
}

function renderWillowCrown(id, tree, stage, scale) {
  if (stage.key === "tree") return renderMatureWillowCrown(id, tree);

  const offset = stage.key === "tree" ? 0 : 7;
  const strands = stage.key === "tree" ? `
    <path d="M29 ${44 + offset} C26 ${60 + offset} 26 ${74 + offset} 20 ${88 + offset}" />
    <path d="M39 ${38 + offset} C36 ${57 + offset} 38 ${76 + offset} 31 ${94 + offset}" />
    <path d="M55 ${38 + offset} C58 ${58 + offset} 55 ${76 + offset} 62 ${94 + offset}" />
    <path d="M67 ${46 + offset} C72 ${62 + offset} 72 ${78 + offset} 78 ${90 + offset}" />
  ` : "";

  return `
    <g class="svg-crown">
      <ellipse cx="48" cy="${42 + offset}" rx="${28 * scale}" ry="${24 * scale}" fill="url(#${id}-leaf)" opacity="0.94" />
      <ellipse cx="35" cy="${51 + offset}" rx="${16 * scale}" ry="${22 * scale}" fill="url(#${id}-leaf)" opacity="0.78" />
      <ellipse cx="62" cy="${51 + offset}" rx="${16 * scale}" ry="${22 * scale}" fill="url(#${id}-leaf)" opacity="0.78" />
      <g fill="none" stroke="${tree.leafB}" stroke-width="2.1" stroke-linecap="round" opacity="0.45">${strands}</g>
    </g>
  `;
}

function renderMatureWillowCrown(id, tree) {
  return `
    <g class="svg-crown mature-crown">
      <ellipse cx="48" cy="39" rx="29" ry="25" fill="url(#${id}-leaf)" opacity="0.96" />
      <ellipse cx="34" cy="54" rx="17" ry="30" fill="url(#${id}-leaf)" opacity="0.78" />
      <ellipse cx="62" cy="54" rx="17" ry="30" fill="url(#${id}-leaf)" opacity="0.78" />
      <g fill="none" stroke="${tree.leafB}" stroke-width="2" stroke-linecap="round" opacity="0.48">
        <path d="M27 42 C24 58 25 76 19 93" />
        <path d="M37 35 C34 57 36 78 29 100" />
        <path d="M49 32 C47 55 49 79 45 101" />
        <path d="M58 36 C62 59 58 78 66 100" />
        <path d="M69 44 C75 62 73 80 80 94" />
      </g>
      <path d="M31 37 C42 32 55 32 65 38" fill="none" stroke="${tree.leafC}" stroke-width="2" stroke-linecap="round" opacity="0.34" />
    </g>
  `;
}

function renderPoplarCrown(id, tree, stage, scale) {
  if (stage.key === "tree") return renderMaturePoplarCrown(id, tree);

  const offset = stage.key === "tree" ? 0 : 8;
  return `
    <g class="svg-crown">
      <ellipse cx="48" cy="${48 + offset}" rx="${18 * scale}" ry="${39 * scale}" fill="url(#${id}-leaf)" opacity="0.98" />
      <ellipse cx="39" cy="${58 + offset}" rx="${12 * scale}" ry="${26 * scale}" fill="url(#${id}-leaf)" opacity="0.74" />
      <ellipse cx="58" cy="${58 + offset}" rx="${12 * scale}" ry="${26 * scale}" fill="url(#${id}-leaf)" opacity="0.78" />
      <path d="M48 ${25 + offset} C42 ${44 + offset} 43 ${66 + offset} 48 ${87 + offset}" fill="none" stroke="${tree.leafC}" stroke-width="1.3" stroke-linecap="round" opacity="0.42" />
    </g>
  `;
}

function renderMaturePoplarCrown(id, tree) {
  return `
    <g class="svg-crown mature-crown">
      <path d="M48 10 C64 23 70 52 62 78 C58 91 38 91 34 78 C26 52 32 23 48 10Z" fill="url(#${id}-leaf)" opacity="0.98" />
      <ellipse cx="40" cy="56" rx="13" ry="31" fill="${tree.leafA}" opacity="0.36" />
      <ellipse cx="57" cy="56" rx="13" ry="31" fill="${tree.leafB}" opacity="0.2" />
      <path d="M48 19 C42 39 43 62 48 83" fill="none" stroke="${tree.leafC}" stroke-width="1.5" stroke-linecap="round" opacity="0.38" />
    </g>
  `;
}

function lightenHex(hex, amount) {
  const clean = hex.replace("#", "");
  const number = Number.parseInt(clean, 16);
  const red = Math.min(255, (number >> 16) + amount);
  const green = Math.min(255, ((number >> 8) & 255) + amount);
  const blue = Math.min(255, (number & 255) + amount);
  return `#${[red, green, blue].map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function sortTasks(a, b) {
  if (b.urgencyScore !== a.urgencyScore) return b.urgencyScore - a.urgencyScore;
  if (a.dueDate && b.dueDate) return fromISO(a.dueDate) - fromISO(b.dueDate);
  if (a.dueDate) return -1;
  if (b.dueDate) return 1;
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function urgencyLabel(value) {
  return {
    now: "Do now",
    soon: "Soon",
    later: "Later",
  }[value];
}

function urgencySymbol(value) {
  return {
    now: "!",
    soon: ">",
    later: "...",
  }[value];
}

function formatDue(iso) {
  const date = fromISO(iso);
  const diff = daysBetween(today, date);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff < 0) return "Overdue";
  return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(date);
}

function formatFullDate(date) {
  return new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);
}

function titleCase(value) {
  return value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return startOfDay(next);
}

function endOfWeek(date) {
  return addDays(date, 6 - date.getDay());
}

function nextWeekday(date, label) {
  const index = {
    sun: 0,
    sunday: 0,
    mon: 1,
    monday: 1,
    tue: 2,
    tues: 2,
    tuesday: 2,
    wed: 3,
    wednesday: 3,
    thu: 4,
    thur: 4,
    thurs: 4,
    thursday: 4,
    fri: 5,
    friday: 5,
    sat: 6,
    saturday: 6,
  }[label];

  const delta = (index - date.getDay() + 7) % 7 || 7;
  return addDays(date, delta);
}

function daysBetween(a, b) {
  const dayMs = 24 * 60 * 60 * 1000;
  return Math.round((startOfDay(b) - startOfDay(a)) / dayMs);
}

function toISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function fromISO(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function normalizeYear(year) {
  return year < 100 ? 2000 + year : year;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

boot();
