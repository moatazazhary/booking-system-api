
import crypto from 'crypto'
import type { Response } from 'express';
import jwt from 'jsonwebtoken'

export class TokenService{
    async generateAccessToken(user:{id:string,role:string}):Promise<string>{
        return jwt.sign(user,`${process.env.ACCESS_TOKEN_SECRET}`,{expiresIn:"30m"})
    }
    verify(token: string): object | string {
        return jwt.verify(token,`${process.env.ACCESS_TOKEN_SECRET}`);
    }
    async generateRefreshToken(user:{id:string,passVersion:number}): Promise<string> {
        return jwt.sign(user,`${process.env.ACCESS_TOKEN_SECRET}`,{expiresIn:"7d"})
    }
}