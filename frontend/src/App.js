import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);
  const API_URL = 'http://localhost:3001';

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch(`${API_URL}/todos`);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const res = await fetch(`${API_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newTodo })
      });
      const todo = await res.json();
      setTodos([todo, ...todos]);
      setNewTodo('');
    } catch (err) {
      console.error('Add error:', err);
    }
  };

  const checkHealth = async () => {
    try {
      const res = await fetch(`${API_URL}/health`);
      alert('Health: ' + (await res.json()).status);
    } catch (err) {
      alert('Health check failed');
    }
  };

  const checkAbout = async () => {
    try {
      const res = await fetch(`${API_URL}/about`);
      alert(JSON.stringify(await res.json(), null, 2));
    } catch (err) {
      alert('About fetch failed');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>📝 Todo App - DevOps Project</h1>
        
        <div className="button-group">
          <button className="btn-check" onClick={checkHealth}>✓ Check /health</button>
          <button className="btn-check" onClick={checkAbout}>ℹ️ Check /about</button>
        </div>

        <form onSubmit={addTodo}>
          <input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add new todo..."
          />
          <button className="btn-add" type="submit">➕ Add Todo</button>
        </form>

        <ul>
          {todos.map((todo) => (
            <li key={todo._id} className={todo.done ? 'done' : ''}>
              {todo.done ? '✓' : '○'} {todo.text}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
