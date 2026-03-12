import express from "express";
import {registerController , loginController , testController} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

const router =  express.Router()

//routing post
//REGISTERING USER
router.post('/register', registerController )

//LOGIN 
router.post('/login' , loginController )

//test route
router.get('/test', requireSignIn ,isAdmin, testController) //to send on protected route pass authorization key in header (paste token value too) 

export default router ;