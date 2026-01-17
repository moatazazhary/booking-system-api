import { inject, injectable } from "tsyringe";
import type { IStaffTimeOffRepository } from "../../domain/interfaces/Istaff.timeoff.repository";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class GetUseCase{
    constructor(@inject("IStaffTimeOffRepository") private readonly _repo :IStaffTimeOffRepository){}

    async execute(id:string){
        const staffTimeOff = await this._repo.getById(id);
        if(!staffTimeOff)
            throw new CustomError(404,'staff timeOff is not exist!');

        return staffTimeOff;
    }
}