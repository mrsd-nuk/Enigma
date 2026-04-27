import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes.js';
import sifreRoutes from './routes/sifreRoutes.js';
import { connectDB } from './config/db.js'; 
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 5000;

app.use('/api/users', userRoutes);
app.use('/api/sifre', sifreRoutes);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server radi na portu: ${PORT}`);
});