import { verify } from "../utils/jwt.js";


export function requrieAuth(req,res,next){
    try {
        const token= req.cookies.token || req.headers.authorization.split(' ')[1]
        if(!token) {
            return res.json("token is missing")
        }
        
        const {sub}= verify(token);
        req.userId= sub ;
        next()
        
    } catch (error) {
        console.log(error);
        
    }
}