import { type Request, type Response } from "express";
import { container } from "tsyringe";
import { LoginUseCase } from "../../application/usecases/login.usecase";
import { RegisterUseCase } from "../../application/usecases/register.usecase";
import { ResetPasswordUseCase } from "../../application/usecases/resetpassword.usecase";
import { CustomError } from "../../../core/errors/CustomError";
import { RefreShTokenUseCase } from "../../application/usecases/refresh.token.usecase";

export class AuthController{


    async login(req:Request,res:Response){

        const useCase = container.resolve(LoginUseCase);
        const {accessToken,refreshToken } = await useCase.execute(req.body)

        res.cookie('refreshtoken',refreshToken,{
            httpOnly:true,
            secure:true,
            sameSite:"strict",
            path:"/api/auth/refresh",
            maxAge:7*24*60*60*1000
        });

        res.status(200).json({
            success:true,
            message:'login successfully',
            accessToken
        })
    }

    async register(req:Request,res:Response){
        const useCase = container.resolve(RegisterUseCase);

        const user = await useCase.execute(req.body);

        res.status(201).json({
            success: true,
            message:'Registered successfully',
            user
        });
    }

    async resetPassword(req:Request,res:Response){
        const useCase = container.resolve(ResetPasswordUseCase);
        const {id} = req.params
                if(!id || typeof id !== "string")
                    throw new CustomError(400,"Invalid user id");

        await useCase.execute(id,req.body);

        res.status(200).json({
            success:true,
            message:"reset password successfully!"
        })
    }


    async refresh(req:Request,res:Response){
        const useCase = container.resolve(RefreShTokenUseCase);

        const token = req.cookies.refreshtoken;
        const accessToken = await useCase.execute(token);

        res.status(200).json({
            success:true,
            accessToken
        });
    }

    async logout(req:Request,res:Response){
        res.clearCookie('refreshtoken',{path:"/api/auth/refresh"});
        res.status(204).send();
    }
}