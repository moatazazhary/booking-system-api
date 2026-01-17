import { inject, injectable } from "tsyringe";
import type { IBookingRepository } from "../../domian/interfaces/Ibooking.repository";
import { CustomError } from "../../../core/errors/CustomError";
import type { CancelDto } from "../dtos/cancel.dto";
import type { IUserPortRepository } from "../../../user/public/user.port";

@injectable()
export class CancelUseCase{
    constructor(@inject("IBookingRepository") private readonly _repo:IBookingRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository){
    }


    async execute(id:string,canceledById:string,dto:CancelDto){
        const booking = await this._repo.getById(id);
        const cancelBy = await this._userPort.getById(canceledById);

        if(!booking)
            throw new CustomError(404,'booking is not exist!');
        if(!cancelBy)
            throw new CustomError(404,'user is not exist!');

        if(booking.getStatus.toString() === "COMPLETED")
            throw new CustomError(400,'cannot cancel a completed booking');

        if(booking.getStatus.toString() === "CANCELED")
            throw new CustomError(400,'booking is allready canceled!');

        const isCanceled = await this._repo.cancel(id,cancelBy.getId,dto);
        
        if(!isCanceled)
            throw new CustomError(500,'something went wrong while approving!');

        return true;
    }

}