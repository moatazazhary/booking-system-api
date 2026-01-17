import z from 'zod';

export const cancelSchema = z.object({
    reason:z.string('reason is required!').min(1,'reason is required!'),
});