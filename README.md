# Sprout Planner

Sprout Planner is a simple browser-based planning prototype. It lets a user dump quick thoughts into one central text box, then organizes them by urgency and task type. Each project becomes a plant in the Idea Garden; updating the project waters it and grows it from a seed into a category-specific tree.

## How to Run

Option 1: open `index.html` directly in a browser.

Option 2: run a local server from this folder:

```bash
python -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## Features

- Quick text dump for tasks and ideas
- Heuristic AI-style organization by urgency
- Similar tasks grouped by category
- Focus panel that sorts every open task into Do Now, Soon, or Later
- Idea Garden with seed-to-tree growth stages
- Different task categories map to different tree types
- Daily tracker and calendar
- Local browser storage, so data persists on the same device
- Responsive layout for desktop and mobile

## Files

- `index.html` - app structure
- `styles.css` - visual design and responsive layout
- `app.js` - planner logic, task parsing, persistence, tree rendering
- `assets/sprout-logo.png` - app logo
