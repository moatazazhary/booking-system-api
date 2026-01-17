import type { Decimal } from "@prisma/client/runtime/client";

export class Service{
    constructor(
        private readonly id:string,
        private name :string,
        private description:string,
        private durationMinutes:number,
        private price:Decimal,
        private isActive:boolean,
        private readonly isDeleted:boolean,
        private readonly createdAt:Date,
        private readonly updatedAt?:Date
    ){}

    get isServiceActive():boolean{
        return this.isActive;
    }

    get isServiceDeleted():boolean{
        return this.isActive;
    }

    get getServiceId():string{
        return this.id;
    }

    get duration():number{
        return this.durationMinutes;
    }

    get creationDate():Date{
        return this.createdAt;
    }
}