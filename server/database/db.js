import mongoose from "mongoose";

const mongoDb = async(req,res)=>{
    try{
        await mongoose.connect("mongodb+srv://akaafi259:contactmaneger@cluster0.eqt4gyw.mongodb.net/")
        console.log("database connected succesfuly");
        
    }catch(err){
        console.log(err);
        
    }
}

export default mongoDb