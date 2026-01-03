import mongoose from 'mongoose';

const dressSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: [{ type: String, required: true }],
    category: { type: String, default: 'dress' },
  },
  { timestamps: true }
);

const Dress = mongoose.model('Dress', dressSchema);
export default Dress;