import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">ExpenseTracker</Link>
        {user && (
          <div className="navbar-links">
            <Link to="/">Dashboard</Link>
            <Link to="/transactions">Transactions</Link>
            <Link to="/add">Add</Link>
            <Link to="/summary">Summary</Link>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
