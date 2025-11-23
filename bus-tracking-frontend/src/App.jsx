import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Pages
import UserLogin from './pages/UserLogin';
import DriverLogin from './pages/DriverLogin';
import NewDashboard from './pages/NewDashboard';
import UserDashboard from './pages/UserDashboard';
import DriverDashboard from './pages/DriverDashboard';
import BusSchedule from './pages/BusSchedule';
import Reporting from './pages/Reporting';
import Review from './pages/Review';
import BookTicket from './pages/BookTicket';

// Auth protection component
const ProtectedRoute = ({ children }) => {
  const currentUser = sessionStorage.getItem('currentUser');
  return currentUser ? children : <Navigate to="/userlogin" />;
};

const ProtectedDriverRoute = ({ children }) => {
  const currentDriver = sessionStorage.getItem('currentDriver');
  return currentDriver ? children : <Navigate to="/driverlogin" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/driverlogin" element={<DriverLogin />} />
        
        {/* Protected User Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <NewDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/userdashboard" 
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/busschedule" 
          element={
            <ProtectedRoute>
              <BusSchedule />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reporting" 
          element={
            <ProtectedRoute>
              <Reporting />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/review" 
          element={
            <ProtectedRoute>
              <Review />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/book-ticket" 
          element={
            <ProtectedRoute>
              <BookTicket />
            </ProtectedRoute>
          } 
        />
        
        {/* Protected Driver Routes */}
        <Route 
          path="/driverdashboard" 
          element={
            <ProtectedDriverRoute>
              <DriverDashboard />
            </ProtectedDriverRoute>
          } 
        />
        
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/userlogin" />} />
      </Routes>
    </Router>
  );
}

export default App;


