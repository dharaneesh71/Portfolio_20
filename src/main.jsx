import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { Router } from './context/RouterContext';
import './index.css';

// Import PDF viewer CSS
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import "yet-another-react-lightbox/styles.css";


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <Router>
    	  <App />
  	  </Router>
  	</ThemeProvider>
  </React.StrictMode>
);