// api.js
// This file creates an Express web server that exposes REST API endpoints.
// It acts as the bridge between the frontend (browser) and the backend logic (schedulerStore).
// Think of this as the "receptionist" - it receives requests and directs them to the right place.

var express = require('express');
var path = require('path');
var schedulerStore = require('./schedulerStore');

// Create an Express application
var app = express();

// Middleware to parse JSON request bodies
// This lets us read data sent from the frontend as JSON
app.use(express.json());

// Serve static files from the frontend directory
// This serves index.html, styles.css, and app.js
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// GET /api/tasks
// Returns all tasks as a JSON response
app.get('/api/tasks', function (req, res) {
  // Get tasks from the store
  var data = schedulerStore.loadTasks();

  // Send the tasks and current_task back as JSON
  res.json({
    tasks: data.tasks,
    current_task: data.current_task
  });
});

// POST /api/tasks
// Creates a new task from the request body
app.post('/api/tasks', function (req, res) {
  // Get the task name and time from the request body
  var taskName = req.body.task_name;
  var hour = req.body.hour;

  // Validate that we have the required data
  if (!taskName || !hour) {
    res.status(400).json({ error: 'task_name and hour are required' });
    return;
  }

  // Add the task using the store
  var newTask = schedulerStore.addTask(taskName, hour);

  // Send back the newly created task
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id
// Updates an existing task by its ID
app.put('/api/tasks/:id', function (req, res) {
  // Convert the ID from a string to a number
  var taskId = parseInt(req.params.id);

  // Get the updates from the request body
  var updates = {
    task_name: req.body.task_name,
    hour: req.body.hour
  };

  // Update the task using the store
  var updatedTask = schedulerStore.updateTask(taskId, updates);

  // Check if the task was found
  if (!updatedTask) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }

  // Send back the updated task
  res.json(updatedTask);
});

// DELETE /api/tasks/:id
// Deletes a task by its ID
app.delete('/api/tasks/:id', function (req, res) {
  // Convert the ID from a string to a number
  var taskId = parseInt(req.params.id);

  // Delete the task using the store
  var result = schedulerStore.deleteTask(taskId);

  // Check if the task was found
  if (!result) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }

  // Send a success response
  res.json({ message: 'Task deleted successfully' });
});

// PATCH /api/tasks/:id/complete
// Toggles the completed status of a task
app.patch('/api/tasks/:id/complete', function (req, res) {
  // Convert the ID from a string to a number
  var taskId = parseInt(req.params.id);

  // Toggle the completed status using the store
  var updatedTask = schedulerStore.toggleComplete(taskId);

  // Check if the task was found
  if (!updatedTask) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }

  // Send back the updated task
  res.json(updatedTask);
});

// PATCH /api/tasks/current
// Updates the current_task field by task name
app.patch('/api/tasks/current', function (req, res) {
  var taskName = req.body.task_name;

  // Validate that we have a task name
  if (!taskName) {
    res.status(400).json({ error: 'task_name is required' });
    return;
  }

  // Set the current task using the store
  var result = schedulerStore.setCurrentTask(taskName);

  // Send back the updated current_task
  res.json({ current_task: result });
});

// POST /api/tasks/check-time
// Checks if the current time matches any task and updates current_task
app.post('/api/tasks/check-time', function (req, res) {
  var result = schedulerStore.checkAndUpdateCurrentTime(req.body.current_time);

  // Send back the updated current_task (or null if no match)
  res.json({ current_task: result });
});

// Start the server and listen on port 3000
var PORT = 3000;
app.listen(PORT, function () {
  console.log('DayFlow server running on http://localhost:' + PORT);
  console.log('API endpoints:');
  console.log('  GET    /api/tasks          - View all tasks');
  console.log('  POST   /api/tasks          - Add a new task');
  console.log('  PUT    /api/tasks/:id      - Update a task');
  console.log('  DELETE /api/tasks/:id      - Delete a task');
  console.log('  PATCH  /api/tasks/:id/complete - Toggle task completion');
  console.log('  PATCH  /api/tasks/current  - Set current task by name');
  console.log('  POST   /api/tasks/check-time - Check and update current time');
});
