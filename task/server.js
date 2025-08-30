import express from 'express'
import 'dotenv/config'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import mongoose from 'mongoose'
import taskRoutes from './src/routes/task.routes.js'
import {initAMQP} from './src/utils/rabbitmq.js'
const app= express()
const PORT= process.env.PORT
app.use(cors())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use('/api/task',taskRoutes)
mongoose.connect(process.env.MONGO_DB_URI).then(async()=>{
        console.log('mongo db connected');
        await initAMQP()
}).then(()=>{
    

    app.listen(PORT, ()=>{
        console.log('server is listening on PORT',PORT);
        
    })
    



}).catch( err=>{
    console.log(err);
    
})