import React, { useEffect, useState } from 'react';
import { getTodos, addTodo, deleteTodo, editTodo } from '../services/todoService';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  useEffect(() => {
    getTodos().then(res => setTodos(res.data));
  }, []);

  const handleAdd = async () => {
    const res = await addTodo(task);
    setTodos([...todos, res.data]);
    setTask('');
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter(todo => todo._id !== id));
  };

  const handleEdit = async (id, completed) => {
    const res = await editTodo(id, { completed: !completed });
    setTodos(todos.map(t => (t._id === id ? res.data : t)));
  };

  return (
    <div>
      <h2>Todo List</h2>
      <input value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {todos.map(t => (
          <li key={t._id}>
            <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.task}</span>
            <button onClick={() => handleEdit(t._id, t.completed)}>Edit</button>
            <button onClick={() => handleDelete(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
