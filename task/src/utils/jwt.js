import jwt from 'jsonwebtoken'

const SECRET= process.env.JWT_SECRET 
export const sign= (sub)=> jwt.sign({sub},SECRET,{expiresIn:'5d'})
export const verify= (token)=> jwt.verify(token, SECRET)

