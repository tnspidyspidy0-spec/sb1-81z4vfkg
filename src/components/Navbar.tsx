import { Menu, X, ChefHat } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    onNavigate('home');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <ChefHat className="h-8 w-8 text-green-600" />
            <span className="ml-2 text-xl font-bold text-gray-800">Catering Boys Service</span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`${currentPage === 'home' ? 'text-green-600' : 'text-gray-700'} hover:text-green-600 font-medium transition`}
            >
              Home
            </button>
            {user && (
              <>
                <button
                  onClick={() => onNavigate('booking')}
                  className={`${currentPage === 'booking' ? 'text-green-600' : 'text-gray-700'} hover:text-green-600 font-medium transition`}
                >
                  Book Now
                </button>
                <button
                  onClick={() => onNavigate('workers')}
                  className={`${currentPage === 'workers' ? 'text-green-600' : 'text-gray-700'} hover:text-green-600 font-medium transition`}
                >
                  Worker List
                </button>
                {profile?.role === 'admin' && (
                  <button
                    onClick={() => onNavigate('admin')}
                    className={`${currentPage === 'admin' ? 'text-green-600' : 'text-gray-700'} hover:text-green-600 font-medium transition`}
                  >
                    Admin Panel
                  </button>
                )}
                <button
                  onClick={handleSignOut}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 ${currentPage === 'home' ? 'text-green-600 bg-green-50' : 'text-gray-700'} hover:bg-green-50 hover:text-green-600 rounded-lg transition`}
            >
              Home
            </button>
            {user && (
              <>
                <button
                  onClick={() => {
                    onNavigate('booking');
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 ${currentPage === 'booking' ? 'text-green-600 bg-green-50' : 'text-gray-700'} hover:bg-green-50 hover:text-green-600 rounded-lg transition`}
                >
                  Book Now
                </button>
                <button
                  onClick={() => {
                    onNavigate('workers');
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 ${currentPage === 'workers' ? 'text-green-600 bg-green-50' : 'text-gray-700'} hover:bg-green-50 hover:text-green-600 rounded-lg transition`}
                >
                  Worker List
                </button>
                {profile?.role === 'admin' && (
                  <button
                    onClick={() => {
                      onNavigate('admin');
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 ${currentPage === 'admin' ? 'text-green-600 bg-green-50' : 'text-gray-700'} hover:bg-green-50 hover:text-green-600 rounded-lg transition`}
                  >
                    Admin Panel
                  </button>
                )}
                <button
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
