import { Request, Response } from 'express';
import { analyzeQueue } from '../services/analyzeQueue';
import { getCache, setCache } from '../utils/cacheService';
import { logger } from '../utils/logger';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const analyzeUrl = async (req: any, res: Response) => {
    try {
        const { url } = req.body;
        const userId = req.userId;

        // 1. Check Neural Cache
        const cachedResult = await getCache(`scan:${url}`);
        if (cachedResult) {
            logger.info(`Neural Cache Hit for Domain: ${url}`);
            return res.status(200).json(JSON.parse(cachedResult));
        }

        // 2. Queue Intelligence Job
        const job = await analyzeQueue.add('intelligence-interrogation', { url, userId });

        logger.info(`Intelligence Job Queued: ${job.id} | Domain: ${url}`);

        res.status(202).json({
            jobId: job.id,
            status: 'queued',
            message: 'Forensic interrogation protocol initiated.'
        });

    } catch (error) {
        logger.error('Analysis orchestration failure:', error);
        res.status(500).json({ error: 'Neural orchestration error.' });
    }
};

export const getJobStatus = async (req: Request, res: Response) => {
    const { jobId } = req.params;

    try {
        const job = await analyzeQueue.getJob(jobId as string);
        if (!job) {
            return res.status(404).json({ error: 'Job identity not found.' });
        }

        const state = await job.getState();
        const result = job.returnvalue;

        if (state === 'completed' && result) {
            // Cache final result for 24h
            const scanResult = result as any;
            await setCache(`scan:${scanResult.url}`, JSON.stringify(scanResult));
            return res.status(200).json({ status: 'completed', result: scanResult });
        }

        if (state === 'failed') {
            return res.status(500).json({ status: 'failed', error: job.failedReason });
        }

        res.status(200).json({ status: state });

    } catch (error) {
        res.status(500).json({ error: 'Neural status retrieval error.' });
    }
};
