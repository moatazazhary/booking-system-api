import type { StaffTimeoff as PrismaTimeOff } from "../../../../../generated/prisma";
import { StaffTimeOff } from "../../domain/entities/StaffTimeOff";

export class StaffTimeOffMapper{
    static toDomain(staffTimeOff:PrismaTimeOff):StaffTimeOff{
        return new StaffTimeOff(
            staffTimeOff.id,
            staffTimeOff.staffId,
            staffTimeOff.date,
            staffTimeOff.reason,
            staffTimeOff.isDeleted
        )
    }
}