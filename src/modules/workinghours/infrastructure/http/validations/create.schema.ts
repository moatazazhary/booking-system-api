import z from 'zod';

export const createSchema = z.object({
    staffId:z.string('staff is required!').min(1,'staff is required!'),
    dayOfWeek:z.number('day of week must be number!').min(1,'this field is required!').refine((data)=> data >= 0 && data <=6 ,{message:"day is not valid!"}),
    startTime:z.string('start time is required').min(1,'start time is required!'),
    endTime:z.string('end time is required!').min(1,'end time is required!')
}).refine(data=>{
    return (data.startTime.includes(':') && !data.startTime.includes(' ')) && (data.endTime.includes(':') && !data.endTime.includes(' '))
},{message:"invalid time format for startTime or endTime!"})