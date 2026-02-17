import axios from 'axios';

const API = 'http://localhost:2000/api/todos';

export const getTodos = () => axios.get(API);

export const addTodo = (task) => axios.post(API, { task });

export const deleteTodo = (id) => axios.delete(`${API}/${id}`);

// ✅ Edit a todo (e.g. change task text or status)
export const editTodo = (id, updatedData) => axios.put(`${API}/${id}`, updatedData);
