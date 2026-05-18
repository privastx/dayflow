# DayFlow

A simple single-day scheduler designed to teach software development concepts.

![Screenshot](screenshot.png)

## Overview

DayFlow is a web application that helps you plan your daily tasks. It was built as an educational project to demonstrate fundamental software engineering concepts including:

- Frontend/backend separation
- CRUD operations (Create, Read, Update, Delete)
- REST API design
- JSON data structures
- Data persistence
- Git workflows

## Project Structure

```
dayflow/
│
├── frontend/           # User interface code
│   ├── index.html      # HTML structure
│   ├── styles.css      # Styling and visual design
│   └── app.js          # Frontend JavaScript (DOM manipulation, API calls)
│
├── backend/            # Server-side code
│   ├── api.js          # Express API server (HTTP endpoints)
│   └── schedulerStore.js  # Business logic and data operations
│
├── data/               # Data storage
│   └── tasks.json      # JSON file that stores all task data
│
├── package.json        # Node.js project configuration
│
└── README.md           # This file
```

## Architecture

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

## How It Works

### Request/Data Flow

1. **User interacts with the frontend** — clicks a button, fills out a form
2. **Frontend sends an HTTP request** — `app.js` uses `fetch()` to call an API endpoint
3. **Backend receives the request** — `api.js` routes the request to the appropriate handler
4. **Backend calls business logic** — `api.js` calls functions from `schedulerStore.js`
5. **SchedulerStore reads/writes data** — `schedulerStore.js` reads from or writes to `data/tasks.json`
6. **Response flows back** — Data travels back through the same layers to the frontend
7. **Frontend updates the UI** — `app.js` receives the response and updates the DOM

### Example: Adding a Task

```
User clicks "Add Task"
       │
       ▼
Frontend (app.js) sends POST /api/tasks with task data
       │
       ▼
Backend (api.js) receives the request and calls schedulerStore.addTask()
       │
       ▼
SchedulerStore (schedulerStore.js) creates a new task object and saves it to tasks.json
       │
       ▼
Response sent back to frontend with the new task
       │
       ▼
Frontend re-renders the task list to show the new task
```

## API Endpoints

| Method | Endpoint                    | Description                  |
|--------|-----------------------------|------------------------------|
| GET    | `/api/tasks`                | View all tasks               |
| POST   | `/api/tasks`                | Add a new task               |
| PUT    | `/api/tasks/:id`            | Update a task                |
| DELETE | `/api/tasks/:id`            | Delete a task                |
| PATCH  | `/api/tasks/:id/complete`   | Toggle task completion       |

## Data Structure

Tasks are stored in `data/tasks.json`:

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
    }
  ]
}
```

Each task has:
- `id` — a unique number
- `task_name` — the name of the task
- `hour` — the time the task is scheduled (HH:MM format)
- `completed` — whether the task is done (true/false)

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm (comes with Node.js)

### Installation

```bash
# Install dependencies
npm install

# Start the server
npm start
```

### Open the App

Visit `http://localhost:3000` in your browser.

### Optional: Install Node.js with nvm

If you don't have Node.js installed, [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) is a convenient way to manage versions:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash
source ~/.bashrc
nvm install --lts
```

## Learning Path

This project was built incrementally through Git commits. Each commit introduces one new concept:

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
14. Add request/data flow documentation

View the full commit history to see how each concept was introduced:

```bash
git log --oneline
```

## What This App Does NOT Have

To keep things simple, this app intentionally does NOT include:

- Authentication or user accounts
- Database (uses JSON file instead)
- Recurring schedules
- Monthly calendar view
- Notifications
- Advanced frameworks

## License

This project is open source and available for educational purposes.
