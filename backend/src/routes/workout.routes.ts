import { Router } from 'express';
import { auth } from '../middleware/auth';

const router = Router();

// Workout routes will be implemented here
router.get('/', auth, (_req, res) => {
  res.json({ message: 'Workout routes' });
});

export default router;