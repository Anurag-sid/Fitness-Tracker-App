import { Router } from 'express';
import { auth } from '../middleware/auth';

const router = Router();

// Nutrition routes will be implemented here
router.get('/', auth, (_req, res) => {
  res.json({ message: 'Nutrition routes' });
});

export default router;