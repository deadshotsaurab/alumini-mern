import express from 'express';
import {
  createUser,
  listUsers,
  updateUser,
  deleteUser
} from '../controllers/user.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = express.Router();

// User registration (no authentication needed)
router.post('/register', createUser);

// List all users
router.get('/', authenticate, listUsers);

// Update a user
router.put('/:id', authenticate, updateUser);

// Delete a user
router.delete('/:id', authenticate, deleteUser);

export default router;