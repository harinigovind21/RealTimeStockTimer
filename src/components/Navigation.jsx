import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="main-navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="nav-icon">📈</span>
          <span className="nav-title">Stock Ticker</span>
        </Link>
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Ticker
          </Link>
          <Link 
            to="/market-mood" 
            className={`nav-link ${location.pathname === '/market-mood' ? 'active' : ''}`}
          >
            Market Mood
          </Link>
          <Link 
            to="/high-low" 
            className={`nav-link ${location.pathname === '/high-low' ? 'active' : ''}`}
          >
            High/Low
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

