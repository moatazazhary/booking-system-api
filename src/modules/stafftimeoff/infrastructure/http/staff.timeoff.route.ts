import { Router } from "express";
import { StaffTimeOffController } from "./staff.timeoff.controller";
import { validate } from "../../../core/midddlewares/validateMiddleware";
import { createSchema } from "./validations/create.schema";
import { updateSchema } from "./validations/update.schema";
import authMiddleWare from './../../../core/midddlewares/authMiddleware';
import { Role } from "../../../core/enums/role.enum";

const router = Router();
const controller = new StaffTimeOffController();

router.post('/staff-timeoffs',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(createSchema),controller.create);
router.patch('/staff-timeoffs/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(updateSchema),controller.update);
router.get('/staff-timeoffs/:id',authMiddleWare.authenticationMiddleware,controller.get);
router.delete('/staff-timeoffs/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),controller.delete);

export default router;