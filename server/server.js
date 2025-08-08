import dotenv from 'dotenv';
dotenv.config();

import cookieParser from "cookie-parser";
import cors from 'cors';
import mongoose from "mongoose";
import express from 'express';
import connectWithMongoose from "./config/mongoose.js";

const server = express();
const PORT = process.env.PORT || 5000;

server.use( //middleware
    cors({
        origin: 'http://localhost:5173/' ,//whenever i am running i want my cx site to run on this port 
        method:['GET','POST','DELETE','PUT'],
        allowedHeaders:[
            "Content-Type",
            "Authorization",
            'Cache-Control',
            'Expires',
            'Pragma'
        ],
        Credential:true //will help in login and registration
    })
)

server.use(cookieParser); //midleware
server.use(express.json()) //middleware

server.listen(PORT,()=>{
    console.log(`server is listening on port ${PORT}`)
    connectWithMongoose();

})