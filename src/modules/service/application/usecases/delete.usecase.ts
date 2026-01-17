import { inject } from "tsyringe";
import type { IServiceRepository } from "../../domian/interfaces/Iservice.repository";
import { CustomError } from "../../../core/errors/CustomError";

export class DeleteUseCase{
    constructor(@inject("IServicesRepository") private readonly _repo:IServiceRepository){}

    async execute(id:string){
        const service = await this._repo.getById(id);

        if(!service)
            throw new CustomError(404,'Service is not found!');

        const deletedService = await this._repo.delete(service.getServiceId);
        return deletedService;
    }
}