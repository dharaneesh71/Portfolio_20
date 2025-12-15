import React from 'react';
import { Link } from '../context/RouterContext';

export default function NotFound() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
    	  <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
  	  	<p className="text-2xl text-gray-600 dark:text-gray-400 mb-8">
  	  	  Page Not Found
  	  	</p>
  	  	<p className="text-gray-500 dark:text-gray-500 mb-8">
  	  	  The page you're looking for doesn't exist or has been moved.
  	  	</p>
  	  	<Link
  	  	  to="/"
  	  	  className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
  	  	>
  	  	  Go Home
  	  	</Link>
  	  </div>
  	</div>
  );
}