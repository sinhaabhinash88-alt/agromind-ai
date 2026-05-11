import React from 'react';
import { Menu, Moon, Sun, Languages, Trash2, Leaf } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useChat } from '../context/ChatContext';

export default function Header({ onMenuClick, onClearChat }) {
  const { isDark, toggleTheme } = useTheme();
  const { t, toggleLanguage, language } = useLanguage();
  const { activeChat } = useChat();

  const msgCount = activeChat?.messages?.length || 0;
  const title = activeChat?.title && activeChat.title !== 'New Chat'
    ? activeChat.title.slice(0, 40) + (activeChat.title.length > 40 ? '…' : '')
    : 'AgroMind AI';

  return (
    <header className={`flex items-center justify-between px-4 py-3 border-b shrink-0
      ${isDark ? 'bg-gray-900/95 border-gray-800 backdrop-blur' : 'bg-white/95 border-gray-100 backdrop-blur shadow-sm'}`}>

      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button onClick={onMenuClick}
          className={`lg:hidden p-2 rounded-lg transition-colors
            ${isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-500 hover:bg-gray-100'}`}>
          <Menu className="w-5 h-5" />
        </button>

        {/* Logo icon (desktop, sidebar collapsed placeholder) */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex w-7 h-7 rounded-lg bg-gradient-to-br from-green-400 to-green-700 items-center justify-center">
            <Leaf className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <p className={`text-sm font-semibold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</p>
            {msgCount > 0 && (
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {msgCount} message{msgCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Clear */}
        {msgCount > 0 && (
          <button onClick={onClearChat}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
              ${isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-red-400' : 'text-gray-500 hover:bg-red-50 hover:text-red-600'}`}>
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.clearChat}</span>
          </button>
        )}

        {/* Language */}
        <button onClick={toggleLanguage}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
            ${isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-green-400' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}>
          <Languages className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.language}</span>
        </button>

        {/* Theme */}
        <button onClick={toggleTheme}
          className={`p-2 rounded-lg transition-colors
            ${isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-yellow-400' : 'text-gray-500 hover:bg-gray-100'}`}>
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
