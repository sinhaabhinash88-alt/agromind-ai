import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (!err.response) {
      return Promise.reject(
        new Error('❌ Backend not reachable. Make sure backend is running:\n  cd backend  →  npm start')
      );
    }
    return Promise.reject(err);
  }
);

export async function sendMessage({ message, history = [], language = 'en' }) {
  try {
    const res = await api.post('/chat/message', { message, history, language });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.error || err.message || 'Failed to get response.');
  }
}

export async function getSuggestions() {
  try {
    const res = await api.get('/chat/suggestions');
    return res.data;
  } catch {
    return { en: [], hi: [] };
  }
}

export async function checkHealth() {
  const res = await api.get('/health');
  return res.data;
}

export default api;
