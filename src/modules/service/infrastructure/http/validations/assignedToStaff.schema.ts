import z from 'zod';

export const assignedToStaffSchema = z.object({
    staffId : z.string('staff is required!').min(1,'staff is required!'),
    serviceId : z.string('service is required!').min(1,'service is required!'),
});