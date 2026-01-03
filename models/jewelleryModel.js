import mongoose from 'mongoose';

const jewellerySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: [{ type: String, required: true }],
    category: { type: String, default: 'jewellery' },
  },
  { timestamps: true }
);

const Jewellery = mongoose.model('Jewellery', jewellerySchema);
export default Jewellery;