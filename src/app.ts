import "dotenv/config"

import express, { urlencoded, type NextFunction, type Request, type Response } from 'express';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import swaggerFile from './../swagger-output.json';

import { errorHandlerMiddleware } from './modules/core/midddlewares/errorHandlerMiddleware';
import {registerAuthModule,router as authRoutes} from './modules/auth/index';
import {registerUserModule,router as userRoutes} from './modules/user/index';
import {registerServiceModule,router as serviceRoutes} from './modules/service/index';
import {registerWorkingHoursModule,router as workHoursRoutes} from './modules/workinghours/index';
import {registerStaffTimeOffModule,router as staffTimeOffRoutes} from './modules/stafftimeoff/index';
import {registerBookingModule,router as bookingRoutes} from './modules/booking/index';

import { CustomError } from "./modules/core/errors/CustomError";

const app = express();

app.use(express.json());
app.use(urlencoded({
    extended:true
}));

app.use(cookieParser());

registerAuthModule();
registerUserModule();
registerServiceModule();
registerBookingModule();
registerWorkingHoursModule();
registerStaffTimeOffModule();



app.use('/api/',authRoutes);
app.use('/api/',userRoutes);
app.use('/api/',serviceRoutes);
app.use('/api/',bookingRoutes);
app.use('/api/',workHoursRoutes);
app.use('/api/',staffTimeOffRoutes);

app.use('/doc',swaggerUi.serve,swaggerUi.setup(swaggerFile));




app.use((req:Request,res:Response,next:NextFunction)=>{
    next(new CustomError(404,'This route is not found!'))
})
app.use(errorHandlerMiddleware);


export default app;