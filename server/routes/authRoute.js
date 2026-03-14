import express from "express";
import {registerController , loginController , testController, forgotPasswordController} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

const router =  express.Router()

//routing post
//REGISTERING USER
router.post('/register', registerController )

//LOGIN 
router.post('/login' , loginController )

//forgot password 
router.post('/forgot-password', forgotPasswordController)

//test route
router.get('/test', requireSignIn ,isAdmin, testController) //to send on protected route pass authorization key in header (paste token value too) 


//protected route user auth
router.get("/user-auth", requireSignIn ,(req,res) =>{
    res.status(200).send({ok:true});
});
//protected route admin auth
router.get("/admin-auth", requireSignIn ,isAdmin ,(req,res) =>{
    res.status(200).send({ok:true});
});
export default router ;