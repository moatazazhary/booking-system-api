import type { StaffTimeOff } from "../entities/StaffTimeOff";

export interface IStaffTimeOffRepository{
    create(data:{staffId:string,date:Date,reason:string}):Promise<StaffTimeOff>
    update(id:string,data:{staffId:string,date:Date,reason:string}):Promise<StaffTimeOff>
    delete(id:string):Promise<StaffTimeOff>
    getById(id:string):Promise<StaffTimeOff | null>
    getAll():Promise<StaffTimeOff[]>
}