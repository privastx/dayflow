# DayFlow Git Commit Plan

Each commit introduces **ONE** major software engineering concept.

---

1. **Initialize project structure** — Create folder layout (`frontend/`, `backend/`, `data/`, `prompts/`), add empty `README.md`

2. **Add JSON data structure** — Create `data/tasks.json` with sample tasks, explain data schema

3. **Build static HTML shell** — `frontend/index.html` with basic layout, introduce HTML structure

4. **Add CSS styling** — `frontend/styles.css`, introduce styling and visual hierarchy

5. **Load and render tasks** — `frontend/app.js` reads `tasks.json`, displays tasks in DOM, introduce DOM manipulation

6. **Add add task functionality** — Form to create new tasks, introduce event handling and form inputs

7. **Add update task functionality** — Edit task names/times, introduce state management

8. **Add delete task functionality** — Remove tasks from list, introduce array filtering

9. **Add mark complete functionality** — Toggle completion state, introduce state visualization

10. **Add persistence (saveTasks)** — `backend/schedulerStore.js` writes changes back to `tasks.json`, introduce file system operations

11. **Extract business logic** — Move CRUD operations into `schedulerStore.js` (`loadTasks`, `getTasks`, `addTask`, `updateTask`, `deleteTask`, `saveTasks`), introduce separation of concerns

12. **Convert to Express API** — `backend/api.js` with HTTP endpoints, introduce real API concepts

13. **Connect frontend to API** — Replace file reads with `fetch()` calls, introduce HTTP request/response cycle

14. **Add time-based task highlighting** — Implement auto-detection of current task based on time:
    - Add `checkAndUpdateCurrentTime()` to `schedulerStore.js` — finds task with latest `hour <= currentTime`
    - Add `POST /api/tasks/check-time` endpoint to `api.js`
    - Add `checkCurrentTime()` to `frontend/app.js` — calculates current time, sends to backend, reloads tasks
    - Add `current-task` CSS class to highlight the active task row
    - Frontend calculates time using `Intl.DateTimeFormat` with `timeZone: 'America/Chicago'`
    - Frontend sends time to backend to avoid clock mismatch between client and server
    - Check runs on page load, every 10 seconds, after adding/deleting tasks, and on Refresh button click

15. **Add clock display** — Show live clock in header:
    - Add `getCurrentCSTTimeString()` helper to `frontend/app.js` using `Intl.DateTimeFormat`
    - Add `updateClock()` function that updates the clock every second
    - Add clock element to `frontend/index.html`

16. **Add manual current task setting** — Allow setting `current_task` by name:
    - Add `setCurrentTask()` to `schedulerStore.js`
    - Add `PATCH /api/tasks/current` endpoint to `api.js`

17. **Add request/data flow documentation** — Update `README.md` with architecture diagrams, data flow explanation