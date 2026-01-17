import {container} from 'tsyringe'
import type { IUserRepository } from './domain/interfaces/IUserRepository'
import { UserRepository } from './infrastructure/repositories/UserRepository'
import { CreateUserUseCase } from './application/useCases/user.create.usecase';
import type { IUserPortRepository } from './public/user.port';
import { UserPortRepository } from './infrastructure/repositories/user.port.repository';
import { UpdateUserUseCase } from './application/useCases/user.update.usecase';
import { DeleteUserUseCase } from './application/useCases/user.delete.usecase';
import { ChangeUsetStatusUseCase } from './application/useCases/user.changestatus.usecase';

export function registerUserModule(){ 
    container.register<IUserRepository>('IUserRepository',{useClass:UserRepository});
    container.register<IUserPortRepository>('IUserPortRepository',{useClass:UserPortRepository});
    container.register(CreateUserUseCase,{useClass:CreateUserUseCase});
    container.register(UpdateUserUseCase,{useClass:UpdateUserUseCase});
    container.register(DeleteUserUseCase,{useClass:DeleteUserUseCase});
    container.register(ChangeUsetStatusUseCase,{useClass:ChangeUsetStatusUseCase});
    container.register(DeleteUserUseCase,{useClass:DeleteUserUseCase});
}
