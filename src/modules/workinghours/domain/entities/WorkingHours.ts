export class WorkingHours{
    constructor(
        private readonly id:string,
        private staffId:string,
        private dayOfWeek:number,
        private startTime:string,
        private endTime:string,
        private createdAt:Date,
        private isDeleted:boolean,
        private updatedAt?:Date,
    ){}

    get getId():string{
        return this.id;
    }

    get isWorkingHoursDeleted():boolean{
        return this.isDeleted;
    }

    get getStaffId():string{
        return this.staffId;
    }

    get getDayOfWeek():number{
        return this.dayOfWeek;
    }

    get getStartTime():string{
        return this.startTime
    }

    get getEndTime():string{
        return this.endTime
    }
}