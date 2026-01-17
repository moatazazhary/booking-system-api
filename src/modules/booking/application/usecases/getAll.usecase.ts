import { inject, injectable } from "tsyringe";
import type { IBookingRepository } from "../../domian/interfaces/Ibooking.repository";

@injectable()
export class GetAllUseCase{
    constructor(@inject("IBookingRepository") private readonly _repo:IBookingRepository){
    }

    async execute(){
        const bookings = await this._repo.getAll();
        return bookings;
    }

}