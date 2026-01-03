import express from 'express';
import {
  getAllDresses,
  getDressById,
  createDress,
  updateDress,
  deleteDress
} from '../controllers/dressController.js';

const router = express.Router();

router.get('/', getAllDresses);
router.get('/:id', getDressById);
router.post('/', createDress);
router.put('/:id', updateDress);
router.delete('/:id', deleteDress);

export default router;