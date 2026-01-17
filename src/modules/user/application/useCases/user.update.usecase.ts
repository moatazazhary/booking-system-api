import { inject, injectable } from "tsyringe";
import type { IUserRepository } from "../../domain/interfaces/IUserRepository";
import type { UpdateUserDto } from "../dtos/user.update.dto";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class UpdateUserUseCase{
    constructor(@inject("IUserRepository") private readonly _repo : IUserRepository){}

    async excute(id:string,dto:UpdateUserDto){
        const user = await this._repo.getById(id);
        if(!user)
            throw new CustomError(404,'user not found!');

        const entity = await this._repo.update(id,dto);
        if(!entity)
            throw new CustomError(400,'An error while process');

        return entity;
    }
}