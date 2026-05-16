import { Link, useNavigate, useLocation } from 'react-router-dom';
import { removeToken } from '../utils/auth';

export default function Navbar() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  const links = [
    { to: '/dashboard',  label: 'Dashboard' },
    { to: '/add-book',   label: 'Add Book'  },
    { to: '/all-books',  label: 'All Books' },
    { to: '/get-book',   label: 'Search'    },
    { to: '/update-book',label: 'Update'    },
    { to: '/remove-book',label: 'Remove'    },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">📚</span>
        <span className="brand-text">BookVault</span>
      </div>
      <ul className="navbar-links">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              className={location.pathname === to ? 'nav-link active' : 'nav-link'}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <button className="btn btn-logout" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}