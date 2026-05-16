import { useState } from 'react';
import { getBook, updateBook } from '../services/api';

const emptyForm = { title: '', author: '', publicationYear: '' };

export default function UpdateBook() {
  const [isbn, setIsbn]       = useState('');
  const [form, setForm]       = useState(emptyForm);
  const [msg, setMsg]         = useState(null);
  const [fetching, setFetching] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [loaded, setLoaded]   = useState(false);

  const handleFetch = async (e) => {
    e.preventDefault();
    setMsg(null);
    setLoaded(false);
    setFetching(true);
    try {
      const res = await getBook(isbn.trim());
      const b   = res.data.data;
      setForm({ title: b.title, author: b.author, publicationYear: b.publicationYear });
      setLoaded(true);
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Book not found.' });
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMsg(null);
    setUpdating(true);
    try {
      const payload = { isbn, ...form, publicationYear: parseInt(form.publicationYear) };
      const res = await updateBook(isbn.trim(), payload);
      setMsg({ type: 'success', text: res.data.message || 'Book updated successfully!' });
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Update failed.' });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Update Book</h2>
        <p>Search by ISBN, then edit the fields you want to change</p>
      </div>

      {/* Step 1: Fetch */}
      <div className="form-card">
        <h4 className="step-label">Step 1 — Find the book</h4>
        <form onSubmit={handleFetch} className="form">
          <div className="form-group">
            <label>ISBN</label>
            <input value={isbn} onChange={(e) => { setIsbn(e.target.value); setLoaded(false); }}
              placeholder="Enter ISBN" required />
          </div>
          <button type="submit" className="btn btn-secondary" disabled={fetching}>
            {fetching ? 'Fetching…' : 'Load Book'}
          </button>
        </form>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {/* Step 2: Edit */}
      {loaded && (
        <div className="form-card">
          <h4 className="step-label">Step 2 — Edit details</h4>
          <form onSubmit={handleUpdate} className="form">
            <div className="form-group">
              <label>Title *</label>
              <input name="title" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Author *</label>
              <input name="author" value={form.author} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Publication Year *</label>
              <input name="publicationYear" type="number" value={form.publicationYear}
                onChange={handleChange} min="1000" max="2100" required />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={updating}>
                {updating ? 'Updating…' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}