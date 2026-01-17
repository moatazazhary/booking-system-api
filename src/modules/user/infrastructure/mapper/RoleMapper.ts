import {Role as PrismaRole } from '../../../../../generated/prisma/index';
import  { Role } from '../../../core/enums/role.enum';
import { CustomError } from '../../../core/errors/CustomError';

export class RoleMapper{
    static toDomain(role:PrismaRole) : Role{
        switch (role){
            case PrismaRole.ADMIN :
                return Role.ADMIN
            case PrismaRole.STAFF :
                return Role.STAFF
            case PrismaRole.USER:
                return Role.USER
            default :
            throw new CustomError(400,`Unknown role : ${role}`)
        }
    }

    static toPrisma(role:Role):PrismaRole{
        switch (role){
            case Role.ADMIN :
                return PrismaRole.ADMIN
            case Role.STAFF :
                return PrismaRole.STAFF
            case Role.USER:
                return PrismaRole.USER
            default :
            throw new CustomError(400,`Unknown role : ${role}`)
        }
    }
}