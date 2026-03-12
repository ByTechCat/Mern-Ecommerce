// import mongoose from 'mongoose'

// const connectDB = async ()=>{
//     try{
// const conn =  await mongoose.connect(process.env.MONGO_URL);
// console.log(`Succesfully connected to MongoDB ${conn.connection.host}`);
//     }
//     catch(error){

//         console.log(`Error in MongoDB ${error}`)
//     }
// }

// export default connectDB
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("Trying to connect to Mongo...");

    const conn = await mongoose.connect(process.env.MONGO_URL);

    console.log("Mongo Connected:", conn.connection.host);
  } catch (error) {
    console.log("Mongo connection error:");
    console.log(error);
  }
};

export default connectDB;