import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function ChatInput({ value, onChange, onSend, isLoading }) {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.style.height = 'auto';
    ref.current.style.height = Math.min(ref.current.scrollHeight, 160) + 'px';
  }, [value]);

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
      e.preventDefault();
      onSend();
    }
  };

  const canSend = value.trim().length > 0 && !isLoading;

  return (
    <div className={`flex items-end gap-3 rounded-2xl border-2 px-4 py-3 transition-all
      ${isDark
        ? 'bg-gray-900 border-gray-700 focus-within:border-green-600'
        : 'bg-white border-gray-200 focus-within:border-green-400 shadow-sm'}`}>
      <textarea
        ref={ref}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder={t.placeholder}
        disabled={isLoading}
        rows={1}
        className={`flex-1 resize-none bg-transparent text-sm leading-relaxed
          focus:outline-none min-h-[24px] max-h-[160px]
          ${isDark ? 'text-gray-100 placeholder:text-gray-600' : 'text-gray-800 placeholder:text-gray-400'}`}
      />
      <motion.button
        whileTap={{ scale: canSend ? 0.9 : 1 }}
        onClick={onSend}
        disabled={!canSend}
        className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all
          ${canSend
            ? 'bg-gradient-to-br from-green-500 to-green-700 text-white shadow-md hover:shadow-green-500/30 hover:scale-105'
            : isDark ? 'bg-gray-800 text-gray-600 cursor-not-allowed' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
      </motion.button>
    </div>
  );
}
