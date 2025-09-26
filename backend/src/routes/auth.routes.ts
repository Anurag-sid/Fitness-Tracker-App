import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, getProfile, updateProfile } from '../controllers/auth.controller';
import { auth } from '../middleware/auth';
import { authRateLimiter } from '../middleware/rateLimiter';

const router = Router();

// Registration route
router.post(
  '/register',
  authRateLimiter,
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('firstName').trim().notEmpty(),
    body('lastName').trim().notEmpty(),
    body('dateOfBirth').isISO8601(),
    body('gender').isIn(['male', 'female', 'other']),
    body('height').isNumeric().custom(val => val >= 50 && val <= 300),
    body('weight').isNumeric().custom(val => val >= 20 && val <= 500),
  ],
  register
);

// Login route
router.post(
  '/login',
  authRateLimiter,
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  login
);

// Get profile route
router.get('/profile', auth, getProfile);

// Update profile route
router.patch(
  '/profile',
  auth,
  [
    body('firstName').optional().trim().notEmpty(),
    body('lastName').optional().trim().notEmpty(),
    body('height').optional().isNumeric().custom(val => val >= 50 && val <= 300),
    body('weight').optional().isNumeric().custom(val => val >= 20 && val <= 500),
    body('activityLevel').optional().isIn(['sedentary', 'light', 'moderate', 'active', 'very_active']),
    body('darkMode').optional().isBoolean(),
  ],
  updateProfile
);

export default router;