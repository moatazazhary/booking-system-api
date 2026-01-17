import type { NextFunction, Request, Response } from "express";
import { CustomError } from "../errors/CustomError";

export const errorHandlerMiddleware = (error:Error,req:Request,res:Response,next:NextFunction)=>{

    console.log("error : ",error);
    if(error instanceof CustomError){
        return res.status(error?.statusCode).json({
            success : false,
            message : error?.message,
            error : error?.error
        });
    }


    res.status(500).json({
        success : false,
        message : 'Internal Server Error'
    });
}