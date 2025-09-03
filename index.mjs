import express from "express";
import { connect } from "mongoose";
import connectdb from "./dbconnect/connect.mjs";
import dotenv from "dotenv"
const app=express();
dotenv.config()
const port =4000
await connectdb();
app.get("/",(req,res)=>{
    res.send("hello world")
})
app.listen(port,()=>{
    console.log("Server is runing on port 4000")
})