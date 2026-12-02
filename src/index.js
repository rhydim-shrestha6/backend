//require('dotenv).config({path: './env'})

import dotenv from "dotenv"
import connectDB from "./db/index.js";

dotenv.config()

connectDB();













/*
import express from "express"
const app = express()

;( async () => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        app.on("error",(error) => {
            console.log("ERRR:", error)
            throw error
        })
        app.listen(process.env.Port, () => {
            console.log(`app is listening on port ${process.env.Port}`)
        })
    }
    catch (error){
        console.error("ERROR: ",error)
        throw err
    }
})()


*/