import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const ChatContext = createContext();

function loadChats() {
  try {
    const saved = localStorage.getItem('agromind-chats');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveChats(chats) {
  try {
    // Only save last 20 chats, trim messages to last 50 per chat
    const trimmed = chats.slice(-20).map(c => ({
      ...c,
      messages: c.messages.slice(-50)
    }));
    localStorage.setItem('agromind-chats', JSON.stringify(trimmed));
  } catch (e) {
    console.warn('Could not save chats:', e);
  }
}

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(loadChats);
  const [activeChatId, setActiveChatId] = useState(() => {
    const saved = loadChats();
    return saved.length > 0 ? saved[saved.length - 1].id : null;
  });

  const activeChat = chats.find(c => c.id === activeChatId) || null;

  const createNewChat = useCallback(() => {
    const newChat = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setChats(prev => {
      const updated = [...prev, newChat];
      saveChats(updated);
      return updated;
    });
    setActiveChatId(newChat.id);
    return newChat.id;
  }, []);

  const addMessage = useCallback((chatId, message) => {
    setChats(prev => {
      const updated = prev.map(chat => {
        if (chat.id !== chatId) return chat;
        const messages = [...chat.messages, message];
        // Auto-generate title from first user message
        let title = chat.title;
        if (title === 'New Chat' && message.role === 'user') {
          title = message.content.slice(0, 40) + (message.content.length > 40 ? '...' : '');
        }
        return { ...chat, messages, title, updatedAt: new Date().toISOString() };
      });
      saveChats(updated);
      return updated;
    });
  }, []);

  const deleteChat = useCallback((chatId) => {
    setChats(prev => {
      const updated = prev.filter(c => c.id !== chatId);
      saveChats(updated);
      if (activeChatId === chatId) {
        setActiveChatId(updated.length > 0 ? updated[updated.length - 1].id : null);
      }
      return updated;
    });
  }, [activeChatId]);

  const clearAllChats = useCallback(() => {
    setChats([]);
    setActiveChatId(null);
    localStorage.removeItem('agromind-chats');
  }, []);

  const switchChat = useCallback((chatId) => {
    setActiveChatId(chatId);
  }, []);

  return (
    <ChatContext.Provider value={{
      chats,
      activeChat,
      activeChatId,
      createNewChat,
      addMessage,
      deleteChat,
      clearAllChats,
      switchChat,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}
