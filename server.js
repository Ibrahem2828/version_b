import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import colors from 'colors';

// Environment validation
const requiredEnvVars = ['NODE_ENV', 'PORT', 'MONGODB_URI', 'JWT_SECRET', 'JWT_EXPIRE', 'FRONTEND_URL'];
const missingEnvVars = requiredEnvVars.filter((v) => !process.env[v]);

if (missingEnvVars.length > 0) {
  console.error(
    `Missing required environment variables:\n  ${missingEnvVars.join('\n  ')}`.red.bold
  );
  console.error('Please set them in your .env file or environment.'.yellow);
  process.exit(1);
}

if (
  process.env.NODE_ENV === 'production' &&
  (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)
) {
  console.error(
    'JWT_SECRET must be at least 32 characters long in production.'.red.bold
  );
  console.error('Generate one with: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"'.yellow);
  process.exit(1);
}

// Import custom modules
import connectDB from './config/database.js';
import { globalErrorHandler, notFound } from './middleware/errorHandler.js';
import {
  generalLimiter,
  securityHeaders,
  sanitizeData,
  xssProtection,
  preventPollution,
  corsOptions,
  trackIP,
  requestSizeLimit
} from './middleware/security.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...'.red.bold);
  console.log(err.name, err.message);
  process.exit(1);
});

// Connect to database
connectDB();

// Create Express app
const app = express();

// Trust proxy (for deployment behind reverse proxy)
app.set('trust proxy', 1);

// Body parser middleware
app.use(express.json({ limit: requestSizeLimit }));
app.use(express.urlencoded({ extended: true, limit: requestSizeLimit }));

// Cookie parser
app.use(cookieParser());

// Compression middleware
app.use(compression());

// CORS configuration
app.use(cors(corsOptions));

// Security middleware
app.use(securityHeaders);
app.use(sanitizeData);
app.use(xssProtection);
app.use(preventPollution);
app.use(trackIP);

// Development logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Rate limiting is enabled by default and disabled only for tests.
if (process.env.NODE_ENV !== 'test') {
  app.use(generalLimiter);
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running successfully',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    uptime: process.uptime()
  });
});

// API status endpoint
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'VersionX API is running',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      team: '/api/team',
      projects: '/api/projects',
      contact: '/api/contact'
    },
    documentation: 'https://api.versionx.com/docs'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);

// Handle undefined routes
app.all('*', notFound);

// Global error handling middleware
app.use(globalErrorHandler);

// Start server
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(
    `🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.green.bold
  );
  console.log(`📍 API URL: http://localhost:${PORT}/api`.blue.underline);
  console.log(`🔍 Health Check: http://localhost:${PORT}/health`.cyan.underline);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...'.red.bold);
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM RECEIVED. Shutting down gracefully'.yellow);
  server.close(() => {
    console.log('💥 Process terminated!'.red);
  });
});

export default app;
