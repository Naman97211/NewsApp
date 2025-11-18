// This is the main entry point of our React application
// It's the first file that runs when the app starts

// Import React library - the core of our application
import React from 'react';

// Import ReactDOM - this helps us display React components in the browser
import ReactDOM from 'react-dom/client';

// Import global CSS styles that apply to the entire app
import './index.css';

// Import our main App component - this contains our entire news app
import App from './App';

// Import performance monitoring (optional - helps track how fast the app loads)
import reportWebVitals from './reportWebVitals';

// Create a "root" - this is where our React app will be displayed in the HTML
// It finds the HTML element with id="root" (in public/index.html)
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render (display) our App component inside the root element
// React.StrictMode helps catch potential problems during development
root.render(
  <React.StrictMode>
    <App />  {/* This is our entire news application */}
  </React.StrictMode>
);

// Performance monitoring (optional)
// This measures how fast our app loads and performs
// You can remove this line if you don't need performance tracking
reportWebVitals();

// Summary: This file starts our React app and displays it in the browser
// The flow is: index.js → App.js → All other components
