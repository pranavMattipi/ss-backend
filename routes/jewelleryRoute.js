import express from 'express';
import {
  getAllJewelleries,
  getJewelleryById,
  createJewellery,
  updateJewellery,
  deleteJewellery
} from '../controllers/jewelleryController.js';

const router = express.Router();

router.get('/', getAllJewelleries);
router.get('/:id', getJewelleryById);
router.post('/', createJewellery);
router.put('/:id', updateJewellery);
router.delete('/:id', deleteJewellery);

export default router;