import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import analyzeRoutes from './routes/analyze';
import authRoutes from './routes/auth';
import userRoutes from './routes/user';
import reportRoutes from './routes/report';
import emailRoutes from './routes/email';
import watchlistRoutes from './routes/watchlist';
import adminRoutes from './routes/admin';
import billingRoutes from './routes/billing';
import { initCronJobs } from './services/monitorService';
import { logger } from './utils/logger';

dotenv.config();

// Start background jobs
initCronJobs();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(helmet());
app.use(cors());
app.use((req, res, next) => {
    if (req.originalUrl === '/api/billing/webhook') {
        next();
    } else {
        express.json()(req, res, next);
    }
});
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Global rate limit exceeded. Neural cooling initiated.'
});
app.use('/api', limiter);

// Routes
app.use('/api/analyze', analyzeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/scam-report', reportRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/billing', billingRoutes);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        timestamp: new Date().toISOString(),
        version: '1.4.0'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
