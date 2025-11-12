const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true
  },

  age:{
   type: Number,
   required: true
  },
  contact:{
    type: Number,
  },
  medicalHistory:{
    type:[String]
  },
});

module.exports = mongoose.model('patient', patientSchema);