import type { User } from "../../domain/entities/User";
import type { IUserPortRepository } from "../../public/user.port";
import prisma from "../../../core/database/client";
import { UserMapper } from "../mapper/UserMapper";
import { injectable } from "tsyringe";

@injectable()
export class UserPortRepository implements IUserPortRepository{

    async getById(id: string): Promise<User | null> {
        const entity = await prisma.user.findUnique({where:{id}})
        if(entity)
            return UserMapper.toDomain(entity);
        return null;
    }
    async getByEmail(email: string): Promise<User | null> {
        const entity = await prisma.user.findUnique({where:{email}})
        if(entity)
            return UserMapper.toDomain(entity);
        return null;
    }
}