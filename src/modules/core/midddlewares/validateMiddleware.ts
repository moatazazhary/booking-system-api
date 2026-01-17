import type { NextFunction, Request, Response } from "express";
import { json, type ZodType } from "zod";
import { CustomError } from "../errors/CustomError";

export const validate = (shcema:ZodType)=>(req:Request,res:Response,next:NextFunction)=>{
    const result = shcema.safeParse(req.body);
    if(!result.success)
        next(new CustomError(400,'validation error',result.error?.format()))
    next();      
}