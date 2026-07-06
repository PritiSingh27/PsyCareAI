const mongoose = require("mongoose");


//Done by priti
const connectDB = async () => {
    console.log("Trying to connect to MongoDB...");
    console.log("URI:", process.env.MONGO_URI);

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected:", conn.connection.host);
    }catch (error) {
  console.log("Backend Error:");

  if (error.response) {
    console.log(error.response.data);
  } else {
    console.log(error.message);
  }
}
};

module.exports = connectDB;