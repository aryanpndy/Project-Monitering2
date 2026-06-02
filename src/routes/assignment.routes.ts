import { Router } from 'express';
import { AssignmentController } from '../controllers/assignment.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { validate } from '../middleware/validation.middleware';
import { createAssignmentSchema, reviewAssignmentSchema } from '../validators/inspection.validator';

const router = Router();
const controller = new AssignmentController();

router.get('/', authenticate, controller.getAll);
router.post('/', authenticate, authorize(['Admin']), validate(createAssignmentSchema), controller.create);
router.put('/:id', authenticate, authorize(['Admin']), validate(reviewAssignmentSchema), controller.review);

export default router;
