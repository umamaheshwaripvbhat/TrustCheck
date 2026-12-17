import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface AuthRequest extends Request {
    userId?: string;
}

export const addToWatchlist = async (req: AuthRequest, res: Response) => {
    try {
        const { domain } = req.body;
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        if (!domain) {
            return res.status(400).json({ error: 'Domain is required' });
        }

        const watch = await prisma.watchDomain.create({
            data: {
                domain,
                userId
            }
        });

        return res.status(201).json(watch);
    } catch (error) {
        console.error('Add to watchlist error:', error);
        return res.status(500).json({ error: 'Internal server error adding to watchlist' });
    }
};

export const getWatchlist = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const watchlist = await prisma.watchDomain.findMany({
            where: { userId }
        });

        return res.status(200).json(watchlist);
    } catch (error) {
        console.error('Get watchlist error:', error);
        return res.status(500).json({ error: 'Internal server error fetching watchlist' });
    }
};

export const removeFromWatchlist = async (req: AuthRequest, res: Response) => {
    try {
        const id = req.params.id as string;
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        await prisma.watchDomain.deleteMany({
            where: { id, userId }
        });

        return res.status(204).send();
    } catch (error) {
        console.error('Remove from watchlist error:', error);
        return res.status(500).json({ error: 'Internal server error removing from watchlist' });
    }
};
