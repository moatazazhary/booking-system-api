import { inject, injectable } from "tsyringe";
import type { IBookingRepository } from "../../domian/interfaces/Ibooking.repository";
import { CustomError } from "../../../core/errors/CustomError";

@injectable()
export class CompleteUseCase{
    constructor(@inject("IBookingRepository") private readonly _repo:IBookingRepository){
    }


    async execute(id:string){
        const booking = await this._repo.getById(id);

        if(!booking)
            throw new CustomError(404,'booking is not exist!');

        if(booking.getStatus.toString() === "PENDING")
            throw new CustomError(400,'you should approve it first!');

        if(booking.getStatus.toString() !== "CONFIRMED")
            throw new CustomError(400,'cannot complete this booking!');

        const isCompleted = await this._repo.complete(booking.getId);
        
        if(!isCompleted)
            throw new CustomError(500,'something went wrong while approving!');

        return true;
    }

}