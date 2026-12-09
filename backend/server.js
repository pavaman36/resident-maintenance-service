require('dotenv').config();
const express = require('express');
const cors = require('cors');

const logger = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const requestRoutes = require('./routes/requestRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

// 1. Built-in & CORS middleware (separate frontend & backend URLs)
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// 2. Request logger middleware (before routes)
app.use(logger);

// 3. Health check
app.get('/', (req, res) => {
  res.json({ message: 'Apartment Maintenance Management System API is running.' });
});

// 4. API Routes
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);

// 5. Error-handling middleware (after routes)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
