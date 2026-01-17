import type { Booking } from "../entities/Booking";

export interface IBookingRepository{
    create(data:{userId:string,staffId:string,serviceId:string,bookingDate:Date,startTime:string,endTime:string}):Promise<Booking>
    approve(id:string):Promise<boolean>
    complete(id:string):Promise<boolean>
    cancel(id:string,cancelById:string,data:{reason:string}):Promise<boolean>
    getById(id:string):Promise<Booking | null>
    getAll():Promise<Booking[]>
    findForStaffAndDate(staffId:string,start:Date,end:Date):Promise<Booking[]>
}