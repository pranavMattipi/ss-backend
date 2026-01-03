import Dress from '../models/dressModel.js';

// Get all dresses
export const getAllDresses = async (req, res) => {
  try {
    const dresses = await Dress.find();
    res.json(dresses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single dress by ID
export const getDressById = async (req, res) => {
  try {
    const dress = await Dress.findById(req.params.id);
    if (!dress) return res.status(404).json({ message: 'Dress not found' });
    res.json(dress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new dress
export const createDress = async (req, res) => {
  try {
    const { name, description, price, images } = req.body;
    const newDress = new Dress({ name, description, price, images });
    await newDress.save();
    res.status(201).json(newDress);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a dress
export const updateDress = async (req, res) => {
  try {
    const { name, description, price, images } = req.body;
    const updatedDress = await Dress.findByIdAndUpdate(
      req.params.id,
      { name, description, price, images },
      { new: true }
    );
    if (!updatedDress) return res.status(404).json({ message: 'Dress not found' });
    res.json(updatedDress);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a dress
export const deleteDress = async (req, res) => {
  try {
    const deletedDress = await Dress.findByIdAndDelete(req.params.id);
    if (!deletedDress) return res.status(404).json({ message: 'Dress not found' });
    res.json({ message: 'Dress deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};