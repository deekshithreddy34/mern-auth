const mongoose=require("mongoose")

  const connectDB=async()=>{
    try{

        const connect=await mongoose.connect(process.env.MONGO_URL)
        console.log("mongoose connected")
    }
    catch(e){
        console.log("error connecting",e.message);
    }
}


module.exports = connectDB;