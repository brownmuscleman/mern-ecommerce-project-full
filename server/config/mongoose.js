import dotenv from 'dotenv';
dotenv.config()
import mongoose from "mongoose";
const URL = "mongodb+srv://anjanimishra566:anjanimishra566@cluster0.qjzphih.mongodb.net/"

 const connectWithMongoose = async()=>{
  try{
    await mongoose.connect("mongodb+srv://anjanimishra566:anjanimishra566@cluster0.qjzphih.mongodb.net/");
    console.log('connected with mongodb');
  }catch(err){
    console.log('unable to connect with mongoose')
  }
}

export default connectWithMongoose;