const express = require('express');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost/taskdb')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type: String, default: "pending" }
});

const Task = mongoose.model('Task', taskSchema);

const app = express();
app.use(express.json());



app.post('/tasks', (req, res) => {
  Task.create(req.body)
    .then(newTask => res.status(201).json(newTask))
    .catch(err => res.status(400).json({ error: err.message }));
});

app.put('/tasks/:id', (req, res) => {
  Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(updatedTask => {
      if (!updatedTask) return res.status(404).json({ error: "Task not found" });
      res.json(updatedTask);
    })
    .catch(err => res.status(400).json({ error: err.message }));
});

app.delete('/tasks/:id', (req, res) => {
  Task.findByIdAndDelete(req.params.id)
    .then(deletedTask => {
      if (!deletedTask) return res.status(404).json({ error: "Task not found" });
      res.json({ message: "Task deleted successfully" });
    })
    .catch(err => res.status(500).json({ error: err.message }));
});


app.listen(5002, () => {
  console.log(' Server running at http://localhost:5002');
});
