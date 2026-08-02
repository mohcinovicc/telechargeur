import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import convertRoutes from './routes/convert';
import statsRoutes from './routes/stats';
import { startCleanupTask } from './services/cleanupService';
import { apiRateLimiter } from './middleware/rateLimiter';

const app = express();
const PORT = process.env.PORT || 5000;

const UPLOADS_DIR = path.join(__dirname, '../uploads');
const OUTPUTS_DIR = path.join(__dirname, '../outputs');

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disabled for flexible media playing and iframe embeds if needed
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(apiRateLimiter);

// Serve static outputs for direct audio preview/streaming if needed
app.use('/outputs', express.static(OUTPUTS_DIR));

// Routes
app.use('/api', convertRoutes);
app.use('/api/stats', statsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Video to MP3 Converter API', time: new Date().toISOString() });
});

// Start cleanup background service
startCleanupTask(UPLOADS_DIR, OUTPUTS_DIR);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('[Unhandled Express Error]:', err);
  res.status(err.status || 500).json({
    error: err.message || 'An unexpected internal server error occurred.'
  });
});

app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🚀 Video to MP3 Converter Backend active on port ${PORT}`);
  console.log(`📁 Uploads Dir: ${UPLOADS_DIR}`);
  console.log(`📁 Outputs Dir: ${OUTPUTS_DIR}`);
  console.log(`==================================================`);
});
