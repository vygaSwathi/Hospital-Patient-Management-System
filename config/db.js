const mongoose = require('mongoose');

const connectDB = async (req, res) =>{
  try {
     await mongoose.connect('')
        console.log("DB connected Successfully")
  } catch (error) {
    console.log("Error connecting to DB")
  }
}

module.exports = connectDB;
