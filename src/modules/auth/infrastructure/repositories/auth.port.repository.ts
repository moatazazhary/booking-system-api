import { injectable } from "tsyringe";
import type { IAuthPortRepository } from "../../public/auth.port";
import { TokenService } from "../services/token.service";
import { Role } from "../../../core/enums/role.enum";

import z from 'zod';

export const AccessToken = z.object({
    id:z.string(),
    role:z.enum(Role)
})

@injectable()
export class AuthPortRepository implements IAuthPortRepository{

    private _tokenService = new TokenService()
    async verifyToken(token: string): Promise<string | object> {
        const result =  this._tokenService.verify(token);
        return AccessToken.parse(result);
    }

}


