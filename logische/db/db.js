// const mongoose = require('mongoose');

// // const connectionString=''

// mongoose.connect(process.env.MONGODB_URI)
// .then(()=>console.log('Connected to DB'))
// .catch((err)=>console.log(err))

const mongoose = require('mongoose');

const connectDB = (url) => {
  return mongoose.connect(url);
};

module.exports = connectDB;
