import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import userModel from "../models/userModel.js"
import JWT from "jsonwebtoken";

export const registerController= async (req, res)=>{
try{
//registering user details now
 const {name,email,password,phone,address,answer} = req.body //the ones we defined in schema
//validation
if (!name){
    return res.send({message: 'Name is required'})
}
if (!email){
    return res.send({message: 'Email is required'})
}
if (!password){
    return res.send({message: 'Password is required'})
}
if (!phone){
    return res.send({message: 'Phone Number is required'})
}
if (!address){
    return res.send({message: 'Address is required'})
}
if (!answer){
    return res.send({message: 'Answer is required'})
}
//to check user
const existingUser = await userModel.findOne({email})
//to check existing user
if(existingUser){
    return res.status(200).send({
        success:false,
        message: 'Already registered. Please Login Instead.',
    })
}

//resgister user
const hashedPassword = await hashPassword(password)
//saving
const user = await new userModel({name,email,phone,address,password:hashedPassword,answer}).save()

res.status(201).send({
    success:true,
    message:'User Registered Successfully!' , user 
});

}
catch (error){
console.log(error)
res.status(500).send({
    success: false,
    message: 'Error in Registeration' , error
})
}
};

//LOGIN POST 

export const loginController = async (req , res)=> {
try{
const {email , password} =  req.body //we take email and password for login of user
//validation of user login
if(!email || !password){
    return res.status(404).send({  //if not return our code keeps executing
      success: false,
      message:  "Invalid Email or Password"
    })
}

//to check user exist by email
const user = await userModel.findOne({email})
if(!user){
    return res.status(404).send({
        success:false,
        message: 'Email is not Registered'
    })
}
//match pasword
const match = await comparePassword(password, user.password)
if(!match){
    return res.status(401).send({
        success:false,
        message:'Incorrect Password'
    })
}

//token
const token = await JWT.sign({_id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d',
 });
return res.status(200).send({
    success:true,
    message:"login succesfully",
    user:{
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
    },
    token,
})



}
catch(error){
    console.log(error)
    res.status(500).send({
        success:false,
        message: 'Error in Login!' , error
    })
}
};
//forgotPasswordController
export const forgotPasswordController = async (req, res) => {
  try {
    const { email, answer, newPassword } = req.body;

    if (!email) return res.status(400).send({ message: "Email is required" });
    if (!answer) return res.status(400).send({ message: "Answer is required" });
    if (!newPassword) return res.status(400).send({ message: "New password is required" });

 
    const user = await userModel.findOne({ email, answer });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Wrong email or answer",
      });
    }

    const hashed = await hashPassword(newPassword);
    await userModel.findByIdAndUpdate(user._id, { password: hashed });

    res.status(200).send({
      success: true,
      message: "Password reset successfully!",
    });

  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error,
    });
  }
};

//Test Controller
export const testController =  (req, res) =>{
    res.send("Protected route")
};
