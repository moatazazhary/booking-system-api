import type { Service } from "../domian/entities/Service";

export interface IServicePortRepository{
    getById(id:string):Promise<Service | null>
    getStaffServices(staffId:string,serviceId:string):Promise<object[]>;
}