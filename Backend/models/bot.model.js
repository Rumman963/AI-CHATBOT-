import mongoose from "mongoose";

const botSchema=new mongoose.Schema({
    text:{
        type:String,           // response text should be stored as string
        required:true
    },
    timestamp:{
        type:Date,
        default:Date.now
    }

})  

const Bot=mongoose.model("Bot",botSchema)
export default Bot