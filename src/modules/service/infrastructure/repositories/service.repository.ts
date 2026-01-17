import { Service } from "../../domian/entities/Service";
import type { IServiceRepository } from "../../domian/interfaces/Iservice.repository";
import prisma from "../../../core/database/client";
import { ServiceMapper } from "../mapper/service.mapper";
import { injectable } from "tsyringe";

@injectable()
export class ServiceRepository implements IServiceRepository{

    async getAll(): Promise<Service[]> {
        const services = await prisma.service.findMany();
        return services.map(ServiceMapper.toDomain);
    }
    
    async getById(id: string): Promise<Service | null> {
        const service =  await prisma.service.findUnique({where:{id}});
        if(service)
            return ServiceMapper.toDomain(service);
        return null;
    }
    async create(data: { name: string; description: string; durationMinutes: number; price: number; }): Promise<Service> {
        const service = await prisma.service.create({data});
        return ServiceMapper.toDomain(service);
    }
    async update(id:string,data: {name: string; description: string; durationMinutes: number; price: number; }): Promise<Service> {
        const service = await prisma.service.update({where:{id},data})
        return ServiceMapper.toDomain(service);
    }
    async delete(id: string): Promise<Service> {
        const service = await prisma.service.update({where:{id},data:{isDeleted:true}});
        return ServiceMapper.toDomain(service);
    }
    async changeActivation(id: string, status: boolean): Promise<boolean> {
        const service = await prisma.service.update({where:{id},data:{isActive:status}});
        if(service)
            return true
        return false
    }

    async asignStaffToService(id: string, staffId: string): Promise<any> {
        await prisma.staffService.create({data:{staffId,serviceId:id}})
        const service = await prisma.service.findUnique({where:{id},include:{staffs:{include:{staff:true}}}});

        return service;
    }

    async getStaffServices(staffId: string, serviceId: string): Promise<object[]> {
        const staffServices = await prisma.staffService.findMany({where:{staffId,serviceId,isDeleted:false},include:{service:true}});
        return staffServices;
    }
    
}