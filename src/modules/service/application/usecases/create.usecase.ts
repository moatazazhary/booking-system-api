import { inject, injectable } from "tsyringe";
import type { IServiceRepository } from "../../domian/interfaces/Iservice.repository";
import { CustomError } from "../../../core/errors/CustomError";
import type { CreateDto } from "../dtos/create.dto";

@injectable()
export class CreateUseCase{
    constructor(@inject("IServiceRepository") private readonly _repo:IServiceRepository){}

    async execute(dto:CreateDto){
        const service = await this._repo.create(dto);

        if(!service)
            throw new CustomError(400,'Cannot create the service!');

        return service;
    }

}