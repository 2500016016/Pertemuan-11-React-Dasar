function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className="custom-checkbox" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m7 12 3 3 7-7" /></svg>
        </span>
        <span className="todo-text">{todo.text}</span>
      </label>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDeleteTodo(todo.id)}
        aria-label="Hapus tugas"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" />
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;