import { Queue, Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { logger } from '../utils/logger';
import { getWhoisData } from './whoisService';
import { checkSSL } from './sslService';
import { checkBlacklists } from './safeBrowsingService';
import { isIpBasedUrl, analyzeUrlPatterns } from '../utils/validateUrl';
import { calculateTrustScore, AnalysisResults } from './scoringService';
import { PrismaClient } from '@prisma/client';

const connection: any = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: null
});
const prisma = new PrismaClient();

export const analyzeQueue = new Queue('intelligence-interrogation', { connection });

export const interrogationWorker = new Worker('intelligence-interrogation', async (job: Job) => {
    const { url, userId } = job.data;
    logger.info(`Starting forensic interrogation for Job: ${job.id} | Domain: ${url}`);

    try {
        // Interrogation phases
        const [whois, ssl, blacklisted] = await Promise.all([
            getWhoisData(url),
            checkSSL(url),
            checkBlacklists(url)
        ]);

        const patternAnalysis = analyzeUrlPatterns(url);
        const domain = new URL(url).hostname;

        // Fetch community reports
        const reports = await prisma.scamReport.findMany({
            where: { domain: { contains: domain } }
        });

        const checks: AnalysisResults = {
            domainAgeDays: whois.daysOld,
            hasSSL: ssl,
            blacklisted,
            suspiciousPattern: patternAnalysis.isSuspicious,
            patternReasons: patternAnalysis.reasons,
            ipBasedUrl: isIpBasedUrl(url),
            reportCount: reports.length,
            totalVotes: reports.reduce((acc, curr) => acc + curr.votes, 0)
        };

        const trustScore = calculateTrustScore(checks);

        // Persist result
        const savedResult = await prisma.scanResult.create({
            data: {
                url,
                score: trustScore.score,
                riskLevel: trustScore.riskLevel,
                userId: userId || null
            }
        });

        const finalResult = {
            ...savedResult,
            checks,
            reasons: trustScore.reasons
        };

        logger.info(`Analysis complete for Domain: ${url}. Identified as ${trustScore.riskLevel}.`);
        return finalResult;
    } catch (error: any) {
        logger.error(`Forensic Interrogation Failed for ${url}:`, error);
        throw error;
    }
}, { connection });

interrogationWorker.on('completed', (job) => {
    logger.info(`Neural Job ${job.id} finalized successfully.`);
});

interrogationWorker.on('failed', (job, err) => {
    logger.error(`Neural Job ${job?.id} failed with error: ${err.message}`);
});
