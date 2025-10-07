require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ✅ Kết nối MongoDB (database: school)
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
    credentials: true
  }));
  

// Routes
app.use('/teachers', require('./routes/teachers'));
app.use('/teacher-positions', require('./routes/teacherPositions'));

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API Kiểm Tra Cuối Khóa - Teacher Management System',
    endpoints: {
      teachers: {
        getAll: 'GET /teachers?page=1&limit=10',
        create: 'POST /teachers',
        getById: 'GET /teachers/:id'
      },
      teacherPositions: {
        getAll: 'GET /teacher-positions',
        create: 'POST /teacher-positions',
        getById: 'GET /teacher-positions/:id'
      }
    }
  });
});

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 API URL: http://localhost:${PORT}`);
});
