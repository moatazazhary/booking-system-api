import { container } from "tsyringe";
import type { IStaffTimeOffRepository } from "./domain/interfaces/Istaff.timeoff.repository";
import { StaffTimeOffRepository } from "./infrastructure/repositories/staff.timeoff.repository";
import type { IStaffTimeOffPortRepository } from "./public/Istaff.timeoff.port";
import { StaffTimeOffPortRepository } from "./infrastructure/repositories/staff.timeoff.port";

export function registerStaffTimeOffModule(){
    container.register<IStaffTimeOffRepository>("IStaffTimeOffRepository",{useClass:StaffTimeOffRepository});
    container.register<IStaffTimeOffPortRepository>("IStaffTimeOffPortRepository",{useClass:StaffTimeOffPortRepository});
}