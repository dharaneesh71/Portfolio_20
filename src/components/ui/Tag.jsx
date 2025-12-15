import React from 'react';

export function Tag({ children }) {
  return (
    <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs">
      {children}
    </span>
  );
}