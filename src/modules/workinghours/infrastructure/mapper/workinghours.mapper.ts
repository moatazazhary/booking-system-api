import { WorkingHours } from "../../domain/entities/WorkingHours";
import type { WrokingHours as PrismaWorkingHours } from "../../../../../generated/prisma";

export class WorkingHoursMapper{
    static toDomain(workinHours:PrismaWorkingHours):WorkingHours{
        return new WorkingHours(
            workinHours.id,
            workinHours.staffId,
            workinHours.dayOfWeek,
            workinHours.startTime,
            workinHours.endTime,
            workinHours.createdAt,
            workinHours.isDeleted,
            workinHours.updatedAt
        )
    }
}