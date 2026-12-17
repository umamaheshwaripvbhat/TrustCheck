import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';
import { getWhoisData } from './whoisService';
import { checkSSL } from './sslService';
import { checkBlacklists } from './safeBrowsingService';
import { isIpBasedUrl, hasSuspiciousPattern } from '../utils/validateUrl';
import { calculateTrustScore } from './scoringService';

const prisma = new PrismaClient();

export const initCronJobs = () => {
    // Run every 24 hours at midnight
    cron.schedule('0 0 * * *', async () => {
        console.log('Running daily domain monitoring job...');
        await monitorDomains();
    });
};

const monitorDomains = async () => {
    try {
        const watchedDomains = await prisma.watchDomain.findMany();

        for (const watch of watchedDomains) {
            console.log(`Scanning watched domain: ${watch.domain}`);

            // Perform basic analysis
            const hasSSL = await checkSSL(watch.domain);
            const blacklisted = await checkBlacklists(watch.domain);
            const whois = await getWhoisData(watch.domain);
            const ipBased = isIpBasedUrl(watch.domain);
            const suspicious = hasSuspiciousPattern(watch.domain);

            const { score, riskLevel } = calculateTrustScore({
                domainAgeDays: whois.daysOld,
                hasSSL,
                blacklisted,
                suspiciousPattern: suspicious,
                ipBasedUrl: ipBased
            });

            // In a real app, you'd compare this with the previous score
            // For now, we simulate the logic:
            if (riskLevel === 'Dangerous' || riskLevel === 'High Risk') {
                console.warn(`[ALERT] Risk increased for domain: ${watch.domain}. Current Score: ${score}, Level: ${riskLevel}`);
                // In a real app: await sendEmailAlert(watch.userId, watch.domain, score, riskLevel);
            }
        }
    } catch (error) {
        console.error('Error in monitorDomains job:', error);
    }
};
