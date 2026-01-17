import { inject, injectable } from "tsyringe";
import type { IUserRepository } from "../../domain/interfaces/IUserRepository";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class ChangeUsetStatusUseCase {
    constructor(@inject("IUserRepository") private readonly _repo :IUserRepository){}

    async execute(id:string,status:boolean){
        const user = await this._repo.getById(id);
        if(!user)
            throw new CustomError(404,"User in not found!")
        const entity = await this._repo.changeStatus(id,status);

        return entity;
    }
}