import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/fitness-tracker';
  const maxRetries = 5;
  let retryCount = 0;
  
  const connect = async () => {
    try {
      await mongoose.connect(mongoUri);
      console.log('MongoDB connected successfully');
      
      mongoose.connection.on('error', (error) => {
        console.error('MongoDB connection error:', error);
      });
      
      mongoose.connection.on('disconnected', () => {
        console.log('MongoDB disconnected');
      });
      
      process.on('SIGINT', async () => {
        await mongoose.connection.close();
        console.log('MongoDB connection closed due to app termination');
        process.exit(0);
      });
    } catch (error) {
      retryCount++;
      console.error(`Failed to connect to MongoDB (attempt ${retryCount}/${maxRetries}):`, error);
      
      if (retryCount < maxRetries) {
        console.log(`Retrying connection in 5 seconds...`);
        await new Promise(resolve => setTimeout(resolve, 5000));
        return connect();
      } else {
        console.error('Max retries reached. Could not connect to MongoDB.');
        // Don't exit, let the app run without database for now
        console.log('WARNING: Running without database connection!');
      }
    }
  };
  
  await connect();
};
