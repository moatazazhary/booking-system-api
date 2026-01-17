import { inject, injectable } from "tsyringe";
import { CustomError } from "../../../core/errors/CustomError";
import { TokenService } from "../../infrastructure/services/token.service";
import type { IUserPortRepository } from "../../../user/public/user.port";

@injectable()
export class RefreShTokenUseCase{
    constructor(private readonly _tokenService:TokenService,@inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){
        this._tokenService = new TokenService();
    }

    async execute(token:string){

        if(!token)
            throw new CustomError(401,"Un Authenticated!");

        let payload:any;
        try{
            payload = this._tokenService.verify(token);
        }catch(error){
            throw new CustomError(401,'Invalid Token',error);
        }

        const user = await this._userPort.getById(payload.id);
        if(!user)
            throw new CustomError(404,'User not found!');

        if(user.getPassVersion !== payload.passVersion)
            throw new CustomError(401,'Token revoked!');

        const accessToken = await this._tokenService.generateAccessToken({id:user.getId,role:user.getRole});

        return accessToken;

    }
}