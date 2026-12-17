import { Response, Request } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

interface AuthRequest extends Request {
    userId?: string;
}

export const getUserStats = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const totalScans = await prisma.scanResult.count({
            where: { userId }
        });

        const dangerousScans = await prisma.scanResult.count({
            where: {
                userId,
                riskLevel: { in: ['Dangerous', 'High Risk'] }
            }
        });

        const moderateScans = await prisma.scanResult.count({
            where: {
                userId,
                riskLevel: 'Moderate'
            }
        });

        const watchlistCount = await prisma.watchDomain.count({
            where: { userId }
        });

        const lastScans = await prisma.scanResult.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 10
        });

        const riskDistribution = await prisma.scanResult.groupBy({
            by: ['riskLevel'],
            where: { userId },
            _count: {
                riskLevel: true
            }
        });

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const scanHistory7Days = await prisma.scanResult.findMany({
            where: {
                userId,
                createdAt: { gte: sevenDaysAgo }
            },
            select: { createdAt: true }
        });

        const scansByDay = Array.from({ length: 7 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            const count = scanHistory7Days.filter(s => s.createdAt.toISOString().split('T')[0] === dateStr).length;
            return { date: dateStr, count };
        }).reverse();

        const recentScamReports = await prisma.scamReport.findMany({
            orderBy: { createdAt: 'desc' },
            take: 5
        });

        return res.status(200).json({
            totalScans,
            dangerousScans,
            moderateScans,
            watchlistCount,
            lastScans,
            riskDistribution,
            scansByDay,
            recentScamReports
        });
    } catch (error) {
        console.error('User stats error:', error);
        return res.status(500).json({ error: 'Internal server error fetching stats' });
    }
};

export const getUserSettings = async (req: AuthRequest, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                email: true,
                role: true,
                emailAlerts: true,
                notificationsEnabled: true
            }
        });
        if (!user) return res.status(404).json({ error: 'User not found' });
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch settings' });
    }
};

export const updateUserSettings = async (req: AuthRequest, res: Response) => {
    try {
        const { emailAlerts, notificationsEnabled } = req.body;
        const user = await prisma.user.update({
            where: { id: req.userId },
            data: { emailAlerts, notificationsEnabled }
        });
        return res.status(200).json({ message: 'Settings updated', user });
    } catch (error) {
        return res.status(500).json({ error: 'Update failed' });
    }
};

export const updatePassword = async (req: AuthRequest, res: Response) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await prisma.user.findUnique({ where: { id: req.userId } });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const isValid = await bcrypt.compare(currentPassword, user.password);
        if (!isValid) return res.status(400).json({ error: 'Current password incorrect' });

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await prisma.user.update({
            where: { id: req.userId },
            data: { password: hashedPassword }
        });

        return res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
        return res.status(500).json({ error: 'Password update failed' });
    }
};

export const deleteAccount = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;
        // Delete related data first (though Prisma handles cascades if setup, but we'll be explicit or rely on it)
        await prisma.$transaction([
            prisma.scanResult.deleteMany({ where: { userId } }),
            prisma.watchDomain.deleteMany({ where: { userId } }),
            prisma.scamReport.deleteMany({ where: { userId } }),
            prisma.user.delete({ where: { id: userId } })
        ]);

        return res.status(200).json({ message: 'Account and associated data terminated' });
    } catch (error) {
        return res.status(500).json({ error: 'Account termination failed' });
    }
};
