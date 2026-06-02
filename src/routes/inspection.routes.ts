import { Router } from 'express';
import { InspectionController } from '../controllers/inspection.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { validate } from '../middleware/validation.middleware';
import { createInspectionSchema, updateInspectionSchema } from '../validators/inspection.validator';

const router = Router();
const controller = new InspectionController();

router.get('/', authenticate, controller.getAll);
router.get('/stats', authenticate, authorize(['Admin']), controller.stats);
router.get('/:id', authenticate, controller.getById);
router.post('/', authenticate, authorize(['Requester', 'Admin']), validate(createInspectionSchema), controller.create);
router.put('/:id', authenticate, authorize(['Requester', 'Admin']), validate(updateInspectionSchema), controller.update);
router.put('/:id/review', authenticate, authorize(['Admin']), controller.review);
router.delete('/:id', authenticate, authorize(['Requester', 'Admin']), controller.delete);

export default router;
