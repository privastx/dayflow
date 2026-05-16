# DayFlow Project Prompt

## Objective

Build a simple software project for beginners to learn software development concepts.

- **App name:** DayFlow
- **Purpose:** The application is a simple single-day scheduler, relatable for users to plan their daily tasks.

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

---

## Features

Users can:

- **view tasks** — `GET /api/tasks`
- **add tasks** — `POST /api/tasks`
- **update tasks** — `PUT /api/tasks/:id`
- **delete tasks** — `DELETE /api/tasks/:id`
- **mark tasks as completed** — `PATCH /api/tasks/:id/complete`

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

2. **`backend/api.js`** — Acts as the application's backend interface.

   - Initially this simulates backend behavior with local function calls.
   - Later this can evolve into real HTTP endpoints.

3. **`backend/schedulerStore.js`** — Contains business logic and data operations:

   - `loadTasks()`
   - `getTasks()`
   - `addTask()`
   - `updateTask()`
   - `deleteTask()`
   - `saveTasks()`

4. **`data/tasks.json`** — Acts as the persistence layer and source of truth.

---

## Git Workflow

The application should evolve incrementally through Git commits. Each commit should introduce only **ONE** major software engineering concept.

**Examples:**

- initialize project structure
- load JSON data
- render tasks
- add create task functionality
- add update task functionality
- add delete task functionality
- add persistence
- convert simulated backend into Express API

---

## Code Guidelines

The intended audience may have little or no development experience. Code should therefore:

- prioritize readability over optimization
- avoid advanced abstractions
- avoid frameworks initially
- include comments explaining software concepts
- keep functions small and understandable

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