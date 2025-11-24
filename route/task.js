const express = require('express');
const router = express.Router();

let tasks = [];
let nextId = 1;

// GET: tasks list
router.get('/list', (req, res) => {
  res.json({ tasks });
});

// POST: new task
router.post('/', (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Task title cannot be empty' });
  }
  const task = { id: nextId++, title: title.trim(), done: false };
  tasks.push(task);
  res.status(201).json({ message: 'Task added successfully', task });
});

// DELETE: remove task
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  const removedTask = tasks.splice(index, 1)[0];
  res.json({ message: 'Task removed', task: removedTask });
});

// PUT: mark as done
router.put('/:id/done', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.done = true;
  res.json({ message: 'Task marked as done', task });
});

module.exports = router;
