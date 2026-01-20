// console.log('appointmentRoutes loaded');

const express = require('express');
const router = express.Router();
const {  bookAppointment, getAppointments} = require('../controllers/appointmentController');

const validateAppointment = require('../middleware/validateAppointment');
router.post('/test', (req, res) => {
  res.send('Appointment route working');
});


router.post('/', validateAppointment, bookAppointment);
router.get('/', getAppointments);

module.exports = router;
