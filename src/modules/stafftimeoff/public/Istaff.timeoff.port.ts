import type { StaffTimeOff } from "../domain/entities/StaffTimeOff";

export interface IStaffTimeOffPortRepository{
    getById(id:string):Promise<StaffTimeOff | null>
    existsOverlap(staffId:string,date:Date,startTime:string,endTime:string):Promise<boolean>
    
}