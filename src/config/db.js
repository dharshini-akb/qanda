import mongoose from 'mongoose'

const connectDB = async () => {
  const user = process.env.MONGODB_USER
  const pass = process.env.MONGODB_PASS
  const host = process.env.MONGODB_HOST
  const dbName = process.env.MONGODB_DB

  const uri = (user && pass && host && dbName)
    ? `mongodb+srv://${encodeURIComponent(user)}:${encodeURIComponent(pass)}@${host}/${dbName}?retryWrites=true&w=majority`
    : (process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/qa_app')

  try {
    await mongoose.connect(uri)
    console.log('MongoDB connected')
  } catch (e) {
    console.error('MongoDB connection failed:', e.message)
  }
}

export default connectDB
