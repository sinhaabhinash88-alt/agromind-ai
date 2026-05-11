# 🌱 AgroMind AI — Intelligent Agriculture Chatbot

> Your AI-powered assistant for all things agriculture: crops, soil, weather, irrigation, fertilizers, pest control, and more.

---

## ⚡ Quick Start (5 Steps)

```bash
# 1. Extract the ZIP and open terminal in the agromind-ai folder

# 2. Install all dependencies
npm install
npm run install:all

# 3. Add your Gemini API key
# Open: backend/.env
# Replace: GEMINI_API_KEY=your_gemini_api_key_here
# With:    GEMINI_API_KEY=AIzaSy...your_actual_key

# 4. Start the project
npm start

# 5. Open browser at http://localhost:3000 ✅
```

---

## 🔑 Getting Your Gemini API Key

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key and paste it into `backend/.env`

---

## 📁 Project Structure

```
agromind-ai/
├── package.json              ← Root scripts (starts both servers)
│
├── backend/
│   ├── server.js             ← Express server
│   ├── routes/
│   │   └── chat.js           ← Gemini API integration + AI routes
│   ├── .env                  ← 🔑 Add your API key here
│   ├── .env.example          ← Environment template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js             ← Router + Providers
    │   ├── index.js           ← React entry point
    │   ├── index.css          ← Global styles + Tailwind
    │   ├── context/
    │   │   ├── ThemeContext.js    ← Dark/Light mode
    │   │   ├── LanguageContext.js ← Hindi/English toggle
    │   │   └── ChatContext.js     ← Chat state management
    │   ├── components/
    │   │   ├── Sidebar.js         ← Chat history sidebar
    │   │   ├── Header.js          ← Top navigation bar
    │   │   ├── Message.js         ← Chat bubble + Markdown
    │   │   ├── ChatInput.js       ← Message input box
    │   │   └── WelcomeScreen.js   ← Welcome + suggestions
    │   ├── pages/
    │   │   └── ChatPage.js        ← Main chat interface
    │   └── utils/
    │       └── api.js             ← Axios API calls
    ├── tailwind.config.js
    ├── .env
    └── package.json
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌾 Agriculture-only AI | Strictly answers farming, crops, soil, weather, irrigation, fertilizers, pest control |
| 🚫 Topic filtering | Refuses coding, movies, politics, hacking, games, adult content |
| 🌙 Dark / Light mode | Persists across sessions |
| 🇮🇳 Hindi + English | Full bilingual support, auto-detects language |
| 💬 Chat history | Saved locally, multiple chat sessions |
| ✍️ Markdown rendering | Tables, lists, bold, code blocks |
| ⌨️ Typing animation | Animated dots while AI responds |
| 🔒 Secure backend | API key hidden server-side, rate limiting, CORS, Helmet |
| 📱 Mobile responsive | Full mobile-friendly layout |
| 🔄 Auto-scroll | Smooth scroll to latest message |
| 📋 Copy messages | One-click copy AI responses |
| 💡 Suggested questions | 10 agriculture questions in both languages |

---

## 🔒 Security Features

- **API key is never exposed** to the frontend
- Rate limiting: 100 requests/15 min globally, 20 messages/min per IP
- Helmet.js security headers
- CORS restricted to frontend URL
- Input sanitization and length limits
- Double-layer topic filtering (client pre-check + server AI system prompt)

---

## 🚀 Deployment

### Deploy Backend (Railway / Render / Fly.io)

**Railway:**
```bash
# Install Railway CLI
npm install -g @railway/cli
railway login
cd backend
railway init
railway up
# Add GEMINI_API_KEY in Railway dashboard > Variables
```

**Render:**
1. Push backend to GitHub
2. New Web Service → connect repo
3. Build: `npm install` | Start: `node server.js`
4. Add env vars: `GEMINI_API_KEY`, `FRONTEND_URL`

### Deploy Frontend (Vercel / Netlify)

**Vercel:**
```bash
npm install -g vercel
cd frontend
npm run build
vercel --prod
# Add REACT_APP_API_URL=https://your-backend.railway.app
```

**Netlify:**
```bash
cd frontend
npm run build
# Drag & drop the build/ folder to netlify.com
# Or use: netlify deploy --prod --dir=build
```

### Update CORS after deployment
In `backend/.env`:
```
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

---

## 🛠️ Development

```bash
# Run both with hot reload
npm run dev

# Backend only
npm run start:backend

# Frontend only  
npm run start:frontend

# Build frontend for production
npm run build
```

---

## 🌿 AI Capabilities

AgroMind AI can help with:
- **Crop guidance**: Planting schedules, varieties, care, harvesting
- **Soil health**: Testing, pH correction, improvement techniques
- **Weather**: Seasonal planning, climate effects on crops
- **Irrigation**: Drip, sprinkler, flood irrigation guidance
- **Fertilizers**: NPK ratios, organic alternatives, application timing
- **Pest control**: Identification, organic/chemical solutions, IPM
- **Plant diseases**: Diagnosis and treatment recommendations
- **Farming techniques**: Organic, conventional, precision farming
- **Livestock**: Basic animal husbandry for farm animals
- **Government schemes**: Agricultural subsidies and programs (general)

---

## ❓ Troubleshooting

**"Invalid API key" error:**
- Ensure your Gemini API key is correctly pasted in `backend/.env`
- No spaces, quotes, or extra characters around the key
- Restart the backend after changing `.env`

**Frontend can't reach backend:**
- Confirm backend is running on port 5000
- Check `frontend/.env` has `REACT_APP_API_URL=http://localhost:5000`
- Check no firewall blocking port 5000

**Port already in use:**
```bash
# Kill process on port 5000
npx kill-port 5000
# Kill process on port 3000
npx kill-port 3000
```

**npm install fails:**
```bash
# Clear cache and retry
npm cache clean --force
npm run install:all
```

---

## 📄 License

MIT License — Free for personal and commercial use.

---

**Built with ❤️ for farmers and agriculture enthusiasts worldwide.**
