import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ==================== TEMPORARY MOCK ROUTES ====================

// Courses routes
app.get('/api/courses', (req, res) => {
  console.log('GET /api/courses called');
  res.json([
    { id: 1, course: "Computer Science" },
    { id: 2, course: "Business Administration" },
    { id: 3, course: "Electrical Engineering" },
    { id: 4, course: "Mechanical Engineering" },
    { id: 5, course: "Civil Engineering" }
  ]);
});

app.post('/api/courses', (req, res) => {
  console.log('POST /api/courses called', req.body);
  const newCourse = { id: Date.now(), ...req.body };
  res.status(201).json(newCourse);
});

app.delete('/api/courses/:id', (req, res) => {
  console.log('DELETE /api/courses called', req.params.id);
  res.json({ message: "Course deleted successfully" });
});

// Gallery routes
app.get('/api/gallery', (req, res) => {
  console.log('GET /api/gallery called');
  res.json([
    { 
      id: 1, 
      image_path: "uploads/default-gallery.jpg", 
      about: "Sample gallery image description" 
    }
  ]);
});

app.post('/api/gallery', (req, res) => {
  console.log('POST /api/gallery called');
  // For now, just return success without file upload
  const newItem = { 
    id: Date.now(), 
    image_path: "uploads/default-gallery.jpg", 
    about: req.body.about || "New gallery item" 
  };
  res.status(201).json(newItem);
});

app.delete('/api/gallery/:id', (req, res) => {
  console.log('DELETE /api/gallery called', req.params.id);
  res.json({ message: "Gallery item deleted successfully" });
});

// Jobs routes
app.get('/api/jobs', (req, res) => {
  console.log('GET /api/jobs called');
  res.json([
    {
      id: 1,
      job_title: "Software Developer",
      company: "Tech Corp",
      location: "Pondicherry",
      description: "Looking for a skilled software developer...",
      user: { name: "Admin User" }
    }
  ]);
});

app.post('/api/jobs', (req, res) => {
  console.log('POST /api/jobs called', req.body);
  const newJob = { 
    id: Date.now(), 
    ...req.body,
    user: { name: "Current User" }
  };
  res.status(201).json(newJob);
});

app.delete('/api/jobs/:id', (req, res) => {
  console.log('DELETE /api/jobs called', req.params.id);
  res.json({ message: "Job deleted successfully" });
});

// Forums routes
app.get('/api/forums', (req, res) => {
  console.log('GET /api/forums called');
  res.json([
    {
      id: 1,
      title: "Welcome to PU Connect Forum",
      description: "This is a sample forum topic",
      user: { name: "Admin" },
      comments_count: 5
    }
  ]);
});

app.post('/api/forums', (req, res) => {
  console.log('POST /api/forums called', req.body);
  const newForum = { 
    id: Date.now(), 
    ...req.body,
    user: { name: "Current User" },
    comments_count: 0
  };
  res.status(201).json(newForum);
});

app.delete('/api/forums/:id', (req, res) => {
  console.log('DELETE /api/forums called', req.params.id);
  res.json({ message: "Forum topic deleted successfully" });
});

// Settings routes
app.get('/api/settings', (req, res) => {
  console.log('GET /api/settings called');
  res.json({
    name: "Pondicherry University Alumni Network",
    email: "alumni@pondiuni.ac.in",
    contact: "+91 9876543210",
    about_content: "<p>Welcome to Pondicherry University Alumni Network. We connect alumni, students, and faculty to foster lifelong relationships and support professional growth.</p>",
    cover_img: "uploads/default-cover.jpg"
  });
});

app.put('/api/settings', (req, res) => {
  console.log('PUT /api/settings called', req.body);
  res.json({ 
    message: "Settings updated successfully",
    settings: req.body
  });
});

// Alumni routes
app.get('/api/alumni', (req, res) => {
  console.log('GET /api/alumni called');
  res.json([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      course: "Computer Science",
      batch: "2020",
      avatar: "uploads/defaultavatar.jpg",
      status: 1,
      connected_to: "Software Engineer at Google"
    }
  ]);
});

app.delete('/api/alumni/:id', (req, res) => {
  console.log('DELETE /api/alumni called', req.params.id);
  res.json({ message: "Alumni deleted successfully" });
});

// Auth routes (for signup)
app.post('/api/auth/signup', (req, res) => {
  console.log('POST /api/auth/signup called', req.body);
  
  // Simple validation
  const { name, email, password, userType, course_id } = req.body;
  
  if (!name || !email || !password || !userType) {
    return res.status(400).json({ error: "All fields are required" });
  }
  
  if (userType === 'alumni' && !course_id) {
    return res.status(400).json({ error: "Course is required for alumni" });
  }
  
  // Mock successful signup
  res.json({ 
    signupStatus: true, 
    message: "Account created successfully! Please login." 
  });
});

// Dashboard counts
app.get('/api/dashboard/counts', (req, res) => {
  console.log('GET /api/dashboard/counts called');
  res.json({
    alumni: 150,
    forums: 25,
    jobs: 12,
    upevents: 5,
    events: 30
  });
});

// Test route to check if API is working
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!', timestamp: new Date().toISOString() });
});

// ==================== END OF MOCK ROUTES ====================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API endpoints available:`);
  console.log(`   GET  /api/courses`);
  console.log(`   GET  /api/gallery`);
  console.log(`   GET  /api/jobs`);
  console.log(`   GET  /api/forums`);
  console.log(`   GET  /api/settings`);
  console.log(`   GET  /api/alumni`);
  console.log(`   POST /api/auth/signup`);
  console.log(`   GET  /api/test`);
});