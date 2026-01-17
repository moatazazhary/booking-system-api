import type { Service as PrismaService } from "../../../../../generated/prisma";
import { Service } from "../../domian/entities/Service";

export class ServiceMapper{
    static toDomain(service:PrismaService):Service{
        return new Service(
            service.id,
            service.name,
            service.description,
            service.durationMinutes,
            service.price,
            service.isActive,
            service.isDeleted,
            service.createdAt
        )
    }
}