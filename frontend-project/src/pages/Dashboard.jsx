import { Link } from 'react-router-dom';
import { FaBoxOpen, FaWarehouse, FaExchangeAlt } from 'react-icons/fa';

export default function Dashboard() {
  return (
    // Main container with background image
    <div 
      className="min-h-screen flex items-center justify-center text-center px-4 relative"
      style={{
        backgroundImage: "url('/cover2.jpg')", // <-- CHANGED TO PUBLIC FOLDER PATH
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark Blue Overlay to make text readable over the image */}
      <div className="absolute inset-0 bg-blue-900/80"></div>

      {/* Content sits on top of the overlay */}
      <div className="relative z-10 py-12 max-w-5xl w-full">
        
        {/* Logo / Title Area */}
        <div className="mb-10">
          <h1 className="text-7xl font-extrabold text-white tracking-tight mb-4 drop-shadow-lg">
            StockHub <span className="text-blue-300">SMS</span>
          </h1>
          <p className="text-xl text-blue-100 font-light">
            Stock Management System | Kigali, Rwanda
          </p>
          <div className="mt-4 w-24 h-1 bg-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Welcome Text */}
        <p className="text-lg text-blue-50 mb-12 max-w-2xl mx-auto drop-shadow-md">
          Welcome to your central hub for managing products, tracking warehouse inventory, and processing stock transactions efficiently. Say goodbye to manual paperwork!
        </p>

        {/* Quick Action Cards with Glassmorphism effect */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <Link to="/products" className="group bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white p-8 rounded-2xl shadow-2xl transition duration-300 transform hover:-translate-y-2">
            <FaBoxOpen className="text-5xl mx-auto mb-4 text-blue-300 group-hover:text-white group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold mb-3">Products</h2>
            <p className="text-blue-100 text-sm">Add new products and manage inventory details.</p>
          </Link>

          <Link to="/warehouse" className="group bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white p-8 rounded-2xl shadow-2xl transition duration-300 transform hover:-translate-y-2">
            <FaWarehouse className="text-5xl mx-auto mb-4 text-emerald-300 group-hover:text-white group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold mb-3">Warehouses</h2>
            <p className="text-blue-100 text-sm">Organize warehouse locations and storage.</p>
          </Link>

          <Link to="/transactions" className="group bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white p-8 rounded-2xl shadow-2xl transition duration-300 transform hover:-translate-y-2">
            <FaExchangeAlt className="text-5xl mx-auto mb-4 text-purple-300 group-hover:text-white group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold mb-3">Transactions</h2>
            <p className="text-blue-100 text-sm">Record stock in/out and generate reports.</p>
          </Link>
        </div>

      </div>
    </div>
  );
}