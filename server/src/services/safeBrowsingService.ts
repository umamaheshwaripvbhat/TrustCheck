export const checkBlacklists = async (url: string): Promise<boolean> => {
    // Real implementation would call Google Safe Browsing API or VirusTotal
    // For MVP demo, we flag suspicious patterns as blacklisted
    const hostname = new URL(url).hostname.toLowerCase();

    const knownMaliciousSubstrings = ['scam', 'free-money', 'winner-gift', 'prize-verify', 'account-update-required'];

    if (knownMaliciousSubstrings.some(s => hostname.includes(s))) {
        return true;
    }

    // Also simulate blacklist for some dummy test URLs
    if (url.includes('malware-test.com') || url.includes('phishing-test.com')) {
        return true;
    }

    return false;
};
