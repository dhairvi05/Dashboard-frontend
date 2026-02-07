import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { PatientDetail } from './components/PatientDetail';
import { LoginSignupModal } from './components/LoginSignupModal';
import './styles/global.css';
import { usePageTracking } from './usePageTracking';

function TrackedRoutes({isLoggedIn, onLogout}: {isLoggedIn: boolean, onLogout: () => void}) {
  usePageTracking();

  return (
    <Routes>
      <Route index element={isLoggedIn ? <Dashboard onLogout={onLogout} /> : <Navigate to="/login" />} />
      <Route path="/patient/:id" element={isLoggedIn ? <PatientDetail onLogout={onLogout} /> : <Navigate to="/login" />} />
      <Route path='/login' element={null} />
      <Route path='*' element={<Navigate to="/" replace/>} />
    </Routes>
  );
}

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('isLoggedIn') === 'true');
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true); 
    navigate('/');
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <>
      {!isLoggedIn && (
        <LoginSignupModal
          isOpen={!isLoggedIn}
          onClose={() => {}}
          onSuccess={handleLoginSuccess}
          patientName=""
        />
      )}
      <TrackedRoutes isLoggedIn={isLoggedIn} onLogout={handleLogout} />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
