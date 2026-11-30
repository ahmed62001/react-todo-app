import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'taskflow-todos';
const THEME_KEY = 'taskflow-theme';

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readStoredTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function readStoredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
}

export default function useTodos() {
  const [todos, setTodos] = useState(readStoredTodos);
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage write errors (e.g., private mode or quota exceeded)
    }
  }, [todos]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const addTodo = (title, priority, dueDate) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return false;
    setTodos((current) => [
      { id: createId(), title: cleanTitle, completed: false, priority, dueDate, createdAt: Date.now() },
      ...current,
    ]);
    return true;
  };

  const updateTodo = (id, changes) =>
    setTodos((current) => current.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)));

  const toggleTodo = (id) =>
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    );

  const deleteTodo = (id) => setTodos((current) => current.filter((todo) => todo.id !== id));

  const clearCompleted = () => setTodos((current) => current.filter((todo) => !todo.completed));

  const stats = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((todo) => !todo.completed).length,
      completed: todos.filter((todo) => todo.completed).length,
    }),
    [todos],
  );

  return { todos, theme, setTheme, addTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted, stats };
}
