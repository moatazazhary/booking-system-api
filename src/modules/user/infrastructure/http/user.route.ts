import {Router} from 'express'
import {UserController}  from './user.controller';
import { validate } from '../../../core/midddlewares/validateMiddleware';
import { createSchema } from './validations/user.create.shcema';
import { updateSchema } from './validations/user.update.schema';
import { changeUserStatusSchema } from './validations/user.changestatus.schema';
import authMiddleWare from './../../../core/midddlewares/authMiddleware';
import { Role } from '../../../core/enums/role.enum';

const router = Router();
const controller = new UserController();


router.post('/users',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(createSchema),controller.create);

router.get('/users/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),controller.get);

router.patch('/users/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(updateSchema),controller.update);

router.delete('/users/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),controller.delete);

router.post('/change-status/:id',authMiddleWare.authenticationMiddleware,authMiddleWare.authorizationMiddleware(Role.ADMIN),validate(changeUserStatusSchema),controller.changeStatus)

export default router;