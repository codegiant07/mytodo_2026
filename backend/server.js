require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { testConnection, initDatabase } = require('./config/database');
const todoRoutes = require('./routes/todoRoutes');
const authRoutes = require('./routes/authRoutes');
const { logger, notFound, errorHandler } = require('./middleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(logger);

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '../frontend/public')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Serve the frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public', 'index.html'));
});

// 404 handler - must be after all other routes
app.use(notFound);

// Error handler - must be last
app.use(errorHandler);

// Initialize database and start server
async function startServer() {
  try {
    // Test database connection
    const isConnected = await testConnection();
    
    if (!isConnected) {
      console.log('\n⚠️  Warning: Starting server without database connection.');
      console.log('📝 Make sure MySQL is running and credentials in .env are correct.\n');
    } else {
      // Initialize database tables
      await initDatabase();
    }
    
    // Start server
    app.listen(PORT, () => {
      console.log(`\n🚀 Todo API server is running on http://localhost:${PORT}`);
      console.log(`📊 Database: ${process.env.DB_NAME || 'todo_db'}`);
      console.log(`🔌 MySQL: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 3306}`);
      console.log(`📁 Backend: /backend`);
      console.log(`🎨 Frontend: /frontend\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

