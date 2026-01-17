import { inject, injectable } from "tsyringe";
import type { IAuthPortRepository } from "../../auth/public/auth.port";
import type { AuthenticatedUser } from "../../auth/auth.types";

@injectable()
export class AuthUseCase{
    constructor(@inject("IAuthPortRepository") private readonly _authPort:IAuthPortRepository){}

    async verifyToken(token:string){
        return await this._authPort.verifyToken(token) as AuthenticatedUser
    }
}