const { required } = require('joi')
const mongoose=require('mongoose')

const subjectSchema=new mongoose.Schema({
    class:{
        type : mongoose.Schema.Types.ObjectId,
        ref:"Class",
        required:true

    },

    name:{
        type:String,
        required:true
    },
    code:{
        type:String,
        required:true
    },
    maxMarks:{
        type:Number,
        default:100
    }
},{timestamps:true})

subjectSchema.index(
    {class:1,code:1},
    {unique:true}
)
module.exports=mongoose.model("Subject",subjectSchema)

// ! same class me same subject code repeat nahi ho skta
// class 10-MATH101
//Class 11- MATH101