import { inject, injectable } from "tsyringe";
import type { IServiceRepository } from "../../domian/interfaces/Iservice.repository";
import { CustomError } from "../../../core/errors/CustomError";
import type { UpdateDto } from "../dtos/update.dto";

@injectable()
export class UpdateUseCase{
    constructor(@inject("IServiceRepository") private readonly _repo:IServiceRepository){}

    async execute(id:string,dto:UpdateDto){
        const service = await this._repo.getById(id);

        if(!service)
            throw new CustomError(404,'Service not found!');

        const updatedService = await this._repo.update(service.getServiceId,dto);
        if(!updatedService)
            throw new CustomError(400,'cannot update the service!');

        return updatedService;
    }

}