const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Load environment variables from backend/.env
require('dotenv').config({ path: path.join(__dirname, '.env') });

const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Atlas connected successfully');
    console.log('📍 Database:', mongoose.connection.name);
  })
  .catch((err) => {
    console.error('❌ MongoDB Atlas connection error:', err.message);
    console.log('💡 Make sure your MongoDB Atlas URI is correct in the .env file');
    process.exit(1);
  });

// Routes
app.use('/api/todos', todoRoutes);

// Default route
app.get('/', (req, res) => {
  res.json({ message: 'MERN Todo App Backend is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});