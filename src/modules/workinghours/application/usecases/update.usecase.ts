import { inject, injectable } from "tsyringe";
import type { IWorkingHourRepository } from "../../domain/interfaces/Iworkhours.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { UpdateDto } from "../dtos/update.dto";

@injectable()
export class UpdateUseCase{
    constructor(@inject("IWorkingHourRepository") private readonly _repo:IWorkingHourRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){}


    async execute(id:string,dto:UpdateDto){
        const workingHour = await this._repo.getById(id);
        if(!workingHour)
            throw new CustomError(404,"working hour is not exist!");

        const staff = await this._userPort.getById(dto.staffId);
        if(!staff)
            throw new CustomError(404,'staff is not exist!');

        const workHour = await this._repo.update(workingHour.getId,dto);
        
        return workHour;
    }

}