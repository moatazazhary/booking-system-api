import { inject, injectable } from "tsyringe";
import { TokenService } from "../../infrastructure/services/token.service";
import { HashService } from "../../infrastructure/services/hash.service";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { LoginDto } from "../dtos/login.dto";

@injectable()
export class LoginUseCase{
    constructor(private _tokenService:TokenService,private _hashService:HashService,@inject("IUserPortRepository") private readonly _userPort : IUserPortRepository){
        this._tokenService = new TokenService();
        this._hashService = new HashService();
    }

    async execute(dto:LoginDto){
        const user = await this._userPort.getByEmail(dto.email);

        if(!user || user.isUserDeleted)
            throw new CustomError(401,'Email or Password is incorrect!','Invalid Credentials');

        if(!user.isUserActive)
            throw new CustomError(403,'Account is desabled','Access Desabled!');

        const passwordChecked = await this._hashService.compare(dto.password,user.getPassword);
        if(!passwordChecked)
            throw new CustomError(401,'Email or Password is incorrect!','Invalid Credentials');

        const accessToken = await  this._tokenService.generateAccessToken({id:user.getId,role:user.getRole});
        const refreshToken = await this._tokenService.generateRefreshToken({id:user.getId,passVersion:user.getPassVersion});

        return {accessToken,refreshToken};
    }
}