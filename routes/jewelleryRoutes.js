import express from 'express';
import Jewellery from '../models/Jewellery.js';

const router = express.Router();

// GET all jewellery products
router.get('/', async (req, res) => {
  try {
    const jewellery = await Jewellery.find();
    res.json(jewellery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a specific jewellery product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Jewellery.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
