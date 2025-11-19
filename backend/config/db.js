import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/guidance_portal';

  try {
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected (placeholder log).');
  } catch (error) {
    console.error('MongoDB connection error placeholder:', error.message);
    throw error;
  }
};

export default connectDB;
