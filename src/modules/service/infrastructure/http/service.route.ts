import { Router } from "express";
import { ServiceController } from "./service.controller";
import { validate } from "../../../core/midddlewares/validateMiddleware";
import { createSchema } from "./validations/service.create.shcema";
import { updateSchema } from "./validations/service.update.schema";
import { assignedToStaffSchema } from "./validations/assignedToStaff.schema";
import authMiddleWare from './../../../core/midddlewares/authMiddleware';
import { Role } from "../../../core/enums/role.enum";

const router = Router();
const controller = new ServiceController();

router.post('/services',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(createSchema),controller.create);
router.patch('/services/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(updateSchema),controller.update);
router.post('/services/assigned-to-staff',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(assignedToStaffSchema),controller.assignedToStaff);
router.delete('/services/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),controller.delete);
router.post('/services/:id/change-activation',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),controller.changeActivation);
router.get('/services/:id',authMiddleWare.authenticationMiddleware,controller.get);

export default router;