// DayFlow - Frontend Application
// This file handles all UI interactions and DOM manipulation

// Store tasks in a variable so we can update the UI when tasks change
var tasks = [];

// When the page finishes loading, run this code
document.addEventListener('DOMContentLoaded', function () {
  // Load tasks from the backend API
  loadTasks();

  // Start the clock
  updateClock();
  setInterval(updateClock, 1000);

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
      })
      .catch(function (error) {
        console.error('Error adding task:', error);
      });
  });

  // Attach refresh button handler
  var refreshBtn = document.getElementById('refreshBtn');
  refreshBtn.addEventListener('click', function () {
    loadTasks();
  });
});

// Fetch tasks from the API and update the page
function loadTasks() {
  fetch('/api/tasks')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      // Save the tasks to our variable
      tasks = data.tasks;
      // Update the page to show the tasks
      renderTasks();
    })
    .catch(function (error) {
      console.error('Error loading tasks:', error);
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
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.setAttribute('data-id', task.id);

    // Create the checkbox for marking tasks complete
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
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

// Update the clock display with current CST time
function updateClock() {
  // Get current time in CST (UTC-6)
  var now = new Date();
  var utc = now.getTime() + now.getTimezoneOffset() * 60000;
  var cstTime = new Date(utc - 6 * 3600000);

  // Format the time as HH:MM:SS
  var hours = cstTime.getHours();
  var minutes = cstTime.getMinutes();
  var seconds = cstTime.getSeconds();

  // Add leading zeros
  var timeString =
    (hours < 10 ? '0' + hours : hours) +
    ':' +
    (minutes < 10 ? '0' + minutes : minutes) +
    ':' +
    (seconds < 10 ? '0' + seconds : seconds);

  // Update the clock element
  var clockElement = document.getElementById('clock');
  clockElement.textContent = timeString;

  // Highlight the task that matches the current time
  highlightCurrentTime(timeString.substring(0, 5));
}

// Highlight the task row that matches the current time
function highlightCurrentTime(currentTime) {
  var taskItems = document.querySelectorAll('.task-item');
  taskItems.forEach(function (item) {
    // Remove the current-time class from all items
    item.classList.remove('current-time');

    // Get the time displayed on this task
    var taskTime = item.querySelector('.task-time').textContent;

    // If this task's time matches the current time, highlight it
    if (taskTime === currentTime) {
      item.classList.add('current-time');
    }
  });
}
