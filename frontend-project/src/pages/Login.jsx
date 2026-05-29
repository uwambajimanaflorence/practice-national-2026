import { useState } from 'react';
import axios from 'axios';
import { FaLock, FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // <-- 1. ADD THIS IMPORT

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // <-- 2. ADD THIS HOOK

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      if (res.data.success) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
        onLogin();
        navigate('/'); // <-- 3. ADD THIS TO FORCE REDIRECT TO DASHBOARD
      } else {
        alert('Invalid username or password');
      }
    } catch (error) {
      alert('Login failed');
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center relative"
      style={{
        backgroundImage: "url('/cover1.jpg')", 
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-blue-900/80"></div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-3xl shadow-2xl w-96">
        <h2 className="text-4xl font-bold mb-2 text-center text-white">StockHub</h2>
        <p className="text-blue-200 mb-8 text-center text-sm">Please login to continue</p>
        
        <div className="relative mb-4">
          <FaUser className="absolute top-3.5 left-4 text-blue-300" />
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            className="w-full p-3 pl-11 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400" 
            required 
          />
        </div>

        <div className="relative mb-8">
          <FaLock className="absolute top-3.5 left-4 text-blue-300" />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            className="w-full p-3 pl-11 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400" 
            required 
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition duration-300 font-bold shadow-lg">
          Sign In
        </button>
      </form>
    </div>
  );
}
