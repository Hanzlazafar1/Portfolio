const mongoose = require('mongoose')

const connectDB = async () => {
  if (!process.env.MONGO_URI || process.env.MONGO_URI === 'your_mongodb_connection_string') {
    console.warn('MongoDB warning: No valid MONGO_URI provided in .env. Server running without MongoDB connection.')
    return
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB connected: ${conn.connection.host}`)
  } catch (err) {
    console.error(`MongoDB error: ${err.message}`)
    console.warn('Continuing server execution without MongoDB...')
  }
}

module.exports = connectDB