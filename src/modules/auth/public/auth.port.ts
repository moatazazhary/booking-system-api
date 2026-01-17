export interface IAuthPortRepository{
    verifyToken(token:string):Promise<string | object>
}