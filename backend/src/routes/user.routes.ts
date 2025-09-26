import { Router } from 'express';
import { auth } from '../middleware/auth';

const router = Router();

// User routes will be implemented here
router.get('/', auth, (_req, res) => {
  res.json({ message: 'User routes' });
});

export default router;