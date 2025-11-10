const mongoose = require('mongoose');


var mongoURL = "mongodb+srv://gauravraj007:gauravraj001@cluster0.0b8bawf.mongodb.net/bca?appName=Cluster0" ;

 const connectDB = async () => {
    try {
      await mongoose.connect(mongoURL).then(()=> console.log("database conected"));
  
    } catch (error) {
      console.error('Error connecting to MongoDB:', error);
      process.exit(1); // Exit the process with failure
    }
  };

  module.exports = connectDB;