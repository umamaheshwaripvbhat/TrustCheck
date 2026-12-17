export interface AnalysisResults {
    domainAgeDays: number;
    hasSSL: boolean;
    blacklisted: boolean;
    suspiciousPattern: boolean;
    patternReasons?: string[];
    ipBasedUrl: boolean;
    reportCount?: number;
    totalVotes?: number;
    productRating?: number;
}

export type RiskLevel = 'Safe' | 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Dangerous';

export const calculateTrustScore = (results: AnalysisResults) => {
    let score = 100;
    const reasons: string[] = [];

    // 1. Age Factor
    if (results.domainAgeDays < 30) {
        score -= 40;
        reasons.push('Critical: Domain created very recently (high risk of temporary scam node)');
    } else if (results.domainAgeDays < 180) {
        score -= 15;
        reasons.push('Notice: Domain is relatively new (less than 6 months)');
    }

    // 2. Encryption Factor
    if (!results.hasSSL) {
        score -= 25;
        reasons.push('Security Alert: No valid SSL/HTTPS encryption detected');
    }

    // 3. Authority Factor (Blacklists)
    if (results.blacklisted) {
        score -= 60;
        reasons.push('Fatal: URL is flagged in global security blacklists');
    }

    // 4. Heuristic Pattern Factor
    if (results.suspiciousPattern && results.patternReasons) {
        const patternPenalty = Math.min(45, results.patternReasons.length * 15);
        score -= patternPenalty;
        reasons.push(...results.patternReasons);
    } else if (results.suspiciousPattern) {
        score -= 20;
        reasons.push('Heuristic Alert: Suspicious domain structural patterns detected');
    }

    // 5. Infrastructure Factor
    if (results.ipBasedUrl) {
        score -= 30;
        reasons.push('Technical Alert: URL bypassed DNS and uses direct IP targeting');
    }

    // 6. Community Sentiment Factor
    if (results.reportCount && results.reportCount > 0) {
        const reportPenalty = Math.min(30, results.reportCount * 10);
        score -= reportPenalty;
        reasons.push(`Community Alert: ${results.reportCount} user report(s) documented`);

        if (results.totalVotes && results.totalVotes > 5) {
            const votePenalty = Math.min(20, Math.floor(results.totalVotes / 2));
            score -= votePenalty;
            reasons.push(`Consensus: High agreement on community reports (${results.totalVotes} votes)`);
        }
    }

    // 7. Product Intel (Market Interrogation)
    if (results.productRating !== undefined) {
        if (results.productRating < 3.0) {
            score -= 45;
            reasons.push(`Market Alert: Product consensus rating is critically low (${results.productRating}/5)`);
        } else if (results.productRating < 4.0) {
            score -= 15;
            reasons.push(`Market Caution: Mediocre product reputation (${results.productRating}/5)`);
        }
    }

    // Final Normalization
    score = Math.max(0, Math.min(100, score));

    let riskLevel: RiskLevel = 'Safe';
    if (score < 25) riskLevel = 'Dangerous';
    else if (score < 50) riskLevel = 'High Risk';
    else if (score < 70) riskLevel = 'Moderate Risk';
    else if (score < 85) riskLevel = 'Low Risk';

    return { score, riskLevel, reasons };
};
