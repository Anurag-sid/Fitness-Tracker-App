import { Router } from 'express';
import { auth } from '../middleware/auth';

const router = Router();

// AI routes will be implemented here
router.get('/', auth, (_req, res) => {
  res.json({ message: 'AI routes' });
});

export default router;