import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        console.log("Connecting to:", process.env.MONGO_URL);
        const conn = await mongoose.connect(process.env.MONGO_URL, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log(`Successfully connected to MongoDB ${conn.connection.host}`);
    } catch(error) {
        console.log(`Error in MongoDB ${error}`);
        process.exit(1); // force exit so error shows clearly
    }
}

export default connectDB
// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     console.log("Trying to connect to Mongo...");

//     const conn = await mongoose.connect(process.env.MONGO_URL);

//     console.log("Mongo Connected:", conn.connection.host);
//   } catch (error) {
//     console.log("Mongo connection error:");
//     console.log(error);
//   }
// };

// export default connectDB;