import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, MessageSquare, Trash2, Leaf, X, ChevronRight } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

function timeLabel(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now - d;
  if (diff < 86400000)  return 'Today';
  if (diff < 172800000) return 'Yesterday';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function Sidebar({ isOpen, onClose }) {
  const { chats, activeChatId, createNewChat, deleteChat, switchChat } = useChat();
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const [hoveredId, setHoveredId] = useState(null);

  const sorted = [...chats].reverse();

  const handleNew = () => { createNewChat(); onClose?.(); };
  const handleSelect = (id) => { switchChat(id); onClose?.(); };

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <div className={`
        fixed top-0 left-0 h-full w-[280px] z-40 flex flex-col
        transition-transform duration-300 ease-in-out
        lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        ${isDark
          ? 'bg-gray-900 border-r border-gray-800'
          : 'bg-white border-r border-gray-200 shadow-xl'}
      `}>

        {/* ── Logo header ── */}
        <div className={`flex items-center justify-between p-4 border-b
          ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center shadow-lg">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>AgroMind AI</p>
              <p className={`text-xs ${isDark ? 'text-green-500' : 'text-green-600'}`}>Agriculture Assistant</p>
            </div>
          </div>
          <button onClick={onClose}
            className={`lg:hidden p-1.5 rounded-lg ${isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-500 hover:bg-gray-100'}`}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── New Chat button ── */}
        <div className="p-3">
          <button onClick={handleNew}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl
              bg-gradient-to-r from-green-500 to-green-700 text-white text-sm font-semibold
              hover:from-green-400 hover:to-green-600 active:scale-95 transition-all shadow-md shadow-green-900/20">
            <PlusCircle className="w-4 h-4" />
            {t.newChat}
          </button>
        </div>

        {/* ── Chat history list ── */}
        <div className="flex-1 overflow-y-auto px-2 pb-4">
          {sorted.length === 0 ? (
            <div className={`flex flex-col items-center justify-center py-16 gap-3
              ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              <MessageSquare className="w-10 h-10 opacity-30" />
              <p className="text-xs text-center">{t.noHistory}</p>
            </div>
          ) : (
            <>
              <p className={`text-xs font-semibold uppercase tracking-widest px-2 py-2 mb-1
                ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                {t.chatHistory}
              </p>
              <div className="space-y-0.5">
                {sorted.map(chat => (
                  <div key={chat.id} className="relative group"
                    onMouseEnter={() => setHoveredId(chat.id)}
                    onMouseLeave={() => setHoveredId(null)}>

                    <button onClick={() => handleSelect(chat.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition-all
                        ${activeChatId === chat.id
                          ? isDark
                            ? 'bg-green-900/50 border border-green-800/60 text-green-300'
                            : 'bg-green-50 border border-green-200 text-green-800'
                          : isDark
                            ? 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}>
                      <div className="flex items-center gap-2 pr-6">
                        <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-50" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate leading-tight">{chat.title}</p>
                          <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                            {timeLabel(chat.updatedAt)}
                            {chat.messages.length > 0 && ` · ${chat.messages.length} msg`}
                          </p>
                        </div>
                      </div>
                    </button>

                    {/* Delete button */}
                    {hoveredId === chat.id && (
                      <button
                        onClick={e => { e.stopPropagation(); deleteChat(chat.id); }}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg
                          transition-colors opacity-0 group-hover:opacity-100
                          ${isDark ? 'hover:bg-gray-700 text-gray-500 hover:text-red-400' : 'hover:bg-red-50 text-gray-400 hover:text-red-500'}`}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* ── Footer ── */}
        <div className={`p-3 border-t text-center ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
          <p className={`text-xs ${isDark ? 'text-gray-700' : 'text-gray-400'}`}>
            🌱 Powered by Gemini AI
          </p>
        </div>
      </div>
    </>
  );
}
