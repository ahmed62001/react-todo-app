import { useMemo, useState } from 'react';
import useTodos from './hooks/useTodos.js';

const filters = ['all', 'active', 'completed'];

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (onAdd(title, priority, dueDate)) {
      setTitle('');
      setDueDate('');
    }
  };

  return <form className="todo-form" onSubmit={submit}>
    <label className="sr-only" htmlFor="task-title">Task title</label>
    <input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to be done?" maxLength="120" />
    <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Priority">
      <option value="high">High priority</option><option value="medium">Medium priority</option><option value="low">Low priority</option>
    </select>
    <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} aria-label="Due date" />
    <button className="primary" type="submit">Add task</button>
  </form>;
}

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.title);
  const save = () => { if (value.trim()) onUpdate(todo.id, { title: value.trim() }); setEditing(false); };
  return <li className={`todo-item ${todo.completed ? 'is-complete' : ''}`}>
    <input className="checkbox" type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} aria-label={`Mark ${todo.title} complete`} />
    <div className="todo-content">
      {editing ? <input autoFocus value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && save()} /> : <strong>{todo.title}</strong>}
      <div className="todo-meta"><span className={`priority ${todo.priority}`}>{todo.priority}</span>{todo.dueDate && <span>Due {todo.dueDate}</span>}</div>
    </div>
    <div className="item-actions">{editing ? <button onClick={save} aria-label="Save task">Save</button> : <button onClick={() => setEditing(true)} aria-label="Edit task">Edit</button>}<button className="danger" onClick={() => onDelete(todo.id)} aria-label={`Delete ${todo.title}`}>Delete</button></div>
  </li>;
}

export default function App() {
  const { todos, theme, setTheme, addTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted, stats } = useTodos();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const visibleTodos = useMemo(() => todos.filter((todo) => (filter === 'all' || (filter === 'active' && !todo.completed) || (filter === 'completed' && todo.completed)) && todo.title.toLowerCase().includes(query.toLowerCase())), [todos, filter, query]);

  return <main className="app-shell">
    <section className="app-card">
      <header className="hero"><div><p className="eyebrow">PERSONAL PRODUCTIVITY</p><h1>Task<span>Flow</span></h1><p>Small steps. Clear focus. Better days.</p></div><button className="theme-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle color theme">{theme === 'light' ? '🌙' : '☀️'}</button></header>
      <TodoForm onAdd={addTodo} />
      <div className="toolbar"><input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks..." aria-label="Search tasks" /><div className="filters" role="group" aria-label="Task filters">{filters.map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}</div></div>
      <div className="stats"><span><b>{stats.active}</b> active</span><span><b>{stats.completed}</b> completed</span><button onClick={clearCompleted} disabled={!stats.completed}>Clear completed</button></div>
      <ul className="todo-list">{visibleTodos.length ? visibleTodos.map((todo) => <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} onUpdate={updateTodo} />) : <li className="empty">{query ? 'No tasks match your search.' : 'No tasks here yet. Add your first task above!'}</li>}</ul>
      <footer>Built with React and localStorage by <a href="https://github.com/ahmed62001" target="_blank" rel="noreferrer">Ahmed</a></footer>
    </section>
  </main>;
}
