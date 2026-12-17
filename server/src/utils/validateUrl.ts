const getLevenshteinDistance = (a: string, b: string): number => {
    const matrix = Array.from({ length: a.length + 1 }, () =>
        Array.from({ length: b.length + 1 }, (_, i) => i)
    );
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    return matrix[a.length][b.length];
};

export const isIpBasedUrl = (url: string): boolean => {
    try {
        const hostname = new URL(url).hostname;
        const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
        return ipRegex.test(hostname);
    } catch (error) {
        return false;
    }
};

export interface SuspiciousDetails {
    isSuspicious: boolean;
    reasons: string[];
}

export const analyzeUrlPatterns = (url: string): SuspiciousDetails => {
    const reasons: string[] = [];
    try {
        const hostname = new URL(url).hostname.toLowerCase();
        const parts = hostname.split('.');
        if (parts.length < 2) return { isSuspicious: false, reasons: [] };

        const rootDomain = parts.slice(-2)[0];
        const tld = parts.slice(-1)[0];

        // 1. Suspicious TLDs
        const suspiciousTlds = ['top', 'xyz', 'biz', 'info', 'work', 'icu', 'buzz', 'tk', 'zip', 'mov'];
        if (suspiciousTlds.includes(tld)) {
            reasons.push(`Suspicious Top-Level Domain (TLD) detected: .${tld}`);
        }

        // 2. Typosquatting & Brand Impersonation
        const majorBrands = ['amazon', 'google', 'apple', 'microsoft', 'netflix', 'paypal', 'facebook', 'instagram', 'binance', 'coinbase', 'metamask', 'twitter'];

        for (const brand of majorBrands) {
            // Direct inclusion but not official
            if (hostname.includes(brand)) {
                const isLegit = parts.some(part => part === brand) && (tld === 'com' || tld === 'net' || tld === 'org');
                if (!isLegit) {
                    reasons.push(`Potential brand impersonation: "${brand}" detected in unauthorized context.`);
                }
            }

            // Levenshtein Squatting (distance of 1 or 2)
            const distance = getLevenshteinDistance(rootDomain, brand);
            if (distance > 0 && distance <= 2 && rootDomain.length > 3) {
                reasons.push(`Typosquatting detected: "${rootDomain}" is too similar to the official "${brand}" domain.`);
            }
        }

        // 3. Excessive Hyphens (Phishing indicators)
        const hyphenCount = (hostname.match(/-/g) || []).length;
        if (hyphenCount > 2) {
            reasons.push(`Excessive use of hyphens (${hyphenCount}) - typical of phishing obfuscation.`);
        }

        // 4. Excessive Subdomains
        if (parts.length > 4) {
            reasons.push('Excessive subdomain depth detected.');
        }

        return {
            isSuspicious: reasons.length > 0,
            reasons
        };
    } catch (error) {
        return { isSuspicious: false, reasons: [] };
    }
};

// For backward compatibility if needed, but we should update callers
export const hasSuspiciousPattern = (url: string): boolean => {
    return analyzeUrlPatterns(url).isSuspicious;
};
