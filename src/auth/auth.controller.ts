import { Body, Controller, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    async register(@Body() body:any,@Res({passthrough:true}) res:Response){
        const {username,email,password} = body
        try{
            const newUser = await this.authService.registerUser(username,email,password)
           res.status(201).json({message:'User registered successfully',user:newUser})
        }catch(error){
           res.status(400).json({message:error.message})
        }
        
    }

    @Post('login')
    async loginUser(@Body() body:any,@Res({passthrough:true}) res:Response){
        const {email,password} = body
        try{
            const {user,token} = await this.authService.loginUser(email,password)
            res.cookie('auth_token',token,{httpOnly:true})
            res.status(200).json({message:'Login successful',user:user,token:token})
        }catch(error){
            res.status(400).json({message:error.message} )
        }
    }
}
