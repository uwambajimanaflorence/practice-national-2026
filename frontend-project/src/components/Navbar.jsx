import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-700 p-4 shadow-lg no-print">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold tracking-wide">StockHub</Link>
        
        {/* Desktop Menu - Visible on medium and larger screens */}
        <div className="hidden md:flex md:space-x-6 text-sm font-medium">
          <Link to="/products" className="text-white hover:text-blue-200 transition">Product</Link>
          <Link to="/warehouse" className="text-white hover:text-blue-200 transition">Warehouse</Link>
          <Link to="/transactions" className="text-white hover:text-blue-200 transition">Transactions</Link>
          <Link to="/reports" className="text-white hover:text-blue-200 transition">Reports</Link>
          <button onClick={onLogout} className="text-white hover:text-red-300 bg-transparent border-none cursor-pointer text-sm font-medium transition">Logout</button>
        </div>

        {/* Hamburger Button - Visible only on small screens */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white text-3xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Menu - Shows when ☰ is clicked */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-3 text-sm font-medium border-t border-blue-600 pt-4">
          <Link to="/products" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-200 transition block">Product</Link>
          <Link to="/warehouse" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-200 transition block">Warehouse</Link>
          <Link to="/transactions" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-200 transition block">Transactions</Link>
          <Link to="/reports" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-200 transition block">Reports</Link>
          <button onClick={() => { onLogout(); setIsOpen(false); }} className="text-left text-white hover:text-red-300 bg-transparent border-none cursor-pointer text-sm font-medium transition">Logout</button>
        </div>
      )}
    </nav>
  );
}