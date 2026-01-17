import type { User } from "../../domain/entities/User";
import type { IUserRepository } from "../../domain/interfaces/IUserRepository";
import prisma from "../../../core/database/client";
import { UserMapper } from "../mapper/UserMapper";
import { injectable } from "tsyringe";
import type { Role } from "../../../core/enums/role.enum";

@injectable()
export class UserRepository implements IUserRepository{

    async changeStatus(id: string,status:boolean): Promise<User | null> {
        const entity = await prisma.user.update({where:{id},data:{isActive :status}});
        return UserMapper.toDomain(entity);
    }

    async getByEmail(email: string): Promise<User | null> {
        const entity = await prisma.user.findUnique({where:{email}})
        if(entity)
            return UserMapper.toDomain(entity);
        return null;
    }

    
    async getAll(): Promise<User[]> {
        const users =  await prisma.user.findMany();
        return users.map(UserMapper.toDomain);
    }
    async getById(id: string): Promise<User | null> {
        const entity = await prisma.user.findUnique({where:{id}})
        if(entity)
            return UserMapper.toDomain(entity);
        return null;
    }
    async create(data :{name:string,email:string,password:string,role:Role}): Promise<User | null> {
        const entity = await prisma.user.create({data});
        return UserMapper.toDomain(entity);
    }
    async update(id: string, data :{name:string,email:string}): Promise<User | null> {
        const entity = await prisma.user.update({where:{id},data});
        return UserMapper.toDomain(entity);
    }
    async softDelete(id: string): Promise<User | null> {
        const entity = await prisma.user.update({where:{id},data:{isDeleted :true}});
        return UserMapper.toDomain(entity);
    }
    
}