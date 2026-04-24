const { required } = require('joi')
const mongoose=require('mongoose')

const classSchema=new mongoose.Schema({
    course:{
        type:"String",
        enum:["BTECH",'BCA','MBA',"BBA"],
        required:true
    },
    semester:{
        type:Number,
        min:1,
        max:8,
        required:true
    }
},{timestamps:true})

//one course + semester only
classSchema.index({course:1,semester:1},{required:true})
// har course aur semester ka combination sirf ek hi baar database me enter hoga
//mtlb duplicate entries allowed nahi he

module.exports=mongoose.model("Class",classSchema)
