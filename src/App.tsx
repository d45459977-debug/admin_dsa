import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { ClientFormPage } from './components/ClientFormPage';

// Fungsi untuk extract token dari URL pattern /client/{token}
const getClientToken = (): string | null => {
  const path = window.location.pathname;
  const match = path.match(/^\/client\/([^/]+)$/);
  return match ? match[1] : null;
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cek routing client terlebih dahulu (URL /client/{token})
    const clientToken = getClientToken();
    if (clientToken) {
      // Jika ada token client di URL, skip auth check
      setIsLoading(false);
      return;
    }

    // cek token yang disimpan LoginPage
    const token = localStorage.getItem('dsa_admin_token');
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('dsa_admin_token');
    localStorage.removeItem('dsa_admin_user');
    setIsAuthenticated(false);
  };

  // Cek routing client URL /client/{token}
  const clientToken = getClientToken();
  if (clientToken) {
    return <ClientFormPage token={clientToken} />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    // LoginPage versi baru: TANPA props onLogin
    return <LoginPage />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
