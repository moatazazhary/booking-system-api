import { inject, injectable } from "tsyringe";
import type { IBookingRepository } from "../../domian/interfaces/Ibooking.repository";
import type { IUserPortRepository } from "../../../user/public/user.port";
import { CustomError } from "../../../core/errors/CustomError";
import type { IServicePortRepository } from "../../../service/public/Iservice.port";
import type { IStaffTimeOffPortRepository } from "../../../stafftimeoff/public/Istaff.timeoff.port";
import { TimeService } from "../../../core/services/time.service";
import type { CreateDto } from "../dtos/create.dto";
import type { IWorkingHourPortRepository } from "../../../workinghours/public/Iworking.hours.port";

@injectable()
export class CreateUseCase{
    constructor(@inject("IBookingRepository") private readonly _repo:IBookingRepository,
                @inject("IUserPortRepository") private readonly _userPort:IUserPortRepository,
                @inject("IServicePortRepository") private readonly _servicePort :IServicePortRepository,
                @inject("IStaffTimeOffPortRepository") private readonly _staffTimeOffPort:IStaffTimeOffPortRepository,
                @inject("IWorkingHourPortRepository") private readonly _workinghHours : IWorkingHourPortRepository,
                private _timeService:TimeService){
        this._timeService = new TimeService();
    }


    async execute(userId:string,dto:CreateDto){
        const user = await this._userPort.getById(userId);
        const staff = await this._userPort.getById(dto.staffId);
        const service = await this._servicePort.getById(dto.serviceId);
        const bookingDate = new Date(dto.bookingDate);


        if(!user && !staff)
            throw new CustomError(404,'user and staff are not found!');

        if(!service || !service.isServiceActive)
            throw new CustomError(400,'cannot booking this service!');

        if(!staff?.isUserActive)
            throw new CustomError(400,'cannot booking to this staff!');
        

        const startTimeMinutes = this._timeService.timeToMinutes(dto.startTime);
        const endTimeMinutes = startTimeMinutes + service.duration;
        const endTime = this._timeService.minutesToTime(endTimeMinutes);

        const staffService = await this._servicePort.getStaffServices(staff.getId,service.getServiceId);
        if(staffService.length <=0)
            throw new CustomError(403,'staff didnot provide this service!');

        const workingHours = await this._workinghHours.findWorkingHours(staff.getId, bookingDate.getDay())
        if(!workingHours)
            throw new CustomError(409,'staff is not avaliable wright now!');

        this.checkWorkingTime(startTimeMinutes,endTimeMinutes,workingHours.getStartTime,workingHours.getEndTime);

        await this.checkOverlapping(bookingDate,startTimeMinutes,endTimeMinutes,staff.getId);

        const booking = await this._repo.create({
            userId,
            staffId:staff.getId,
            bookingDate:bookingDate,
            endTime:endTime,
            startTime:dto.startTime,
            serviceId:service.getServiceId
        });

        return booking;

    }


    private async checkOverlapping(bookingDate:Date,startMinutes:number,endMinutes:number,staffId:string){
        const start = new Date(new Date(bookingDate).setHours(0,0,0,0));
        const end =new Date(new Date(bookingDate).setHours(23,59,59,59.999));

        const bookings = await this._repo.findForStaffAndDate(staffId,start,end);
        for(const booking of bookings){
            const startTimeinMinutes = this._timeService.timeToMinutes(booking.getStartTime);
            const endTimeinMinutes = this._timeService.timeToMinutes(booking.getEndTime);

            const overlap = startMinutes<endTimeinMinutes && endMinutes > startTimeinMinutes;

            if(overlap)
            {
                throw new CustomError(409,'staff is not available in this time!');
            }
        }
    }

    private checkWorkingTime(startMinutes:number,endMinutes:number,startTime:string,endTime:string){
        const workingStartTimeMinutes = this._timeService.timeToMinutes(startTime);
        const workingSEndTimeMinutes = this._timeService.timeToMinutes(endTime);
        if(startMinutes < workingStartTimeMinutes || endMinutes > workingSEndTimeMinutes)
            throw new CustomError(409,'out of working time!');
    }
}