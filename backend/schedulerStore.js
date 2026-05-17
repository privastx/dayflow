// schedulerStore.js
// This file contains all the business logic and data operations for DayFlow.
// It handles loading, saving, and manipulating task data.
// Think of this as the "brain" of the application - it knows how to work with tasks.

var fs = require('fs');
var path = require('path');

// The file path where tasks are stored
var DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

// Load tasks from the JSON file
// This function reads the file and converts the text into a JavaScript object
function loadTasks() {
  try {
    // Read the file as text
    var data = fs.readFileSync(DATA_FILE, 'utf8');
    // Convert the JSON text into a JavaScript object
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading tasks:', error);
    // Return a default structure if there is an error
    return { name: 'User', current_task: '', tasks: [] };
  }
}

// Get the list of tasks
// This function returns just the tasks array from the data
function getTasks() {
  var data = loadTasks();
  return data.tasks;
}

// Add a new task
// This function creates a new task object and adds it to the list
function addTask(taskName, hour) {
  var data = loadTasks();

  // Generate a new ID by finding the highest existing ID and adding 1
  var newId = 1;
  if (data.tasks.length > 0) {
    // Sort tasks by ID to find the maximum
    var sorted = data.tasks.slice().sort(function (a, b) {
      return a.id - b.id;
    });
    newId = sorted[sorted.length - 1].id + 1;
  }

  // Create the new task object
  var newTask = {
    id: newId,
    task_name: taskName,
    hour: hour,
    completed: false
  };

  // Add the new task to the array
  data.tasks.push(newTask);

  // Save the updated data back to the file
  saveTasks(data);

  return newTask;
}

// Update an existing task
// This function finds a task by ID and updates its properties
function updateTask(taskId, updates) {
  var data = loadTasks();

  // Find the index of the task we want to update
  var taskIndex = -1;
  for (var i = 0; i < data.tasks.length; i++) {
    if (data.tasks[i].id === taskId) {
      taskIndex = i;
      break;
    }
  }

  // If the task was not found, return null
  if (taskIndex === -1) {
    return null;
  }

  // Update the task properties that were provided
  if (updates.task_name !== undefined) {
    data.tasks[taskIndex].task_name = updates.task_name;
  }
  if (updates.hour !== undefined) {
    data.tasks[taskIndex].hour = updates.hour;
  }
  if (updates.completed !== undefined) {
    data.tasks[taskIndex].completed = updates.completed;
  }

  // Save the updated data
  saveTasks(data);

  return data.tasks[taskIndex];
}

// Delete a task
// This function removes a task from the list by its ID
function deleteTask(taskId) {
  var data = loadTasks();

  // Filter out the task with the matching ID
  var updatedTasks = data.tasks.filter(function (task) {
    return task.id !== taskId;
  });

  // Check if a task was actually removed
  if (updatedTasks.length === data.tasks.length) {
    return null;
  }

  // Update the tasks array
  data.tasks = updatedTasks;

  // Save the updated data
  saveTasks(data);

  return true;
}

// Toggle the completed status of a task
// This function flips a task from complete to incomplete or vice versa
function toggleComplete(taskId) {
  var data = loadTasks();

  // Find the task to toggle
  var task = null;
  for (var i = 0; i < data.tasks.length; i++) {
    if (data.tasks[i].id === taskId) {
      task = data.tasks[i];
      break;
    }
  }

  if (!task) {
    return null;
  }

  // Flip the completed status
  task.completed = !task.completed;

  // Save the updated data
  saveTasks(data);

  return task;
}

// Set the current task by name
// This function updates the current_task field in the data
function setCurrentTask(taskName) {
  var data = loadTasks();

  // Check if the task name exists in the task list
  var taskExists = data.tasks.some(function (task) {
    return task.task_name === taskName;
  });

  // Only update if the task exists
  if (taskExists) {
    data.current_task = taskName;
  } else {
    // Clear current_task if the task doesn't exist
    data.current_task = '';
  }

  // Save the updated data
  saveTasks(data);

  return data.current_task;
}

// Check if the current time matches any task and update current_task
// This function uses the time passed from the frontend to avoid clock mismatch
function checkAndUpdateCurrentTime(currentTime) {
  var data = loadTasks();

  // Use the time from the frontend if provided, otherwise fall back to server time
  if (!currentTime) {
    var formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    var parts = formatter.formatToParts(new Date());
    var hours = parts.find(function (p) { return p.type === 'hour'; }).value;
    var minutes = parts.find(function (p) { return p.type === 'minute'; }).value;
    currentTime = hours + ':' + minutes;
  }

  // Sort tasks by hour to find the latest task that is <= current time
  var sortedTasks = data.tasks.slice().sort(function (a, b) {
    return a.hour.localeCompare(b.hour);
  });

  // Find the task with the latest hour that is <= current time
  var currentTask = null;
  for (var i = 0; i < sortedTasks.length; i++) {
    if (sortedTasks[i].hour <= currentTime) {
      currentTask = sortedTasks[i];
    } else {
      break;
    }
  }

  // Update current_task if a matching task is found
  if (currentTask) {
    data.current_task = currentTask.task_name;
    saveTasks(data);
    return currentTask.task_name;
  }

  return null;
}

// Save tasks to the JSON file
// This function converts the JavaScript object back to JSON text and writes it to disk
function saveTasks(data) {
  try {
    // Convert the object to a formatted JSON string and write to file
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
}

// Export all the functions so other files can use them
// This is how we share code between files in Node.js
module.exports = {
  loadTasks: loadTasks,
  getTasks: getTasks,
  addTask: addTask,
  updateTask: updateTask,
  deleteTask: deleteTask,
  toggleComplete: toggleComplete,
  setCurrentTask: setCurrentTask,
  checkAndUpdateCurrentTime: checkAndUpdateCurrentTime,
  saveTasks: saveTasks
};