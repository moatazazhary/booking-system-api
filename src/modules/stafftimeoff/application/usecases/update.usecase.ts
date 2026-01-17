import { inject, injectable } from "tsyringe";
import type { IStaffTimeOffRepository } from "../../domain/interfaces/Istaff.timeoff.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { UpdateDto } from "../dtos/update.dto";

@injectable()
export class UpdateUseCase{
    constructor(@inject("IStaffTimeOffRepository") private readonly _repo :IStaffTimeOffRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){}

    async execute(id:string,dto:UpdateDto){
        const staffTimeOff = await this._repo.getById(id);
        if(!staffTimeOff)
            throw new CustomError(404,'staff timeoff is not exist!');

        const staff = await this._userPort.getById(dto.staffId);
        if(!staff)
            throw new CustomError(404,'staff is not exist!');

        const updatedStaffTimeOff = await this._repo.update(staffTimeOff.getId,dto);

        return updatedStaffTimeOff;
    }
}