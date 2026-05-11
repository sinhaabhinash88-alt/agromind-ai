require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const chatRoutes = require('./routes/chat');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(morgan('dev'));

// Allow all localhost origins in dev (3000, 3001, etc.)
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // curl/postman
    if (
      origin.startsWith('http://localhost') ||
      origin.startsWith('http://127.0.0.1') ||
      origin === (process.env.FRONTEND_URL || '')
    ) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: true,
}));
app.options('*', cors());

const globalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
const chatLimiter  = rateLimit({ windowMs: 60 * 1000, max: 30 });

app.use('/api/', globalLimiter);
app.use(express.json({ limit: '10mb' }));

app.use('/api/chat', chatLimiter, chatRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AgroMind AI Backend Running',
    model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
    timestamp: new Date().toISOString()
  });
});

app.use('*', (req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  console.error('Global error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🌱 AgroMind AI Backend → http://localhost:${PORT}`);
  console.log(`🤖 Model: ${process.env.GEMINI_MODEL || 'gemini-2.0-flash'}`);
  console.log(`📡 Health: http://localhost:${PORT}/api/health\n`);
});
