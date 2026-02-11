import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { PatientDetail } from './components/PatientDetail';
import { LoginSignupModal } from './components/LoginSignupModal';
import './styles/global.css';
import { usePageTracking } from './usePageTracking';
import { Admin } from './components/Admin';

function TrackedRoutes({isLoggedIn, onLogout}: {isLoggedIn: boolean, onLogout: () => void}) {
  usePageTracking();

  return (
    <Routes>
      <Route path='/' element={isLoggedIn ? <Dashboard onLogout={onLogout} /> : <Navigate to="/login" />} />
      <Route path="/patient/:id" element={isLoggedIn ? <PatientDetail onLogout={onLogout} /> : <Navigate to="/login" />} />
      <Route path='/login' element={null} />
      <Route path='/admin' element={isLoggedIn ? <Admin onLogout={onLogout} /> : <Navigate to="/login" />} />
    </Routes>
  );
}

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('isLoggedIn') === 'true');
  const [authChecked, setAuthChecked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn); 
    setAuthChecked(true);
  }, []);

  if(!authChecked) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white">
        <p>Loading...</p>
      </div>
    )
  }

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
