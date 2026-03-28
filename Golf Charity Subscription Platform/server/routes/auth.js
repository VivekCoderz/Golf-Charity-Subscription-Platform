import express from 'express';
import protect from '../middleware/authMiddleware.js';
import {
  registerStudent,
  loginStudent,
  getMe,
  updateProfile,
  getAllUsers,
  adminLogin
} from '../controllers/authController.js';

const router = express.Router();

// Public routes
router.post('/register', registerStudent);
router.post('/login', loginStudent);
router.post('/admin/login', adminLogin);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.get('/users', protect, getAllUsers);

export default router;