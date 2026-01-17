import { inject, injectable } from "tsyringe";
import type { Service } from "../../domian/entities/Service";
import type { IServicePortRepository } from "../../public/Iservice.port";
import type { IServiceRepository } from "../../domian/interfaces/Iservice.repository";

@injectable()
export class ServicePortRepository implements IServicePortRepository{
    constructor(@inject("IServiceRepository") private readonly _repo:IServiceRepository){}
    async getStaffServices(staffId: string, serviceId: string): Promise<object[]> {
        return await this._repo.getStaffServices(staffId,serviceId);
    }

    async getById(id: string): Promise<Service | null> {
        return await this._repo.getById(id);
    }

}