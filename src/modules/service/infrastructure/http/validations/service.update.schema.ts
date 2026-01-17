import z from 'zod';

export const updateSchema = z.object({
    name : z.string('Name is required!').min(1,'Name is required!').min(5,'Name cannot be less than 5 characters!'),
    description : z.string('Desrciption is required!').min(1,'Descriotion is required!').min(10,'Descriotion cannot be less than 10 characters!'),
    durationMinutes:z.number('Duration must be number!').min(1,'Duration is required!'),
    price : z.number('Price must be number!').min(1,'Price is required!')
});