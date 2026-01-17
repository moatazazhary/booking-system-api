import { inject, injectable } from "tsyringe";
import type { WorkingHours } from "../../domain/entities/WorkingHours";
import type { IWorkingHourPortRepository } from "../../public/Iworking.hours.port";
import type { IWorkingHourRepository } from "../../domain/interfaces/Iworkhours.repository";
import prisma from "../../../core/database/client";
import { WorkingHoursMapper } from "../mapper/workinghours.mapper";

@injectable()
export class WorkingHoursPortRepository implements IWorkingHourPortRepository{
    constructor(@inject("IWorkingHourRepository") private readonly _repo:IWorkingHourRepository){}
    
    async getById(id: string): Promise<WorkingHours | null> {
        return await this._repo.getById(id);
    }

    async findWorkingHours(staffId: string, dayOfWeek: number): Promise<WorkingHours | null> {
        const workingHours = await prisma.wrokingHours.findUnique({where:{staffId,dayOfWeek}});
        if(workingHours)
            return WorkingHoursMapper.toDomain(workingHours);
        return null;
    }
}