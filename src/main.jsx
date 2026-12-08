import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles.css';
import App from './App.jsx';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Portfolio mount element #root is missing from index.html.');
createRoot(rootElement).render(<React.StrictMode><App /></React.StrictMode>);
