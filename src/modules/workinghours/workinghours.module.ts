import { container } from "tsyringe";
import type { IWorkingHourRepository } from "./domain/interfaces/Iworkhours.repository";
import { WorkingHoursRepository } from "./infrastructure/repositories/workhours.repository";
import type { IWorkingHourPortRepository } from "./public/Iworking.hours.port";
import { WorkingHoursPortRepository } from "./infrastructure/repositories/working.hours.port";


export function registerWorkingHoursModule(){
    container.register<IWorkingHourRepository>("IWorkingHourRepository",{useClass:WorkingHoursRepository});
    container.register<IWorkingHourPortRepository>("IWorkingHourPortRepository",{useClass:WorkingHoursPortRepository});
}