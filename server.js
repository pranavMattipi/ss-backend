import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import dressRoutes from './routes/dressRoute.js';
import jewelleryRoutes from './routes/jewelleryRoute.js';
import uploadRoute from './routes/uploadRoute.js';
import path from 'path';
import { fileURLToPath } from 'url';

// ES module __dirname workaround
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDB();

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

// Serve uploads folder as static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/dresses', dressRoutes);
app.use('/api/jewellery', jewelleryRoutes);
app.use('/api/upload', uploadRoute);

app.get('/', (req, res) => {
  res.send('Welcome to Sandhya Silks backend!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// EZJ2agrfAgS5Ggmy
// pranavmattipi7705_db_user