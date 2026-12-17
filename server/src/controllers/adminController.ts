import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getPlatformMetrics = async (req: Request, res: Response) => {
    try {
        const totalUsers = await prisma.user.count();
        const totalScans = await prisma.scanResult.count();
        const totalReports = await prisma.scamReport.count();

        // Product Thinking: Risk Distribution
        const riskLevelData = await prisma.scanResult.groupBy({
            by: ['riskLevel'],
            _count: { riskLevel: true }
        });

        // Monetization Thinking: Conversion Rate
        const totalProUsers = await prisma.user.count({
            where: { plan: { in: ['PRO', 'BUSINESS'] } }
        });
        const conversionRate = totalUsers > 0 ? (totalProUsers / totalUsers) * 100 : 0;

        const flaggedDomains = await prisma.scamReport.groupBy({
            by: ['domain'],
            _count: { domain: true },
            orderBy: { _count: { domain: 'desc' } },
            take: 10
        });

        // Recent users
        const recentUsers = await prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
            take: 5,
            select: { id: true, email: true, role: true, plan: true, createdAt: true }
        });

        return res.status(200).json({
            metrics: {
                totalUsers,
                totalScans,
                totalReports,
                totalProUsers,
                conversionRate: conversionRate.toFixed(2),
                riskDistribution: riskLevelData,
                popularTargets: flaggedDomains
            },
            recentUsers
        });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to Fetch Platform Metrics' });
    }
};

export const getAllReports = async (req: Request, res: Response) => {
    try {
        const reports = await prisma.scamReport.findMany({
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { email: true } } }
        });
        return res.status(200).json(reports);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch forensic reports' });
    }
};

export const deleteReport = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.scamReport.delete({ where: { id: id as string } });
        return res.status(200).json({ message: 'Scam report purged from database' });
    } catch (error) {
        return res.status(500).json({ error: 'Purge failed' });
    }
};

export const updateUserRole = async (req: Request, res: Response) => {
    try {
        const { userId, role } = req.body;
        if (!['USER', 'ADMIN'].includes(role)) return res.status(400).json({ error: 'Invalid alignment' });

        await prisma.user.update({
            where: { id: userId },
            data: { role }
        });
        return res.status(200).json({ message: 'User alignment updated' });
    } catch (error) {
        return res.status(500).json({ error: 'Alignment update failed' });
    }
};
