import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({ children, isLoading, onClick, variant = 'primary', className = '', type = 'button', disabled }) => {
  const baseStyles = "relative flex justify-center items-center px-4 py-3 rounded-xl font-semibold transition-all duration-300 overflow-hidden";
  
  const variants = {
    primary: "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/30",
    secondary: "bg-white/10 hover:bg-white/20 text-white border border-white/10",
    ghost: "bg-transparent hover:bg-white/5 text-gray-300 hover:text-white"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled}
      className={`${baseStyles} ${variants[variant]} ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {isLoading && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
      {children}
    </button>
  );
};
