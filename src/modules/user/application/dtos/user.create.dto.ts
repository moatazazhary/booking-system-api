import type { Role } from "../../../core/enums/role.enum"

export interface CreateUserDto {
    name :string
    email:string
    password: string
    role:Role
}