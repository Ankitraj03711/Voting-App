const mongoose = require('mongoose');
require('dotenv').config();

// ✅ Load MongoDB connection string from .env file
const mongoURL = process.env.MONGODB_URL_LOCAL; 

// 🧠 Debugging: Optional, can be removed after confirming .env is working
if (!mongoURL) {
    console.error("❌ MongoDB connection string not found. Please check your .env file.");
    process.exit(1);
}

// ✅ Connect to MongoDB
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('✅ Connected to MongoDB server');
})
.catch((err) => {
    console.error('❌ MongoDB connection error:', err);
});

// ✅ Get the default connection
const db = mongoose.connection;

// Optional event listeners (good for debugging)
db.on('disconnected', () => {
    console.log('⚠️ MongoDB disconnected');
});

// ✅ Export the database connection
module.exports = db;
