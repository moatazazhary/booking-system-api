import z from 'zod';
import { Role } from '../../../../core/enums/role.enum';

export const createSchema = z.object({
    name:z.string().min(1,'Name is required!').min(5,'The name cannot be less than 5 characters!'),
    email:z.string().min(1,'Email is required!').regex(/^[a-zA-Z0-9_+-]+@(gmail\.com|outlook\.com|outlook\.sa|hotmail\.com)$/,'Invalid email format'),
    role:z.enum(Role,{message:'Role is required!'}),
    password:z.string().min(1,'Password is required!').superRefine((pass,ctx)=>{
        if(pass.length < 6){
            ctx.addIssue({
                code : z.ZodIssueCode.custom,
                message : 'Password length must be more than 6 characters!'
            })
        }

        if(!/[A-Z]/.test(pass)){
            ctx.addIssue({
                code : z.ZodIssueCode.custom,
                message : 'Password must contain at least one chapital character!'
            })
        }

        if(!/[a-z]/.test(pass)){
            ctx.addIssue({
                code : z.ZodIssueCode.custom,
                message : 'Password must contain at least one small character!'
            })
        }

        if(!/[!@#%&]/.test(pass)){
            ctx.addIssue({
                code : z.ZodIssueCode.custom,
                message : 'Password must contain at least one special character ! @ # % & '
            })
        }

        if(!/[0-9]/.test(pass)){
            ctx.addIssue({
                code : z.ZodIssueCode.custom,
                message : 'Password must contain at least one number character!'
            })
        }
    })
})