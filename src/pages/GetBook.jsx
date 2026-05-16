import { useState } from 'react';
import { getBook } from '../services/api';

export default function GetBook() {
  const [isbn, setIsbn]       = useState('');
  const [book, setBook]       = useState(null);
  const [msg, setMsg]         = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setMsg(null);
    setBook(null);
    setLoading(true);
    try {
      const res = await getBook(isbn.trim());
      setBook(res.data.data);
    } catch (err) {
      const text = err.response?.data?.message || 'Book not found.';
      setMsg({ type: 'error', text });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Search Book</h2>
        <p>Find a specific book by its ISBN</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSearch} className="form">
          <div className="form-group">
            <label>ISBN</label>
            <input
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              placeholder="Enter ISBN to search"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Searching…' : 'Search'}
            </button>
            <button type="button" className="btn btn-secondary"
              onClick={() => { setIsbn(''); setBook(null); setMsg(null); }}>
              Clear
            </button>
          </div>
        </form>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {book && (
        <div className="book-detail-card">
          <h3> {book.title}</h3>
          <div className="book-fields">
            <div className="book-field">
              <span className="field-label">ISBN</span>
              <span className="field-value"><code>{book.isbn}</code></span>
            </div>
            <div className="book-field">
              <span className="field-label">Author</span>
              <span className="field-value">{book.author}</span>
            </div>
            <div className="book-field">
              <span className="field-label">Publication Year</span>
              <span className="field-value">{book.publicationYear}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}