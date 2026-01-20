// const doc = require('../models/doc');
// const docc=require('../models/doc');

// const getappointments=async(req,res)=>{
//     try {
//         const docc=await doc.findById({})
//         res.status(200).json({doc});
//     } catch (error) {
//         res.status(500).json({msg:error});
//     }
// }

// const 

const doctors = require('../models/doctorModel');

exports.getAllDoctors = (req, res) => {
  res.status(200).json(doctors);
};
