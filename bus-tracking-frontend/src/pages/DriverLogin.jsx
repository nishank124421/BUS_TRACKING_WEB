import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/PROJECT/driverlogin.css';

const DriverLogin = () => {
  const navigate = useNavigate();
  
  // TODO: Implement driver login logic similar to UserLogin
  
  return (
    <div className="login-container">
      <div className="login-header">
        <div className="icon">🚌</div>
        <h1>Driver Login</h1>
        <p>Access your driver dashboard</p>
      </div>
      <div className="login-body">
        <p>Driver login form - To be implemented</p>
        <button onClick={() => navigate('/driverdashboard')}>Go to Dashboard (Temporary)</button>
      </div>
    </div>
  );
};

export default DriverLogin;


