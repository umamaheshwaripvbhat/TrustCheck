import { calculateTrustScore, AnalysisResults } from '../src/services/scoringService';

describe('TrustCheck Scoring Engine Protocol', () => {
    test('Should identify a perfect Safe domain', () => {
        const results: AnalysisResults = {
            domainAgeDays: 1000,
            hasSSL: true,
            blacklisted: false,
            suspiciousPattern: false,
            ipBasedUrl: false,
            reportCount: 0
        };

        const { score, riskLevel } = calculateTrustScore(results);
        expect(score).toBe(100);
        expect(riskLevel).toBe('Safe');
    });

    test('Should flag a brand new unsecured domain as Dangerous', () => {
        const results: AnalysisResults = {
            domainAgeDays: 5,
            hasSSL: false,
            blacklisted: false,
            suspiciousPattern: true,
            patternReasons: ['Brand impersonation', 'Excessive hyphens'],
            ipBasedUrl: true,
            reportCount: 0
        };

        const { score, riskLevel } = calculateTrustScore(results);
        expect(score).toBeLessThan(30);
        expect(riskLevel).toBe('Dangerous');
    });

    test('Should penalize blacklisted domains heavily', () => {
        const results: AnalysisResults = {
            domainAgeDays: 500,
            hasSSL: true,
            blacklisted: true,
            suspiciousPattern: false,
            ipBasedUrl: false
        };

        const { score, reasons } = calculateTrustScore(results);
        expect(score).toBeLessThan(50);
        expect(reasons).toContain('Fatal: URL is flagged in global security blacklists');
    });
});
