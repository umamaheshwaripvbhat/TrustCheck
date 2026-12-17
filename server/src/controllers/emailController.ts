import { Request, Response } from 'express';

export const analyzeEmail = async (req: Request, res: Response) => {
    try {
        const { emailText } = req.body;

        if (!emailText) {
            return res.status(400).json({ error: 'Email content is required' });
        }

        const reasons: string[] = [];
        const suspiciousPhrases: string[] = [];
        const behavioralAnalysis: string[] = [];
        let score = 0;

        // 1. Check for Urgent/Fear-based Language
        const urgentKeywords = [
            'urgent', 'verify immediately', 'account suspended', 'click here',
            'act now', 'security alert', 'unauthorized access', 'time-sensitive',
            'action required', 'failure to comply', 'pending cancellation'
        ];

        const foundUrgent = urgentKeywords.filter(key => emailText.toLowerCase().includes(key));
        if (foundUrgent.length > 0) {
            score += Math.min(foundUrgent.length * 10, 40);
            suspiciousPhrases.push(...foundUrgent);
            behavioralAnalysis.push('High Sense of Urgency: Typical of &quot;Fear-based&quot; phishing attacks.');
            reasons.push(`Detected urgent/fear-inducing language: ${foundUrgent.length} matches found`);
        }

        // 2. Social Engineering / Impersonation Indicators
        const socialKeywords = [
            'official', 'support team', 'administrator', 'billing department',
            'system notification', 'account update', 'refund processed', 'invoice',
            'kindly', 'dear customer', 'valuable user', 'winning notification'
        ];
        const foundSocial = socialKeywords.filter(key => emailText.toLowerCase().includes(key));
        if (foundSocial.length > 0) {
            score += foundSocial.length * 5;
            suspiciousPhrases.push(...foundSocial);
            behavioralAnalysis.push('Generic Greeting/Sign-off: Lack of personalized information is a common red flag.');
        }

        // 3. Sensitive Data Requests
        const sensitivityKeywords = [
            'password', 'credit card', 'bank details', 'payment', 'ssn',
            'social security', 'date of birth', 'security code', 'cvv', 'login credentials',
            'identity verification'
        ];
        const foundSensitivity = sensitivityKeywords.filter(key => emailText.toLowerCase().includes(key));
        if (foundSensitivity.length > 0) {
            score += 40;
            suspiciousPhrases.push(...foundSensitivity);
            behavioralAnalysis.push('Data Interrogation: Requesting sensitive personally identifiable information (PII).');
            reasons.push('High-risk sensitive data requests detected.');
        }

        // 4. Link Extraction and Analysis
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const links = emailText.match(urlRegex) || [];
        const suspiciousLinks: string[] = [];

        if (links.length > 0) {
            score += 10;
            reasons.push(`Detected ${links.length} embedded link(s).`);

            const shortenedPatterns = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'shorte.st', 'is.gd'];
            links.forEach((link: string) => {
                const isShortened = shortenedPatterns.some(p => link.includes(p));
                const isIpBased = /https?:\/\/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(link);

                if (isShortened || isIpBased) {
                    suspiciousLinks.push(link);
                    score += 20;
                }
            });

            if (suspiciousLinks.length > 0) {
                reasons.push('Detected obfuscated or IP-based suspicious links.');
                behavioralAnalysis.push('Technical Obfuscation: Attempting to hide the true destination of a link.');
            }
        }

        // Ensure score stays within 0-100
        const finalScore = Math.max(0, Math.min(100, score));

        // Determine Risk Level
        let riskLevel = 'Low';
        if (finalScore >= 75) riskLevel = 'High';
        else if (finalScore >= 40) riskLevel = 'Medium';

        const recommendations = {
            safeActions: [
                'Log in directly via the official website (not via these links).',
                'Contact the official support line to verify the communication.',
                'Check for digital signatures or official headers.'
            ],
            warnings: [
                'DO NOT click any links in this email.',
                'DO NOT download or open any attachments.',
                'DO NOT reply to this email or provide any information.'
            ],
            tip: 'Real companies rarely use generic greetings (like &quot;Dear Customer&quot;) or demand sensitive info via email.'
        };

        return res.status(200).json({
            phishingScore: finalScore,
            riskLevel,
            reasons,
            suspiciousPhrases: Array.from(new Set(suspiciousPhrases)),
            suspiciousLinks: Array.from(new Set(suspiciousLinks)),
            behavioralAnalysis,
            recommendations
        });

    } catch (error) {
        console.error('Email analysis error:', error);
        return res.status(500).json({ error: 'Internal server error during email analysis' });
    }
};
