const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// ── Routes ──────────────────────────────
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/grocery',   require('./routes/grocery'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Health check
app.get('/', (_req, res) => res.json({ message: '🛒 Smart Grocery API is running!' }));

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅  Server running → http://localhost:${PORT}`));
