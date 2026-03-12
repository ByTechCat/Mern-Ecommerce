import express from "express"
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoute.js"
import cors from "cors"


//config env
dotenv.config();

console.log("MONGO URL:", process.env.MONGO_URL);

//DB config
connectDB();

//rest obj
const app =  express();

//middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'))

//routes 
app.use("/api/v1/auth" ,  authRoutes);


//rest api
app.get('/', (req,res)=>{
res.send("<h1> welcome </h1>");
})

//port
const PORT = process.env.PORT || 5000;
//run listen
app.listen(PORT , ()=>{
    console.log(`server running on ${PORT}`);
});