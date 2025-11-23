import React from 'react';
import Sidebar from '../components/Sidebar';
import '../css/PROJECT/userdashboard.css';

const UserDashboard = () => {
  // TODO: Convert userdashboard.html to React component
  // TODO: Integrate Google Maps API
  // TODO: Add bus tracking functionality
  
  return (
    <div>
      <Sidebar />
      <div className="container">
        <div className="header">
          <h1>👤 User Dashboard</h1>
        </div>
        <div className="main-grid">
          <div className="card">
            <h2>🔍 Track Bus</h2>
            <p>Bus tracking functionality - To be implemented</p>
          </div>
          <div className="card">
            <h2>🗺 Live Map</h2>
            <div id="map" style={{height: '400px', background: '#f0f0f0'}}>
              Map will be rendered here
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;


