import { useState } from 'react';
import { addBook } from '../services/api';

const empty = { isbn: '', title: '', author: '', publicationYear: '' };

export default function AddBook() {
  const [form, setForm]       = useState(empty);
  const [msg, setMsg]         = useState(null);   // { type, text }
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    try {
      const payload = { ...form, publicationYear: parseInt(form.publicationYear) };
      const res = await addBook(payload);
      setMsg({ type: 'success', text: res.data.message || 'Book added!' });
      setForm(empty);
    } catch (err) {
      const text = err.response?.data?.message || 'Failed to add book.';
      setMsg({ type: 'error', text });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Add Book</h2>
        <p>Register a new book into the system</p>
      </div>

      <div className="form-card">
        {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label>ISBN *</label>
              <input name="isbn" value={form.isbn} onChange={handleChange}
                placeholder="e.g. 978-3-16-148410-0" required />
            </div>
            <div className="form-group">
              <label>Publication Year *</label>
              <input name="publicationYear" type="number" value={form.publicationYear}
                onChange={handleChange} placeholder="e.g. 2023" min="1000" max="2100" required />
            </div>
          </div>

          <div className="form-group">
            <label>Title *</label>
            <input name="title" value={form.title} onChange={handleChange}
              placeholder="Book title" required />
          </div>

          <div className="form-group">
            <label>Author *</label>
            <input name="author" value={form.author} onChange={handleChange}
              placeholder="Author name" required />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving…' : 'Add Book'}
            </button>
            <button type="button" className="btn btn-secondary"
              onClick={() => { setForm(empty); setMsg(null); }}>
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}