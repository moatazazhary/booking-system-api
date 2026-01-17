import type { User } from "../domain/entities/User";

export interface IUserPortRepository{

    /**
     * get an spicific user by his id
     * 
     * @param id 
     * @returns a user or null
     */
    getById(id:string): Promise<User|null>
    /**
     * get an spicific user by his email
     * 
     * @param email 
     * @returns a user or null
     */
    getByEmail(email:string): Promise<User|null>
}