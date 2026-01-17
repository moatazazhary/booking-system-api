import { container } from "tsyringe";
import type { IBookingRepository } from "./domian/interfaces/Ibooking.repository";
import { BookingRepository } from "./infrastructure/repositories/booking.repository";

export function registerBookingModule(){
    container.register<IBookingRepository>("IBookingRepository",{useClass:BookingRepository});
}