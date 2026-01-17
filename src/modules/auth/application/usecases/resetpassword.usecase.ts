import { inject, injectable } from "tsyringe";
import { HashService } from "../../infrastructure/services/hash.service";
import type { IAuthrepository } from "../../domian/interfaces/Iauth.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { ResetPasswordDto } from "../dtos/reserpassword.dto";

@injectable()
export class ResetPasswordUseCase{
    constructor(private _hashService:HashService,@inject("IAuthRepository") private readonly _repo :IAuthrepository,@inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){
        this._hashService = new HashService();
    }

    async execute(id:string,dto:ResetPasswordDto){
        const user = await this._userPort.getById(id);
        if(!user)
            throw new CustomError(404,'User not found!');

        const chekedPassword = await this._hashService.compare(dto.oldPassword,user.getPassword);
        if(!chekedPassword)
            throw new CustomError(401,'Password is incurrect!','Invalid Credential!');

        const hasedPassword = await this._hashService.hash(dto.newPassword);

        await this._repo.resetPassword({id,password:hasedPassword,passVersion:user.getPassVersion});
    }
}