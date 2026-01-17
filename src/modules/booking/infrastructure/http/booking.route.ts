import { Router } from "express";
import { validate } from "../../../core/midddlewares/validateMiddleware";
import { createSchema } from "./validations/create.schema";
import { BookingController } from "./booking.controller";
import { cancelSchema } from "./validations/cancel.schema";
import authMiddleWare from "../../../core/midddlewares/authMiddleware";
import { Role } from "../../../core/enums/role.enum";
const router = Router();
const controller = new BookingController();


router.get('/bookings',authMiddleWare.authenticationMiddleware,controller.getAll);
router.post('/bookings',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.USER,Role.ADMIN),validate(createSchema),controller.create);
router.post('/bookings/:id/complete',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN,Role.STAFF),controller.complete);
router.post('/bookings/:id/approve',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.STAFF),controller.approve);
router.post('/bookings/:id/cancel',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.STAFF,Role.ADMIN),validate(cancelSchema),controller.cancel);

export default router;