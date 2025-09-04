import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { listCharacters, createCharacter, updateCharacter, deleteCharacter } from '../controllers/characterController.js';

const router = Router();
router.get('/', auth, listCharacters);
router.post('/', auth, createCharacter);
router.put('/:id', auth, updateCharacter);
router.delete('/:id', auth, deleteCharacter);
export default router;
