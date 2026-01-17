import { inject, injectable } from "tsyringe";
import type { IWorkingHourRepository } from "../../domain/interfaces/Iworkhours.repository";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class DeleteUseCase{
    constructor(@inject("IWorkingHourRepository") private readonly _repo:IWorkingHourRepository){}


    async execute(id:string){
        const workHour = await this._repo.getById(id);

        if(!workHour)
            throw new CustomError(404,'work hour is not exist!');

        const deletedWorkhour = await this._repo.delete(workHour.getId);

        return deletedWorkhour;
    }

}