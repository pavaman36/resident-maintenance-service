import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }

  return (
    <BrowserRouter>
      <nav className="navbar">
        <strong>Apartment Maintenance System</strong>
        <div>
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin">Admin Dashboard</Link>
              ) : (
                <Link to="/dashboard">Dashboard</Link>
              )}
              <button type="button" onClick={handleLogout}>
                Logout ({user.role})
              </button>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={
              <Navigate
                to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
                replace
              />
            }
          />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login onLoginSuccess={setUser} />} />
          <Route
            path="/dashboard"
            element={
              user && user.role !== 'admin' ? (
                <Dashboard user={user} />
              ) : (
                <Navigate to={user ? '/admin' : '/login'} replace />
              )
            }
          />
          <Route
            path="/admin"
            element={
              user && user.role === 'admin' ? (
                <AdminDashboard user={user} />
              ) : (
                <Navigate to={user ? '/dashboard' : '/login'} replace />
              )
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
