let lists = {};
let currentList = '';

function createList() {
  const listName = document.getElementById('list-name').value.trim();
  if (listName && !lists[listName]) {
    lists[listName] = [];
    updateListDropdown();
    document.getElementById('list-name').value = '';
  }
}

function updateListDropdown() {
  const dropdown = document.getElementById('list-dropdown');
  dropdown.innerHTML = '';
  for (let list in lists) {
    const option = document.createElement('option');
    option.value = list;
    option.textContent = list;
    dropdown.appendChild(option);
  }
  if (!currentList && Object.keys(lists).length) {
    currentList = Object.keys(lists)[0];
  }
  dropdown.value = currentList;
  renderTasks();
}

function selectList() {
  currentList = document.getElementById('list-dropdown').value;
  renderTasks();
}

function addTask() {
  const taskInput = document.getElementById('task-input');
  const dateInput = document.getElementById('task-date');
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText && currentList) {
    lists[currentList].push({
      text: taskText,
      date: taskDate,
      completed: false
    });
    taskInput.value = '';
    dateInput.value = '';
    renderTasks();
  }
}

function renderTasks() {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';
  if (!currentList) return;

  lists[currentList].forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const taskContent = document.createElement('div');
    taskContent.innerHTML = `<strong>${task.text}</strong><br><small>${task.date || ''}</small>`;

    const actions = document.createElement('div');

    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Done';
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      renderTasks();
    };

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
      const newText = prompt('Edit task', task.text);
      const newDate = prompt('Edit date (YYYY-MM-DDTHH:MM)', task.date);
      if (newText !== null) task.text = newText;
      if (newDate !== null) task.date = newDate;
      renderTasks();
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.onclick = () => {
      lists[currentList].splice(index, 1);
      renderTasks();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskContent);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}
