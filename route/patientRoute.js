const express = require('express');  

import { getAllPatients, addpatient, updatePatients, deletePatients } from '../controller/patientController.js';

const router = express.Router();
router.get('/patients', getAllPatients);
router.post('/patients', addpatient);
router.put('/patients/:id', updatePatients);
router.delete('/patients/:id', deletePatients); 

export default router;