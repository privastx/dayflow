// DayFlow - Frontend Application
// This file handles all UI interactions and DOM manipulation

// Store tasks in a variable so we can update the UI when tasks change
var tasks = [];
// Store the current task name to highlight the correct row
var currentTask = '';

// Helper: get current time in CST/CDT (America/Chicago timezone) as HH:MM
function getCurrentCSTTime() {
  var formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  var parts = formatter.formatToParts(new Date());
  var hours = parts.find(function (p) { return p.type === 'hour'; }).value;
  var minutes = parts.find(function (p) { return p.type === 'minute'; }).value;
  return hours + ':' + minutes;
}

// Helper: get current time in CST/CDT as HH:MM:SS
function getCurrentCSTTimeString() {
  var formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  var parts = formatter.formatToParts(new Date());
  var hours = parts.find(function (p) { return p.type === 'hour'; }).value;
  var minutes = parts.find(function (p) { return p.type === 'minute'; }).value;
  var seconds = parts.find(function (p) { return p.type === 'second'; }).value;
  return hours + ':' + minutes + ':' + seconds;
}

// When the page finishes loading, run this code
document.addEventListener('DOMContentLoaded', function () {
  // Check current time first to calculate the correct current_task
  checkCurrentTime();

  // Start the clock
  updateClock();
  setInterval(updateClock, 1000);

  // Check current time every 10 seconds after that
  setInterval(checkCurrentTime, 10000);

  // Attach form submission handler
  var form = document.getElementById('taskForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get the input values
    var taskNameInput = document.getElementById('taskName');
    var taskHourInput = document.getElementById('taskHour');

    var taskName = taskNameInput.value.trim();
    var hour = taskHourInput.value;

    // Send the new task to the server
    fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        task_name: taskName,
        hour: hour
      })
    })
      .then(function (response) {
        return response.json();
      })
      .then(function () {
        // Clear the form inputs
        taskNameInput.value = '';
        taskHourInput.value = '';
        // Reload tasks to show the new one
        loadTasks();
        // Check which task should be highlighted based on current time
        checkCurrentTime();
      })
      .catch(function (error) {
        console.error('Error adding task:', error);
      });
  });

  // Attach refresh button handler
  var refreshBtn = document.getElementById('refreshBtn');
  refreshBtn.addEventListener('click', function () {
    // First check if the current time matches any task
    checkCurrentTime();
  });
});

// Fetch tasks from the API and update the page
function loadTasks() {
  fetch('/api/tasks')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      tasks = data.tasks;
      currentTask = data.current_task || '';
      renderTasks();
    })
    .catch(function (error) {
      console.error('Error loading tasks:', error);
    });
}

// Check if the current time matches any task and update current_task
function checkCurrentTime() {
  var currentTime = getCurrentCSTTime();

  fetch('/api/tasks/check-time', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ current_time: currentTime })
  })
    .then(function (response) {
      return response.json();
    })
    .then(function () {
      // Reload tasks to show the updated current_task
      loadTasks();
    })
    .catch(function (error) {
      console.error('Error checking current time:', error);
    });
}

// Create HTML for each task and display them on the page
function renderTasks() {
  // Get the task list element from the HTML
  var taskList = document.getElementById('taskList');

  // Clear any existing tasks from the display
  taskList.innerHTML = '';

  // Check if there are no tasks
  if (tasks.length === 0) {
    // Show a message when there are no tasks
    var emptyMessage = document.createElement('li');
    emptyMessage.className = 'empty-state';
    emptyMessage.textContent = 'No tasks yet. Add one above!';
    taskList.appendChild(emptyMessage);
    return;
  }

  // Loop through each task and create an HTML list item
  // Sort tasks by time before rendering
  var sortedTasks = tasks.slice().sort(function (a, b) {
    return a.hour.localeCompare(b.hour);
  });

  sortedTasks.forEach(function (task) {
    // Create a list item element for this task
    var li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed) {
      li.className += ' completed';
    }
    // Highlight the row if this task matches current_task
    if (task.task_name === currentTask) {
      li.className += ' current-task';
    }
    li.setAttribute('data-id', task.id);

    // Create the checkbox for marking tasks complete
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.title = 'Mark as ' + (task.completed ? 'incomplete' : 'complete');
    checkbox.addEventListener('change', function () {
      toggleComplete(task.id);
    });

    // Create a container for the task name and time
    var info = document.createElement('div');
    info.className = 'task-info';

    // Create the task name element
    var name = document.createElement('span');
    name.className = 'task-name';
    name.textContent = task.task_name;

    // Create the time element
    var time = document.createElement('span');
    time.className = 'task-time';
    time.textContent = task.hour;

    // Add name and time to the info container with a space between them
    info.appendChild(name);
    var space = document.createTextNode(' ');
    info.appendChild(space);
    info.appendChild(time);

    // Create buttons container
    var actions = document.createElement('div');
    actions.className = 'task-actions';

    // Create complete button
    var completeBtn = document.createElement('button');
    completeBtn.className = 'btn-complete';
    completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
    completeBtn.addEventListener('click', function () {
      toggleComplete(task.id);
    });

    // Create edit button
    var editBtn = document.createElement('button');
    editBtn.className = 'btn-edit';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', function () {
      editTask(task.id);
    });

    // Create delete button
    var deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function () {
      deleteTask(task.id);
    });

    // Add buttons to the actions container
    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Add all parts to the list item
    li.appendChild(checkbox);
    li.appendChild(info);
    li.appendChild(actions);

    // Add the list item to the task list
    taskList.appendChild(li);
  });
}

// Send a request to mark a task as complete or incomplete
function toggleComplete(taskId) {
  fetch('/api/tasks/' + taskId + '/complete', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    }
  })
    .then(function (response) {
      return response.json();
    })
    .then(function () {
      // Reload tasks from the server to get updated data
      loadTasks();
    })
    .catch(function (error) {
      console.error('Error toggling complete:', error);
    });
}

// Send a request to delete a task
function deleteTask(taskId) {
  fetch('/api/tasks/' + taskId, {
    method: 'DELETE'
  })
    .then(function () {
      // Reload tasks from the server after deletion
      loadTasks();
      // Check which task should be highlighted based on current time
      checkCurrentTime();
    })
    .catch(function (error) {
      console.error('Error deleting task:', error);
    });
}

// Send a request to update a task
function editTask(taskId) {
  // Find the task in our local data
  var task = tasks.find(function (t) {
    return t.id === taskId;
  });

  if (!task) return;

  // Ask the user for a new task name
  var newName = prompt('Enter new task name:', task.task_name);
  if (!newName || newName.trim() === '') return;

  // Ask the user for a new time
  var newTime = prompt('Enter new time:', task.hour);
  if (!newTime) return;

  // Send the updated data to the server
  fetch('/api/tasks/' + taskId, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      task_name: newName.trim(),
      hour: newTime
    })
  })
    .then(function (response) {
      return response.json();
    })
    .then(function () {
      // Reload tasks to show the updated data
      loadTasks();
    })
    .catch(function (error) {
      console.error('Error updating task:', error);
    });
}

// Update the clock display with current CST/CDT time
function updateClock() {
  var timeString = getCurrentCSTTimeString();
  var clockElement = document.getElementById('clock');
  clockElement.textContent = timeString;
}