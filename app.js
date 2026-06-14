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
  priorityStack: document.querySelector("#priorityStack"),
  groupStack: document.querySelector("#groupStack"),
  monthLabel: document.querySelector("#monthLabel"),
  prevMonthButton: document.querySelector("#prevMonthButton"),
  nextMonthButton: document.querySelector("#nextMonthButton"),
  calendarGrid: document.querySelector("#calendarGrid"),
  trackerRow: document.querySelector("#trackerRow"),
  stepsList: document.querySelector("#stepsList"),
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

  els.groupStack.addEventListener("change", handleTaskToggle);
  els.stepsList.addEventListener("click", handleStepClick);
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
      const group = inferGroup(`${text} ${explicitName} ${tags.join(" ")}`);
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
  renderOrganizer();
  renderCalendar();
  renderTracker();
  renderSteps();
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
      const growth = Math.min(1, 0.14 + plant.waterCount * 0.12);
      const watered = plant.id === state.lastWateredPlantId ? " watered" : "";

      return `
        <article class="plant-card${watered}">
          <div class="plant-art" style="--growth: ${growth.toFixed(2)}">
            <div class="stem"></div>
            <div class="leaf leaf-left"></div>
            <div class="leaf leaf-right"></div>
            <div class="bud"></div>
            <div class="pot"></div>
          </div>
          <div class="plant-meta">
            <h3>${escapeHtml(plant.name)}</h3>
            <p>${escapeHtml(plant.lastNote)}</p>
            <div class="plant-stats">
              <span class="stat-pill">${plant.waterCount} waterings</span>
              <span class="stat-pill">${openCount} open</span>
              <span class="stat-pill">${Math.round(growth * 100)}% grown</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderOrganizer() {
  const openTasks = state.tasks.filter((task) => !task.done);
  const counts = {
    now: openTasks.filter((task) => task.urgency === "now").length,
    soon: openTasks.filter((task) => task.urgency === "soon").length,
    later: openTasks.filter((task) => task.urgency === "later").length,
  };

  els.priorityStack.innerHTML = `
    <div class="priority-card priority-now"><span>Do now</span><strong>${counts.now}</strong></div>
    <div class="priority-card priority-soon"><span>Soon</span><strong>${counts.soon}</strong></div>
    <div class="priority-card priority-later"><span>Later</span><strong>${counts.later}</strong></div>
  `;

  if (!openTasks.length) {
    els.groupStack.innerHTML = emptyState("Nothing open. Dump a thought or enjoy the rare quiet.");
    return;
  }

  const groups = groupBy(openTasks, "group");
  els.groupStack.innerHTML = Object.entries(groups)
    .sort((a, b) => b[1].length - a[1].length)
    .map(([group, tasks]) => `
      <div class="group-block">
        <div class="group-title">
          <span>${escapeHtml(group)}</span>
          <span>${tasks.length}</span>
        </div>
        ${tasks
          .sort(sortTasks)
          .map(renderTaskCard)
          .join("")}
      </div>
    `)
    .join("");
}

function renderTaskCard(task) {
  return `
    <label class="task-card" data-task-card="${task.id}">
      <input type="checkbox" data-task-id="${task.id}" ${task.done ? "checked" : ""} />
      <span>
        <p>${escapeHtml(task.text)}</p>
        <span class="task-card-meta">
          <span class="urgency-pill urgency-${task.urgency}">${urgencyLabel(task.urgency)}</span>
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

function renderSteps() {
  if (!state.plants.length) {
    els.stepsList.innerHTML = emptyState("Next steps appear once a project plant exists.");
    return;
  }

  els.stepsList.innerHTML = state.plants
    .map((plant) => {
      const task = state.tasks
        .filter((item) => item.projectId === plant.id && !item.done)
        .sort(sortTasks)[0];
      const fallback = "Name the smallest visible action and drop it in the square.";

      return `
        <article class="step-card">
          <div class="step-card-header">
            <div>
              <h3>${escapeHtml(plant.name)}</h3>
              <p>${escapeHtml(task ? task.text : fallback)}</p>
            </div>
            <span class="urgency-pill urgency-${task ? task.urgency : "later"}">${task ? urgencyLabel(task.urgency) : "Ready"}</span>
          </div>
          ${task && task.dueDate ? `<p>Target: ${escapeHtml(formatDue(task.dueDate))}</p>` : ""}
          ${task ? `<button class="chip-button" data-complete-step="${task.id}"><span data-icon="check"></span>Mark done</button>` : ""}
        </article>
      `;
    })
    .join("");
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

function handleStepClick(event) {
  const button = event.target.closest("[data-complete-step]");
  if (!button) return;
  const task = state.tasks.find((item) => item.id === button.dataset.completeStep);
  if (!task) return;
  task.done = true;
  task.completedAt = new Date().toISOString();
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

function groupBy(items, key) {
  return items.reduce((groups, item) => {
    groups[item[key]] = groups[item[key]] || [];
    groups[item[key]].push(item);
    return groups;
  }, {});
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
