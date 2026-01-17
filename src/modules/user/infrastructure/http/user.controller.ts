import type { Request, Response } from "express";
import { container } from "tsyringe";
import { CreateUserUseCase } from "../../application/useCases/user.create.usecase";
import { GetUserUseCase } from "../../application/useCases/user.get.usecase";
import { CustomError } from "../../../core/errors/CustomError";
import { UpdateUserUseCase } from "../../application/useCases/user.update.usecase";
import { DeleteUserUseCase } from "../../application/useCases/user.delete.usecase";
import { ChangeUsetStatusUseCase } from "../../application/useCases/user.changestatus.usecase";

export class UserController{


    async create(req:Request,res:Response){
        const useCase = container.resolve(CreateUserUseCase);
        const bodyData = req.body
        const user = await useCase.execute(bodyData);

        res.status(201).json({
            success : true,
            message : 'User created successfully',
            user
        })
    }

    async get(req:Request,res:Response){
        const userCase = container.resolve(GetUserUseCase);
        const {id} = req.params
        if(!id || typeof id !== "string")
            throw new CustomError(400,"Invalid user id");
        const user = await userCase.execute(id)

        res.status(200).json({
            success : true,
            user
        })
    }

    async update(req:Request,res:Response){
        const useCase = container.resolve(UpdateUserUseCase);
        const {id} = req.params
        if(!id || typeof id !== "string")
            throw new CustomError(400,"Invalid user id");
        
        const user = await useCase.excute(id,req.body);

        res.status(200).json({
            success:true,
            message: 'updated suceessfully',
            user
        })
    }

    async delete(req:Request,res:Response){
        const useCase = container.resolve(DeleteUserUseCase);
        const {id} = req.params
        if(!id || typeof id !== "string")
            throw new CustomError(400,"Invalid user id");

        const user = await useCase.execute(id);

        res.status(200).json({
            success : true,
            message : "Deleted successfully",
            user
        })
    }

    async changeStatus(req:Request,res:Response){
        const useCase = container.resolve(ChangeUsetStatusUseCase);
        const {id,isActive} = req.params
        if(!id || typeof id !== "string")
            throw new CustomError(400,"Invalid user id");

        if(!isActive || typeof isActive !== "boolean")
            throw new CustomError(400,"Invalid status");

        const user = await useCase.execute(id,isActive);

        res.status(200).json({
            success:true,
            message : 'Status changed successfully',
            user
        })
    }
}