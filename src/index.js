import mongoose from "mongoose"
import {DB_NAME} from "./constants.js"
import dotenv from "dotenv"
import connectDB from "./db/index.js"
import express from "express"
dotenv.config({
    path: './.env'
})
const app = express();
connectDB().then(
    () => {
        app.listen(process.env.PORT||8000, () => {    
            console.log(`Server is running on port ${process.env.PORT||8000}`)
        })
    }
).catch((err) => {
    console.error("Error connecting to MongoDB:", err)
    process.exit(1)
})