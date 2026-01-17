import type { Request, Response } from "express";
import { container } from "tsyringe";
import { CreateUseCase } from "../../application/usecases/create.usecase";
import { CustomError } from "../../../core/errors/CustomError";
import { UpdateUseCase } from "../../application/usecases/update.usecase";
import { GetUseCase } from "../../application/usecases/get.usecase";
import { DeleteUseCase } from "../../application/usecases/delete.usecase";

export class StaffTimeOffController{
    async create(req:Request,res:Response){
        const useCase = container.resolve(CreateUseCase);
        const staffTimeOff = await useCase.execute(req.body);

        res.status(201).json({
            success:true,
            message:"created successfully",
            staffTimeOff
        })
    }

    async update(req:Request,res:Response){
        const useCase = container.resolve(UpdateUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        const staffTimeOff = await useCase.execute(id,req.body);

        res.status(200).json({
            success:true,
            message:"updated successfully",
            staffTimeOff
        })
    }

    async get(req:Request,res:Response){
        const useCase = container.resolve(GetUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        const staffTimeOff = await useCase.execute(id);

        res.status(200).json({
            success:true,
            staffTimeOff
        })
    }

    async delete(req:Request,res:Response){
        const useCase = container.resolve(DeleteUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        const staffTimeOff = await useCase.execute(id);

        res.status(200).json({
            success:true,
            staffTimeOff
        })
    }
}