import type { WorkingHours } from "../entities/WorkingHours";

export interface IWorkingHourRepository{
    create(data:{dayOfWeek:number,startTime:string,endTime:string,staffId:string}):Promise<WorkingHours>
    getById(id:string):Promise<WorkingHours | null>
    delete(id:string) : Promise<WorkingHours>
    update(id:string,data:{dayOfWeek:number,startTime:string,endTime:string,staffId:string}) : Promise<WorkingHours>
    getAll():Promise<WorkingHours[]>
}