import Jewellery from '../models/jewelleryModel.js';

// Get all jewelleries
export const getAllJewelleries = async (req, res) => {
  try {
    const jewelleries = await Jewellery.find();
    res.json(jewelleries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single jewellery by ID
export const getJewelleryById = async (req, res) => {
  try {
    const jewellery = await Jewellery.findById(req.params.id);
    if (!jewellery) return res.status(404).json({ message: 'Jewellery not found' });
    res.json(jewellery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new jewellery
export const createJewellery = async (req, res) => {
  try {
    const { name, description, price, images } = req.body;
    const newJewellery = new Jewellery({ name, description, price, images });
    await newJewellery.save();
    res.status(201).json(newJewellery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a jewellery
export const updateJewellery = async (req, res) => {
  try {
    const { name, description, price, images } = req.body;
    const updatedJewellery = await Jewellery.findByIdAndUpdate(
      req.params.id,
      { name, description, price, images },
      { new: true }
    );
    if (!updatedJewellery) return res.status(404).json({ message: 'Jewellery not found' });
    res.json(updatedJewellery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a jewellery
export const deleteJewellery = async (req, res) => {
  try {
    const deletedJewellery = await Jewellery.findByIdAndDelete(req.params.id);
    if (!deletedJewellery) return res.status(404).json({ message: 'Jewellery not found' });
    res.json({ message: 'Jewellery deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};