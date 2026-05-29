const { MongoClient, ServerApiVersion } = require('mongodb');

// Use local MongoDB or MongoDB Atlas based on environment variable
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/real-estate-ai';

const client = new MongoClient(uri);

const dbConnect = async () => {
  try {
    await client.connect();
    console.log('Database connected successfully');
  } catch (err) {
    console.error('Database connection error:', err.message);
  };
};

module.exports = { dbConnect, client };
