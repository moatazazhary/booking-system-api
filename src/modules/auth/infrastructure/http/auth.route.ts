import { Router } from "express";
import { AuthController } from "./auth.controller";
import { validate } from "../../../core/midddlewares/validateMiddleware";
import { loginSchema } from "./validations/login.shcema";
import { registerShcema } from "./validations/register.shcema";
import { resetPasswordSchema } from "./validations/resetpassword.schema";
import authMiddleWare from './../../../core/midddlewares/authMiddleware';
const router = Router();
const controller = new  AuthController();




router.post('/auth/login',validate(loginSchema),controller.login);
router.post('/auth/register',validate(registerShcema),controller.register);
router.post('/auth/reset-password/:id',authMiddleWare.authenticationMiddleware,validate(resetPasswordSchema),controller.resetPassword);
router.post('/auth/logout',controller.logout);
router.post('/auth/refresh',controller.refresh);
export default router;