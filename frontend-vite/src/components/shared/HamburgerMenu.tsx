import { useState } from 'react';
import { Menu, X, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router';

interface HamburgerMenuProps {
  onLogout: () => void;
}

export function HamburgerMenu({ onLogout }: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showUidPrompt, setShowUidPrompt] = useState(false);
  const [uid, setUid] = useState('');
  const [uidError, setUidError] = useState('');
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setShowUidPrompt(false);
    setUid('');
    setUidError('');
  };

  const handleUserClick = () => {
    navigate('/');
    setIsOpen(false);
  };

  const handleAdminClick = () => {
    setShowUidPrompt(true);
    setUidError('');
  };

  const handleUidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if UID is valid (you can modify this list)
    const validUids = ['admin123'];
    
    if (validUids.includes(uid.trim())) {
      localStorage.setItem('adminUid', uid.trim());
      navigate('/admin');
      setIsOpen(false);
      setShowUidPrompt(false);
      setUid('');
      setUidError('');
    } else {
      setUidError('Invalid UID. Access denied.');
      setUid('');
    }
  };

  return (
    <>
      {/* Hamburger Icon */}
      <button
        onClick={toggleMenu}
        className="fixed top-8 left-3 z-30 p-2 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-100 shadow-lg hover:bg-gray-50 transition-colors"
        aria-label="Menu"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-gray-700" />
        ) : (
          <Menu className="w-6 h-6 text-gray-700" />
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleMenu}
        />
      )}

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="pt-20 px-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Navigation</h2>

          {!showUidPrompt ? (
            <div className="space-y-2">
              {/* User Option */}
              <button
                onClick={handleUserClick}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 transition-colors text-left"
              >
                <User className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700 font-medium">User Dashboard</span>
              </button>

              {/* Admin Option */}
              <button
                onClick={handleAdminClick}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-50 transition-colors text-left"
              >
                <Shield className="w-5 h-5 text-purple-600" />
                <span className="text-gray-700 font-medium">Admin Panel</span>
              </button>
            </div>
          ) : (
            // UID Prompt
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Admin Access Required
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Please enter your UID to access the admin panel.
              </p>
              
              <form onSubmit={handleUidSubmit} className="space-y-4">
                <div>
                  <input
                    type="password"
                    value={uid}
                    onChange={(e) => setUid(e.target.value)}
                    placeholder="Enter UID"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    autoFocus
                  />
                  {uidError && (
                    <p className="text-red-500 text-sm mt-2">{uidError}</p>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowUidPrompt(false);
                      setUid('');
                      setUidError('');
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
        <button onClick={onLogout}>Log Out</button>
      </div>
    </>
  );
}
