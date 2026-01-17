import { inject, injectable } from "tsyringe";
import type { IStaffTimeOffRepository } from "../../domain/interfaces/Istaff.timeoff.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class DeleteUseCase{
    constructor(@inject("IStaffTimeOffRepository") private readonly _repo :IStaffTimeOffRepository){}

    async execute(id:string){
        const staffTimeOff = await this._repo.getById(id);
        if(!staffTimeOff)
            throw new CustomError(404,'staff timeoff is not exist!');

        const updatedStaffTimeOff = await this._repo.delete(staffTimeOff.getId);

        return updatedStaffTimeOff;
    }
}