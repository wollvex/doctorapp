module.exports = (req, res, next) => {
  const { patientName, doctorId, date, time } = req.body;

  if (!patientName || !doctorId || !date || !time) {
    return res.status(400).json({
      message: 'All fields are required'
    });
  }

  next();
};