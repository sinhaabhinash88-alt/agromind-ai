import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Message from '../components/Message';
import ChatInput from '../components/ChatInput';
import WelcomeScreen from '../components/WelcomeScreen';
import { useChat } from '../context/ChatContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { sendMessage } from '../utils/api';

export default function ChatPage() {
  const { isDark } = useTheme();
  const { language, t } = useLanguage();
  const { activeChat, activeChatId, createNewChat, addMessage, deleteChat } = useChat();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => { scrollToBottom(); }, [activeChat?.messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (!activeChatId) createNewChat();
  }, [activeChatId, createNewChat]);

  const handleSend = useCallback(async (messageText) => {
    const text = (messageText || inputValue).trim();
    if (!text || isLoading) return;

    let chatId = activeChatId;
    if (!chatId) chatId = createNewChat();

    addMessage(chatId, {
      id: uuidv4(), role: 'user', content: text,
      timestamp: new Date().toISOString(),
    });
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const history = activeChat?.messages?.slice(-10) || [];
      const data = await sendMessage({
        message: text,
        history: history.map(m => ({ role: m.role, content: m.content })),
        language,
      });
      addMessage(chatId, {
        id: uuidv4(), role: 'assistant', content: data.response,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      setError(err.message || 'Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, activeChatId, activeChat, createNewChat, addMessage, language]);

  const handleClearChat = useCallback(() => {
    if (activeChatId) { deleteChat(activeChatId); createNewChat(); }
  }, [activeChatId, deleteChat, createNewChat]);

  const messages = activeChat?.messages || [];

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>

      {/* ── SIDEBAR (fixed, left) ── */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* ── MAIN CONTENT (fills remaining space after sidebar on desktop) ── */}
      <div className="flex flex-col flex-1 min-w-0 lg:pl-[280px]">

        {/* Header */}
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onClearChat={handleClearChat}
        />

        {/* Messages scroll area */}
        <div className="flex-1 overflow-y-auto">
          {/* Centered container — chat bubbles appear in the middle */}
          <div className="w-full max-w-3xl mx-auto px-4 py-6 min-h-full flex flex-col">
            {messages.length === 0 ? (
              <WelcomeScreen onSelectQuestion={q => handleSend(q)} />
            ) : (
              <div className="flex flex-col gap-5 pb-4">
                <AnimatePresence initial={false}>
                  {messages.map(msg => (
                    <Message key={msg.id} message={msg} />
                  ))}
                </AnimatePresence>

                {isLoading && (
                  <Message message={{ id: 'typing', role: 'assistant', content: '' }} isTyping />
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-3 p-4 rounded-2xl border text-sm
                      ${isDark ? 'bg-red-950/40 border-red-800 text-red-300' : 'bg-red-50 border-red-200 text-red-700'}`}
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold">{t.errorTitle}</p>
                      <p className="text-xs mt-1 opacity-80 whitespace-pre-line">{error}</p>
                    </div>
                    <button onClick={() => setError(null)}
                      className="flex items-center gap-1 text-xs opacity-60 hover:opacity-100">
                      <RefreshCw className="w-3 h-3" /> {t.retry}
                    </button>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input bar — centered same width as chat */}
        <div className={`border-t px-4 py-3
          ${isDark ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-100'}`}>
          <div className="w-full max-w-3xl mx-auto">
            <ChatInput
              value={inputValue}
              onChange={setInputValue}
              onSend={() => handleSend()}
              isLoading={isLoading}
            />
            <p className={`text-center text-xs mt-2
              ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              {language === 'hi'
                ? 'AgroMind AI केवल कृषि, मौसम और जलवायु विषयों पर उत्तर देता है।'
                : 'AgroMind AI only answers agriculture, weather & climate questions.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
