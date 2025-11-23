import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../css/PROJECT/userlogin.css';

const API_URL = "http://localhost:3000/users";

function UserLogin() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  // Form state for login
  const [loginData, setLoginData] = useState({
    userId: '',
    password: ''
  });
  
  // Form state for registration
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  // Check if already logged in
  useEffect(() => {
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const showError = (message) => {
    setErrorMessage(message);
    setSuccessMessage('');
    setTimeout(() => setErrorMessage(''), 5000);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setErrorMessage('');
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const userId = loginData.userId.trim();
    const password = loginData.password;

    if (!userId || !password) {
      showError('Please enter both User ID and password');
      return;
    }

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch users');
      const users = await response.json();
      const user = users.find(u => u.userId === userId && u.password === password);

      if (user) {
        sessionStorage.setItem('currentUser', JSON.stringify({
          id: user.userId,
          name: user.name,
          email: user.email,
          phone: user.phone,
          busId: user.busId
        }));

        showSuccess('Login successful! Redirecting...');
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        showError('Invalid user ID or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      showError('Login failed. Please try again.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = registerData.name.trim();
    const email = registerData.email.trim();
    const phone = registerData.phone.trim();
    const password = registerData.password;
    const confirmPassword = registerData.confirmPassword;

    if (password !== confirmPassword) {
      showError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      showError('Password must be at least 6 characters long');
      return;
    }

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch users');
      const users = await response.json();

      if (users.some(u => u.email === email)) {
        showError('Email already registered');
        return;
      }

      if (users.some(u => u.phone === phone)) {
        showError('Phone number already registered');
        return;
      }

      const userId = 'USR' + Math.floor(1000 + Math.random() * 9000);
      const newUser = {
        userId: userId,
        name: name,
        email: email,
        phone: phone,
        password: password,
        createdAt: new Date().toISOString()
      };

      const addResponse = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });

      if (addResponse.ok) {
        showSuccess(`Account created successfully! Your User ID is: ${userId}`);
        setTimeout(() => {
          setIsRegister(false);
          setLoginData(prev => ({ ...prev, userId: userId }));
          setRegisterData({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
        }, 2000);
      }
    } catch (error) {
      console.error('Registration error:', error);
      showError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="icon">👤</div>
        <h1 id="headerTitle">{isRegister ? 'Create User Account' : 'User Login'}</h1>
        <p id="headerSubtitle">{isRegister ? 'Register as a new user' : 'Track your bus in real-time'}</p>
      </div>

      <div className="login-body">
        {errorMessage && <div className="error-message show">{errorMessage}</div>}
        {successMessage && <div className="success-message show">{successMessage}</div>}

        {!isRegister ? (
          <form id="userLoginForm" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="loginUserId">User ID</label>
              <input 
                type="text" 
                id="loginUserId" 
                placeholder="Enter your user ID" 
                required 
                value={loginData.userId}
                onChange={(e) => setLoginData(prev => ({ ...prev, userId: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="loginPassword">Password</label>
              <input 
                type="password" 
                id="loginPassword" 
                placeholder="Enter your password" 
                required 
                value={loginData.password}
                onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
              />
            </div>
            <button type="submit" className="btn">Login</button>
            <div className="toggle-text">
              Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(true); }}>Create Account</a>
            </div>
          </form>
        ) : (
          <form id="userRegisterForm" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="registerName">Full Name</label>
              <input 
                type="text" 
                id="registerName" 
                placeholder="Enter your full name" 
                required 
                value={registerData.name}
                onChange={(e) => setRegisterData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="registerEmail">Email</label>
              <input 
                type="email" 
                id="registerEmail" 
                placeholder="Enter your email" 
                required 
                value={registerData.email}
                onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="registerPhone">Phone Number</label>
              <input 
                type="tel" 
                id="registerPhone" 
                placeholder="Enter your phone number" 
                required 
                value={registerData.phone}
                onChange={(e) => setRegisterData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="registerPassword">Password</label>
              <input 
                type="password" 
                id="registerPassword" 
                placeholder="Create a password" 
                required 
                minLength="6"
                value={registerData.password}
                onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="registerConfirmPassword">Confirm Password</label>
              <input 
                type="password" 
                id="registerConfirmPassword" 
                placeholder="Confirm your password" 
                required 
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
              />
            </div>
            <button type="submit" className="btn">Create Account</button>
            <div className="toggle-text">
              Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(false); }}>Login</a>
            </div>
          </form>
        )}
      </div>

      <div className="login-footer">
        Not a user? <Link to="/driverlogin">Driver Login</Link>
      </div>
    </div>
  );
}

export default UserLogin;


