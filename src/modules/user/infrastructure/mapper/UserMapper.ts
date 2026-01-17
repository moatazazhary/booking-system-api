import type {User as PrismaUser } from '../../../../../generated/prisma/client';
import { User } from '../../domain/entities/User';
import { RoleMapper } from './RoleMapper';

export class UserMapper {
    static toDomain(user:PrismaUser):User{
        return new User(
            user.id,
            user.name,
            user.email,
            user.password,
            user.isActive,
            user.isDeleted,
            user.createdAt,
            RoleMapper.toDomain(user.role),
            user.passwordVersion
        )
    }
}