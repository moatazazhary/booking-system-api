import type { JwtPayload } from "jsonwebtoken"
import type { Role } from "../core/enums/role.enum"

export interface AuthenticatedUser extends JwtPayload{
    id:string
    role:Role
}