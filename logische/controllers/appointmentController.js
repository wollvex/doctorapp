const appointments = require('../models/appointmentModel');
const doctors = require('../models/doctorModel');

exports.bookAppointment = (req, res) => {
  const { patientName, doctorId, date, time } = req.body;

  const doctor = doctors.find(d => d.id === doctorId);
  if (!doctor) {
    return res.status(404).json({ message: 'Doctor not found' });
  }

  const newAppointment = {
    id: appointments.length + 1,
    patientName,
    doctor,
    date,
    time
  };

  appointments.push(newAppointment);
  res.status(201).json({ message: 'Appointment booked', data: newAppointment });
};

exports.getAppointments = (req, res) => {
  res.status(200).json(appointments);
};