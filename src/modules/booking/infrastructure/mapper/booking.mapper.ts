import { Booking } from "../../domian/entities/Booking";
import type { Booking as PrimsaBooking } from "../../../../../generated/prisma";
import { StatusMapper } from "./status.mapper";

export class BookingMapper{
    static toDomain(booking:PrimsaBooking):Booking{
        return new Booking(
            booking.id,
            booking.userId,
            booking.staffId,
            booking.serviceId,
            booking.bookingDate,
            booking.startTime,
            booking.endTime,
            booking.isDeleted,
            StatusMapper.toDomain(booking.status),
            booking.createdAt,
            booking.updatedAt
        )
    }
}