import mongoose from 'mongoose';
import 'dotenv/config';

/**
 * Connect to MongoDB database
 * Attempts to connect to the database with proper error handling
 */
const connectDB = async () => {
  try {
    // Check if MONGO_URI is defined
    if (!process.env.MONGO_URI) {
      console.error('❌ MongoDB connection error: MONGO_URI is not defined in environment variables');
      console.error('Please check your .env file and ensure MONGO_URI is set');
      process.exit(1);
    }

    // Set mongoose options
    const options = {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      connectTimeoutMS: 10000,        // Give up initial connection after 10s
    };

    // Support both variable names for MongoDB URI
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/stackmart';
console.log(`Connecting to MongoDB at: ${mongoUri.replace(/:([^:@]+)@/, ':****@')}`); // Hide password in logs
const connection = await mongoose.connect(mongoUri, options);
    
    console.log(
      `✅ MongoDB connected successfully on host: ${connection.connection.host}`
    );
    return connection;
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    
    // Provide more helpful error messages
    if (error.name === 'MongoNetworkError') {
      console.error('Could not connect to MongoDB. Please check that:');
      console.error('  - MongoDB is running and accessible');
      console.error('  - Your connection string is correct');
      console.error('  - Network allows the connection');
    }
    
    // Exit with failure code but don't prevent server from starting in development
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    } else {
      console.warn('⚠️ Running server without database connection (development mode)');
    }
  }
};

export default connectDB;
