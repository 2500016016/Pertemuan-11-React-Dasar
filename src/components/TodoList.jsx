import TodoItem from './TodoItem';

function TodoList({ todos, filter, onToggleTodo, onDeleteTodo }) {
  // Conditional rendering #2: Pesan jika list kosong
  if (todos.length === 0) {
    const copy = {
      all: ['Belum ada tugas', 'Tambahkan tugas pertama dan mulai hari dengan fokus.'],
      active: ['Semua sudah selesai', 'Kerja bagus! Kamu telah menyelesaikan semua tugas.'],
      completed: ['Belum ada tugas selesai', 'Centang tugasmu untuk melacak progres.'],
    }[filter];

    return (
      <div className="empty-message">
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
        </span>
        <strong>{copy[0]}</strong>
        <p>{copy[1]}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;