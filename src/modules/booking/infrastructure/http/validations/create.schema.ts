import z from 'zod';

export const createSchema = z.object({
    staffId:z.string('staff is required!').min(1,'staff is required!'),
    serviceId:z.string('service is required!').min(1,'service is required!'),
    bookingDate:z.string().refine(data=> !isNaN(Date.parse(data)),{message:"Invalid date format!"}).transform(data=>{
        const [year,month,day] = data.split('-').map(Number);
        const now = new Date();
        if(!year || !month || !day)
            return false;
        return new Date(
            year,
            month - 1,
            day,
            now.getHours(),
            now.getMinutes(),
            now.getSeconds(),
            now.getMilliseconds()
        )
    }).refine((data)=> data > new Date() ,{message:"Invalid date in the past!"}),
    startTime : z.string('start time is required!').min(1,'start time is required!').refine(data=> (data.includes(':') && !data.includes(' ')),{message:"invalid time format for startTime!"}),
});