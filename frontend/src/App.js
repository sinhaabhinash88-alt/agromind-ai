import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { ChatProvider } from './context/ChatContext';
import ChatPage from './pages/ChatPage';

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <LanguageProvider>
          <ChatProvider>
            <Routes>
              <Route path="/" element={<ChatPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ChatProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  );
}
