import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Product from './pages/Product';
import Warehouse from './pages/Warehouse';
import Transaction from './pages/Transaction';
import Reports from './pages/Reports';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('user'));

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        
        {/* If logged in, show Navbar and App Routes */}
        {isLoggedIn ? (
          <>
            <Navbar onLogout={handleLogout} />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Product />} />
              <Route path="/warehouse" element={<Warehouse />} />
              <Route path="/transactions" element={<Transaction />} />
              <Route path="/reports" element={<Reports />} />
              
              {/* If they type a random URL, redirect to Dashboard */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </>
        ) : (
          /* If NOT logged in, show Login Routes */
          <Routes>
            <Route path="*" element={<Login onLogin={handleLogin} />} />
          </Routes>
        )}

      </div>
    </BrowserRouter>
  );
}

export default App;