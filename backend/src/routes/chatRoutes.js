import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { sendMessage } from '../controllers/chatController.js';

const router = Router();
router.post('/send', auth, sendMessage);
export default router;
