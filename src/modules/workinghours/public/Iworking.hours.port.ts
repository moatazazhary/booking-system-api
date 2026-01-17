import type { WorkingHours } from "../domain/entities/WorkingHours";

export interface IWorkingHourPortRepository{
    getById(id:string):Promise<WorkingHours | null>
    findWorkingHours(staffId:string,dayOfWeek:number) : Promise<WorkingHours | null>
}