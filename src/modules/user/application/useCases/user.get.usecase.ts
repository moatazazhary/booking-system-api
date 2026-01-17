import { inject, injectable } from "tsyringe";
import type { IUserRepository } from "../../domain/interfaces/IUserRepository";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class GetUserUseCase {
    constructor(@inject("IUserRepository") private readonly _repo:IUserRepository){}

    async execute(id:string){
        const user = await this._repo.getById(id);
        if(!user || user.isUserDeleted)
            throw new CustomError(404,"User in not found!");
        if(!user || !user.isUserActive)
            throw new CustomError(403,"Use is desabled!");
        return user;
    }
}