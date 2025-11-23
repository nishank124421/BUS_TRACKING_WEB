import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import '../css/PROJECT/newdashboard.css';

const NewDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = sessionStorage.getItem('currentUser');
    if (!userData) {
      navigate('/userlogin');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <Sidebar />
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`} id="mainContent">
        <div className="header">
          <div className="header-actions">
            <div className="search-icon">🔍</div>
            <button className="toggle-sidebar" onClick={toggleSidebar}>👤</button>
          </div>
        </div>

        <div className="welcome-banner">
          <div className="welcome-content">
            <div className="welcome-text">
              <h1>Welcome back, {user.name}!</h1>
              <p>Here's your bus tracking and safety overview for today</p>
            </div>
            <div className="welcome-stats">
              <div className="welcome-stat">
                <div className="welcome-stat-number">156</div>
                <div className="welcome-stat-label">Active Buses</div>
              </div>
              <div className="welcome-stat">
                <div className="welcome-stat-number">2,847</div>
                <div className="welcome-stat-label">Passengers</div>
              </div>
              <div className="welcome-stat">
                <div className="welcome-stat-number">94.5%</div>
                <div className="welcome-stat-label">Safety Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="track-bus-section">
            <button className="track-bus-btn" onClick={() => navigate('/userdashboard')}>
              <div className="track-icon">📍</div>
              <div className="track-text">
                <h3>Track Your Bus</h3>
                <p>Click to view live bus locations and routes</p>
              </div>
              <div className="track-arrow">→</div>
            </button>
          </div>

          <div className="quick-actions">
            <h2 className="section-title">
              <span>⚡</span>
              Quick Actions
            </h2>
            <div className="action-buttons">
              <button className="action-btn" onClick={() => navigate('/userdashboard')}>
                <div className="action-icon"></div>
                <div className="action-text">
                  <h3>Track Bus</h3>
                  <p>Find your bus location</p>
                </div>
              </button>
              <button className="action-btn" onClick={() => navigate('/reporting')}>
                <div className="action-icon"></div>
                <div className="action-text">
                  <h3>Report Issue</h3>
                  <p>Report safety concerns</p>
                </div>
              </button>
              <button className="action-btn" onClick={() => navigate('/busschedule')}>
                <div className="action-icon"></div>
                <div className="action-text">
                  <h3>View Schedule</h3>
                  <p>Check bus timings</p>
                </div>
              </button>
              <button className="action-btn">
                <div className="action-icon"></div>
                <div className="action-text">
                  <h3>Analytics</h3>
                  <p>View detailed reports</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon safety-icon">🛡</div>
              <div>
                <div className="stat-value">94.5%</div>
                <div className="stat-label">Safety Score</div>
                <div className="stat-change positive">+2.3% from last week</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon buses-icon"></div>
              <div>
                <div className="stat-value">156</div>
                <div className="stat-label">Active Buses</div>
                <div className="stat-change positive">+12 from yesterday</div>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon reports-icon"></div>
              <div>
                <div className="stat-value">8</div>
                <div className="stat-label">New Reports</div>
                <div className="stat-change negative">+3 from yesterday</div>
              </div>
            </div>
          </div>
        </div>

        <div className="recent-activity">
          <h2 className="section-title">
            <span></span>
            Recent Activity
          </h2>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">📍</div>
              <div className="activity-content">
                <h4>Bus MH12AB1234 tracked</h4>
                <p>Pune → Mumbai route is running on schedule</p>
              </div>
              <div className="activity-time">2 min ago</div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⚠</div>
              <div className="activity-content">
                <h4>Safety report submitted</h4>
                <p>Rash driving incident reported for bus MH14CD5678</p>
              </div>
              <div className="activity-time">15 min ago</div>
            </div>
            <div className="activity-item">
              <div className="activity-icon"></div>
              <div className="activity-content">
                <h4>Schedule checked</h4>
                <p>Bus MH16EF9012 is scheduled for 9:30 am</p>
              </div>
              <div className="activity-time">1 hour ago</div>
            </div>
          </div>
        </div>
      </div>

      <div className={`right-sidebar ${sidebarOpen ? 'open' : ''}`} id="rightSidebar">
        <div className="sidebar-header">
          <h3 className="sidebar-title">User Profile</h3>
          <button className="close-sidebar" onClick={toggleSidebar}>✕</button>
        </div>

        <div className="profile-section">
          <div className="profile-pic">
            👩
            <div className="profile-status"></div>
          </div>
          <div className="profile-name">{user.name}</div>
          <div className="profile-role">User</div>
          <div className="profile-stats">
            <div className="profile-stat">
              <div className="profile-stat-number">3</div>
              <div className="profile-stat-label">Buses Travelled</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-number">2</div>
              <div className="profile-stat-label">Report Initiated</div>
            </div>
          </div>
        </div>

        <div className="user-details">
          <h3 style={{marginBottom: '20px', color: '#2d3748', fontSize: '16px'}}>Contact Information</h3>
          <div className="detail-item">
            <div className="detail-icon">📧</div>
            <div className="detail-content">
              <h4>Email</h4>
              <p>{user.email}</p>
            </div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">📱</div>
            <div className="detail-content">
              <h4>Phone</h4>
              <p>{user.phone}</p>
            </div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">🆔</div>
            <div className="detail-content">
              <h4>User ID</h4>
              <p>{user.id}</p>
            </div>
          </div>
        </div>

        <div className="quick-stats">
          <h3 style={{marginBottom: '20px', color: '#2d3748', fontSize: '16px'}}>Today's Overview</h3>
          <div className="stat-item">
            <span className="stat-label">Reports handled:</span>
            <span className="stat-value">2</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Resolved:</span>
            <span className="stat-value completed">1</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">In progress:</span>
            <span className="stat-value progress">1</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Critical alerts:</span>
            <span className="stat-value overdue">0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewDashboard;


