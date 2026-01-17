import z from 'zod';

export const loginSchema = z.object({
    email : z.string('Email is required!').min(1,'Email is required!').regex(/^[a-zA-Z0-9_+-]+@(gmail\.com|outlook\.com|outlook\.sa|hotmail\.com)$/,'Invalid email format'),
    password : z.string('Password is required!').min(1,'Password is required!')
});