import { LogOut } from 'lucide-react';
import { useState } from 'react';
import { LoginSignupModal } from '../LoginSignupModal';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onLogout: () => void;
}

export function Header({ title, subtitle, onLogout }: HeaderProps) {
  // const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    window.dataLayer.push({ event: 'logout' });
    setTimeout(() => {
      onLogout();
    }, 800);
  };

  // const handleLoginSuccess = () => {
  //   setShowModal(false);
  //   // User is "logged in" again
  // };

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">{title}</h1>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-50 transition-all border border-gray-200"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      {/* <LoginSignupModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={handleLoginSuccess}
        patientName="User"
      /> */}
    </>
  );
}
