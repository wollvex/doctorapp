require('dotenv').config();
const db=require('./db/db');
db();
const express = require('express');
const app = express();

const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

app.use(express.json());

app.use('/doctors', doctorRoutes);
app.use('/appointments', appointmentRoutes);
// app.use('/appointments', require('./routes/appointmentRoutes'));


app.listen(3000,(req,res) => {
  console.log('port');
});