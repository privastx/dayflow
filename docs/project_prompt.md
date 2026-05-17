# DayFlow Project Prompt

## Objective

Build a simple software project for beginners to learn software development concepts.

- **App name:** DayFlow
- **Purpose:** The application is a simple single-day scheduler that lets users plan their daily tasks, track completion, and see which task they should be doing right now.

---

## Learning Objectives

From looking at this repo and its artifacts, users will understand:

- frontend/backend separation
- CRUD operations
- API design
- AI-assisted development workflows
- JSON data structures
- persistence
- Git commits and branching
- timezone handling and DST

---

## Features

Users can:

- **view tasks** — `GET /api/tasks`
- **add tasks** — `POST /api/tasks`
- **update tasks** — `PUT /api/tasks/:id`
- **delete tasks** — `DELETE /api/tasks/:id`
- **mark tasks as completed** — `PATCH /api/tasks/:id/complete`
- **set current task manually** — `PATCH /api/tasks/current`
- **check current time and auto-highlight task** — `POST /api/tasks/check-time`

### Time-based Task Highlighting

The app automatically determines which task the user should be doing based on the current time:

- The frontend calculates the current time in the `America/Chicago` timezone (CST/CDT) using `Intl.DateTimeFormat`
- The frontend sends this time to the backend via `POST /api/tasks/check-time` with `{ current_time: "HH:MM" }`
- The backend finds the task with the latest `hour` that is `<=` the current time
- The backend updates `current_task` in `tasks.json` to that task's name
- The frontend reloads tasks and highlights the matching row with the `current-task` CSS class

This check happens:
1. On page load
2. Every 10 seconds (via `setInterval`)
3. After adding a task
4. After deleting a task
5. When the user clicks the "Refresh" button

### Clock Display

The app displays a live clock in the header showing the current time in `America/Chicago` timezone (CST/CDT). The clock updates every second.

---

## Out of Scope

The app intentionally avoids:

- authentication
- databases
- recurring schedules
- monthly calendars
- notifications
- advanced frameworks
- unnecessary abstractions

---

## Architecture

The architecture should clearly separate:

- frontend
- backend
- data storage

### Project Structure

```
dayflow/
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── backend/
│   ├── api.js
│   └── schedulerStore.js
│
├── data/
│   └── tasks.json
│
├── prompts/
│
└── README.md
```

### Architectural Rules

1. **`frontend/`** — Contains only UI-related code.

   - rendering tasks
   - handling clicks/forms
   - updating the DOM
   - making fetch requests to the API

2. **`backend/api.js`** — Express web server that exposes REST API endpoints.

   - Acts as the "receptionist" — receives requests and directs them to the right place
   - Serves static files from `frontend/`
   - Parses JSON request bodies
   - Routes requests to `schedulerStore.js` functions

3. **`backend/schedulerStore.js`** — Contains business logic and data operations.

   - Acts as the "brain" — knows how to work with tasks
   - Handles loading/saving data to `tasks.json`
   - Contains all task manipulation logic

4. **`data/tasks.json`** — Acts as the persistence layer and source of truth.

### Data Flow

```
User interacts with the frontend — clicks a button, fills out a form
       │
       ▼
Frontend (app.js) sends an HTTP request — fetch() to an API endpoint
       │
       ▼
Backend (api.js) receives the request and routes it to the appropriate handler
       │
       ▼
Backend calls business logic — schedulerStore.js functions
       │
       ▼
SchedulerStore reads/writes data — tasks.json
       │
       ▼
Response flows back — data travels back through the same layers to the frontend
       │
       ▼
Frontend updates the UI — re-renders the task list
```

---

## Git Workflow

The application should evolve incrementally through Git commits. Each commit should introduce only **ONE** major software engineering concept.

**Suggested commit sequence:**

1. Initialize project structure
2. Add JSON data structure
3. Build static HTML shell
4. Add CSS styling
5. Load and render tasks
6. Add add task functionality
7. Add update task functionality
8. Add delete task functionality
9. Add mark complete functionality
10. Add persistence (saveTasks)
11. Extract business logic to schedulerStore.js
12. Convert to Express API
13. Connect frontend to API
14. Add time-based task highlighting
15. Add clock display
16. Add request/data flow documentation

---

## Code Guidelines

The intended audience may have little or no development experience. Code should therefore:

- prioritize readability over optimization
- avoid advanced abstractions
- avoid frameworks initially
- include comments explaining software concepts
- keep functions small and understandable
- use `var` instead of `let`/`const` for consistency with the educational style

### Technology Stack

Use:

- HTML
- CSS
- Vanilla JavaScript

Only introduce Node.js and Express later in the project evolution.

