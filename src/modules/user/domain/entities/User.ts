import type { Role } from "../../../core/enums/role.enum"


export class User {
    constructor(
        private readonly id:string,
        private  name :string,
        private  email:string,
        private  password:string,
        private  isActive:boolean,
        private isDeleted:boolean,
        private readonly createdAt : Date,
        private  role:Role,
        private passwordVersion:number,
        private readonly updatedAt? : Date
        
    ){}


    get isAdmin():boolean{
        return this.role === 'ADMIN'
    }

    get isUser():boolean{
        return this.role === 'USER'
    }

    get isStaff():boolean{
        return this.role === 'STAFF'
    }

    get isUserActive():boolean{
        return this.isActive
    }

    get isUserDeleted():boolean{
        return this.isDeleted
    }

    get getRole ():Role{
        return this.role
    }

    get getPassword():string{
        return this.password
    }
    
    get getId():string{
        return this.id
    }

    get getPassVersion():number{
        return this.passwordVersion
    }

}