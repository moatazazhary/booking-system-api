import type { Role } from "../../../core/enums/role.enum";
import type { User } from "../entities/User";

export interface IUserRepository{
    /**
     * get all users exisit
     * 
     * 
     * @returns Array of users | []
     */
    getAll(): Promise<User[]>

    /**
     * get an spicific user by his id
     * 
     * @param id 
     * @returns a user or null
     */
    getById(id:string) : Promise<User | null>

    /**
     * get an spicific user by his email
     * 
     * @param email 
     * @returns a user or null
     */
    getByEmail(email:string) : Promise<User | null>

    /**
     * create a new user
     * 
     * @param data 
     * @returns a new creation user or null
     */
    create(data:{name:string,email:string,password:string,role:Role}) : Promise<User | null>

    /**
     * update an existing user
     * 
     * @param id
     * @param data
     * @returns an updated user or null
     */
    update(id:string, data:{name:string,email:string}) : Promise<User | null>
    /**
     * udeleting an exising user
     * 
     * @param id
     * @returns deleted user or null
     */
    softDelete(id:string) : Promise<User | null>

     /**
     * activate or deactivate existing user 
     * 
     * @param id
     * @param status
     * @returns user or null
     */
    changeStatus(id:string,status:boolean) : Promise<User | null>
}


