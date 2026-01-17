import type { Request, Response } from "express";
import { container } from "tsyringe";
import { CreateUseCase } from "../../application/usecases/create.usecase";
import { CustomError } from "../../../core/errors/CustomError";
import { UpdateUseCase } from "../../application/usecases/update.usecase";
import { GetUseCase } from "../../application/usecases/get.usecase";
import { DeleteUseCase } from "../../application/usecases/delete.usecase";

export class WorkHoursController{
    async create(req:Request,res:Response){
        const useCase = container.resolve(CreateUseCase);
        const data = req.body;

        const workHours = await useCase.execute(data);

        res.status(201).json({
            success : true,
            message : 'work hours is added successfully',
            workHours
        });
    }

    async update(req:Request,res:Response){
        const useCase = container.resolve(UpdateUseCase);
        const data = req.body;
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Id is missed!');

        const workHours = await useCase.execute(id,data);

        res.status(200).json({
            success : true,
            message : 'work hours is updated successfully',
            workHours
        });
    }

    async get(req:Request,res:Response){
        const useCase = container.resolve(GetUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Id is missed!');

        const workHours = await useCase.execute(id);

        res.status(200).json({
            success : true,
            workHours
        });
    }

    async delete(req:Request,res:Response){
        const useCase = container.resolve(DeleteUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Id is missed!');

        const workHours = await useCase.execute(id);

        res.status(200).json({
            success : true,
            workHours
        });
    }
}