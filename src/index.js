import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Всё, больше ничего не импортируем и не вызываем

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);