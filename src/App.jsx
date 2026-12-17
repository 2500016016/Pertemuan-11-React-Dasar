import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todo-list') || '[]');
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todo-list', JSON.stringify(todos));
  }, [todos]);

  // Tambah tugas baru
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((current) => [newTodo, ...current]);
  };

  // Ubah status selesai/belum
  const handleToggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Hapus tugas
  const handleDeleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((current) => current.filter((todo) => !todo.completed));
  };

  // Filter daftar tugas (Bonus)
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  // Statistik tugas
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const progress = totalTodos ? Math.round((completedTodos / totalTodos) * 100) : 0;
  const today = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  return (
    <main className="page-shell">
      <section className="app-container" aria-label="Aplikasi daftar tugas">
        <header className="app-header">
          <div>
            <p className="date-label">{today}</p>
            <h1>Hari Ini</h1>
          </div>
          <div className="progress-ring" style={{ '--progress': `${progress * 3.6}deg` }}>
            <span>{progress}%</span>
          </div>
        </header>

        <TodoForm onAddTodo={handleAddTodo} />

        <div className="summary-grid" aria-label="Ringkasan tugas">
          <div className="summary-card">
            <span className="summary-icon purple" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
            </span>
            <div><strong>{totalTodos}</strong><span>Total tugas</span></div>
          </div>
          <div className="summary-card">
            <span className="summary-icon orange" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /><path d="M12 8v4l2.5 1.5" /></svg>
            </span>
            <div><strong>{activeTodos}</strong><span>Belum selesai</span></div>
          </div>
        </div>

        <div className="task-toolbar">
          <div className="filter-group" role="group" aria-label="Filter tugas">
            {[
              ['all', 'Semua'],
              ['active', 'Aktif'],
              ['completed', 'Selesai'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={filter === value ? 'active' : ''}
                onClick={() => setFilter(value)}
                aria-pressed={filter === value}
              >
                {label}
              </button>
            ))}
          </div>
          {completedTodos > 0 && (
            <button type="button" className="clear-btn" onClick={handleClearCompleted}>
              Hapus selesai
            </button>
          )}
        </div>

        <TodoList
          todos={filteredTodos}
          filter={filter}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      </section>
    </main>
  );
}

export default App;