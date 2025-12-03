import jwt from 'jsonwebtoken'
import 'dotenv/config'

const secret = process.env.JWT_SECRET

if(!secret){
    throw new Error('JWT_SECRET is not set')
}

export function authMiddleware(req, res, next){
    const token = req.cookies?.auth_token
    if(!token){
        return res.status(401).json({message:'Unauthorized'})
    }
    try{
        const decoded = jwt.verify(token, secret as string)
        
        ;(req as any).user = decoded
        next()
        
    }catch(error){
        return res.status(401).json({message:'Invalid token'})
    }
}