export class CustomError extends Error{
    constructor(public statusCode : number,message:string,public error?:any){
        super(message);
        Object.setPrototypeOf(this,CustomError.prototype);
    }

    serializeErrors(){
        return {message : this.message}
    }

}