import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="absolute top-0 w-full z-50 flex items-center justify-between px-8 py-6 text-white border-b border-white/5 bg-black/20 backdrop-blur-md">
      <div 
        onClick={() => navigate('/')} 
        className="text-2xl font-bold tracking-tight text-amber-400 cursor-pointer hover:text-amber-300 transition-colors"
      >
        🖼️ CanvasVault
      </div>
      
      <div className="flex gap-8 items-center font-medium">
        <span 
          onClick={() => navigate('/')} 
          className={`cursor-pointer transition-colors ${isActive('/') ? 'text-purple-400' : 'text-gray-300 hover:text-white'}`}
        >
          Home
        </span>
        <span 
          onClick={() => navigate('/explore')} 
          className={`cursor-pointer transition-colors ${isActive('/explore') ? 'text-purple-400' : 'text-gray-300 hover:text-white'}`}
        >
          Explore
        </span>

        {!user ? (
          <button 
            onClick={() => navigate('/login')}
            className="ml-4 px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all duration-300 backdrop-blur-md"
          >
            Sign In
          </button>
        ) : (
          <button 
            onClick={handleLogout}
            className="ml-4 px-5 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 rounded-full transition-all duration-300 backdrop-blur-md"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};
