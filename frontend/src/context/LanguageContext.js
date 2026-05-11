import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    appName: 'AgroMind AI',
    tagline: 'Your Intelligent Agriculture Assistant',
    newChat: 'New Chat',
    chatHistory: 'Chat History',
    placeholder: 'Ask about crops, soil, weather, irrigation...',
    send: 'Send',
    thinking: 'AgroMind is thinking...',
    suggestedQuestions: 'Suggested Questions',
    welcome: 'Welcome to AgroMind AI',
    welcomeSub: 'Your expert guide for all things agriculture — crops, soil, weather, and more.',
    errorTitle: 'Something went wrong',
    retry: 'Retry',
    clearChat: 'Clear',
    language: 'हिंदी',
    today: 'Today',
    yesterday: 'Yesterday',
    copyMessage: 'Copy',
    copied: 'Copied!',
    deleteChat: 'Delete',
    noHistory: 'No chat history yet',
    settings: 'Settings',
  },
  hi: {
    appName: 'AgroMind AI',
    tagline: 'आपका बुद्धिमान कृषि सहायक',
    newChat: 'नई बातचीत',
    chatHistory: 'बातचीत इतिहास',
    placeholder: 'फसल, मिट्टी, मौसम, सिंचाई के बारे में पूछें...',
    send: 'भेजें',
    thinking: 'AgroMind सोच रहा है...',
    suggestedQuestions: 'सुझाए गए प्रश्न',
    welcome: 'AgroMind AI में आपका स्वागत है',
    welcomeSub: 'कृषि से जुड़ी हर बात के लिए आपका विशेषज्ञ मार्गदर्शक — फसल, मिट्टी, मौसम और बहुत कुछ।',
    errorTitle: 'कुछ गलत हो गया',
    retry: 'पुनः प्रयास',
    clearChat: 'साफ करें',
    language: 'English',
    today: 'आज',
    yesterday: 'कल',
    copyMessage: 'कॉपी',
    copied: 'कॉपी हो गया!',
    deleteChat: 'हटाएं',
    noHistory: 'अभी तक कोई बातचीत नहीं',
    settings: 'सेटिंग्स',
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('agromind-lang') || 'en';
  });

  const t = translations[language];

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'hi' : 'en';
    setLanguage(newLang);
    localStorage.setItem('agromind-lang', newLang);
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
