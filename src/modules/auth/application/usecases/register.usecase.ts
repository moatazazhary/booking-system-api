import { inject, injectable } from "tsyringe";
import type { IAuthrepository } from "../../domian/interfaces/Iauth.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import { HashService } from "../../infrastructure/services/hash.service";
import type { RegisterDto } from "../dtos/register.dto";

@injectable()
export class RegisterUseCase{
    constructor(private readonly _hashServive:HashService,@inject("IAuthRepository") private readonly _repo : IAuthrepository,@inject("IUserPortRepository") private readonly _userPort:IUserPortRepository ){
        this._hashServive = new HashService();
    }

    async execute(dto:RegisterDto){
        const user = await this._userPort.getByEmail(dto.email);

        if(user)
            throw new CustomError(409,'User is allready exist!');

        const hashedPassword = await this._hashServive.hash(dto.password);
        const newUser = await this._repo.register({name:dto.name,email:dto.email,password:hashedPassword});
        if(!newUser)
            throw new CustomError(400,'error while registeration!');

        return newUser;
    }
}