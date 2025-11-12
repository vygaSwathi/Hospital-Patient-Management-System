const patient = require('../model/patient.js')


const getAllPatients = async (req, res) => {
    try {
        const patients = await Patient.find() 
        res.status(200).json(patients)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }       
}

const addpatient = async (req, res) => {
   try {
    const patient = await Patient.create(req.body)
    res.status(201).json(patient)
   } catch (error) {
      res.status(500).json({message: error.message})
   }
} 

const updatePatients = async(req, res) =>{
  try {
    const updatedPatients = await Patient.findByIdAndUpdate(req.params.id,req.body,
      {new: true, runValidators: true}
    )
    if(!updatedPatients){
     return res.status(500).json({message: "Patient not found"})
    }
    res.status(200).json(updatedPatients)
   } catch (error) {
    res.status(500).json({message: error.message})
  }
}


const deletePatients = async (req, res) =>{
  try {
    const deletedPatients = await patient.findByIdAndDelete(req.params.id)
    if (!deletedPatients){
    return  res.status(500).json({message: "Patient not found"})
    }
    res.status(204).send()
  } 
  catch (error) {
    res.status(500).json({message: error.message})
  }
}
module.exports = {
    getAllPatients,
    addpatient,
    updatePatients,
    deletePatients
} 