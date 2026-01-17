import {z} from 'zod'

export const changeUserStatusSchema = z.object({
    isActive : z.boolean('IsActive is required!')
});