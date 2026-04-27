import express from 'express';
import { registerUser, loginUser, deleteuser } from '../controllers/userController.js';
import { autentifikacija } from '../middleware/autentifikacija.js';

const router = express.Router();

router.delete('/:id', autentifikacija, deleteuser);
router.post('/register', registerUser);
router.post('/login', loginUser);

export default router;