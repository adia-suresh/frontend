import React from 'react';

export const Input = ({ label, error, ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-sm font-medium text-gray-300 ml-1">{label}</label>}
      <input 
        className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
        {...props} 
      />
      {error && <span className="text-xs text-red-400 ml-1 mt-1">{error}</span>}
    </div>
  );
};
