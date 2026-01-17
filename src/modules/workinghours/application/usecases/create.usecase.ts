import { inject, injectable } from "tsyringe";
import type { IWorkingHourRepository } from "../../domain/interfaces/Iworkhours.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { CreateDto } from "../dtos/create.dto";

@injectable()
export class CreateUseCase{
    constructor(@inject("IWorkingHourRepository") private readonly _repo:IWorkingHourRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){}


    async execute(dto:CreateDto){
        const staff = await this._userPort.getById(dto.staffId);

        if(!staff)
            throw new CustomError(404,'staff is not exist!');

        const workHour = await this._repo.create(dto);
        return workHour;
    }

}