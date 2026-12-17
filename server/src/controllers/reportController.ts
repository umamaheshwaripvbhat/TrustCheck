import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface AuthRequest extends Request {
    userId?: string;
}

export const createReport = async (req: AuthRequest, res: Response) => {
    try {
        const { domain, description, evidence } = req.body;
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        if (!domain || !description) {
            return res.status(400).json({ error: 'Domain and description are required' });
        }

        const report = await prisma.scamReport.create({
            data: {
                domain,
                description,
                evidence: evidence || null,
                userId
            }
        });

        return res.status(201).json(report);
    } catch (error) {
        console.error('Create report error:', error);
        return res.status(500).json({ error: 'Internal server error creating report' });
    }
};

export const getReports = async (req: Request, res: Response) => {
    try {
        const reports = await prisma.scamReport.findMany({
            orderBy: { votes: 'desc' },
            include: {
                user: {
                    select: { email: true }
                }
            }
        });

        return res.status(200).json(reports);
    } catch (error) {
        console.error('Get reports error:', error);
        return res.status(500).json({ error: 'Internal server error fetching reports' });
    }
};

export const voteReport = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };

        const report = await prisma.scamReport.update({
            where: { id },
            data: {
                votes: { increment: 1 }
            }
        });

        return res.status(200).json(report);
    } catch (error) {
        console.error('Vote report error:', error);
        return res.status(500).json({ error: 'Internal server error voting on report' });
    }
};
