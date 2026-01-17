import { container } from "tsyringe";
import type { IServiceRepository } from "./domian/interfaces/Iservice.repository";
import { ServiceRepository } from "./infrastructure/repositories/service.repository";
import type { IServicePortRepository } from "./public/Iservice.port";
import { ServicePortRepository } from "./infrastructure/repositories/service.port.respoitory";

export function registerServiceModule(){
    container.register<IServiceRepository>("IServiceRepository",{useClass:ServiceRepository});
    container.register<IServicePortRepository>("IServicePortRepository",{useClass:ServicePortRepository});
}