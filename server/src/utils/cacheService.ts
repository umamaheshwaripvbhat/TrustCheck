import Redis from 'ioredis';
import { logger } from './logger';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

redis.on('error', (err) => {
    logger.error('Neural Cache Error:', err);
});

redis.on('connect', () => {
    logger.info('Neural Cache connected to Redis cluster.');
});

export const getCache = async (key: string): Promise<string | null> => {
    try {
        return await redis.get(key);
    } catch (err) {
        logger.error(`Cache Read Error [Key: ${key}]:`, err);
        return null;
    }
};

export const setCache = async (key: string, value: string, ttlSeconds: number = 86400): Promise<void> => {
    try {
        await redis.set(key, value, 'EX', ttlSeconds);
    } catch (err) {
        logger.error(`Cache Write Error [Key: ${key}]:`, err);
    }
};

export const delCache = async (key: string): Promise<void> => {
    try {
        await redis.del(key);
    } catch (err) {
        logger.error(`Cache Delete Error [Key: ${key}]:`, err);
    }
};
