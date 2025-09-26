import { Router } from 'express';
import { auth } from '../middleware/auth';

const router = Router();

// Goal routes will be implemented here
router.get('/', auth, (_req, res) => {
  res.json({ message: 'Goal routes' });
});

export default router;