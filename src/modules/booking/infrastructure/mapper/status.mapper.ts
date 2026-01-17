import { Status } from "../../domian/entities/Status";
import { Status as PrismaStatus } from "../../../../../generated/prisma";
import { CustomError } from "../../../core/errors/CustomError";
export class StatusMapper{
    static toDomain(status:PrismaStatus):Status{
        switch(status){
            case PrismaStatus.CANCELLED:
                return Status.CANCELLED;
            case PrismaStatus.PENDING:
                return Status.PENDING;
            case PrismaStatus.COMFIRMED:
                return Status.COMFIRMED
            case PrismaStatus.COMPLETED:
                return Status.COMPLETED
            default :
                throw new CustomError(400,`Unknown status : ${status}`)
        }

    }
}