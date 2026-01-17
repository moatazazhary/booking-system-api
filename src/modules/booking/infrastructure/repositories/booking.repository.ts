import type { Booking } from "../../domian/entities/Booking";
import type { IBookingRepository } from "../../domian/interfaces/Ibooking.repository";
import prisma from "../../../core/database/client";
import { BookingMapper } from "../mapper/booking.mapper";

export class BookingRepository implements IBookingRepository{
   
    async findForStaffAndDate(staffId: string, start:Date,end:Date): Promise<Booking[]> {
        const bookings = await prisma.booking.findMany({
            where:{
                staffId,
                bookingDate:{
                    gte:start,
                    lte:end
                },
                isDeleted:false,
                status:{
                    notIn:["CANCELLED","COMPLETED"]
                }
            }
        });

        return bookings.map(BookingMapper.toDomain);
    }
    
    
    async create(data: { userId: string; staffId: string; serviceId: string; bookingDate: Date; startTime: string; endTime: string; }): Promise<Booking> {
        const booking = await prisma.booking.create({data});
        return BookingMapper.toDomain(booking);
    }
    async approve(id: string): Promise<boolean> {
        await prisma.booking.update({where:{id},data:{status:"COMFIRMED"}});
        return true;
    }
    async complete(id: string): Promise<boolean> {
        await prisma.booking.update({where:{id},data:{status:"COMPLETED"}});
        return true;
    }
    async cancel(id: string,cancelById:string, data: { reason: string; }): Promise<boolean> {
        const booking = await prisma.booking.update({where:{id},data:{status:"CANCELLED"}});
        const bookingcancele = await prisma.bookingCancellation.create({data:{
            reason:data.reason,
            bookingId:booking.id,
            cancelById
        }});

        return true;
    }
    async getById(id: string): Promise<Booking | null> {
        const booking = await prisma.booking.findUnique({where:{id}});
        if(booking) BookingMapper.toDomain(booking);
        return null;
    }
    async getAll(): Promise<Booking[]> {
        const bookings =  await prisma.booking.findMany();
        return bookings.map(BookingMapper.toDomain); 
    }
    
}