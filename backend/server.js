import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './utils/db.js'; // Import database connection

// Import your actual routes
import userRoutes from './routes/user.routes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test database connection
try {
  await sequelize.authenticate();
  console.log('✅ Database connected successfully');
} catch (error) {
  console.error('❌ Database connection failed:', error);
}

// Test route
app.get('/api/test', (req, res) => {
  console.log('✅ Test route called');
  res.json({ message: 'Backend is working!', status: 'success' });
});

// Use your ACTUAL routes
app.use('/api/users', userRoutes);

// Courses route (for signup page)
app.get('/api/courses', (req, res) => {
  console.log('✅ Courses route called');
  res.json([
    { id: 1, course: "Computer Science" },
    { id: 2, course: "Business Administration" },
    { id: 3, course: "Electrical Engineering" },
    { id: 4, course: "Mechanical Engineering" },
    { id: 5, course: "Civil Engineering" }
  ]);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`✅ Test URL: http://localhost:${PORT}/api/test`);
  console.log(`👤 User Registration: http://localhost:${PORT}/api/users/register`);
});