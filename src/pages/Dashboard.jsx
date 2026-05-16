import { useNavigate } from 'react-router-dom';

const actions = [
  { to: '/add-book',    icon: '', label: 'Add Book',       desc: 'Register a new book into the system'     },
  { to: '/all-books',   icon: '', label: 'All Books',      desc: 'Browse the complete book catalogue'      },
  { to: '/get-book',    icon: '', label: 'Search by ISBN', desc: 'Look up a specific book by its ISBN'    },
  { to: '/update-book', icon: '', label: 'Update Book',    desc: 'Edit details of an existing book'       },
  { to: '/remove-book', icon: '', label: 'Remove Book',   desc: 'Delete a book record permanently'       },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Welcome back! What would you like to do today?</p>
      </div>

      <div className="dashboard-grid">
        {actions.map(({ to, icon, label, desc }) => (
          <div
            key={to}
            className="dashboard-card"
            onClick={() => navigate(to)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate(to)}
          >
            <div className="card-icon">{icon}</div>
            <h3>{label}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}