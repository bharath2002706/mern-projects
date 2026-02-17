const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// ✅ MongoDB connection string
const MONGO_URI ='mongodb+srv://vbharath:f8fMNMtRUFOOiJhK@cluster0.trz6cyi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// ✅ Connect to MongoDB (cleaned)
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Todo model
const todoSchema = new mongoose.Schema({
  task: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false }
});
const Todo = mongoose.model('Todo', todoSchema);

// ✅ Routes
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/todos', async (req, res) => {
  const { task } = req.body;
  if (!task || task.trim() === '') {
    return res.status(400).json({ message: 'Task is required' });
  }

  try {
    const todo = new Todo({ task });
    const saved = await todo.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/todos/:id', async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Todo not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/todos/:id', async (req, res) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Test route
app.get('/', (req, res) => res.send('🎯 To-Do API running'));

// ✅ Start server
const PORT = 2000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
