import type { IAuthrepository } from "../../domian/interfaces/Iauth.repository";
import prisma from "../../../core/database/client";
import { injectable } from "tsyringe";

@injectable()
export class AuthRepository implements IAuthrepository{
    
    async register(data: { name: string, email: string, password: string, }): Promise<object> {
        return await prisma.user.create({data});
    }

    async resetPassword(data: { id: string, password: string,passVersion:number }): Promise<boolean> {
        data.passVersion++;
        const user = await prisma.user.update({where:{id:data.id},data:data})
        if(user)
            return true;
        return false;
    }
}