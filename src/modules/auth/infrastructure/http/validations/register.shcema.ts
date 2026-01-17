import z from 'zod';

export const registerShcema = z.object({
    name:z.string('Name is required!').min(1,'Name is required!').min(5,'The name cannot be less than 5 characters!'),
    email:z.string('Email is required!').min(1,'Email is required!').regex(/^[a-zA-Z0-9_+-]+@(gmail\.com|outlook\.com|outlook\.sa|hotmail\.com)$/,'Invalid email format'),
    password:z.string('Password is required!').min(1,'Password is required!').superRefine((pass,ctx)=>{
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
});