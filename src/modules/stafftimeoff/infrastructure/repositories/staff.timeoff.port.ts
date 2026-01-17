import { inject, injectable } from "tsyringe";
import type { StaffTimeOff } from "../../domain/entities/StaffTimeOff";
import type { IStaffTimeOffPortRepository } from "../../public/Istaff.timeoff.port";
import type { IStaffTimeOffRepository } from "../../domain/interfaces/Istaff.timeoff.repository";
import prisma from "../../../core/database/client";

@injectable()
export class StaffTimeOffPortRepository implements IStaffTimeOffPortRepository{
    constructor(@inject("IStaffTimeOffRepository") private readonly _repo:IStaffTimeOffRepository){}
    async existsOverlap(staffId: string, date: Date, startTime: string, endTime: string): Promise<boolean> {
        const count = await prisma.staffTimeoff.count({where:{
            staffId,
            date,
            isDeleted:false,
        }});

        return count > 0;
    }
    async getById(id: string): Promise<StaffTimeOff | null> {
        return await this._repo.getById(id);
    }
    
}