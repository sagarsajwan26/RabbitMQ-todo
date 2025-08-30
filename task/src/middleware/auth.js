import jwt from 'jsonwebtoken'
import {sign,verify} from '../utils/jwt.js'
const SECRET= process.env.JWT_SECRET 
export function requireAuth(req,res,next){
   try {
     const token = req.cookies.token || req.headers.authorization.split(' ')[1]
    if(!token) {
        return res.status(401).json('unauthorize token is missing')
    }
    const {sub} = jwt.verify(token, SECRET)
    req.userId= sub 
    next()
    

   } catch (error) {
    return res.json(error.message)
   }
}