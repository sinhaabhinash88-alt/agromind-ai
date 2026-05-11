import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Leaf, User, Copy, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 py-1 px-1">
      {[0,1,2].map(i => (
        <span key={i} className="typing-dot w-2 h-2 rounded-full bg-green-500"
          style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </div>
  );
}

export default function Message({ message, isTyping }) {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const isAI = message.role === 'assistant';

  const copy = async () => {
    await navigator.clipboard.writeText(message.content).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}
    >
      {/* AI avatar */}
      {isAI && (
        <div className="shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center shadow-md mt-0.5">
          <Leaf className="w-4 h-4 text-white" />
        </div>
      )}

      <div className={`relative group max-w-[80%] md:max-w-[72%]`}>
        {/* Bubble */}
        <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed
          ${isAI
            ? isDark
              ? 'bg-gray-800 border border-gray-700 text-gray-100 rounded-tl-sm'
              : 'bg-white border border-gray-200 text-gray-800 shadow-sm rounded-tl-sm'
            : 'bg-gradient-to-br from-green-500 to-green-700 text-white rounded-tr-sm shadow-md'
          }`}>

          {isTyping ? <TypingDots /> : isAI ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({children}) => <p className="mb-2 last:mb-0">{children}</p>,
                ul: ({children}) => <ul className="list-disc list-inside space-y-1 mb-2 pl-1">{children}</ul>,
                ol: ({children}) => <ol className="list-decimal list-inside space-y-1 mb-2 pl-1">{children}</ol>,
                li: ({children}) => <li className="text-sm">{children}</li>,
                strong: ({children}) => <strong className={`font-semibold ${isDark ? 'text-green-400' : 'text-green-700'}`}>{children}</strong>,
                h1: ({children}) => <h1 className={`text-base font-bold mb-2 ${isDark ? 'text-green-400' : 'text-green-700'}`}>{children}</h1>,
                h2: ({children}) => <h2 className={`text-sm font-bold mb-1.5 ${isDark ? 'text-green-400' : 'text-green-700'}`}>{children}</h2>,
                h3: ({children}) => <h3 className={`text-sm font-semibold mb-1 ${isDark ? 'text-green-300' : 'text-green-600'}`}>{children}</h3>,
                blockquote: ({children}) => (
                  <blockquote className={`border-l-4 border-green-500 pl-3 italic my-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {children}
                  </blockquote>
                ),
                code: ({inline, children}) => inline
                  ? <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${isDark ? 'bg-gray-700 text-green-400' : 'bg-green-50 text-green-700'}`}>{children}</code>
                  : <pre className={`rounded-lg p-3 overflow-x-auto my-2 text-xs font-mono ${isDark ? 'bg-gray-900 text-green-300' : 'bg-gray-50 text-gray-700'}`}><code>{children}</code></pre>,
                table: ({children}) => (
                  <div className="overflow-x-auto my-2">
                    <table className="min-w-full text-xs border-collapse">{children}</table>
                  </div>
                ),
                th: ({children}) => <th className={`border px-2 py-1.5 font-semibold text-left ${isDark ? 'border-gray-600 bg-gray-700' : 'border-gray-200 bg-gray-50'}`}>{children}</th>,
                td: ({children}) => <td className={`border px-2 py-1.5 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>{children}</td>,
              }}
            >
              {message.content}
            </ReactMarkdown>
          ) : (
            <p className="whitespace-pre-wrap">{message.content}</p>
          )}
        </div>

        {/* Timestamp + copy */}
        {!isTyping && (
          <div className={`flex items-center gap-2 mt-1 ${isAI ? 'justify-start' : 'justify-end'}`}>
            {message.timestamp && (
              <span className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
            {isAI && (
              <button onClick={copy}
                className={`flex items-center gap-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity
                  ${isDark ? 'text-gray-600 hover:text-gray-400' : 'text-gray-400 hover:text-gray-600'}`}>
                {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* User avatar */}
      {!isAI && (
        <div className="shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md mt-0.5">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </motion.div>
  );
}
