import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { BookingForm } from './pages/BookingForm';
import { Workers } from './pages/Workers';
import { AdminPanel } from './pages/AdminPanel';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'booking':
        return (
          <ProtectedRoute>
            <BookingForm onNavigate={setCurrentPage} />
          </ProtectedRoute>
        );
      case 'workers':
        return (
          <ProtectedRoute>
            <Workers />
          </ProtectedRoute>
        );
      case 'admin':
        return (
          <ProtectedRoute adminOnly>
            <AdminPanel />
          </ProtectedRoute>
        );
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        {currentPage !== 'home' && (
          <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
        )}
        {renderPage()}
      </div>
    </AuthProvider>
  );
}

export default App;
