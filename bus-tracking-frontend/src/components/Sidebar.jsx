import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../css/PROJECT/newdashboard.css';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = () => {
    sessionStorage.removeItem('currentUser');
    navigate('/userlogin');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="sidebar">
      <div className="logo-section">
        <div className="logo">
          <span>TrackBus</span>
        </div>
      </div>

      <div className="nav-menu">
        <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>
          <span>Dashboard</span>
        </Link>
        <Link to="/busschedule" className={`nav-item ${isActive('/busschedule')}`}>
          <span>Schedule</span>
        </Link>
        <Link to="/reporting" className={`nav-item ${isActive('/reporting')}`}>
          <span>Report</span>
        </Link>
        <Link to="/review" className={`nav-item ${isActive('/review')}`}>
          <span>Review</span>
        </Link>
        <Link to="/book-ticket" className={`nav-item ${isActive('/book-ticket')}`}>
          <span>Book A Ticket</span>
        </Link>
      </div>

      <div className="sign-out" onClick={handleSignOut}>
        <span>↪ Sign out</span>
      </div>
    </div>
  );
};

export default Sidebar;


