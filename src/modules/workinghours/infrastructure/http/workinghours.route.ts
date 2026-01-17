import { Router } from "express";
import { WorkHoursController } from "./workinghours.controller";
import { validate } from "../../../core/midddlewares/validateMiddleware";
import { createSchema } from "./validations/create.schema";
import { updateSchema } from "./validations/update.schema";
import authMiddleWare from './../../../core/midddlewares/authMiddleware';
import { Role } from "../../../core/enums/role.enum";

const router = Router();
const controller = new WorkHoursController();

router.post('/work-hours',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN,Role.STAFF),validate(createSchema),controller.create);
router.patch('/work-hours/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN,Role.STAFF),validate(updateSchema),controller.update);
router.delete('/work-hours/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN,Role.STAFF),controller.delete);
router.get('/work-hours/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN,Role.STAFF),controller.get);

export default router;