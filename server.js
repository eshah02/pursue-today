const express = require('express');
const app = express();
const PORT = 3000;


const taskRoutes = require('./route/tasks');

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send('API running!');
});

app.use('/tasks', taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
