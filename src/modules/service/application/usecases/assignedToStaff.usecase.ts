import { inject, injectable } from "tsyringe";
import type { IServiceRepository } from "../../domian/interfaces/Iservice.repository";
import { CustomError } from "../../../core/errors/CustomError";
import type { AssignedToStaffDto } from "../dtos/assignedToStaff.dto";
import type { IUserPortRepository } from "../../../user/public/user.port";

@injectable()
export class AssignedToStaffUseCase{
    constructor(@inject("IServiceRepository") private readonly _repo:IServiceRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){}

    async execute(dto:AssignedToStaffDto){
        const service = await this._repo.getById(dto.serviceId);
        const staff = await this._userPort.getById(dto.staffId);
        if(!service)
            throw new CustomError(404,'Cannot find the service!');
        if(!staff)
            throw new CustomError(404,'Cannot find the service!');

        const assigned = await this._repo.asignStaffToService(dto.serviceId,staff.getId);

        return assigned;
    }

}