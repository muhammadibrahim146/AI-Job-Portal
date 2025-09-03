import mongoose from "mongoose";

const connectdb = async () => {
  try {
    console.log("MONGO_URI from env:", process.env.MONOGO_URL); // 👈 Debug line

    const conn = await mongoose.connect(process.env.MONOGO_URL);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log("Database is connected  successfull")
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectdb;
