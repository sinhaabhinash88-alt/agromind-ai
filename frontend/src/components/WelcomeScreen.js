import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Sun, Bug, FlaskConical, Wind, Sprout, CloudRain } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { getSuggestions } from '../utils/api';

const CATEGORY_ICONS = {
  0: <Sun className="w-4 h-4" />,
  1: <Sprout className="w-4 h-4" />,
  2: <FlaskConical className="w-4 h-4" />,
  3: <Bug className="w-4 h-4" />,
  4: <Leaf className="w-4 h-4" />,
  5: <Droplets className="w-4 h-4" />,
  6: <Wind className="w-4 h-4" />,
  7: <CloudRain className="w-4 h-4" />,
  8: <Sun className="w-4 h-4" />,
  9: <Sprout className="w-4 h-4" />,
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } }
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { ease: 'easeOut' } }
};

export default function WelcomeScreen({ onSelectQuestion }) {
  const { isDark } = useTheme();
  const { t, language } = useLanguage();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    getSuggestions()
      .then(data => setSuggestions(data[language] || data.en || []))
      .catch(() => {
        setSuggestions(language === 'hi' ? [
          'गेहूं बोने का सबसे अच्छा समय क्या है?',
          'मिट्टी की उर्वरता कैसे सुधारें?',
          'धान के लिए सबसे अच्छा खाद कौन सा है?',
          'सब्जियों पर कीट नियंत्रण कैसे करें?',
          'टमाटर की पत्तियां पीली क्यों होती हैं?',
        ] : [
          'Best time to plant wheat in North India?',
          'How to improve soil fertility organically?',
          'Which fertilizer is best for rice crops?',
          'How to control aphids on vegetables?',
          'What causes yellow leaves in tomato plants?',
        ]);
      });
  }, [language]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-full px-4 py-12"
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="mb-6"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-agro-400 via-agro-500 to-agro-700 flex items-center justify-center shadow-agro-lg mx-auto">
          <Leaf className="w-10 h-10 text-white" />
        </div>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-10"
      >
        <h2 className={`text-2xl md:text-3xl font-bold mb-2 ${isDark ? 'text-agro-100' : 'text-agro-900'}`}>
          {t.welcome}
        </h2>
        <p className={`text-sm md:text-base max-w-md ${isDark ? 'text-agro-400' : 'text-agro-600'}`}>
          {t.welcomeSub}
        </p>
      </motion.div>

      {/* Feature Pills */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2 mb-8"
      >
        {[
          { icon: <Sprout className="w-3.5 h-3.5" />, label: language === 'hi' ? 'फसल प्रबंधन' : 'Crop Management' },
          { icon: <Droplets className="w-3.5 h-3.5" />, label: language === 'hi' ? 'सिंचाई' : 'Irrigation' },
          { icon: <Sun className="w-3.5 h-3.5" />, label: language === 'hi' ? 'मौसम' : 'Weather' },
          { icon: <FlaskConical className="w-3.5 h-3.5" />, label: language === 'hi' ? 'उर्वरक' : 'Fertilizers' },
          { icon: <Bug className="w-3.5 h-3.5" />, label: language === 'hi' ? 'कीट नियंत्रण' : 'Pest Control' },
          { icon: <Leaf className="w-3.5 h-3.5" />, label: language === 'hi' ? 'मिट्टी स्वास्थ्य' : 'Soil Health' },
        ].map((pill, i) => (
          <span
            key={i}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium
              ${isDark
                ? 'bg-agro-800/70 text-agro-300 border border-agro-700/50'
                : 'bg-agro-50 text-agro-700 border border-agro-200'
              }`}
          >
            {pill.icon}
            {pill.label}
          </span>
        ))}
      </motion.div>

      {/* Suggested Questions */}
      <div className="w-full max-w-2xl">
        <p className={`text-xs font-semibold uppercase tracking-wider mb-3 text-center
          ${isDark ? 'text-agro-600' : 'text-agro-400'}`}>
          {t.suggestedQuestions}
        </p>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {suggestions.slice(0, 6).map((q, i) => (
            <motion.button
              key={i}
              variants={item}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectQuestion(q)}
              className={`text-left text-sm px-4 py-3 rounded-xl border transition-all flex items-start gap-2
                ${isDark
                  ? 'bg-agro-900/60 border-agro-800/60 text-agro-300 hover:border-agro-600 hover:bg-agro-800/60'
                  : 'bg-white border-agro-100 text-agro-800 hover:border-agro-300 hover:bg-agro-50 shadow-sm'
                }`}
            >
              <span className={`mt-0.5 shrink-0 ${isDark ? 'text-agro-500' : 'text-agro-400'}`}>
                {CATEGORY_ICONS[i]}
              </span>
              <span className="leading-snug">{q}</span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
