import express from 'express'
import 'dotenv/config'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import mongoose from 'mongoose'
import authRouter from './src/routes/user.routes.js'
const app= express()
const PORT= process.env.PORT
app.use(cors())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))



mongoose.connect(process.env.MONGO_DB_URI).then(()=>{
    console.log('mongo db connected');

    app.listen(PORT, ()=>{
        console.log('server is listening on PORT',PORT);
        
    })
    



}).catch( err=>{
    console.log(err);
    
})