import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken'
import 'dotenv/config'

// Create a driver adapter for Postgres and pass it to PrismaClient.
// The generated client in this project expects an adapter or accelerateUrl
// when using engine type "client". Provide the adapter using the
// DATABASE_URL environment variable.
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL must be set to use the Prisma driver adapter (adapter-pg).')
}

const pgAdapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

const prisma = new PrismaClient({ adapter: pgAdapter })

@Injectable()
export class AuthService {
    async registerUser(username:string,email:string,password:string){
        if(!username || !email || !password){
            throw new Error('Missing required fields')
        }

        const user = await prisma.user.findUnique({
            where:{
                email:email
            }
        })

        if(user){
            throw new Error('User already exists')
        }
        const hashedPassword = await bcryptjs.hash(password,10)

        const newUser = await prisma.user.create({
            data:{
                username:username,
                email:email,
                password:hashedPassword
            }
        })
        return newUser
    }

    async loginUser(email:string,password:string){
        if(!email || !password){
            throw new Error("Missing credentials")
        }
        const user = await prisma.user.findUnique({
            where:{email:email}
        })

        if(!user){
            throw new Error("User does not exists")
        }

        const secret = process.env.JWT_SECRET;
        if(!secret){
            throw new Error('JWT_SECRET is not set')
        }
        const token = jwt.sign({ email }, secret, { expiresIn: '1h' })

        return {user,token}
    }
}
