import React from 'react';

export function Tag({ children }) {
  return (
    <span className="inline-block px-2 py-1 bg-gray-800 text-gray-300 rounded text-xs border border-gray-700">
      {children}
    </span>
  );
}