import type { Request, Response } from "express";
import { container } from "tsyringe";
import { CreateUseCase } from "../../application/usecases/create.usecase";
import { GetUseCase } from "../../application/usecases/get.usecase";
import { CustomError } from "../../../core/errors/CustomError";
import { UpdateUseCase } from "../../application/usecases/update.usecase";
import { DeleteUseCase } from "../../application/usecases/delete.usecase";
import { ChangeActivationUseCase } from "../../application/usecases/changeActivation.usecase";
import { AssignedToStaffUseCase } from "../../application/usecases/assignedToStaff.usecase";

export class ServiceController{
    async create(req:Request,res:Response){
        const useCase = container.resolve(CreateUseCase);
        const service = await useCase.execute(req.body);

        res.status(201).json({
            success:true,
            message:"Service created successfully!",
            service
        })
    }

    async get(req:Request,res:Response){
        const useCase = container.resolve(GetUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        const service = await useCase.execute(id);

        res.status(200).json({
            success :true,
            service
        })
    }

    async update(req:Request,res:Response){
        const useCase = container.resolve(UpdateUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        const service = await useCase.execute(id,req.body);

        res.status(200).json({
            success :true,
            service
        })
    }

    async delete(req:Request,res:Response){
        const useCase = container.resolve(DeleteUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        const service = await useCase.execute(id);

        res.status(200).json({
            success :true,
            service
        })
    }

    async changeActivation(req:Request,res:Response){
        const useCase = container.resolve(ChangeActivationUseCase);
        const {id} = req.params;
        if(!id || typeof id !== "string")
            throw new CustomError(400,'Invalid Id');

        await useCase.execute(id);

        res.status(204).send();
    }

    async assignedToStaff(req:Request,res:Response){
        const useCase = container.resolve(AssignedToStaffUseCase);

        const assigned = await useCase.execute(req.body);

        res.status(200).json({
            success:true,
            message:"assigned successfully",
            assigned
        });
    }
}