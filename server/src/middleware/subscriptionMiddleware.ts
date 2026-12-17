import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { PLANS } from '../utils/stripe';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

interface AuthRequest extends Request {
    userId?: string;
}

export const checkPlanLimits = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.userId;

    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized access to security nodes.' });
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                scans: {
                    where: {
                        createdAt: {
                            gte: new Date(new Date().setHours(0, 0, 0, 0))
                        }
                    }
                }
            }
        });

        if (!user) {
            return res.status(404).json({ message: 'Node identity not found.' });
        }

        const plan = (user.plan as keyof typeof PLANS) || 'FREE';
        const limit = PLANS[plan].scansLimit;

        if (user.scans.length >= limit) {
            logger.warn(`Plan limit exceeded for user ${user.email} [Plan: ${plan}]`);
            return res.status(403).json({
                message: 'Daily intelligence quota exceeded.',
                upgradeRequired: true,
                currentLimit: limit
            });
        }

        next();
    } catch (error) {
        logger.error('Limit verification failure:', error);
        res.status(500).json({ message: 'Internal neural verification error.' });
    }
};

export const checkWatchlistLimit = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.userId;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { watchlist: true }
        });

        if (!user) return res.status(404).json({ message: 'User not found' });

        const plan = (user.plan as keyof typeof PLANS) || 'FREE';
        const limit = PLANS[plan].watchlistLimit;

        if (user.watchlist.length >= limit) {
            return res.status(403).json({
                message: 'Watchlist node limit reached.',
                upgradeRequired: true
            });
        }

        next();
    } catch (error) {
        res.status(500).json({ message: 'Limit verification error' });
    }
};
