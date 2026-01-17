import z from 'zod';

export const updateSchema = z.object({
    name:z.string().min(1,'Name is required!').min(5,'The name cannot be less than 5 characters!'),
    email:z.string().min(1,'Email is required').regex(/^[a-zA-Z0-9_+-]+@(gmail\.com|outlook\.com|outlook\.sa|hotmail\.com)$/,'Invalid email format'),
})