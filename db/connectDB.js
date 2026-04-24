const mongoose=require("mongoose")
const localDB='mongodb://localhost:27017/SRMS'

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.Live_URL)
        console.log("MongoDB connected Successfully")
    } catch (error) {
         console.log("MongoDB connection Failed",error.message)
    }
}

module.exports=connectDB