---

## README Requirements

The README should teach:

- application architecture
- request/data flow
- purpose of each folder
- purpose of each commit
- how frontend/backend/data layers interact
- API endpoints
- data structure
- how to get started

Include diagrams where useful.

---

## Visual Learning Goals

The app should visually help users understand:

- state
- persistence
- CRUD
- APIs
- software layering
- data flow

The learner should always be able to answer: *"What happens when I click this button?"*

---

## Data Schema

```json
{
  "name": "Bob",
  "current_task": "",
  "tasks": [
    {
      "id": 1,
      "task_name": "wake up",
      "hour": "07:00",
      "completed": false
    },
    {
      "id": 2,
      "task_name": "eat breakfast",
      "hour": "07:10",
      "completed": false
    }
  ]
}
```

Each task has:

- `id` — a unique number
- `task_name` — the name of the task
- `hour` — the time the task is scheduled (HH:MM format, 24-hour)
- `completed` — whether the task is done (true/false)

`current_task` — the name of the task the user should be doing right now (auto-calculated or manually set)

---

## Architecture Diagram

```
┌─────────────┐
│  Frontend   │
│  (UI Layer) │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Backend   │
│ (Logic/API) │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│    Data     │
│ (tasks.json)│
└─────────────┘
```

---

## Implementation Details

### Frontend (`frontend/app.js`)

Key functions:

- `loadTasks()` — Fetches tasks from `GET /api/tasks` and updates the UI
- `checkCurrentTime()` — Calculates current CST/CDT time and sends it to `POST /api/tasks/check-time`
- `renderTasks()` — Creates DOM elements for each task, sorts by time, applies `completed` and `current-task` CSS classes
- `toggleComplete(taskId)` — Sends `PATCH /api/tasks/:id/complete`
- `deleteTask(taskId)` — Sends `DELETE /api/tasks/:id`
- `editTask(taskId)` — Prompts user for new name/time, sends `PUT /api/tasks/:id`
- `updateClock()` — Updates the clock display every second
- `getCurrentCSTTime()` — Helper that uses `Intl.DateTimeFormat` with `America/Chicago` timezone to get HH:MM
- `getCurrentCSTTimeString()` — Helper that uses `Intl.DateTimeFormat` with `America/Chicago` timezone to get HH:MM:SS

Important: The frontend calculates the current time using the browser's built-in timezone conversion (`Intl.DateTimeFormat` with `timeZone: 'America/Chicago'`). This automatically handles DST — CST (UTC-6) in winter and CDT (UTC-5) in summer. The frontend sends this time to the backend so both sides use the same clock reference, avoiding clock mismatch issues.

### Backend API (`backend/api.js`)

Express server on port 3000. Endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Returns all tasks and `current_task` |
| POST | `/api/tasks` | Creates a new task |
| PUT | `/api/tasks/:id` | Updates a task's name and/or time |
| DELETE | `/api/tasks/:id` | Deletes a task |
| PATCH | `/api/tasks/:id/complete` | Toggles task completion |
| PATCH | `/api/tasks/current` | Sets `current_task` by task name |
| POST | `/api/tasks/check-time` | Auto-determines current task based on time |

The server serves static files from `frontend/` and parses JSON request bodies.

### Backend Store (`backend/schedulerStore.js`)

Key functions:

- `loadTasks()` — Reads and parses `tasks.json`
- `saveTasks(data)` — Writes data to `tasks.json` as formatted JSON
- `addTask(taskName, hour)` — Creates a new task with auto-incremented ID
- `updateTask(taskId, updates)` — Updates task properties by ID
- `deleteTask(taskId)` — Removes a task by ID
- `toggleComplete(taskId)` — Flips the `completed` boolean
- `setCurrentTask(taskName)` — Sets `current_task` by name (validates task exists)
- `checkAndUpdateCurrentTime(currentTime)` — Finds the task with the latest `hour <= currentTime` and sets it as `current_task`. Accepts `currentTime` from the frontend; falls back to server-side calculation if not provided.

### Timezone Handling

Both frontend and backend use `Intl.DateTimeFormat` with `timeZone: 'America/Chicago'` instead of hardcoding UTC-6. This is critical because:

- CST (Central Standard Time) is UTC-6 (November to March)
- CDT (Central Daylight Time) is UTC-5 (March to November)
- Hardcoding UTC-6 causes the app to be off by one hour during DST

The frontend calculates the time and sends it to the backend, ensuring both sides use the same reference. This also avoids clock mismatch issues when the frontend and backend run on different machines with different system clocks.

---

## Running the App

```bash
npm install
npm start
```

Visit `http://localhost:3000` in your browser.