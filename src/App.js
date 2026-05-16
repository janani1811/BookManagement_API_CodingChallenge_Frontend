import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Navbar      from './components/Navbar';
import Login       from './pages/Login';
import Dashboard   from './pages/Dashboard';
import AddBook     from './pages/AddBook';
import GetAllBooks from './pages/GetAllBooks';
import GetBook     from './pages/GetBook';
import UpdateBook  from './pages/UpdateBook';
import RemoveBook  from './pages/RemoveBook';
import { isAuthenticated } from './utils/auth';

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="main-content">{children}</main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Login />}
        />

        {/* Protected routes */}
        <Route path="/dashboard"   element={<PrivateRoute><Layout><Dashboard /></Layout></PrivateRoute>} />
        <Route path="/add-book"    element={<PrivateRoute><Layout><AddBook /></Layout></PrivateRoute>} />
        <Route path="/all-books"   element={<PrivateRoute><Layout><GetAllBooks /></Layout></PrivateRoute>} />
        <Route path="/get-book"    element={<PrivateRoute><Layout><GetBook /></Layout></PrivateRoute>} />
        <Route path="/update-book" element={<PrivateRoute><Layout><UpdateBook /></Layout></PrivateRoute>} />
        <Route path="/remove-book" element={<PrivateRoute><Layout><RemoveBook /></Layout></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}