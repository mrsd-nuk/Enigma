import express from 'express';
import { kreirajSifru, dobijSifre, dobijSifru, obrisiSifru } from '../controllers/sifreController.js';
import { autentifikacija } from '../middleware/autentifikacija.js';

const router = express.Router();

router.post('/', autentifikacija, kreirajSifru);
router.get('/', autentifikacija, dobijSifre);
router.get('/:id', autentifikacija, dobijSifru);
router.delete('/:id', autentifikacija, obrisiSifru);

export default router;