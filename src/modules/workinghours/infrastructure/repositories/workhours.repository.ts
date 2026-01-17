import type { WorkingHours } from "../../domain/entities/WorkingHours";
import type { IWorkingHourRepository } from "../../domain/interfaces/Iworkhours.repository";
import prisma from "../../../core/database/client";
import { WorkingHoursMapper } from "../mapper/workinghours.mapper";

export class WorkingHoursRepository implements IWorkingHourRepository{
    async create(data: { dayOfWeek: number; startTime: string; endTime: string; staffId: string; }): Promise<WorkingHours> {
        const workingHour = await prisma.wrokingHours.create({data});
        return WorkingHoursMapper.toDomain(workingHour);
    }
    async getById(id: string): Promise<WorkingHours | null> {
        const workingHour = await prisma.wrokingHours.findUnique({where:{id}});
        if(workingHour)
            return WorkingHoursMapper.toDomain(workingHour);
        return null;
    }
    async delete(id: string): Promise<WorkingHours> {
        const workingHour = await prisma.wrokingHours.update({where:{id},data:{isDeleted:true}});
        return WorkingHoursMapper.toDomain(workingHour);
    }
    async update(id: string, data: { dayOfWeek: number; startTime: string; endTime: string; staffId: string; }): Promise<WorkingHours> {
        const workingHour = await prisma.wrokingHours.update({where:{id},data});
        return WorkingHoursMapper.toDomain(workingHour);
    }
    async getAll(): Promise<WorkingHours[]> {
        const workingHours = await prisma.wrokingHours.findMany();
        return workingHours.map(WorkingHoursMapper.toDomain);
    }
    
}