import mongoose from 'mongoose';
export const connectDB = async () => {
  try {
    const conn =await mongoose.connect(process.env.MONGO_URI);
    console.log('Spojeno na MongoDB');
  } catch (error) {
    console.error('Greška prilikom povezivanja s MongoDB:', error);
    process.exit(1);
  }
};