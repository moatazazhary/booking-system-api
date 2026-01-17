import { inject, injectable } from "tsyringe";
import type { IStaffTimeOffRepository } from "../../domain/interfaces/Istaff.timeoff.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { CreateDto } from "../dtos/create.dto";

@injectable()
export class CreateUseCase{
    constructor(@inject("IStaffTimeOffRepository") private readonly _repo :IStaffTimeOffRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){}

    async execute(dto:CreateDto){
        const staff = await this._userPort.getById(dto.staffId);
        if(!staff)
            throw new CustomError(404,'staff is not exist!');

        const staffTimeOff = await this._repo.create(dto);

        return staffTimeOff;
    }
}