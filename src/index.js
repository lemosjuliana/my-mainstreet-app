// entry point of the React application

// responsible for rendering the app into html page and setting up 
// the environment for routing

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom'; 

// create a root React DOM node to attach the React app
const root = ReactDOM.createRoot(document.getElementById('root'));
// BrowserRouter - routing functionality so the app can navigate 
// between pages without refreshing the browser
root.render(
  <React.StrictMode> 
    <BrowserRouter>   
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
