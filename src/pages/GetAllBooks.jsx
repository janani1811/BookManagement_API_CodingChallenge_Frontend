import { useState } from 'react';
import { getAllBooks } from '../services/api';

export default function GetAllBooks() {
  const [books, setBooks]     = useState([]);
  const [msg, setMsg]         = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  const fetchBooks = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await getAllBooks();
      const list = res.data.data || [];
      setBooks(list);
      setFetched(true);
      if (list.length === 0)
        setMsg({ type: 'info', text: 'No books found in the system.' });
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Failed to fetch books.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>All Books</h2>
        <p>Browse every book registered in the system</p>
      </div>

      <div className="toolbar">
        <button className="btn btn-primary" onClick={fetchBooks} disabled={loading}>
          {loading ? 'Loading…' : fetched ? 'Refresh' : 'Fetch All Books'}
        </button>
        {fetched && !loading && (
          <span className="count-badge">{books.length} book{books.length !== 1 ? 's' : ''}</span>
        )}
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {books.length > 0 && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>ISBN</th>
                <th>Title</th>
                <th>Author</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b, i) => (
                <tr key={b.isbn}>
                  <td>{i + 1}</td>
                  <td><code>{b.isbn}</code></td>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.publicationYear}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}