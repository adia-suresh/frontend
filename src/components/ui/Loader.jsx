import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
      <p className="text-gray-400 font-medium animate-pulse">{text}</p>
    </div>
  );
};
