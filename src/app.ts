import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { env } from './config/env';
import { errorHandler } from './middleware/error.middleware';
import authRoutes from './routes/auth.routes';
import inspectionRoutes from './routes/inspection.routes';
import assignmentRoutes from './routes/assignment.routes';
import employeeRoutes from './routes/employee.routes';
import reportRoutes from './routes/report.routes';
import notificationRoutes from './routes/notification.routes';

const app = express();

// Security headers
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Request Logging
const morganFormat = env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat));

// Global Rate Limiter
const limiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Serve uploaded assets
app.use('/uploads', express.static(path.join(process.cwd(), env.UPLOAD_DIR)));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/inspections', inspectionRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

// Serve frontend static files
const frontendBuildPath = path.join(process.cwd(), 'my-node-project', '.next', 'static');
app.use('/_next/static', express.static(frontendBuildPath));

// Serve frontend public files
const frontendPublicPath = path.join(process.cwd(), 'my-node-project', 'public');
app.use(express.static(frontendPublicPath));

// Centralized error handler
app.use(errorHandler);

export default app;
