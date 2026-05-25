const mongoose = require('mongoose')
require('dotenv').config()

const {MONGO_URI} = process.env

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("DB Connected");
    } catch (err) {
        console.error("DB Connection Error:", err);
    }
};

module.exports = { connectDB };