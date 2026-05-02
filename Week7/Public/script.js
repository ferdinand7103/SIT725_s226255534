const socket = io();

const input   = document.getElementById('task-input');
const addBtn  = document.getElementById('add-btn');
const countEl = document.getElementById('count');

const COLUMNS  = ['todo', 'inprogress', 'done'];
const NEXT_COL = { todo: 'inprogress', inprogress: 'done' };
const PREV_COL = { done: 'inprogress', inprogress: 'todo' };
const COL_LABEL = { todo: 'To Do', inprogress: 'In Progress', done: 'Done' };

function buildCard(task) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.id = `task-${task.id}`;

  const titleEl = document.createElement('div');
  titleEl.className = 'task-title';
  titleEl.textContent = task.title;

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  if (NEXT_COL[task.column]) {
    const fwd = document.createElement('button');
    fwd.className = 'btn-move';
    fwd.textContent = `→ ${COL_LABEL[NEXT_COL[task.column]]}`;
    fwd.onclick = () => socket.emit('task:move', { id: task.id, column: NEXT_COL[task.column] });
    actions.appendChild(fwd);
  }

  if (PREV_COL[task.column]) {
    const bwd = document.createElement('button');
    bwd.className = 'btn-move';
    bwd.textContent = `← ${COL_LABEL[PREV_COL[task.column]]}`;
    bwd.onclick = () => socket.emit('task:move', { id: task.id, column: PREV_COL[task.column] });
    actions.appendChild(bwd);
  }

  const del = document.createElement('button');
  del.className = 'btn-delete';
  del.textContent = 'Delete';
  del.onclick = () => socket.emit('task:delete', { id: task.id });
  actions.appendChild(del);

  card.appendChild(titleEl);
  card.appendChild(actions);
  return card;
}

function renderAll(tasks) {
  COLUMNS.forEach((col) => {
    document.getElementById(`list-${col}`).innerHTML = '';
  });

  const counts = { todo: 0, inprogress: 0, done: 0 };

  tasks.forEach((task) => {
    const list = document.getElementById(`list-${task.column}`);
    if (list) {
      list.appendChild(buildCard(task));
      counts[task.column]++;
    }
  });

  updateBadges(counts);
  COLUMNS.forEach(updateEmptyMsg);
}

function updateBadges(counts) {
  COLUMNS.forEach((col) => {
    document.getElementById(`badge-${col}`).textContent = counts[col] ?? 0;
  });
}

function updateEmptyMsg(col) {
  const list = document.getElementById(`list-${col}`);
  const existing = list.querySelector('.empty-msg');
  if (list.querySelectorAll('.task-card').length === 0) {
    if (!existing) {
      const msg = document.createElement('div');
      msg.className = 'empty-msg';
      msg.textContent = 'No tasks yet';
      list.appendChild(msg);
    }
  } else if (existing) {
    existing.remove();
  }
  document.getElementById(`badge-${col}`).textContent =
    list.querySelectorAll('.task-card').length;
}

socket.on('task:sync', (tasks) => {
  renderAll(tasks);
});

socket.on('task:added', (task) => {
  const list = document.getElementById(`list-${task.column}`);
  if (list) {
    list.appendChild(buildCard(task));
    updateEmptyMsg(task.column);
  }
});

socket.on('task:moved', ({ id, column }) => {
  const card = document.getElementById(`task-${id}`);
  if (!card) return;

  const oldList = card.closest('.task-list');
  const oldCol  = oldList ? oldList.id.replace('list-', '') : null;

  const taskTitle = card.querySelector('.task-title').textContent;
  card.remove();

  const newTask = { id, title: taskTitle, column };
  const newList = document.getElementById(`list-${column}`);
  if (newList) newList.appendChild(buildCard(newTask));

  if (oldCol) updateEmptyMsg(oldCol);
  updateEmptyMsg(column);
});

socket.on('task:deleted', ({ id }) => {
  const card = document.getElementById(`task-${id}`);
  if (!card) return;
  const list = card.closest('.task-list');
  const col  = list ? list.id.replace('list-', '') : null;
  card.remove();
  if (col) updateEmptyMsg(col);
});

socket.on('user:count', (count) => {
  countEl.textContent = count;
});

function addTask() {
  const title = input.value.trim();
  if (!title) return;
  socket.emit('task:add', { title });
  input.value = '';
  input.focus();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

COLUMNS.forEach(updateEmptyMsg);
