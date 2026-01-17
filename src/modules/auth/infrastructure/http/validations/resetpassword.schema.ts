import z from 'zod';

export const resetPasswordSchema = z.object({
    oldPassword:z.string('Old Password is required!').min(1,'Old Password is required!'),
    newPassword:z.string('New Password is required!').min(1,'Password is required!').superRefine((pass,ctx)=>{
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
        }),
    confirmPassword:z.string('Confirm Password is required!')
}).refine(data=> data.newPassword === data.oldPassword,{message:'new password cannot be the same like old password!'})
.refine(data=> data.newPassword !== data.confirmPassword,{message:'password is not match!'})