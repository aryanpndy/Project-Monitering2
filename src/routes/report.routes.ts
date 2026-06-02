import { Router } from 'express';
import { ReportController } from '../controllers/report.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { validate } from '../middleware/validation.middleware';
import { upload } from '../middleware/upload.middleware';
import { createReportSchema, updateReportSchema } from '../validators/report.validator';

const router = Router();
const controller = new ReportController();

const mapFilesToBody = (req: any, _res: any, next: any) => {
  if (req.files) {
    const filesMap = req.files as { [fieldname: string]: Express.Multer.File[] };
    if (filesMap.images) {
      req.body.images = filesMap.images.map((file) => `/uploads/${file.filename}`);
    }
    if (filesMap.documents) {
      req.body.documents = filesMap.documents.map((file) => `/uploads/${file.filename}`);
    }
  }
  next();
};

const reportUpload = upload.fields([
  { name: 'images', maxCount: 5 },
  { name: 'documents', maxCount: 5 },
]);

router.get('/', authenticate, controller.getAll);
router.get('/:id', authenticate, controller.getById);
router.post(
  '/',
  authenticate,
  authorize(['EPIL Employee', 'Concius Employee', 'Admin']),
  reportUpload,
  mapFilesToBody,
  validate(createReportSchema),
  controller.create
);
router.put(
  '/:id',
  authenticate,
  authorize(['EPIL Employee', 'Concius Employee', 'Admin']),
  reportUpload,
  mapFilesToBody,
  validate(updateReportSchema),
  controller.update
);

export default router;
