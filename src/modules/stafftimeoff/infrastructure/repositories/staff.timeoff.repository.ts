import type { StaffTimeOff } from "../../domain/entities/StaffTimeOff";
import type { IStaffTimeOffRepository } from "../../domain/interfaces/Istaff.timeoff.repository";
import prisma from "../../../core/database/client";
import { StaffTimeOffMapper } from "../mapper/staff.timeoff.mapper";

export class StaffTimeOffRepository implements IStaffTimeOffRepository{
    async create(data: { staffId: string; date: Date; reason: string; }): Promise<StaffTimeOff> {
        const staffTimeoff =  await prisma.staffTimeoff.create({data});
        return StaffTimeOffMapper.toDomain(staffTimeoff);
    }
    async update(id: string, data: { staffId: string; date: Date; reason: string; }): Promise<StaffTimeOff> {
        const staffTimeoff = await prisma.staffTimeoff.update({where:{id},data});
        return StaffTimeOffMapper.toDomain(staffTimeoff);
    }
    async delete(id: string): Promise<StaffTimeOff> {
        const staffTimeOff = await prisma.staffTimeoff.update({where:{id},data:{isDeleted:true}});
        return StaffTimeOffMapper.toDomain(staffTimeOff);
    }
    async getById(id: string): Promise<StaffTimeOff | null> {
        const staffTimeOff = await prisma.staffTimeoff.findUnique({where:{id}});
        if(staffTimeOff)
            return StaffTimeOffMapper.toDomain(staffTimeOff);
        return null;
    }
    async getAll(): Promise<StaffTimeOff[]> {
        const staffTimeOffs = await prisma.staffTimeoff.findMany();
        return staffTimeOffs.map(StaffTimeOffMapper.toDomain)
    }

}