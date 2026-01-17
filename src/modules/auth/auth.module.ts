import { container } from "tsyringe";
import type { IAuthrepository } from "./domian/interfaces/Iauth.repository";
import { AuthRepository } from "./infrastructure/repositories/auth.repository";
import type { IAuthPortRepository } from "./public/auth.port";
import { AuthPortRepository } from "./infrastructure/repositories/auth.port.repository";

export function registerAuthModule(){
    container.register<IAuthrepository>("IAuthRepository",{useClass:AuthRepository});
    container.register<IAuthPortRepository>("IAuthPortRepository",{useClass:AuthPortRepository})
}