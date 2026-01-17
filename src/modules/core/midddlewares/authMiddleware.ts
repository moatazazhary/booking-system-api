import type { NextFunction, Request, Response } from "express";
import { CustomError } from "../errors/CustomError";
import type { AuthenticatedUser } from "../../auth/auth.types";
import { container } from "tsyringe";
import { AuthUseCase } from "../usecases/auth.usecase";
import type { Role } from "./../enums/role.enum";


class AuthMiddlewares{
    async authenticationMiddleware (req:Request,res:Response,next:NextFunction){
        const token = req.headers['authorization']?.split(' ')[1];
        const useCase = container.resolve(AuthUseCase);
        if(!token)
            next(new CustomError(401,'login first!','Not Authorized!'));
        else{
            try{
                const user = await useCase.verifyToken(token);
                if(!user)
                    next(new CustomError(401,'not authorized!','Invalid Token'));

                req.user = {
                    id:user.id,
                    role:user.role
                }

                next();
            }catch(error:any){
                next(new CustomError(401,error.message,'Invalid Token'))
            }
        }
    }

    authorizationMiddleware(...allowedRoles:Role[]){
        return (req:Request,res:Response,next:NextFunction)=>{
            const user = req.user;
            if(!user)
                next(new CustomError(401,'Not Authorize!'))
            else{
                if(!allowedRoles.includes(user?.role)){
                    next(new CustomError(403,'Forbidden'))
                }
                next();
            }
            
        }
    }
} 



export default container.resolve(AuthMiddlewares);