import z from 'zod';

export const updateSchema = z.object({
    staffId:z.string('staff is required!').min(1,'staff is required!'),
    dayOfWeek:z.number('day of week must be number!').min(1,'this field is required!'),
    startTime:z.string('start time is required').min(1,'start time is required!'),
    endTime:z.string('end time is required!').min(1,'end time is required!')
});