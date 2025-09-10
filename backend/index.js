
const connectDB = require("./db/connectDB")
const router =require("./routes/auth.route")
const express=require("express")

const app=express()
app.use(express.json())
const dotenv =require("dotenv")
dotenv.config()

app.use("/api/auth",router)

app.get("/",(req,res)=>{
    res.send("working")
})
app.listen(5000,()=>{
    connectDB()    
    console.log("listening to PORT 5000")
})
