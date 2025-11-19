import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import onboardingRoutes from './routes/onboarding.routes.js';
import skillRoutes from './routes/skill.routes.js';
import roleRoutes from './routes/role.routes.js';
import roadmapRoutes from './routes/roadmap.routes.js';
import jobsRoutes from './routes/jobs.routes.js';
import aiAgentRoutes from './routes/aiAgent.routes.js';
import aiRoutes from './routes/ai.routes.js';
import authRoutes from './routes/auth.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';

import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';
import { aiLogging } from './middleware/aiLogging.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Lightweight AI logging for mentor-related endpoints.
app.use(aiLogging);

app.use('/api/onboarding', onboardingRoutes);
app.use('/api/skill', skillRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/ai-agent', aiAgentRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
