import type { Request, Response } from "express";
import { container } from "tsyringe";
import { CreateUseCase } from "../../application/usecases/create.usecase";
import { CustomError } from "../../../core/errors/CustomError";
import { ApproveUseCase } from "../../application/usecases/approve.usecase";
import { CompleteUseCase } from "../../application/usecases/complete.usecase";
import { CancelUseCase } from "../../application/usecases/cancel.usecase";
import { GetAllUseCase } from "../../application/usecases/getAll.usecase";

export class BookingController{

    async getAll(req:Request,res:Response){
        const useCase = container.resolve(GetAllUseCase);
        const bookings = await useCase.execute()
        res.status(200).json({
            success:true,
            bookings
        })
    }
    async create(req:Request,res:Response){
        const useCase = container.resolve(CreateUseCase);
        const data = req.body;
        const user = req.user;
        if(!user?.id || typeof user.id !== "string")
            throw new CustomError(401,'Not Authorize!');

        const booking = await useCase.execute(user?.id,data);

        res.status(201).json({
            success:true,
            message:"booking created successfully",
            booking
        })
    }

    async approve(req:Request,res:Response){
        const useCase = container.resolve(ApproveUseCase);
        const id = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(404,'Id is not exist!');
        
        await useCase.execute(id);

        res.status(204).json({
            success:true,
            message:"booking approved successfully",
        })
    }

    async complete(req:Request,res:Response){
        const useCase = container.resolve(CompleteUseCase);
        const id = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(404,'Id is not exist!');
        
        await useCase.execute(id);

        res.status(204).json({
            success:true,
            message:"booking completed successfully",
        })
    }

    async cancel(req:Request,res:Response){
        const useCase = container.resolve(CancelUseCase);
        const data = req.body;
        const{id} = req.params;
        const user = req.user;
        if(!user?.id || typeof user.id !== "string")
            throw new CustomError(401,'Not Authorize!');

        if(!id || typeof id !== "string")
            throw new CustomError(404,'Id is not exist!');

        await useCase.execute(id,user?.id,data);

        res.status(204).json({
            success:true,
            message:"booking canceled successfully",
        })
    }
}