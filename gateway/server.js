import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import {createProxyMiddleware} from 'http-proxy-middleware'
const app= express()
const USER_SERVICE= process.env.USER_SERVICE || 3001
const TASK_SERVICE= process.env.TASK_SERVICE || 3002
const NOTIF_SERVICE= process.env.NOTIF_SERVICE || 3003

const PORT= process.env.PORT ||3000

app.use(cors({
    origin:"*",
    credentials:true
}))
app.use('/api/auth',createProxyMiddleware({
    target:USER_SERVICE,
    changeOrigin:true,
    logLevel:'debug',

}))

app.use('/api/task',createProxyMiddleware({
    target:TASK_SERVICE,
    changeOrigin:true,
    logLevel:'debug',
    
}))
app.use('/api/notification',createProxyMiddleware({
    target:NOTIF_SERVICE,
    changeOrigin:true,
    logLevel:'debug',
    
}))


app.listen(PORT,()=>{
    console.log('server is listening on PORT',PORT);
    console.log('USER SERVICE is listening on PORT',USER_SERVICE);
    console.log('TASK SERVICE is listening on PORT',TASK_SERVICE);
    console.log('NOTIFICATION SERVICE is listening on PORT',NOTIF_SERVICE);
    
})