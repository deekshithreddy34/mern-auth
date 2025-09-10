


const User = require("../models/UserSchema")

const bcrypt=require("bcryptjs")

 const signup=async(req,res)=>{
        const {email,password,username}=req.body;

        try{

            if(!username || !email  || !password){
                throw new Error("all fields are required")
            }

            const userAlreadyExists= await User.findOne( {$or : [{email},{username}]} )

            if(userAlreadyExists){
                res.status(400).json({success:false,message:"User already exists"})
            }

            const hashedPassword=new bcrypt.hash(password,10)
            
            await User.save()

            res.status(201).json({
                success:true,
                message:"User created successfully"
            })
        }catch(e){
            console.log("error while creating ",e.message);
        }

}

 const signin=async(req,res)=>{

    try{const {email,password}=req.body

     const userExists=await User.findOne({ email})

     if(!userExists){
        res.status(400).json({success:false,message:"Invalide creds"})
     }

     const confirmpassword=bcrypt.compare(password,userExists.password)

     if(!confirmpassword){
         res.status(400).json({success:false,message:"Invalid password"})
     }

     await userExists.save()
    }
    catch(e){
        console.log("error",e.message)  
    }

}

module.exports = { signup, signin };