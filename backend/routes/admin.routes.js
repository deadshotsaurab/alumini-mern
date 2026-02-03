import express from 'express';

// Import route modules
// import authRouter from './auth.routes.js'; // Uncomment if you have authentication routes
import careerRouter from './career.routes.js';
import courseRouter from './course.routes.js';
import eventRouter from './event.routes.js';
import forumRouter from './forum.routes.js';
import galleryRouter from './gallery.routes.js';
import alumniRouter from './alumni.routes.js';
import settingsRouter from './settings.routes.js';
import userRouter from './user.routes.js';
import dashboardRouter from './dashboard.routes.js';

const router = express.Router();

// ------------------------------
// Dashboard & User routes
// ------------------------------
router.use('/dashboard', dashboardRouter);
router.use('/users', userRouter);

// ------------------------------
// Application domain routes
// ------------------------------
router.use('/jobs', careerRouter);       // Careers / job postings
router.use('/courses', courseRouter);    // Courses management
router.use('/events', eventRouter);      // Events management
router.use('/forums', forumRouter);      // Forum topics and comments
router.use('/gallery', galleryRouter);   // Gallery images
router.use('/alumni', alumniRouter);     // Alumni profiles
router.use('/settings', settingsRouter); // System settings

export default router;
