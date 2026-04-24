const express=require('express')
// console.log(express)
const app=express()



const dotenv=require('dotenv')
dotenv.config()

const connectDB=require('./db/connectDB')
connectDB()

const cors=require('cors')
// ✅ CORS FIX (COOKIE JWT KE LIYE)
app.use(
  cors({
    origin: "http://localhost:5173", // 👈 React URL
    credentials: true               // 👈 allow cookies
  })
);

//data get json
app.use(express.json())

const cookieParser = require('cookie-parser')
app.use(cookieParser())

const web=require('./routes/web')
app.use('/api',web)

//server create
app.listen(process.env.PORT,()=>{
    console.log("Server Start localhost:",process.env.PORT)
})