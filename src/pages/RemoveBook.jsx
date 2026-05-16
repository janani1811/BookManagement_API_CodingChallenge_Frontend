import { useState } from 'react';
import { getBook, deleteBook } from '../services/api';

export default function RemoveBook() {
  const [isbn, setIsbn]       = useState('');
  const [book, setBook]       = useState(null);
  const [msg, setMsg]         = useState(null);
  const [fetching, setFetching] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const handleFetch = async (e) => {
    e.preventDefault();
    setMsg(null);
    setBook(null);
    setConfirm(false);
    setFetching(true);
    try {
      const res = await getBook(isbn.trim());
      setBook(res.data.data);
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Book not found.' });
    } finally {
      setFetching(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setMsg(null);
    try {
      const res = await deleteBook(isbn.trim());
      setMsg({ type: 'success', text: res.data.message || 'Book deleted successfully!' });
      setBook(null);
      setIsbn('');
      setConfirm(false);
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Delete failed.' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Remove Book</h2>
        <p>Permanently delete a book from the system</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleFetch} className="form">
          <div className="form-group">
            <label>ISBN</label>
            <input value={isbn} onChange={(e) => { setIsbn(e.target.value); setBook(null); setConfirm(false); }}
              placeholder="Enter ISBN to remove" required />
          </div>
          <button type="submit" className="btn btn-secondary" disabled={fetching}>
            {fetching ? 'Searching…' : 'Find Book'}
          </button>
        </form>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {book && (
        <div className="book-detail-card danger-preview">
          <h3>{book.title}</h3>
          <div className="book-fields">
            <div className="book-field"><span className="field-label">ISBN</span><span className="field-value"><code>{book.isbn}</code></span></div>
            <div className="book-field"><span className="field-label">Author</span><span className="field-value">{book.author}</span></div>
            <div className="book-field"><span className="field-label">Year</span><span className="field-value">{book.publicationYear}</span></div>
          </div>

          {!confirm ? (
            <div className="confirm-banner">
              <p>⚠️ This action cannot be undone. Are you sure?</p>
              <div className="form-actions">
                <button className="btn btn-danger" onClick={() => setConfirm(true)}>
                  Yes, Delete This Book
                </button>
                <button className="btn btn-secondary" onClick={() => { setBook(null); setIsbn(''); }}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="confirm-banner">
              <p>🔴 Final confirmation: delete "<strong>{book.title}</strong>"?</p>
              <div className="form-actions">
                <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
                  {deleting ? 'Deleting…' : 'Delete Permanently'}
                </button>
                <button className="btn btn-secondary" onClick={() => setConfirm(false)}>
                  Go Back
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}