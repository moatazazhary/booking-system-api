import z from 'zod';

export const updateSchema = z.object({
    staffId:z.string('staff is required!').min(1,'staff is required!'),
    date:z.date('start time must be a date!'),
    reason:z.string('reason is required!').min(1,'reason is required!')
});