import { Router } from 'express';
import { EmployeeController } from '../controllers/employee.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { validate } from '../middleware/validation.middleware';
import { createEmployeeSchema, updateEmployeeSchema } from '../validators/employee.validator';

const router = Router();
const controller = new EmployeeController();

router.get('/', authenticate, controller.getAll);
router.get('/:id', authenticate, controller.getById);
router.post('/', authenticate, authorize(['Admin']), validate(createEmployeeSchema), controller.create);
router.put('/:id', authenticate, authorize(['Admin']), validate(updateEmployeeSchema), controller.update);
router.delete('/:id', authenticate, authorize(['Admin']), controller.delete);

export default router;
