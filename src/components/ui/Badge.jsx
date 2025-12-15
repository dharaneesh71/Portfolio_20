import React from 'react';

export function Badge({ children, variant = 'default' }) {
  const variants = {
    // Updated to be semi-transparent for glass effect
    default: 'bg-white/10 text-gray-200 border border-white/10',
    primary: 'bg-blue-500/20 text-blue-200 border border-blue-500/30',
    success: 'bg-green-500/20 text-green-200 border border-green-500/30'
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm ${variants[variant]}`}>
      {children}
    </span>
  );
}