import { inject, injectable } from "tsyringe";
import type { IUserRepository } from "../../domain/interfaces/IUserRepository";
import type { CreateUserDto } from "../dtos/user.create.dto";
import { CustomError } from "../../../core/errors/CustomError";

import bcrypt from 'bcrypt';

@injectable()
export class CreateUserUseCase {
    constructor(@inject('IUserRepository') private readonly _userRepo : IUserRepository){}

    async execute(dto:CreateUserDto){

        const hashedPassword = await bcrypt.hash(dto.password,10);

        if(await this._userRepo.getByEmail(dto.email))
            throw new CustomError(409,'Email is allready exist!')
        
        dto.password = hashedPassword;
        const entity = await this._userRepo.create(dto);
        if(!entity)
            throw new CustomError(400,'Cannot create the user');

        return entity;
    }
}