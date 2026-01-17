export interface IAuthrepository{
    register(data:{name:string,email:string,password:string}):Promise<object>
    resetPassword(data:{id:string,password:string,passVersion:number}):Promise<boolean>
}