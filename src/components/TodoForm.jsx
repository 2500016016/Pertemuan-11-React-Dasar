import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedText = text.trim();

    // Validasi input tidak boleh kosong
    if (!trimmedText) {
      setError('Tugas tidak boleh kosong!');
      return;
    }

    onAddTodo(trimmedText);
    setText(''); // Kosongkan input setelah submit
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="input-group">
        <span className="input-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
        </span>
        <input
          type="text"
          placeholder="Apa yang ingin kamu selesaikan?"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
        />
        <button type="submit" aria-label="Tambah tugas">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      {/* Conditional rendering #1: Pesan error validasi */}
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}

export default TodoForm;