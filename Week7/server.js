const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3011;

const tasks = [];
let nextId = 1;

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.emit('task:sync', tasks);

  io.emit('user:count', io.engine.clientsCount);

  socket.on('task:add', (data) => {
    const { title } = data;
    if (!title || typeof title !== 'string' || title.trim() === '') return;

    const task = {
      id: nextId++,
      title: title.trim(),
      column: 'todo',
      createdAt: new Date().toISOString(),
    };

    tasks.push(task);
    io.emit('task:added', task);
    console.log(`Task added: "${task.title}" (id=${task.id})`);
  });

  socket.on('task:move', (data) => {
    const { id, column } = data;
    const validColumns = ['todo', 'inprogress', 'done'];

    if (!validColumns.includes(column)) return;

    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    task.column = column;
    io.emit('task:moved', { id, column });
    console.log(`Task ${id} moved to "${column}"`);
  });

  socket.on('task:delete', (data) => {
    const { id } = data;
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return;

    tasks.splice(index, 1);
    io.emit('task:deleted', { id });
    console.log(`Task ${id} deleted`);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
    io.emit('user:count', io.engine.clientsCount);
  });
});

server.listen(PORT, () => {
  console.log(`Task Board running at http://localhost:${PORT}`);
});
