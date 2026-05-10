import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { HashRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import BlogPostPage from './pages/BlogPostPage';
import ResumePage from './pages/ResumePage';
import Status from '@components/Status';

// Mount the root React application
const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/status" element={<Status />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
);
