import type { Service } from "../entities/Service";

export interface IServiceRepository{
    getAll():Promise<Service[]>
    getById(id:string):Promise<Service | null>
    create(data:{name:string,description:string,durationMinutes:number,price:number}):Promise<Service>
    update(id:string,data:{name:string,description:string,durationMinutes:number,price:number}):Promise<Service>
    delete(id:string):Promise<Service>;

    changeActivation(id:string,status:boolean):Promise<boolean>
    asignStaffToService(id:string,staffId:string):Promise<any>
    getStaffServices(staffId:string,serviceId:string):Promise<object[]>
}