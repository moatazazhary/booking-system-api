export class StaffTimeOff{
    constructor(
        private readonly id:string,
        private staffId:string,
        private date:Date,
        private reason:string,
        private isDeleted:boolean
    ){}

    get getId():string{
        return this.id;
    }

    get isTimeDeleted():boolean{
        return this.isDeleted;
    }

    get timeOffDate():Date{
        return this.date;
    }
}