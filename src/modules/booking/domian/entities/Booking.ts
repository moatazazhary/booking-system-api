import { Status } from "./Status";

export class Booking{
    constructor(
        private readonly id:string,
        private userId: string,
        private staffId: string,
        private serviceId: string,
        private bookingDate:Date,
        private startTime:string,
        private endTime:string,
        private isDeleted:boolean,
        private status:Status,
        private readonly createdAt:Date,
        private readonly updatedAt?:Date
    ){}


    get isBookingDeleted():boolean{
        return this.isDeleted
    }
    get getId():string{
        return this.getId
    }

    get getStaffId():string{
        return this.staffId
    }

    get getServiceId():string{
        return this.serviceId
    }

    get getUserId():string{
        return this.userId
    }

    get getStartTime():string{
        return this.startTime
    }

    get getEndTime():string{
        return this.endTime
    }

    get getStatus():Status{
        return this.status
    }

    getDayOfWeek(bookingDate:Date):number{
        return bookingDate.getDay()
    }

    get isActive():boolean{
        return this.status !== Status.CANCELLED && this.status !== Status.COMPLETED
    }
}